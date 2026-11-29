// The Orchard: study reminders.
// Runs every 15 minutes (see supabase/reminders.sql). For each student who turned reminders on
// in the Revision plan, it checks whether it's their reminder time where they live and, if they
// have sessions planned today, sends a push notification to each of their devices.
// The plan itself is worked out in the browser; it saves the next fortnight's one-line summaries
// in data/users/<id>/push, which this reads.
//
// Secrets it needs (Supabase → Edge Functions → Secrets):
//   VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_SUBJECT (e.g. mailto:you@example.com)
//   CRON_SECRET (any long random string; the schedule sends it so nobody else can trigger this)
// SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are provided automatically.
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
import webpush from "npm:web-push@3.6.7";

const env = (k: string) => Deno.env.get(k) ?? "";
webpush.setVapidDetails(env("VAPID_SUBJECT") || "mailto:admin@example.com", env("VAPID_PUBLIC_KEY"), env("VAPID_PRIVATE_KEY"));
const db = createClient(env("SUPABASE_URL"), env("SUPABASE_SERVICE_ROLE_KEY"), { auth: { persistSession: false } });

// The local date and minutes past midnight in a time zone
function localNow(tz: string) {
  let parts: Record<string, string> = {};
  try {
    parts = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: tz || "Europe/London", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
      .formatToParts(new Date()).map(p => [p.type, p.value]));
  } catch { return localNow("Europe/London"); }
  return { day: `${parts.year}-${parts.month}-${parts.day}`, mins: +parts.hour * 60 + +parts.minute };
}

Deno.serve(async req => {
  if (env("CRON_SECRET") && req.headers.get("x-cron-secret") !== env("CRON_SECRET")) return new Response("Not allowed", { status: 401 });
  const { data: rows, error } = await db.from("docs").select("user_id, path, data").like("path", "data/users/%/push");
  if (error) return new Response(error.message, { status: 500 });
  let sent = 0, gone = 0;
  for (const row of rows ?? []) {
    const d = row.data ?? {};
    if (!d.on || !Array.isArray(d.subs) || !d.subs.length) continue;
    const now = localNow(d.tz);
    const [h, m] = String(d.time || "16:30").split(":").map(Number);
    const due = now.mins >= h * 60 + m && now.mins < h * 60 + m + 60; // within the hour after the time
    if (!due || d.sent === now.day) continue;
    const body = d.days?.[now.day];
    if (!body) continue; // nothing planned today: stay quiet
    const payload = JSON.stringify({ title: "Time to revise", body, url: "./#plan", tag: "orchard-plan-" + now.day });
    const keep = [];
    for (const sub of d.subs) {
      try { await webpush.sendNotification(sub, payload, { TTL: 3600 }); keep.push(sub); sent++; }
      catch (e) { const code = (e as { statusCode?: number }).statusCode; if (code === 404 || code === 410) gone++; else keep.push(sub); }
    }
    // Remember it's been sent today, and drop devices that have unsubscribed
    await db.from("docs").update({ data: { ...d, subs: keep, sent: now.day } }).eq("user_id", row.user_id).eq("path", row.path);
  }
  return Response.json({ sent, gone });
});
