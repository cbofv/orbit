/* Verify every official question paper and mark scheme in a phone-sized browser. */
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


// Check the published past paper catalogue with private uploads unavailable.
await context.route(SB + "/rest/v1/vault_papers**", route => route.abort());
await context.route("https://cdn.sanity.io/**", route=>route.fulfill({body:"PDF fixture",contentType:"text/html"}));
await page.goto(SITE + "index.html#vault");
page.setDefaultTimeout(6000);
await page.waitForFunction(()=>orbitVault.mode()!=="loading");
const catalog = await page.evaluate(()=>window.orbitAQA);
const seen = new Set();
for (const [subject,course] of Object.entries(catalog)) {
  await page.evaluate(s=>document.querySelector('#view-vault [data-vsub="'+s+'"]').click(),subject);
  await page.waitForFunction(s=>document.querySelector(".aqa-list h2")?.textContent===s,subject);
  for (const series of new Set(course.papers.map(p=>p.series))) {
    if (series==="Specimen") throw Error("Specimen in past papers");
    await page.selectOption(".aqa-list select",series);
    const rows = course.papers.filter(p=>p.series===series);
    if(await page.locator(".aqa-answer").count()!==rows.length)throw Error(subject+" "+series+" missing papers "+await page.locator(".aqa-list").innerText()+" "+errors.join(" "));
    for(const [i,p] of rows.entries()){
      const link=page.locator(".aqa-answer").nth(i);
      const href=await link.getAttribute("href");
      if(seen.has(href))throw Error("Duplicate paper "+href);
      seen.add(href);
      await link.evaluate(el=>el.click());
      await page.waitForSelector(".aqa-book textarea");
      if(await page.getAttribute(".aqa-book iframe","src")!==p.qp)throw Error("Incorrect PDF");
      await page.locator('[data-resource="ms"]').evaluate(el=>el.click());
      if(await page.getAttribute(".aqa-book iframe","src")!==p.ms)throw Error("Incorrect mark scheme");
      await page.evaluate(()=>location.hash="vault");
      await page.waitForSelector(".aqa-list");
    }
  }
  console.log(subject,course.papers.length);
}
if (!seen.size || await page.locator('.vt-gen, #vt-list a[href*="orbit-"]').count())throw Error("Wrong catalogue");
if (errors.length) throw Error(errors.join(" | "));
console.log(seen.size,"answer booklets checked");
await browser.close();
server.close();
