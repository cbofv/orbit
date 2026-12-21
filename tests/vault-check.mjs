/* Orbit: opens every Vault paper and the Check papers page (run: node tests/vault-check.mjs). */
/* Orbit: quick check for notes/*.js (run: node tests/notes-check.mjs).
   Every extra note must belong to a real subtopic, and pages must load without errors.
   Shares its set-up with the smoke tests below. */
/* (set-up copied from smoke.mjs)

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
     9. Psychology Named Studies open and save.
    10. The Vault: questions to redo, grades over time, automatic ratings and examiner reports. */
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
let offline = false, oldDatabase = false;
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
  if (p.startsWith("/rest/v1/rpc/")) return json(route, null);
  if (p.startsWith("/rest/v1/")) return json(route, []);
  if (p.startsWith("/storage/") || p.startsWith("/functions/")) return json(route, {}, 404);
  return json(route, {});
}
const session = () => ({ access_token: "test-token", refresh_token: "test-refresh", token_type: "bearer", expires_in: 3600, expires_at: Math.floor(Date.now() / 1000) + 3600 * 24, user: USER });

/* ---------- running the checks ---------- */
const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
const context = await browser.newContext({ serviceWorkers: "block", viewport: { width: 390, height: 844 } });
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
const db = (fnBody, arg) => page.evaluate(async ([src, a]) => { const db = await window.orbitStore.use("db"); const uid = (await (await window.orbitStore.use("user")).id()); return new Function("db", "uid", "arg", `return (async () => { ${src} })()`)(db, uid, a); }, [fnBody, arg]);


// Exercise the shipped app with both the JSON server and the private library down.
await context.route("**/vault/**/*.json", route => route.abort());
await context.route(SB + "/rest/v1/vault_papers**", route => route.abort());
// The Orbit practice sets are test fixtures now, served as the Vault's papers here.
const papers = JSON.parse(fs.readFileSync(path.join(ROOT, "vault/examples/index.json"), "utf8")).papers;
await context.route("**/vault-public.js*", route => route.fulfill({ contentType: "text/javascript", body: "window.orbitPublicVault=" + JSON.stringify({ schema: 1, papers, files: Object.fromEntries(papers.map(m => [m.file, JSON.parse(fs.readFileSync(path.join(ROOT, m.file), "utf8"))])) }) }));
if (!papers.length) throw Error("Empty public library");
await page.goto(SITE + "index.html#vault");
for (const {id,subject,format,parts} of papers) {
  await page.locator(`#view-vault [data-vsub="${subject}"]`).click({timeout:6000});
  await page.locator(`#vt-list a[href="#vault/paper/${id}"]`).click({timeout:6000});
  if (format === "speaking") {
    await page.waitForSelector(".vt-spk-card", {timeout:5000});
  } else {
    await page.click('#view-vault [data-vt="start"]', {timeout:5000});
    await page.waitForSelector(".vt-part", {timeout:5000});
    const count = await page.locator(".vt-part").count();
    if (count !== parts.length) throw Error(id + " missing questions " + count + "/" + parts.length);
  }
  console.log("Opened",id);
  await page.evaluate(()=>location.hash="vault");
}
await page.evaluate(()=>location.hash="vault/check");
await page.waitForFunction(n=>document.querySelectorAll(".vt-check-row").length===n,papers.length);
console.log("Topic checks",await page.locator('.vt-check-row[data-ok="true"]').count());
if (errors.length) throw Error(errors.join(" | "));
await browser.close();
server.close();
