/* The Orchard: smoke tests.

     npm install        (once)
     npm test

   Serves the site from this folder and opens it in Chromium, signed in as a
   test student. Supabase is replaced by a small fake that keeps data in memory,
   so nothing touches a real account. Checks:
     1. Every tab opens without a script error, on a computer and on a phone.
     2. A change saves, with a version number.
     3. Offline: the change waits on the device, "Offline" shows, and it saves
        once the connection comes back.
     4. Two devices: a save made elsewhere in the meantime is merged, not lost.
     5. update() changes only the fields it names.
     6. The Vault: a written answer asks the student to mark it themselves.
     7. Nothing is sent anywhere but this site and Supabase.
     8. Saving still works on a database that hasn't been updated yet.
     9. The Vault: questions to redo, grades over time, automatic ratings and examiner reports.
    10. Friends: challenges and shared decks show up, and the friend picker opens. */
import { createRequire } from "node:module";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const { chromium, devices } = createRequire(import.meta.url)("playwright");
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const cfg = fs.readFileSync(path.join(ROOT, "config.js"), "utf8");
const SB = cfg.match(/supabaseUrl:\s*"([^"]+)"/)[1].replace(/\/+$/, "");
const REF = new URL(SB).hostname.split(".")[0];
const UID = "00000000-0000-4000-8000-000000000001";
const USER = { id: UID, aud: "authenticated", role: "authenticated", email: "student@example.com", user_metadata: { name: "Test Student" }, app_metadata: { provider: "email" }, created_at: "2026-01-01T00:00:00Z" };

/* ---------- a static server for the site ---------- */
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };
const server = http.createServer((req, res) => {
  const u = new URL(req.url, "http://x");
  let f = path.join(ROOT, decodeURIComponent(u.pathname));
  if (!f.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
  if (!fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "content-type": TYPES[path.extname(f)] || "application/octet-stream" });
  fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, "127.0.0.1", r));
const SITE = `http://127.0.0.1:${server.address().port}/`;

/* ---------- a fake Supabase ---------- */
const docs = new Map(); // path -> { data, version }
let offline = false, oldDatabase = false, shareRows = null;
const FRIEND = { id: "00000000-0000-4000-8000-000000000002", display_name: "Sam Friend", handle: "sam", avatar: null, share_stats: true };
const json = (route, body, status = 200) => route.fulfill({ status, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(body) });
function docsQuery(url) {
  let rows = [...docs.entries()].map(([p, d]) => ({ path: p, data: d.data, version: d.version }));
  const eq = url.searchParams.get("path"), like = url.searchParams.get("path");
  if (eq && eq.startsWith("eq.")) rows = rows.filter(r => r.path === eq.slice(3));
  if (like && like.startsWith("like.")) { const pre = like.slice(5).replace(/\\(.)/g, "$1").replace(/%$/, ""); rows = rows.filter(r => r.path.startsWith(pre)); }
  return rows.sort((a, b) => a.path.localeCompare(b.path));
}
async function fakeSupabase(route) {
  const req = route.request(), url = new URL(req.url()), p = url.pathname, method = req.method();
  if (method === "OPTIONS") return route.fulfill({ status: 204, headers: { "access-control-allow-origin": "*", "access-control-allow-headers": "*", "access-control-allow-methods": "*" } });
  if (offline) return route.abort("internetdisconnected");
  const body = req.postData() ? JSON.parse(req.postData()) : null;
  // A database that hasn't had supabase/setup.sql run again: no version column or save functions
  if (oldDatabase && p === "/rest/v1/docs" && method === "GET" && /version/.test(url.searchParams.get("select") || "")) return json(route, { code: "42703", message: "column docs.version does not exist" }, 400);
  if (oldDatabase && /^\/rest\/v1\/rpc\/doc_(put|merge)$/.test(p)) return json(route, { code: "PGRST202", message: "Could not find the function" }, 404);
  if (p.startsWith("/auth/v1/user")) return json(route, USER);
  if (p.startsWith("/auth/v1/token")) return json(route, session());
  if (p === "/rest/v1/docs") {
    if (method === "GET") {
      const rows = docsQuery(url);
      if ((req.headers()["accept"] || "").includes("vnd.pgrst.object")) return rows.length ? json(route, rows[0]) : json(route, null);
      return json(route, rows);
    }
    if (method === "DELETE") { docsQuery(url).forEach(r => docs.delete(r.path)); return json(route, null, 204); }
    if (method === "POST") { [].concat(body).forEach(r => { const cur = docs.get(r.path); docs.set(r.path, { data: r.data, version: cur ? cur.version + 1 : 1 }); }); return json(route, null, 201); }
  }
  if (p === "/rest/v1/rpc/doc_put") {
    const cur = docs.get(body.p_path), base = body.p_base;
    if (!cur) {
      if (base !== null && base > 0) return json(route, { ok: false, version: 0, data: null });
      docs.set(body.p_path, { data: body.p_data, version: 1 }); return json(route, { ok: true, version: 1 });
    }
    if (base !== null && base !== cur.version) return json(route, { ok: false, version: cur.version, data: cur.data });
    cur.data = body.p_data; cur.version++; return json(route, { ok: true, version: cur.version });
  }
  if (p === "/rest/v1/rpc/doc_merge") {
    const cur = docs.get(body.p_path) || { data: {}, version: 0 };
    const next = { data: { ...cur.data, ...body.p_patch }, version: cur.version + 1 };
    docs.set(body.p_path, next); return json(route, next);
  }
  if (shareRows && method === "GET") {
    if (p === "/rest/v1/friend_shares") return json(route, shareRows);
    if (p === "/rest/v1/friend_requests") return json(route, [{ id: 1, from_id: UID, to_id: FRIEND.id, status: "accepted", created_at: "2026-01-01T00:00:00Z" }]);
    if (p === "/rest/v1/profiles") return json(route, [FRIEND]);
  }
  if (p.startsWith("/rest/v1/rpc/")) return json(route, null);
  if (p.startsWith("/rest/v1/")) return json(route, []);
  if (p.startsWith("/storage/") || p.startsWith("/functions/")) return json(route, {}, 404);
  return json(route, {});
}
const session = () => ({ access_token: "test-token", refresh_token: "test-refresh", token_type: "bearer", expires_in: 3600, expires_at: Math.floor(Date.now() / 1000) + 3600 * 24, user: USER });

/* ---------- running the checks ---------- */
const browser = await chromium.launch();
const context = await browser.newContext({ serviceWorkers: "block", viewport: { width: 1280, height: 900 } });
await context.addInitScript(([key, s]) => { try { if (!localStorage.getItem(key)) localStorage.setItem(key, s); } catch (e) {} }, [`sb-${REF}-auth-token`, JSON.stringify(session())]);
await context.route(SB + "/**", fakeSupabase);
await context.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
await context.routeWebSocket(/supabase\.co/, ws => ws.close());

const errors = [];
const page = await context.newPage();
page.on("pageerror", e => errors.push(String(e && e.stack || e)));

let failed = 0;
async function check(name, fn) {
  const before = errors.length;
  try { await fn(); if (errors.length > before) throw new Error("Script error:\n  " + errors.slice(before).join("\n  ")); console.log("  ✓ " + name); }
  catch (e) { failed++; console.log("  ✗ " + name + "\n    " + String(e.message || e).split("\n").join("\n    ")); }
}
const until = async (fn, what, ms = 8000) => { const end = Date.now() + ms; for (;;) { if (await fn()) return; if (Date.now() > end) throw new Error("Timed out waiting for " + what); await new Promise(r => setTimeout(r, 100)); } };
const db = (fnBody, arg) => page.evaluate(async ([src, a]) => { const db = await window.orchardStore.use("db"); const uid = (await (await window.orchardStore.use("user")).id()); return new Function("db", "uid", "arg", `return (async () => { ${src} })()`)(db, uid, a); }, [fnBody, arg]);

console.log("The Orchard smoke tests");
await page.goto(SITE + "index.html");
await page.waitForFunction(() => window.orchardStore && window.TABS !== undefined || document.querySelector("#nav a"), null, { timeout: 15000 });

await check("every tab opens without a script error", async () => {
  const tabs = await page.$$eval("#nav a[data-tab]", as => as.map(a => a.dataset.tab));
  if (tabs.length < 10) throw new Error("Only found " + tabs.length + " tabs");
  for (const id of tabs) {
    await page.evaluate(id => { location.hash = "#" + id; }, id);
    await page.waitForFunction(id => { const v = document.getElementById("view-" + id); return v && !v.hidden; }, id, { timeout: 5000 });
    await page.waitForTimeout(150);
  }
});

const P = `data/users/${UID}/`;
await check("a change saves, with a version number", async () => {
  await db(`await db.doc("data/users/" + uid + "/smoke").set({ a: 1 });`);
  const d = docs.get("smoke");
  if (!d || d.data.a !== 1 || d.version !== 1) throw new Error("Server has " + JSON.stringify(d));
});

await check("offline changes wait on the device, then save", async () => {
  offline = true;
  await db(`await db.doc("data/users/" + uid + "/smoke").set({ a: 2 });`);
  await until(() => page.evaluate(() => { const p = document.querySelector(".sync-pill"); return p && !p.hidden && /Offline/.test(p.textContent); }), "the Offline pill");
  const queued = await page.evaluate(() => window.orchardSync.state().waiting);
  if (queued !== 1) throw new Error("Expected 1 change waiting, got " + queued);
  if (docs.get("smoke").data.a !== 1) throw new Error("The server changed while offline");
  // The change survives a reload while offline
  await page.reload();
  await page.waitForFunction(() => window.orchardSync, null, { timeout: 15000 });
  await db(`return 1;`);
  await until(() => page.evaluate(() => window.orchardSync.state().waiting === 1), "the queue to load after reload");
  offline = false;
  await page.evaluate(() => window.dispatchEvent(new Event("online")));
  await until(() => docs.get("smoke").data.a === 2, "the change to reach the server");
  await until(() => page.evaluate(() => window.orchardSync.state().waiting === 0), "the queue to empty");
});

await check("a save from another device is merged, not overwritten", async () => {
  await db(`await db.doc("data/users/" + uid + "/merge").set({ mine: 1, theirs: 1 });`);
  await db(`await db.doc("data/users/" + uid + "/merge").get();`);
  // Another device changes "theirs" behind this one's back
  const d = docs.get("merge"); d.data = { ...d.data, theirs: 2, extra: true }; d.version++;
  await db(`await db.doc("data/users/" + uid + "/merge").set({ mine: 2, theirs: 1 });`);
  const now = docs.get("merge").data;
  if (now.mine !== 2 || now.theirs !== 2 || now.extra !== true) throw new Error("Merged to " + JSON.stringify(now));
});

await check("update() changes only the fields it names", async () => {
  docs.set("upd", { data: { keep: "yes", n: 1 }, version: 1 });
  await db(`await db.doc("data/users/" + uid + "/upd").update({ n: 2 });`);
  const now = docs.get("upd").data;
  if (now.keep !== "yes" || now.n !== 2) throw new Error("Got " + JSON.stringify(now));
});

await check("the Vault asks the student to mark a written answer", async () => {
  await page.evaluate(() => { location.hash = "#vault/paper/orchard-bio-p1h-a/answer"; });
  const box = page.locator("#vt-p-01-3 textarea").first();
  await box.waitFor({ timeout: 10000 });
  await box.fill("The nucleus controls the cell and the cell membrane controls what enters.");
  const mark = page.locator('#vt-p-01-3 [data-act="mark"]');
  await mark.waitFor({ timeout: 5000 });
  await mark.click();
  await page.locator('#vt-p-01-3 [data-act="self"]').first().waitFor({ timeout: 5000 });
  await page.locator('#vt-p-01-3 [data-act="self"][data-n="2"]').click();
  await page.locator("#vt-p-01-3 .vt-score").waitFor({ timeout: 5000 });
  const score = await page.locator("#vt-p-01-3 .vt-score").innerText();
  if (!/2\s*\/\s*2/.test(score)) throw new Error("Score shows " + score);
});

await check("the Vault: questions to redo, grades over time and automatic ratings", async () => {
  const now = Date.now();
  await db(`await db.doc("data/users/" + uid + "/vault/attempts/orchard-ma-p1h-a").set(arg);`, {
    paperId: "orchard-ma-p1h-a", status: "completed", startedAt: now - 9e5, completedAt: now, total: 30, score: 3,
    result: { score: 3, total: 30, pct: 10, grade: 0 },
    history: [{ score: 20, total: 30, grade: 6, completedAt: now - 5 * 864e5 }],
    answers: { "1": { choice: ["A"], mark: { awarded: 0, max: 1, by: "rule" } }, "2": { final: "1", mark: { awarded: 3, max: 3, by: "rule" } }, "3": { final: "0", mark: { awarded: 0, max: 2, by: "rule" } } },
  });
  await page.evaluate(() => { location.hash = "#vault"; });
  await page.locator(".vt-redo").waitFor({ timeout: 10000 });
  const redo = await page.locator(".vt-redo").innerText();
  if (!/2 questions/.test(redo)) throw new Error("Redo says: " + redo);
  const card = await page.locator(".vt-gcard").first().innerText();
  if (!/Maths/.test(card) || !/Predicted/.test(card)) throw new Error("Grades card says: " + card);
  // Redo the two questions: get question 1 right this time and hand in
  await page.evaluate(() => { location.hash = "#vault/redo"; });
  const q1 = page.locator('[id="vt-p-orchard-ma-p1h-a--1"]');
  await q1.waitFor({ timeout: 10000 });
  if (await page.locator('[id="vt-p-orchard-ma-p1h-a--3"]').count() !== 1) throw new Error("Question 3 isn’t in the redo set");
  const right = await page.evaluate(() => window.orchardVault.loadPaper("orchard-ma-p1h-a").then(d => d.parts.find(p => p.id === "1").scheme.correct[0]));
  await q1.locator(`.vt-opt[data-opt="${right}"]`).click();
  await page.waitForTimeout(500);
  const hand = page.locator('[data-act="handin"]');
  await hand.click(); await hand.click();
  await page.waitForFunction(() => /\/review$/.test(location.hash), null, { timeout: 10000 });
  await page.locator(".vt-autorated").waitFor({ timeout: 5000 });
  const left = await page.evaluate(() => window.orchardVault.test.redoHits("all").map(h => h.pid));
  if (left.join() !== "3") throw new Error("Still to redo: " + left.join());
  const rated = await page.evaluate(() => Object.keys(syl.ratings).length);
  if (!rated) throw new Error("No ratings were set");
});

await check("the Vault: examiner reports show on the cover and under the mark scheme", async () => {
  const res = await page.evaluate(async () => {
    const d = await window.orchardVault.loadPaper("orchard-ma-p1h-a");
    return window.orchardVault.test.applyReport(d, { url: "https://example.com/report.pdf", series: "June 2026", summary: "Most students did well.", questions: { "01": "Read the options carefully.", "Q4(a)": "Expand fully.", "99": "No such question" } });
  });
  if (res.n !== 2 || res.missed.join() !== "99") throw new Error("Applied " + JSON.stringify(res));
  await page.evaluate(() => { location.hash = "#vault/paper/orchard-ma-p1h-a"; });
  await page.locator(".vt-report").first().waitFor({ timeout: 5000 });
  const txt = await page.locator(".vt-report").first().innerText();
  if (!/Most students did well/.test(txt) || !/full report/i.test(txt)) throw new Error("Report box says: " + txt);
});

await check("friends: challenges and shared decks show up, and the picker opens", async () => {
  shareRows = [
    { id: 11, kind: "deck", from_id: FRIEND.id, to_id: UID, data: { key: "subject:maths", title: "Maths", sub: "Everything", n: 40, note: "" }, from_result: null, to_result: null, created_at: new Date().toISOString(), seen_at: null },
    { id: 12, kind: "challenge", from_id: FRIEND.id, to_id: UID, data: { paper: "orchard-bio-p1h-a", name: "Biology Paper 1, Orchard practice set A", subject: "Biology", total: 30, note: "" }, from_result: { score: 20, total: 30, pct: 67, grade: 6 }, to_result: null, created_at: new Date().toISOString(), seen_at: null },
  ];
  await page.evaluate(() => window.orchardShares.refresh());
  await page.evaluate(() => { location.hash = "#home"; });
  await page.locator("#from-friends .fr-item").nth(1).waitFor({ timeout: 8000 });
  await page.evaluate(() => { location.hash = "#vault"; });
  await page.locator(".vt-chs").waitFor({ timeout: 8000 });
  const ch = await page.locator(".vt-chs").innerText();
  if (/20\/30/.test(ch)) throw new Error("Showed the friend’s score before you’d done the paper: " + ch);
  await page.evaluate(() => { location.hash = "#vault/paper/orchard-bio-p1h-a"; });
  await page.locator('[data-vt="challenge"]').click();
  await page.locator(".fr-pick").waitFor({ timeout: 5000 });
  if (!/Sam Friend/.test(await page.locator(".fr-pick").innerText())) throw new Error("Friend not in the picker");
  await page.locator('.fr-pick [data-fr="cancel"]').click();
  shareRows = null;
});

await check("no request goes anywhere but this site and Supabase", async () => {
  const seen = [];
  page.on("request", r => { const u = r.url(); if (!u.startsWith(SITE) && !u.startsWith(SB) && !/fonts\.(googleapis|gstatic)\.com|^data:|^blob:/.test(u)) seen.push(u); });
  await page.reload();
  await page.waitForTimeout(1500);
  if (seen.length) throw new Error("Unexpected requests:\n" + seen.join("\n"));
});

await check("saving still works before the database is updated", async () => {
  oldDatabase = true;
  await page.reload();
  await page.waitForFunction(() => window.orchardSync, null, { timeout: 15000 });
  await db(`await db.doc("data/users/" + uid + "/old").set({ a: 1 }); await db.doc("data/users/" + uid + "/old").update({ b: 2 });`);
  const now = docs.get("old") && docs.get("old").data;
  if (!now || now.a !== 1 || now.b !== 2) throw new Error("Got " + JSON.stringify(now));
  oldDatabase = false;
});

await check("on a phone, every tab opens without a script error", async () => {
  const phone = await browser.newContext({ ...devices["iPhone 13"], serviceWorkers: "block" });
  await phone.addInitScript(([key, s]) => { try { if (!localStorage.getItem(key)) localStorage.setItem(key, s); } catch (e) {} }, [`sb-${REF}-auth-token`, JSON.stringify(session())]);
  await phone.route(SB + "/**", fakeSupabase);
  await phone.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  await phone.routeWebSocket(/supabase\.co/, ws => ws.close());
  const pg = await phone.newPage();
  pg.on("pageerror", e => errors.push(String(e && e.stack || e)));
  await pg.goto(SITE + "index.html");
  await pg.waitForFunction(() => document.documentElement.dataset.device === "phone" && document.querySelector(".o-tabbar"), null, { timeout: 15000 });
  const tabs = await pg.$$eval("#nav a[data-tab]", as => as.map(a => a.dataset.tab));
  for (const id of tabs) {
    await pg.evaluate(id => { location.hash = "#" + id; }, id);
    await pg.waitForFunction(id => { const v = document.getElementById("view-" + id); return v && !v.hidden; }, id, { timeout: 5000 });
    await pg.waitForTimeout(100);
  }
  await phone.close();
});

await browser.close();
server.close();
console.log(failed ? `\n${failed} failed` : "\nAll passed");
process.exit(failed ? 1 : 0);
