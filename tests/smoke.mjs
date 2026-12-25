/* Orbit: smoke tests.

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
    10. The Vault: questions to redo, grades over time, automatic ratings and examiner reports.
    11. The Papers tabs.
    12. Flashcard questions: four different options, the right one marked, asked as a real question with no gaps,
        no sentence-completion or Grade 9 cards, and number answers all written the same way. Review brings a miss
        back later in the session; a quiz runs to its results.
    13. Krillion: every answer matches itself, each prompt has one gem, and answers can be reported.
    14. Practicals lab: every practical opens; a run fills the table and graph and is saved as done;
        the Physics tab shows it and ↺ clears the tick.
    15. Tests: the speaking test opens from the Spanish Speaking tab, saves typed answers
        and lists them at the end.
    16. Glass, the one look: the side rail, the group tabs, the three Home pages with their dots, the
        Subjects panel and every place open without a script error, on a computer and on a phone; a subject
        shows its title alone, the tools rail on the right switches its tools, Focus next opens a
        subtopic whose tools take over the rail, the top right is empty, and Settings → Sidebar changes the rail; search opens from the round button;
        a game plays clear of the sidebar; and anyone who had picked the old Original look gets Glass. */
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
  const pn = u.pathname;
  let f = path.join(ROOT, decodeURIComponent(pn));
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
// The Orbit practice sets are no longer in the Vault; the tests still use them as its papers.
const EXAMPLES = JSON.parse(fs.readFileSync(path.join(ROOT, "vault/examples/index.json"), "utf8")).papers;
const PRACTICE_VAULT = "window.orbitPublicVault=" + JSON.stringify({ schema: 1, papers: EXAMPLES, files: Object.fromEntries(EXAMPLES.map(m => [m.file, JSON.parse(fs.readFileSync(path.join(ROOT, m.file), "utf8"))])) }) + ";";
const practiceVault = route => route.fulfill({ contentType: "text/javascript", body: PRACTICE_VAULT });
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const context = await browser.newContext({ serviceWorkers: "block", viewport: { width: 1280, height: 900 } });
await context.addInitScript(([key, s]) => { try { if (!localStorage.getItem(key)) localStorage.setItem(key, s); } catch (e) {} }, [`sb-${REF}-auth-token`, JSON.stringify(session())]);
await context.route(SB + "/**", fakeSupabase); await context.route("**/vault-public.js*", practiceVault);
await context.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
await context.routeWebSocket(/supabase\.co/, ws => ws.close());

const errors = [];
const page = await context.newPage();
page.on("pageerror", e => errors.push(String(e && e.stack || e)));

let failed = 0;
async function check(name, fn) {
  if (process.env.METHOD_ONLY && !/^(Method |Timetable |Tutor, |Glass|Installed tablet)/.test(name)) return;
  const before = errors.length;
  try { await fn(); if (errors.length > before) throw new Error("Script error:\n  " + errors.slice(before).join("\n  ")); console.log("  ✓ " + name); }
  catch (e) { failed++; console.log("  ✗ " + name + "\n    " + String(e.message || e).split("\n").join("\n    ")); }
}
const until = async (fn, what, ms = 8000) => { const end = Date.now() + ms; for (;;) { if (await fn()) return; if (Date.now() > end) throw new Error("Timed out waiting for " + what); await new Promise(r => setTimeout(r, 100)); } };
const db = (fnBody, arg) => page.evaluate(async ([src, a]) => { const db = await window.orbitStore.use("db"); const uid = (await (await window.orbitStore.use("user")).id()); return new Function("db", "uid", "arg", `return (async () => { ${src} })()`)(db, uid, a); }, [fnBody, arg]);

console.log("Orbit smoke tests");
await page.goto(SITE + "index.html");
await page.waitForFunction(() => window.orbitStore && window.TABS !== undefined || document.querySelector("#nav a"), null, { timeout: 15000 });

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
await check("Data saver loads only the open subject’s notes", async () => {
  const fresh = await context.newPage();
  // Isolate navigation from Orbit’s intentional offline prefetch after four seconds.
  await fresh.addInitScript(() => Object.defineProperty(navigator,"connection",{value:{saveData:true}}));
  fresh.on("pageerror", e => errors.push(String(e && e.stack || e)));
  await fresh.goto(SITE + "index.html#home"); await fresh.waitForTimeout(1500);
  const home = await fresh.evaluate(() => [...document.scripts].filter(s => /\/notes\//.test(s.src)).length);
  if (home) throw new Error(home + " notes files load on Home");
  await fresh.evaluate(() => { location.hash = "#biology"; });
  await fresh.waitForFunction(() => window.orbitNotes.ready("biology"), null, { timeout: 8000 });
  const st = await fresh.evaluate(() => ({ bio: [...document.scripts].some(s => /notes\/biology\.js/.test(s.src)), sp: [...document.scripts].some(s => /notes\/spanish\.js/.test(s.src)) }));
  await fresh.close();
  if (!st.bio) throw new Error("Biology's notes did not load when Biology opened");
  if (st.sp) throw new Error("Spanish notes loaded on the Biology page");
});

await page.evaluate(() => window.orbitNotes.all());
await check("every extra note (notes/*.js) belongs to a real subtopic", async () => {
  const bad = await page.evaluate(() => {
    const out = [];
    (window.ORBIT_NOTES || []).forEach(x => Object.keys(x.notes || {}).forEach(name => {
      if (!ALL_SUBS.some(s => s.topic.id === x.topic && s.name === name)) out.push(x.topic + " › " + name);
    }));
    return out;
  });
  if (bad.length) throw new Error("No such subtopic: " + bad.join("; "));
});

await check("a change saves, with a version number", async () => {
  await db(`await db.doc("data/users/" + uid + "/smoke").set({ a: 1 });`);
  const d = docs.get("smoke");
  if (!d || d.data.a !== 1 || d.version !== 1) throw new Error("Server has " + JSON.stringify(d));
});

await check("offline changes wait on the device, then save", async () => {
  offline = true;
  await db(`await db.doc("data/users/" + uid + "/smoke").set({ a: 2 });`);
  await until(() => page.evaluate(() => { const p = document.querySelector(".sync-pill"); return p && !p.hidden && /Offline/.test(p.textContent); }), "the Offline pill");
  const queued = await page.evaluate(() => window.orbitSync.state().waiting);
  if (queued !== 1) throw new Error("Expected 1 change waiting, got " + queued);
  if (docs.get("smoke").data.a !== 1) throw new Error("The server changed while offline");
  // The change survives a reload while offline
  await page.reload();
  await page.waitForFunction(() => window.orbitSync, null, { timeout: 15000 });
  await db(`return 1;`);
  await until(() => page.evaluate(() => window.orbitSync.state().waiting === 1), "the queue to load after reload");
  offline = false;
  await page.evaluate(() => window.dispatchEvent(new Event("online")));
  await until(() => docs.get("smoke").data.a === 2, "the change to reach the server");
  await until(() => page.evaluate(() => window.orbitSync.state().waiting === 0), "the queue to empty");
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

await check("a stalled save releases controls, retains newer edits and retries", async () => {
  const url = SB + "/rest/v1/rpc/doc_put";
  let release;
  const blocked = new Promise(resolve => { release = resolve; });
  const hang = async route => {
    if (route.request().postDataJSON()?.p_path !== "stalled") return route.fallback();
    await blocked;
    await route.abort().catch(() => {});
  };
  await page.route(url, hang);
  try {
    await db(`const ref = db.doc("data/users/" + uid + "/stalled");
      window.firstWrite = ref.set({ n: 1 }).then(() => window.released = true);`);
    await until(() => page.isVisible(".sync-pill[data-s=saving]"), "Saving indicator");
    await db(`db.doc("data/users/" + uid + "/stalled").set({ n: 2 }).then(() => window.secondReleased = true);`);
    await until(() => page.evaluate(() => window.released && window.secondReleased), "controls released", 11000);
    if (!await page.isVisible(".sync-pill[data-s=offline]")) throw new Error("No retry status");
    await db(`await db.doc("data/users/" + uid + "/other").set({ value: 3 });`);
  } finally {
    release();
    await page.unroute(url, hang);
  }
  await page.evaluate(() => window.orbitSync.flush());
  if (docs.get("stalled")?.data.n !== 2 || docs.get("other")?.data.value !== 3) throw new Error("Edits missing after recovery");
  await until(() => page.evaluate(() => !window.orbitSync.state().waiting), "empty queue");
});

await check("an older rejected request cannot discard a newer answer", async () => {
  const url = SB + "/rest/v1/rpc/doc_put";
  let release, started = false;
  const blocked = new Promise(resolve => { release = resolve; });
  const rejectOld = async route => {
    if (route.request().postDataJSON()?.p_data?.answer !== "old") return route.fallback();
    started = true;
    await blocked;
    return json(route, { message: "Rejected" }, 400);
  };
  await page.route(url, rejectOld);
  try {
    await db(`window.ref = db.doc("data/users/" + uid + "/answers");
      window.rejectedOld = ref.set({answer:"old"}).then(() => false, () => true);`);
    await until(() => started, "first answer to start saving");
    await page.evaluate(() => { window.latest = window.ref.set({answer:"new"}); });
    release();
    const rejected = await page.evaluate(async () => { await window.latest; return window.rejectedOld; });
    if (!rejected || docs.get("answers")?.data.answer !== "new") throw new Error("Lost the newer answer");
  } finally {
    release();
    await page.unroute(url, rejectOld);
  }
});

await check("the Vault asks the student to mark a written answer", async () => {
  await page.evaluate(() => { location.hash = "#vault/paper/orbit-bio-p1h-a/answer"; });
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
  await db(`await db.doc("data/users/" + uid + "/vault/attempts/orbit-ma-p1h-a").set(arg);`, {
    paperId: "orbit-ma-p1h-a", status: "completed", startedAt: now - 9e5, completedAt: now, total: 30, score: 3,
    result: { score: 3, total: 30, pct: 10, grade: 0 },
    history: [{ score: 20, total: 30, grade: 6, completedAt: now - 5 * 864e5 }],
    answers: { "1": { choice: ["A"], mark: { awarded: 0, max: 1, by: "rule" } }, "2": { final: "1", mark: { awarded: 3, max: 3, by: "rule" } }, "3": { final: "0", mark: { awarded: 0, max: 2, by: "rule" } } },
  });
  await page.evaluate(() => { location.hash = "#vault"; });
  // The Vault shows one subject at a time: pick Maths in the top bar
  await page.evaluate(() => { const b = document.querySelector('#view-vault [data-vsub="Maths"]'); if (b) b.click(); });
  await page.locator(".vt-redo").waitFor({ timeout: 10000 });
  const redo = await page.locator(".vt-redo").textContent();
  if (!/2 questions/.test(redo)) throw new Error("Redo says: " + redo);
  const card = await page.locator(".vt-gcard").first().textContent();
  if (!/Maths/.test(card) || !/Predicted/.test(card)) throw new Error("Grades card says: " + card);
  // Redo the two questions: get question 1 right this time and hand in
  await page.evaluate(() => { location.hash = "#vault/redo"; });
  const q1 = page.locator('[id="vt-p-orbit-ma-p1h-a--1"]');
  await q1.waitFor({ timeout: 10000 });
  if (await page.locator('[id="vt-p-orbit-ma-p1h-a--3"]').count() !== 1) throw new Error("Question 3 isn’t in the redo set");
  const right = await page.evaluate(() => window.orbitVault.loadPaper("orbit-ma-p1h-a").then(d => d.parts.find(p => p.id === "1").scheme.correct[0]));
  await q1.locator(`.vt-opt[data-opt="${right}"]`).click();
  await page.waitForTimeout(500);
  const hand = page.locator('[data-act="handin"]');
  await hand.click(); await hand.click();
  await page.waitForFunction(() => /\/review$/.test(location.hash), null, { timeout: 10000 });
  await page.locator(".vt-autorated").waitFor({ timeout: 5000 });
  const left = await page.evaluate(() => window.orbitVault.test.redoHits("all").map(h => h.pid));
  if (left.join() !== "3") throw new Error("Still to redo: " + left.join());
  const rated = await page.evaluate(() => Object.keys(syl.ratings).length);
  if (!rated) throw new Error("No ratings were set");
});

await check("the Vault: examiner reports show on the cover and under the mark scheme", async () => {
  const res = await page.evaluate(async () => {
    const d = await window.orbitVault.loadPaper("orbit-ma-p1h-a");
    return window.orbitVault.test.applyReport(d, { url: "https://example.com/report.pdf", series: "June 2026", summary: "Most students did well.", questions: { "01": "Read the options carefully.", "Q4(a)": "Expand fully.", "99": "No such question" } });
  });
  if (res.n !== 2 || res.missed.join() !== "99") throw new Error("Applied " + JSON.stringify(res));
  await page.evaluate(() => { location.hash = "#vault/paper/orbit-ma-p1h-a"; });
  await page.locator(".vt-report").first().waitFor({ timeout: 5000 });
  const txt = await page.locator(".vt-report").first().innerText();
  if (!/Most students did well/.test(txt) || !/full report/i.test(txt)) throw new Error("Report box says: " + txt);
});

await check("the Vault: a speaking test shows its cards with nothing to answer", async () => {
  await page.evaluate(() => { location.hash = "#vault/paper/orbit-sp-p2h-a/answer"; });
  await page.locator(".vt-spk-card").first().waitFor({ timeout: 5000 });
  const hash = await page.evaluate(() => location.hash);
  if (hash !== "#vault/paper/orbit-sp-p2h-a") throw new Error("The answer page wasn't sent back to the cards: " + hash);
  const n = await page.locator(".vt-spk-card").count();
  if (n !== 4) throw new Error(`Expected 4 cards, saw ${n}`);
  if (await page.locator('#view-vault .vt-part, #view-vault [data-vt="start"], #view-vault textarea').count()) throw new Error("A speaking test shows answer boxes or a Start button");
  await page.click('[data-spk-test="2"]');
  const shown = await page.locator(".vt-spk-card .vt-spk-head b").allInnerTexts();
  if (shown.join() !== "Role-play 2,Reading aloud 1,Photo card A") throw new Error("Test 2 shows " + shown.join(", "));
  await page.click('[data-spk-test="0"]');
  if (await page.locator(".vt-spk-card").count() !== 4) throw new Error("All cards didn't come back");
});

await check("Label diagrams: a diagram's labels hide behind numbers, typed answers are marked and the best score saves", async () => {
  const fair = await page.evaluate(() => { const L = window.orbitLabels; return [
    L.right("mitochondria", ["Mitochondrion"]), L.right("cell wal", ["Cell wall"]), L.right("vacuole", ["Permanent", "vacuole"]),
    L.right("outer core", ["Outer core", "liquid iron and nickel"]), L.right("acrosome", ["Acrosome (enzymes)"]), !L.right("nucleus", ["Cell membrane"]), !L.right("", ["Lens"])]; });
  if (fair.some(x => !x)) throw new Error("Marking got these wrong: " + JSON.stringify(fair));
  await page.evaluate(() => { location.hash = "#biology"; });
  await page.click('.gl-trail [data-tool="diagrams"]');
  await page.locator('#view-biology [data-lq-open="animal-cell"]').click();
  const inputs = page.locator("#view-biology .lq-list input");
  await inputs.first().waitFor({ timeout: 5000 });
  const n = await inputs.count(), marks = await page.locator("#view-biology .lq-art .lq-m").count();
  if (n !== 5 || marks !== 5) throw new Error(`Expected 5 numbered labels, saw ${n} boxes and ${marks} numbers`);
  if (await page.locator("#view-biology .lq-art text.lq-hide").count() !== 5) throw new Error("The labels aren't hidden");
  for (let i = 0; i < n; i++) await inputs.nth(i).fill("nucleus");
  await page.click('#view-biology [data-lq="check"]');
  const sc = await page.locator("#view-biology .lq-score").innerText();
  if (!/^1 out of 5/.test(sc)) throw new Error("Score: " + sc);
  await page.locator('#view-biology [data-lq="mine"]').first().click();
  await page.waitForTimeout(600);
  await page.waitForTimeout(900);
  const saved = [...docs.entries()].find(([k]) => /labels/.test(k));
  if (!saved || saved[1].data.best["animal-cell"].got !== 2) throw new Error("Not saved: " + JSON.stringify(saved && saved[1].data) + " docs: " + [...docs.keys()].join(", "));
});

await check("Psychology Named Studies: a study opens, a card flips and a 9-mark draft saves", async () => {
  await page.evaluate(() => { location.hash = "#psychology"; });
  await page.click('.gl-trail [data-tool="studies"]');
  await page.locator('[data-ns-open="asch"]').click();
  await page.locator(".ns-aprc").waitFor({ timeout: 5000 });
  await page.locator(".ns-fc").click();
  await page.locator('[data-ns="know"]').click();
  await page.locator(".ns-draft textarea").fill("Asch tested conformity.");
  await page.waitForTimeout(900);
  const saved = [...docs.entries()].find(([k]) => /psy-studies/.test(k));
  if (!saved || !saved[1].data.known["asch:0"] || !/conformity/.test(saved[1].data.drafts.asch)) throw new Error("Not saved: " + JSON.stringify(saved));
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
  await page.waitForFunction(() => window.orbitSync, null, { timeout: 15000 });
  await db(`await db.doc("data/users/" + uid + "/old").set({ a: 1 }); await db.doc("data/users/" + uid + "/old").update({ b: 2 });`);
  const now = docs.get("old") && docs.get("old").data;
  if (!now || now.a !== 1 || now.b !== 2) throw new Error("Got " + JSON.stringify(now));
  oldDatabase = false;
});

await check("the Papers tabs work", async () => {
  await page.evaluate(() => { location.hash = "#vault"; }); await page.waitForTimeout(800);
  await page.click('#view-vault .o-ptabs a[href="#past-papers"]'); await page.waitForTimeout(400);
  const pp = await page.evaluate(() => !document.getElementById("view-past-papers").hidden && document.querySelector("#view-past-papers .o-ptabs [aria-selected=true]").textContent);
  if (pp !== "Logged papers") throw new Error("The Logged papers tab didn't open");
});

await page.evaluate(() => window.orbitNotes.all());
await check("practice questions: every subtopic has some, a topic quiz runs, and quiz history can be uncounted, re-marked and deleted", async () => {
  const counts = await page.evaluate(() => SUBJECTS.map(d => ({ id: d.id, empty: d.subs.filter(s => !window.orbitPractice.fullBank(s, 1).length).map(s => s.name), n: window.orbitPractice.count(d) })));
  const empty = counts.filter(c => c.empty.length);
  if (empty.length) throw new Error("Subtopics with no practice questions: " + empty.map(c => c.id + ": " + c.empty.slice(0, 5).join(", ")).join("; "));
  const bad = await page.evaluate(() => { const out = []; SUBJECTS.forEach(d => d.subs.forEach(s => window.orbitPractice.fullBank(s, 1).forEach(q => { if (!(q.m >= 1) || !q.q || !q.ms.length) out.push(s.key + " " + q.kind); }))); return out; });
  if (bad.length) throw new Error("Questions without marks or a mark scheme: " + bad.slice(0, 5).join(", "));
  await page.evaluate(() => { location.hash = "#biology"; }); await page.waitForTimeout(700);
  await page.click('.gl-trail [data-tool="practice"]'); await page.waitForTimeout(400);
  await page.click("#view-biology [data-pq-tquiz]"); await page.waitForTimeout(300);
  await page.fill("#view-biology [data-pq-ans]", "My answer");
  await page.click("#view-biology [data-pq-show]"); await page.waitForTimeout(200);
  if (!(await page.$("#view-biology .pq-ms li"))) throw new Error("The mark scheme didn't show");
  await page.click('#view-biology [data-pq-mark="0"]'); await page.waitForTimeout(200);
  const second = await page.$eval("#view-biology .pq-bt span", s => s.textContent);
  if (!/Question 2/.test(second)) throw new Error("Marking didn't move on: " + second);
  page.once("dialog", d => d.accept());
  await page.click("#view-biology [data-pq-back]");
  await page.waitForTimeout(400);
  const redo = () => page.evaluate(() => Object.keys(window.orbitPractice.derived(SUBJECTS.find(d => d.id === "bio")).redo).length);
  const saved = await page.evaluate(() => (JSON.parse(localStorage.getItem("orbit-practice") || "{}").runs || []).length);
  if (saved !== 1) throw new Error("The quiz wasn't saved to history");
  if (!(await redo())) throw new Error("The dropped mark wasn't added to redo");
  // History: the quiz is listed; not counting it takes it out of redo; deleting removes it, and undo brings it back
  await page.click("#view-biology [data-pq-hist]"); await page.waitForTimeout(300);
  if ((await page.$$("#view-biology .pq-hrow")).length !== 1) throw new Error("Quiz history doesn't list the quiz");
  await page.click("#view-biology .pq-hrow [data-pq-count]"); await page.waitForTimeout(200);
  if (await redo()) throw new Error("A quiz that isn't counted still adds to redo");
  if (!(await page.$("#view-biology .pq-hrow.off"))) throw new Error("The quiz isn't shown as not counted");
  await page.click("#view-biology .pq-hrow [data-pq-count]"); await page.waitForTimeout(200);
  if (!(await redo())) throw new Error("Counting the quiz again didn't restore redo");
  await page.click("#view-biology .pq-hmain"); await page.waitForTimeout(200);
  await page.click("#view-biology .pq-rv summary");
  await page.selectOption("#view-biology [data-pq-remark]", { index: 0 }); await page.waitForTimeout(200);
  await page.click("#view-biology [data-pq-hback]"); await page.waitForTimeout(200);
  await page.click("#view-biology .pq-hrow [data-pq-del]"); await page.waitForTimeout(200);
  if ((await page.$$("#view-biology .pq-hrow")).length) throw new Error("Deleting didn't remove the quiz");
  await page.click("#toast-action"); await page.waitForTimeout(300);
  if ((await page.$$("#view-biology .pq-hrow")).length !== 1) throw new Error("Undo didn't bring the quiz back");
  await page.click("#view-biology [data-pq-home]");
  // Leaving the tab hides it: another tab's page shows instead
  await page.click('.gl-trail [data-tool="cards"]'); await page.waitForTimeout(300);
  const left = await page.evaluate(() => getComputedStyle(document.querySelector('#view-biology [data-pane="practice"]')).display);
  if (left !== "none") throw new Error("The Practice questions page stays on screen after choosing another tab");
});

await page.evaluate(() => window.orbitNotes.all());
await check("quiz questions are fair: four different options, the right one marked, a real question, no gaps, and at least four for every subtopic", async () => {
  const bad = await page.evaluate(() => {
    const all = buildCards(), out = [];
    let made = 0, tried = 0;
    all.filter(quizOK).forEach((c, i) => {
      if (i % 3) return; // a third of them is plenty
      tried++;
      const q = makeQuestion(c, all) || makeQuestion(c, all); if (!q) return;
      made++;
      if (q.options.length !== 4 || new Set(q.options).size !== 4) out.push("options: " + c.front);
      if (!(q.correct >= 0 && q.correct < 4)) out.push("no right answer: " + c.front);
      if (c.kind !== "mcq") out.push("not a written question: " + c.kind);
      if (!c.why) out.push("no reason given: " + c.front);
      const nums = q.options.filter(o => /^\(?HT?\)?\s*-?\d/.test(o));
      if (nums.length === 4 && new Set(q.options.map(o => /\.$/.test(o))).size > 1) out.push("numbers written differently: " + q.options.join(" | "));
      const t = quizText(c, q); if (!t.ctx || !t.ask) out.push("no context: " + c.front);
      if (!/\?(\s*\([^)]*\))?$|:$|…$/.test(q.ask)) out.push("not a question: " + q.ask);
      if (!c.subKeys.length || !c.prompt) out.push("a question with no subtopic: " + c.front);
      if (q.options.some(o => o.includes("____")) || (q.panel || "").includes("____")) out.push("a gap in a question: " + c.front);
    });
    if (made < tried * 0.97) out.push(`only ${made} of ${tried} cards made a question`);
    if (all.some(c => c.kind !== "mcq")) out.push("cards that aren't written questions are still in the deck");
    if (all.length < 4000) out.push("only " + all.length + " questions in the deck");
    const per = {}; all.forEach(c => { per[c.subKeys[0]] = (per[c.subKeys[0]] || 0) + 1; });
    ALL_SUBS.filter(s => !s.topic.def.noCards).forEach(s => { if ((per[s.key] || 0) < 4) out.push(`only ${per[s.key] || 0} flashcards: ${s.topic.def.id} · ${s.name}`); });
    return out.slice(0, 5);
  });
  if (bad.length) throw new Error(bad.join("\n"));
});

await check("Review: a question opens, a miss comes back later in the session, and Continue moves on", async () => {
  const r = await page.evaluate(async () => {
    startStudy("subject:bio", "cards", "all");
    await new Promise(r => setTimeout(r, 200));
    const q = S.qs[0], t = quizText(q.card, q);
    const ask = document.querySelector("#st-body .qz-ask").textContent;
    const n = S.qs.length, id = q.card.id;
    if (document.querySelector('.recall-answer, #st-body .opt')) throw Error("Answer visible before recall");
    document.querySelector('#st-body [data-act="reveal"]').click();
    const shown = ask.replace(/\s+/g, " ").trim() === t.ask &&
      document.querySelector('.recall-answer').textContent === q.options[q.correct];
    document.querySelector('#st-body [data-act="skip"]').click();
    const fb = !$('st-fb').hidden && isDueCard(q.card);
    const back = S.qs.length === n + 1 && S.qs.slice(1).some(x => x.card.id === id && x.again);
    document.querySelector("#st-fb [data-act='next']").click();
    const moved = S.i === 1 && document.getElementById("st-fb").hidden;
    closeStudy();
    setBox(q.card,true);
    setBox(q.card,true);
    if(boxOf(q.card)!==1 || cardDue(q.card)!==addDays(todayISO(),1)) throw Error("Early practice advanced schedule");
    return { shown, fb, back, moved, ask, main: t.ask };
  });
  if (!r.shown) throw new Error("Review shows " + r.ask + " instead of " + r.main);

  if (!r.fb) throw new Error("No feedback bar after a wrong answer");
  if (!r.back) throw new Error("A missed question doesn't come back later in the session");
  if (!r.moved) throw new Error("Continue didn't move on to the next question");
});

await page.evaluate(() => window.orbitNotes.all());
await check("a quiz runs to the end and lists the misses", async () => {
  const r = await page.evaluate(async () => {
    studyOpts.len = "10"; startStudy("subject:sp", "quiz");
    const n = S.qs.length;
    for (let i = 0; i < n; i++) { const q = S.qs[S.i]; answer(i === 0 ? -1 : q.correct); nextQ(); }
    const res = document.querySelector("#st-body .result"), misses = document.querySelectorAll("#st-body .miss").length;
    closeStudy();
    return { n, res: !!res, misses };
  });
  if (r.n !== 10) throw new Error("A 10-question quiz had " + r.n + " questions");
  if (!r.res) throw new Error("No results screen");
  if (r.misses !== 1) throw new Error("Expected 1 miss listed, saw " + r.misses);
});

await check("Krillion: every answer matches itself, one gem per prompt, and answers can be reported", async () => {
  const kp = await context.newPage();
  await kp.goto(SITE + "games/krillion.html"); await kp.waitForFunction(() => typeof krLoad === "function", null, { timeout: 10000 });
  const res = await kp.evaluate(() => {
    const db = krLoad(), bad = [];
    db.qs.filter(q => q.raw.a).forEach(q => {
      if (q.list.filter(e => e.tier === 6).length > 1) bad.push("more than one gem: " + q.p);
      q.list.forEach(e => e.names.forEach(nm => { const m = krMatch(q, nm); if (!m.ok || m.ent !== e) bad.push(q.p + " :: " + nm); }));
    });
    krStartUnlimited();
    for (let i = 0; i < 20 && KR.run; i++) { if (KR.run.phase === "q") { const q = krLoad().byId.get(KR.run.ids[KR.run.i]); krLock({ ent: q.list[0], fz: false, inp: q.list[0].name }); } else { try { krNextQ(); } catch (e) { krFinish(); } } }
    if (KR.run) krFinish();
    return { n: db.qs.length, bad: bad.slice(0, 5), nbad: bad.length, report: !!document.querySelector(".kr-rep-btn"), all: !!document.querySelector(".kr-all") };
  });
  await kp.close();
  if (res.nbad) throw new Error(res.nbad + " answers don't match: " + res.bad.join("; "));
  if (!res.report || !res.all) throw new Error("The results screen is missing See all answers or Report");
});

await check("Games: a library of square tiles, and Krillion plays between the top bar and the dock", async () => {
  await page.evaluate(() => { location.hash = "#games"; });
  await page.locator('#view-games a.gl-game[href="#games/krillion"]').waitFor({ timeout: 5000 });
  const box = await page.locator("#view-games .gl-game .gl-cover").first().boundingBox();
  if (Math.abs(box.width - box.height) > 1) throw new Error("The cover isn't square: " + box.width + "×" + box.height);
  await page.locator('#view-games a.gl-game[href="#games/krillion"]').click();
  await page.frameLocator(".gm-stage iframe").locator("#krRoot .kr-hero").waitFor({ timeout: 15000 });
  const fit = await page.evaluate(() => {
    const st = document.querySelector(".gm-stage").getBoundingClientRect(), bar = document.querySelector(".topbar").getBoundingClientRect();
    return { top: st.top, bar: bar.bottom, full: !!document.fullscreenElement, crumbs: document.querySelector(".o-crumbs").textContent.replace(/\s+/g, " ") };
  });
  if (Math.abs(fit.top - fit.bar) > 2) throw new Error(`The game starts at ${fit.top}px, not under the top bar (${fit.bar}px)`);
  if (fit.full) throw new Error("Krillion went browser full screen");
  if (!/Games.*Krillion/.test(fit.crumbs)) throw new Error("Breadcrumb reads " + fit.crumbs);
  await page.evaluate(() => { location.hash = "#games"; });
  await page.waitForFunction(() => document.querySelector(".gm-stage").hidden && !document.documentElement.classList.contains("gm-on"), null, { timeout: 5000 });
});

await check("Study log: log a session and it shows in the history", async () => {
  await page.evaluate(() => { location.hash = "#study-log"; });
  await page.locator("#f-topic").fill("Smoke test topic");
  await page.locator('#f-time [data-m="30"]').click();
  await page.locator("#log-btn").click();
  await page.locator("#log-list .entry", { hasText: "Smoke test topic" }).waitFor({ timeout: 5000 });
  const subs = await page.$$eval("#subject-tabs .stab", b => b.map(x => x.dataset.s));
  if (subs.indexOf("Geography") > subs.indexOf("Psychology") || subs.indexOf("Psychology") > subs.indexOf("Religious Studies")) throw new Error("Subjects out of order: " + subs.join(", "));
  await page.locator('#log-list .entry:has-text("Smoke test topic") .del').click({ force: true });
});

await check("Spanish speaking practice saves typed answers and offers review", async () => {
  await page.evaluate(()=>{location.hash="spanish";});
  await page.locator('.gl-trail [data-tool="speaking"]').click();
  await page.locator('#view-spanish [data-tst-practice="sp-speaking-dec-2026"]').click();
  await page.locator("#tst .tst-input").waitFor({ timeout: 5000 });
  const n = await page.evaluate(() => window.orbitTests.TESTS[0].qs.length);
  await page.locator("#tst [data-tact=save]").click();
  if (await page.locator("#tst [data-r=fb]").isVisible()) throw new Error("an empty answer was saved");
  await page.locator("#tst .tst-input").fill("Vivo en un pueblo pequeño ");
  await page.locator('#tst [data-key="á"]').click();
  await page.locator("#tst [data-tact=save]").click();
  await page.locator("#tst .tst-fb .fb-next").waitFor({ timeout: 3000 });
  await page.locator("#tst .tst-fb .fb-next").click();
  if (!(await page.locator("#tst .qz-ctx").textContent()).includes(`Question 2 of ${n}`)) throw new Error("Continue didn't move on");
  for (let i = 1; i < n; i++) await page.locator("#tst [data-tact=skip]").click();
  await page.locator("#tst .tst-sum").waitFor({ timeout: 3000 });
  const sum = await page.locator("#tst .tst-sum").textContent();
  if (!sum.includes("Vivo en un pueblo pequeño á") || !sum.includes(`1/${n}`)) throw new Error("the summary doesn't show the answer");
  await page.keyboard.press("Escape");
  await page.locator('#view-spanish [data-tst-review]').click();
  await page.locator("#tst .tst-sum").waitFor({ timeout:3000 });
  await page.keyboard.press("Escape");
});

await check("Practicals lab: every practical opens, a run is saved as done, and a science tab can clear the tick", async () => {
  await page.evaluate(() => { location.hash = "#practicals"; });
  await page.locator('#view-practicals [data-lab="p-spring"]').click();
  const frame = page.frameLocator(".gm-full iframe");
  await frame.locator("#tabs").waitFor({ timeout: 15000 });
  const fr = page.frames().find(f => /labs\/practicals\.html/.test(f.url()));
  const bad = await fr.evaluate(async () => {
    const errs = []; addEventListener("error", e => errs.push(e.message));
    for (const d of window.LAB.ALL) {
      location.hash = d.id; await new Promise(r => setTimeout(r, 120));
      document.querySelector('#tabs [data-tab="do"]').click(); document.querySelector('#tabs [data-tab="exam"]').click();
      if (/went wrong/.test(document.getElementById("hud").textContent)) errs.push(d.id + " didn't set up");
      if (!d.qs.length || !d.method.length) errs.push(d.id + " has no questions or method");
    }
    location.hash = "p-spring"; await new Promise(r => setTimeout(r, 150));
    return errs;
  });
  if (bad.length) throw new Error(bad.join("; "));
  await frame.locator('#tabs [data-tab="do"]').click();
  await frame.locator("#ff").click();
  await frame.locator("#all").click();
  await frame.locator("#run", { hasText: "All done" }).waitFor({ timeout: 60000 });
  if (await frame.locator("#table td").count() < 7) throw new Error("The results table didn't fill");
  if (!(await frame.locator("#graph canvas").count())) throw new Error("No graph");
  await until(async () => (await db(`const s = await db.doc("data/users/" + uid + "/practicals").get(); return s.exists && s.data().done;`) || {})["p-spring"], "the practical to be saved as done", 10000);
  await page.locator(".gm-full [data-lexit]").click();
  await page.locator('#view-practicals .lab-card.done [data-lab="p-spring"]').waitFor({ timeout: 5000 });
  // the Practicals lab tab on Physics shows the tick, and ↺ clears it
  await page.evaluate(() => { location.hash = "#physics"; });
  await page.click('.gl-trail [data-tool="lab"]');
  await page.locator('#view-physics .lab-card.done [data-lab="p-spring"]').waitFor({ timeout: 5000 });
  await page.click('#view-physics [data-labclear="p-spring"]');
  await until(async () => !(await db(`const s = await db.doc("data/users/" + uid + "/practicals").get(); return s.exists && s.data().done;`) || {})["p-spring"], "the tick to be cleared", 10000);
  if (await page.locator('#view-physics .lab-card.done').count()) throw new Error("The tick is still showing after clearing it");
});
await check("the Vault has no paper maker or Checking message", async () => {
  await page.evaluate(() => { location.hash = "#vault"; });
  await page.locator('#view-vault [data-vsub="Maths"]').first().waitFor({ state: "attached", timeout: 10000 });
  await page.evaluate(() => document.querySelector('#view-vault [data-vsub="Maths"]').click());
  if (await page.locator("#view-vault .vt-gen, #view-vault [data-mx]").count()) throw new Error("The paper maker is still in the Vault");
  if (/Checking for/.test(await page.locator("#view-vault").innerText())) throw new Error("Checking message still shows");
});

await check("Maths practice questions: type or write, and a mark scheme", async () => {
  await page.evaluate(() => { location.hash = "#maths"; });
  await page.waitForTimeout(400);
  await page.evaluate(() => document.querySelector('#view-maths .seg [data-seg="practice"]').click());
  if (await page.locator('#view-maths .seg [data-seg="papers"]').count()) throw new Error("The paper maker is still on the Maths page");
  await page.locator('#view-maths [data-mx="daily"]').click();
  const q = page.locator("#view-maths .mx-run .mxq").first();
  await q.locator("textarea").fill("2x = 6");
  await q.locator('[data-mx="amode"][data-v="ink"]').click();
  await q.locator(".vt-ink-pad canvas").first().waitFor({ timeout: 5000 });
  await q.locator('[data-mx="amode"][data-v="type"]').click();
  if (await q.locator("textarea").inputValue() !== "2x = 6") throw new Error("Typed working was lost");
  await q.locator('[data-mx="toggle"]').click();
  const sol = await q.locator(".mx-sol").innerText();
  if (!/Mark scheme/i.test(sol)) throw new Error("Shows: " + sol);
});

await check("the Guide: tabs, a page per subject, tutor prompts and buttons into the app", async () => {
  await page.evaluate(() => { location.hash = "#guide"; });
  await page.evaluate(() => document.querySelector('#gd-seg [data-gdtab="tutors"]').click());
  if (await page.locator("#view-guide .gx-tutors, #view-guide a[href*='claude.ai']").count()) throw new Error("Tutor links should be gone");
  if (!await page.locator("#view-guide .gx-prompt").count()) throw new Error("No tutor prompts");
  await page.evaluate(() => document.querySelector('#gd-seg [data-gdtab="subjects"]').click());
  if (await page.locator("#view-guide .gx-subs [data-sub]").count() !== 10) throw new Error("Not 10 subjects");
  await page.locator('#view-guide .gx-subs [data-sub="chem"]').click();
  await page.waitForFunction(() => document.querySelector('#view-guide .gx-subject[data-subject="chem"]'), null, { timeout: 5000 });
  if (await page.locator("#view-guide .gx-exams li").count() !== 2) throw new Error("Chemistry should list 2 papers");
  if (await page.locator("#view-guide .gx-prompt").count() !== 3) throw new Error("Chemistry should have 3 tutor prompts");
  await page.locator('#view-guide [data-go="seg:blurt"]').click();
  await page.waitForFunction(() => location.hash === "#chemistry" && document.querySelector('#view-chemistry .seg [data-seg="blurt"]').getAttribute("aria-selected") === "true", null, { timeout: 5000 });
});

await check("old Equation drill and Exam mixer data is cleared from this device and the account", async () => {
  ["eqdrill", "mixer"].forEach(n => docs.set(n, { data: { old: true }, version: 1 }));
  await page.evaluate(() => {
    localStorage.removeItem("orbit-cleared-drill-mixer");
    ["orbit-eqdrill", "orbit-mixer", "orbit-drill-ui", "orbit-mixer-ui"].forEach(k => localStorage.setItem(k, "{}"));
  });
  await page.reload();
  await page.waitForFunction(() => localStorage.getItem("orbit-cleared-drill-mixer") === "1", null, { timeout: 15000 });
  const left = await page.evaluate(() => ["orbit-eqdrill", "orbit-mixer", "orbit-drill-ui", "orbit-mixer-ui"].filter(k => localStorage.getItem(k) !== null));
  if (left.length) throw new Error("Still on this device: " + left.join(", "));
  for (let i = 0; i < 50 && ["eqdrill", "mixer"].some(n => docs.has(n)); i++) await page.waitForTimeout(200);
  const still = ["eqdrill", "mixer"].filter(n => docs.has(n));
  if (still.length) throw new Error("Still in the account: " + still.join(", "));
});

await check("on a phone, every tab opens without a script error", async () => {
  const phone = await browser.newContext({ ...devices["iPhone 13"], serviceWorkers: "block" });
  await phone.addInitScript(([key, s]) => { try { if (!localStorage.getItem(key)) localStorage.setItem(key, s); } catch (e) {} }, [`sb-${REF}-auth-token`, JSON.stringify(session())]);
  await phone.route(SB + "/**", fakeSupabase); await phone.route("**/vault-public.js*", practiceVault);
  await phone.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  await phone.routeWebSocket(/supabase\.co/, ws => ws.close());
  const pg = await phone.newPage();
  pg.on("pageerror", e => errors.push(String(e && e.stack || e)));
  await pg.goto(SITE + "index.html");
  await pg.waitForFunction(() => document.documentElement.dataset.device === "phone" && document.querySelector(".gl-rail"), null, { timeout: 15000 });
  const tabs = await pg.$$eval("#nav a[data-tab]", as => as.map(a => a.dataset.tab));
  for (const id of tabs) {
    await pg.evaluate(id => { location.hash = "#" + id; }, id);
    await pg.waitForFunction(id => { const v = document.getElementById("view-" + id); return v && !v.hidden; }, id, { timeout: 5000 });
    await pg.waitForTimeout(100);
  }
  await phone.close();
});

async function glassContext(opts, prefs, beforeLoad) {
  const ctx = await browser.newContext({ serviceWorkers: "block", ...opts });
  if (prefs) await ctx.addInitScript(p => { if (!sessionStorage.getItem("seeded")) { sessionStorage.setItem("seeded", "1"); localStorage.setItem("orbit-prefs", p); } }, JSON.stringify(prefs));
  await ctx.addInitScript(([key, s]) => { try { if (!localStorage.getItem(key)) localStorage.setItem(key, s); } catch (e) {} }, [`sb-${REF}-auth-token`, JSON.stringify(session())]);
  await ctx.route(SB + "/**", fakeSupabase); await ctx.route("**/vault-public.js*", practiceVault);
  await ctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  await ctx.routeWebSocket(/supabase\.co/, ws => ws.close());
  const pg = await ctx.newPage();
  pg.on("pageerror", e => errors.push(String(e && e.stack || e)));
  if(beforeLoad) await beforeLoad(pg);
  await pg.goto(SITE + "index.html");
  await pg.waitForFunction(() => document.documentElement.dataset.ui === "glass" && document.querySelector(".gl-rail") && document.querySelector(".gl-pager"), null, { timeout: 15000 });
  return { ctx, pg };
}
async function glassTour(pg) {
  // Home: five pages, the dots move between them and the solar system is on the first
  if (await pg.$$eval(".gl-page", x => x.length) !== 5) throw new Error("Home should have five pages");
  if (!await pg.$(".gl-p1 #today")) throw new Error("The solar system is not on the first Home page");
  for (const i of [4, 3, 2, 1, 0]) {
    await pg.click(`.gl-dots [data-page="${i}"]`);
    await until(() => pg.evaluate(i => document.querySelector(`.gl-dots [data-page="${i}"]`).getAttribute("aria-selected") === "true" && !document.querySelectorAll(".gl-page")[i].inert, i), "Home page " + (i + 1));
  }
  // Every place on the rail, and every tab inside it
  const places = await pg.$$eval(".gl-rail a[data-place]:not([hidden])", as => as.map(a => a.dataset.place));
  if (places.length < 4) throw new Error("Only " + places.length + " places on the rail");
  for (const id of places) {
    const link = pg.locator(`.gl-rail a[data-place="${id}"]`);
    if (await link.isVisible()) await link.click();
    else {
      await pg.click(".gl-rail .gl-more");
      await pg.click(`#gl-morepop [data-more="${id}"]`);
    }
    await until(() => pg.evaluate(id => document.querySelector(`.gl-rail a[data-place="${id}"]`).getAttribute("aria-current") === "page", id), "the " + id + " place");
    for (const view of await pg.$$eval(".gl-tabs:not([hidden]) a[href^='#']", as => as.map(a => a.getAttribute("href").slice(1)))) {
      await pg.click(`.gl-tabs a[href="#${view}"]`);
      await pg.waitForFunction(v => { const el = document.getElementById("view-" + v); return el && !el.hidden; }, view, { timeout: 5000 });
    }
  }
  // The Subjects panel lists every subject and opens one
  await pg.click('.gl-rail [data-place="subjects"]');
  await until(() => pg.evaluate(() => !document.getElementById("gl-subjects").hidden), "the Subjects panel");
  const subs = await pg.$$eval("#gl-subjects a[href^='#']", as => as.map(a => a.getAttribute("href").slice(1)));
  const first = subs.find(h => h !== "guide" && h !== "games") || subs[0];
  if (subs.length < 5) throw new Error("The Subjects panel lists only " + subs.length + " links");
  await pg.click(`#gl-subjects a[href="#${first}"]`);
  await pg.waitForFunction(v => !document.getElementById("view-" + v).hidden && document.getElementById("gl-subjects").hidden, first, { timeout: 5000 });
  // The subject's page: the title alone on every tab, and Focus next opens a subtopic
  const head = await pg.evaluate(v => { const h = document.querySelector(`#view-${v} .o-shead`); const vis = el => !!(el && el.offsetParent); return { title: vis(h && h.querySelector(".page-title")), extra: [".eyebrow", ".o-sactions"].some(q => vis(h && h.querySelector(q))) }; }, first);
  if (!head.title || head.extra) throw new Error("The subject heading should show the title alone");
  // Nothing sits in the top right but a running timer
  if (await pg.evaluate(() => [...document.querySelectorAll(".topbar > .dock > :not(#ft-pill)")].some(e => e.offsetParent))) throw new Error("The top-right capsule still shows");
  // The tools rail on the right (a round button that opens it on a phone) switches the subject's tools; no tabs along the top
  if (await pg.evaluate(v => !!document.querySelector(`#view-${v} .s-main > .seg`)?.offsetParent, first)) throw new Error("The subject's top tabs still show");
  for (const tool of ["practice", "topics"]) {
    if (await pg.isVisible(".gl-tfab")) await pg.click(".gl-tfab");
    await pg.click(`.gl-trail [data-tool="${tool}"]`);
    await until(() => pg.evaluate(([v, t]) => document.querySelector(`#view-${v} .seg [data-seg="${t}"]`).getAttribute("aria-selected") === "true" && document.querySelector(`.gl-trail [data-tool="${t}"]`).hasAttribute("aria-current"), [first, tool]), "the " + tool + " tool");
  }
  if (await pg.$(`#view-${first} .gl-sfocus:not([hidden]) button`)) {
    await pg.click(`#view-${first} .gl-sfocus button`);
    await until(() => pg.evaluate(v => { const d = document.querySelector(`#view-${v} .s-detail`); return d && !d.hidden && d.textContent.trim().length > 0; }, first), "Focus next to open a subtopic");
    // With a subtopic open, the right-hand rail holds its tools: Notes, Flashcards, Quiz and the rest
    await until(() => pg.evaluate(() => document.querySelector(".gl-trail [data-sd]")?.getAttribute("aria-label") === "Notes"), "the subtopic's tools on the rail");
    const sw = await pg.$$eval(".gl-trail [data-sd]", bs => bs.map(b => b.getAttribute("aria-label")));
    if (sw.length < 3 || !sw.includes("Flashcards")) throw new Error("The subtopic tools show: " + sw.join(", "));
  }
  // Keep the game above the bottom navigation at both sizes
  await pg.evaluate(() => { location.hash = "#games/krillion"; });
  await pg.waitForFunction(() => { const st = document.querySelector(".gm-stage"); return st && !st.hidden; }, null, { timeout: 10000 });
  const clash = await pg.evaluate(() => { const a = document.querySelector(".gm-stage").getBoundingClientRect(), b = document.querySelector(".gl-rail").getBoundingClientRect(); return a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom; });
  if (clash) throw new Error("Navigation overlaps the game");
  await pg.evaluate(() => { location.hash = "#games"; });
  await pg.waitForFunction(() => document.querySelector(".gm-stage").hidden, null, { timeout: 5000 });
  // Search is a round button above the rail on a computer
  if ((pg.viewportSize() || {}).width >= 900) {
    await pg.click(".gl-search");
    await until(() => pg.evaluate(() => document.activeElement && document.activeElement.matches("input")), "the search box");
    await pg.keyboard.press("Escape");
  }
}
await check("Glass: the rail, group tabs, Home pages, Subjects panel and every place open, and Settings → Sidebar changes the rail", async () => {
  const { ctx, pg } = await glassContext({ viewport: { width: 1280, height: 900 } });
  await glassTour(pg);
  // No element id is used twice (Glass adds its own)
  const dup = await pg.evaluate(() => { const seen = new Set(), d = []; document.querySelectorAll("[id]").forEach(e => { if (seen.has(e.id)) d.push(e.id); seen.add(e.id); }); return d; });
  if (dup.length) throw new Error("Duplicate ids: " + dup.join(", "));
  await pg.evaluate(() => { location.hash = "#settings"; });
  await pg.waitForSelector("#pp-sec-rail", { timeout: 5000 });
  if (await pg.$('[data-pref="ui"]')) throw new Error("Settings still offers the old Look choice");
  if (await pg.$('[data-place="social"], [data-rc="social"], #view-social')) throw new Error("Social still present");
  await pg.click('#pp-sec-rail [data-rc="plan"] [data-rc-move="1"]');
  await pg.click('#pp-sec-rail [data-rc="guide"] .gl-rc-sw');
  const railNow = await pg.$$eval(".gl-rail > [data-place]:not([hidden])", as => as.map(a => a.dataset.place).join(","));
  if (railNow !== "home,subjects,exams,progress,plan,guide") throw new Error("The sidebar after changes: " + railNow);
  // No limit: everything can go on
  for (let b; (b = await pg.$('#pp-sec-rail .gl-rc-sw[aria-checked="false"]'));) await b.click();
  const railAll = await pg.$$eval(".gl-rail > [data-place]:not([hidden])", as => as.length);
  if (railAll !== await pg.$$eval(".gl-rail > [data-place]", as => as.length)) throw new Error("Not everything could go on the sidebar: " + railAll);
  await pg.click("#pp-sec-rail [data-rc-reset]");
  const railBack = await pg.$$eval(".gl-rail > [data-place]:not([hidden])", as => as.map(a => a.dataset.place).join(","));
  if (railBack !== "home,subjects,exams,plan,progress") throw new Error("The sidebar after reset: " + railBack);
  await ctx.close();
});
await check("someone who had chosen the old Original look gets Glass, and the old settings are tidied away", async () => {
  const { ctx, pg } = await glassContext({ viewport: { width: 1280, height: 900 } }, { ui: "original", dockshow: "tap", docknames: "below", dockv: 2, size: "l" });
  await pg.waitForSelector(".gl-rail", { timeout: 10000 });
  const st = await pg.evaluate(() => ({ ui: document.documentElement.dataset.ui, saved: JSON.parse(localStorage.getItem("orbit-prefs") || "{}") }));
  if (st.ui !== "glass") throw new Error("The page opened as " + st.ui);
  if (["ui", "dockshow", "docknames", "dockv"].some(k => k in st.saved)) throw new Error("Old settings are still saved: " + JSON.stringify(st.saved));
  if (st.saved.size !== "l") throw new Error("Other settings were lost: " + JSON.stringify(st.saved));
  await ctx.close();
});
await check("Glass on a phone: the bottom bar, Home pages and every place open", async () => {
  const { ctx, pg } = await glassContext({ ...devices["iPhone 13"] });
  await glassTour(pg);
  await ctx.close();
});

import { studioTour } from "./studio.mjs";
await check("Tutor, Sessions, Today widgets, timed hand-in, bookmarks and full notes", async () => {
  const {ctx,pg}=await glassContext({viewport:{width:1280,height:900}});
  try { await studioTour(pg); } finally { await ctx.close(); }
});
import { coachTour } from "./coach.mjs";
await check("Study log, Vault, settings and subject controls fit narrow screens", async()=>{
  const {ctx,pg}=await glassContext({viewport:{width:375,height:812}});
  pg.setDefaultTimeout(8000);
  try {
    for(const width of [320,375,768,1024]){
      await pg.setViewportSize({width,height:812});
      for(const [id,selector] of [
        ["study-log",".sl-field input, .sl-field select, .sl-save"],
        ["vault","[data-vsub], .vt-open"],
        ["settings",".acct-who, .gl-rc-t"],
        ["biology",".gl-sf-row b"]
      ]){
        await pg.evaluate(v=>location.hash=v,id);
        const view=pg.locator("#view-"+id+":visible");
        await view.locator(selector).first().waitFor();
        const clipped=await view.locator(selector).evaluateAll(nodes=>nodes.filter(el=>{
          const r=el.getBoundingClientRect();
          return r.width && (r.left < -1 || r.right>innerWidth+1 ||
            (el.matches("b,[data-vsub],.acct-who,.gl-rc-t") && el.scrollWidth>el.clientWidth+1));
        }).map(el=>el.className||el.id));
        if(clipped.length)throw Error(id+" at "+width+"px clips "+clipped.join(", "));
        if(width<900 && id==="study-log"){
          const bar=await pg.locator(".gl-tabs").boundingBox();
          const title=await view.locator("h1").boundingBox();
          if(bar.y+bar.height>title.y)throw Error("Tabs cover the study log");
        }
      }
    }
  } finally {await ctx.close();}
});
await check("Topic reader covers the syllabus, with mobile tabs and Spanish recall", async()=>{
  const {ctx,pg}=await glassContext({viewport:{width:390,height:844}});
  pg.setDefaultTimeout(8000);
  try {
    await pg.evaluate(async()=>{
      await allNotes();
      const block=document.createElement("div");
      for(const d of SUBJECTS) for(const s of d.subs){
        const note=(d.mxn||NOTES)[s.topic.id][s.name];
        block.innerHTML=d.detailBody?d.detailBody(s):notesHTML(s);
        if(!block.querySelector(".note-sum"))throw Error("No summary for "+s.key);
        for(const [,id] of note.figs||[]){
          if(window.NOTE_FIGS[id]&&!block.querySelector('[data-fig="'+id+'"]'))throw Error("Missing "+id+" in "+s.key);
        }
      }
      goToSub(ALL_SUBS.find(s=>s.name==="Animal and plant cells").key);
    });
    await pg.waitForSelector('[data-fig="animal-cell"]');
    // The subject tools mount separately from the note and its diagrams.
    await pg.waitForSelector('.gl-trail [data-sd="notes"]:visible');
    await pg.waitForSelector('.sub-detail:visible h1:visible');
    const tabs=await pg.locator(".gl-trail").boundingBox();
    const title=await pg.locator(".sub-detail:visible h1").boundingBox();
    if(tabs.y+tabs.height>title.y)throw Error("Reading tabs obscure the topic");
    for(const width of [320,390,768]){
      await pg.setViewportSize({width,height:844});
      await pg.click(".reading-more");
      const sizes=await pg.locator("#reading-menu > *").evaluateAll(items=>items.map(x=>x.getBoundingClientRect().height));
      if(sizes.length!==3 || sizes.some(n=>n<40))throw Error("Small study menu targets at "+width);
      if(await pg.locator(".gl-trail").evaluate(el=>el.scrollWidth>el.clientWidth+1))throw Error("Tabs overflow at "+width);
      await pg.keyboard.press("Escape");
    }
    await pg.click(".reading-more");
    await pg.click('#reading-menu [aria-label="Blurt"]');
    await pg.waitForSelector(".bl-detail:visible");
    await pg.click('.gl-trail [data-sd="notes"]');
    await pg.waitForSelector('[data-fig="animal-cell"]:visible');
    await pg.click(".reading-actions [data-back]:visible");
    await pg.waitForSelector(".gl-rail:visible");
    await pg.setViewportSize({width:1280,height:900});
    await pg.evaluate(()=>goToSub(ALL_SUBS.find(s=>s.name==="Home and town").key));
    await pg.click('[data-words="hide"]');
    await pg.locator("[data-word]").first().click();
    if(await pg.locator('[data-word][aria-expanded=true]').count()!==1)throw Error("Single translation reveal failed");
    await pg.click('[data-words="show"]');
    if(await pg.locator('[data-word][aria-expanded=false]').count())throw Error("Reveal all failed");
    await pg.click(".reading-actions [data-tutor]:visible");
    await pg.waitForSelector("#topic-tutor textarea");
    await pg.click("#topic-tutor [data-do=close]");
  } finally {await ctx.close();}
});
await check("Installed tablet header clears the status area and page content", async () => {
  const {ctx,pg}=await glassContext({viewport:{width:1194,height:834}});
  try {
    // Simulate the inset reserved by standalone WebKit, including the blur.
    await pg.addStyleTag({content:":root { --o-safe-top:64px!important; padding-top:64px!important }"});
    for(const width of [1194,834]){
      await pg.setViewportSize({width,height:width===834?1194:834});
      const logo=await pg.locator(".gl-brand").boundingBox();
      const heading=await pg.locator(".gl-p2 .gl-head").boundingBox();
      if(logo.y<64 || heading.y<logo.y+logo.height+16) throw Error("Header collision at "+width);
      if((await pg.locator(".gl-search").boundingBox()).y<64) throw Error("Search under status area");
    }
    await pg.setViewportSize({width:1024,height:768});
    await pg.evaluate(()=>location.hash="biology");
    for(const selector of [".gl-rail",".gl-tools"]){
      await pg.waitForSelector(selector);
      if((await pg.locator(selector).boundingBox()).y<64) throw Error(selector+" under status area");
    }
    await pg.evaluate(()=>location.hash="plan");
    await pg.waitForSelector(".gl-tabs");
    const tabs=await pg.locator(".gl-tabs").boundingBox();
    const logo=await pg.locator(".gl-brand").boundingBox();
    if(tabs.y<64 || tabs.x<logo.x+logo.width+16) throw Error("Tabs overlap header");
  } finally { await ctx.close(); }
});

await check("Revision shortcuts and persistent logo setting", async()=>{
  const {ctx,pg}=await glassContext({viewport:{width:1280,height:850}});
  pg.setDefaultTimeout(6000);
  try {
    await pg.click(".extra-day > summary");
    await pg.waitForSelector('#gl-focus [data-g-cards]');
    await pg.waitForSelector('#gl-focus a[href="#practice"]');
    await pg.evaluate(()=>location.hash="settings");
    await pg.click('[data-pref="logo"][data-val="off"]');
    await pg.waitForSelector(".gl-brand",{state:"hidden"});
    await pg.reload();
    await pg.waitForSelector('html[data-logo="off"]');
    await pg.click('[data-pref="logo"][data-val="on"]');
    await pg.waitForSelector(".gl-brand");
  } finally {await ctx.close();}
});

await check("Dashboard, subject tools, pins and flashcard search", async()=>{
  const {ctx,pg}=await glassContext({viewport:{width:1440,height:900}});
  pg.setDefaultTimeout(12000);
  try {
    await pg.waitForSelector("#horizon .activity i");
    await pg.click(".extra-day > summary");
    await pg.waitForSelector("#gl-focus .weekly-details summary");
    for(const width of [1440,390,1280]){
      await pg.setViewportSize({width,height:850});
      const overflow=await pg.locator(".gl-p2").evaluate(x=>x.scrollWidth-x.clientWidth);
      if(overflow>1)throw Error("Home overflows by "+overflow);
    }
    await pg.click(".desk-edit summary");
    await pg.selectOption('[aria-label="Position of Quick access"]',"0");
    await pg.waitForSelector('.desk-centre .desk-box:has-text("Quick access")');
    await pg.click(".desk-edit summary");
    await pg.click(".weekly-details summary");
    await pg.click('[data-desk-goal="60"]');
    await pg.waitForFunction(()=>settings.goalMins===660);
    await pg.click(".desk-collapse");
    if(await pg.isVisible(".gl-rail"))throw Error("Sidebar stayed open");
    await pg.click(".desk-collapse");
    await pg.evaluate(()=>location.hash=SUBJECTS.find(d=>d.id==="bio").view);
    await pg.click('.subject-view:visible [data-save-topic="fav:bio"]');
    await pg.click('.subject-view:visible .subject-progress > summary');
    await pg.click('.subject-view:visible .desk-box summary');
    await pg.locator('.subject-view:visible [data-note-key]').first().click();
    await pg.click('.sub-detail:visible [data-save-topic]');
    await pg.evaluate(()=>location.hash="home");
    await pg.waitForSelector("#gl-focus .desk-box a.chip");
    await pg.click("[data-open-coach]");
    await pg.click("#coach [data-dashboard]");
    await pg.waitForSelector("#gl-focus .weekly-details summary");
    await pg.keyboard.press("Control+k");
    await pg.fill("#nav-q","Biology flashcards");
    await pg.waitForSelector(".sr-kind:text-is('Deck')");
    await pg.click(".o-spot-scrim",{position:{x:10,y:10}});
    const decks=await pg.evaluate(()=>runSearch("Biology flashcards").filter(x=>x.deck).length);
    if(!decks)throw Error("No decks found");
    await pg.evaluate(()=>location.hash="settings");
    await pg.click('[data-pref=sky][data-val=auto]');
    await pg.emulateMedia({colorScheme:"dark"});
    await pg.waitForFunction(()=>document.documentElement.dataset.sky==="Midnight");
    await pg.emulateMedia({colorScheme:"light"});
    await pg.waitForFunction(()=>document.documentElement.dataset.sky==="Day");
  } finally {await ctx.close();}
});
await check("Method starts a planned topic immediately and keeps the Orbit study log in sync", async()=>{
  const before=structuredClone(docs);
  const {ctx,pg}=await glassContext({viewport:{width:390,height:844}});
  pg.setDefaultTimeout(10000);
  try {
    await pg.clock.setFixedTime(new Date("2027-01-11T12:00:00"));
    await pg.evaluate(()=>location.hash="#plan");
    await pg.waitForSelector("#view-plan [data-wz],.rp-today");
    if(await pg.locator("#view-plan [data-wz]").count()) {
      for(const sel of ['[data-wz="1"]','[data-wz="2"]','[data-saveset]'])await pg.click("#view-plan "+sel);
    }
    await pg.click(".mt-menu summary");
    await pg.waitForSelector(".mt-menu [data-edit]");
    await pg.keyboard.press("Escape");
    await pg.click(".mt-strip button:nth-child(2)");
    if(await pg.innerText(".mt-summary h2")!=="Tomorrow")throw Error("Agenda did not switch days");
    await pg.click(".mt-strip button:first-child");
    await pg.click(".mt-steps summary");
    await pg.waitForSelector(".mt-steps li");
    if(await pg.locator(".rp-today .mt-slot").count()!==2)throw Error("Duplicate agenda entry");
    const start=pg.locator(".rp-today [data-start]").first();
    const id=await start.getAttribute("data-start");
    await start.click();
    await pg.waitForSelector("#rs-pause");
    await pg.clock.setFixedTime(new Date("2027-01-11T12:02:00"));
    await pg.click("#rs-pause");
    await pg.click("[data-run=next]");
    await pg.click("[data-run=next]");
    const prompt=await pg.innerText("#session-root article > div");
    await pg.fill("#session-root textarea","My example answer");
    await pg.reload();
    await pg.waitForSelector("#rs-pause");
    if(await pg.innerText("#session-root article > div")!==prompt) throw Error("Question changed on refresh");
    if(await pg.inputValue("#session-root textarea")!=="My example answer")throw Error("Lost the draft");
    await pg.click("#rs-pause");
    await pg.click("[data-run=next]");
    if(!(await pg.innerText("#session-root article")).includes("My example answer"))throw Error("No marking review");
    await pg.click("[data-run=next]");
    await pg.click("[data-run=amber]");
    await pg.click("[data-run=next]");
    await pg.waitForSelector("[data-run=new]");
    await pg.waitForFunction(id=>store.sessions.some(s=>s.planId===id && s.minutes===2 && s.rag==="amber"),id);
    await pg.click('#session-root [href="#plan"]');
    await pg.waitForSelector('[data-tick="'+id+'"][aria-pressed=true]');
    await pg.reload();
    await pg.waitForFunction(id=>!orbitUpcoming().some(x=>x.id===id) && store.sessions.filter(s=>s.planId===id).length===1,id);
  }finally{
    await ctx.close();
    docs.clear();
    for(const [path,row] of before)docs.set(path,row);
  }
});
await check("Timetable shows today's workload and returns from later weeks", async () => {
  const {ctx,pg}=await glassContext({viewport:{width:1440,height:900}});
  try {
    await pg.clock.setFixedTime(new Date("2027-01-11T12:00:00"));
    await pg.evaluate(()=>location.hash="#plan");
    for (const selector of ['[data-wz="1"]','[data-wz="2"]','[data-saveset]']) await pg.click("#view-plan "+selector);
    const heading = pg.locator(".mt-summary");
    if (!/min left/.test(await heading.innerText())) throw Error("Missing remaining minutes");
    await pg.click('[data-scale="week"]');
    await pg.click('.rp-week [data-week="1"]');
    await pg.locator(".rp-week").getByRole("button",{name:"Today",exact:true}).first().click();
    if (!(await pg.locator(".rp-week h2").innerText()).includes("Next 7 days")) throw Error("Week did not reset");
    for(const width of [1440,390]) {
      await pg.setViewportSize({width,height:900});
      const dims = await pg.locator(".rp-board").evaluate(el=>[getComputedStyle(el.querySelector(".rp-drow")).display,el.scrollWidth,el.clientWidth]);
      if ((dims[0]==="grid") !== (width===1440) || dims[1]>dims[2]+1) throw Error("Unexpected layout at "+width+"px "+dims);
    }
    await pg.setViewportSize({width:1440,height:900});
    await pg.click("[data-columns]");
    await pg.waitForSelector(".rp-columns .rp-week");
    await pg.click("[data-columns]");
    const slot=pg.locator(".rp-week [draggable=true]").first();
    const id=await slot.getAttribute("data-drag-id");
    await slot.dragTo(pg.locator(".rp-drow").nth(1).locator(".rp-dwhen"));
    const moved="2027-01-12"+id.slice(10);
    await pg.click('[data-adjust="'+moved+'"]');
    await pg.fill('.desk-dialog [name=start]',"13:00");
    await pg.fill('.desk-dialog [name=minutes]',"35");
    await pg.click(".desk-dialog .primary");
    await pg.waitForSelector(".desk-dialog",{state:"detached"});
    await pg.waitForFunction(id=>orbitUpcoming().some(x=>x.id===id && x.at===780 && x.min===35),moved);
    await pg.reload();
    await pg.click('[data-scale="month"]');
    await pg.click('[data-open-day="2027-01-12"]');
    await pg.waitForSelector('[data-adjust="'+moved+'"]');
    if(!await pg.evaluate(()=>orbitPlanICS().includes("DTEND:20270112T133500")))throw Error("Edited slot missing in export");
  } finally { await ctx.close(); }
});
await check("Revision Mode offers choices, marks, resumes, finishes and restores Home", async () => {
  const {ctx,pg}=await glassContext({viewport:{width:390,height:844}});
  try { await coachTour(pg); } finally { await ctx.close(); }
});
await check("Official AQA papers work without private papers or a Tests tab",async()=>{
  const {ctx,pg}=await glassContext({viewport:{width:390,height:844}},null,async pg=>{
    await pg.route("**/vault-public.js*",route=>route.abort());
    await pg.route("**/vault/index.json",route=>json(route,{papers:[]}));
    await pg.route(SB+"/rest/v1/vault_papers**",route=>json(route,{message:"No access"},403));
  });
  pg.setDefaultTimeout(7000);
  try {
    await pg.evaluate(()=>location.hash="tests");
    await pg.click(".vt-pdf > summary");
    await pg.waitForSelector(".aqa-list a");
    if(await pg.locator('[href="#tests"],[data-place="tests"],#view-tests').count())throw Error("Tests still in navigation");
    const tabs=await pg.locator(".gl-tabs a").allTextContents();
    if(tabs.join(",")!=="Practice,Past papers")throw Error(tabs.join(","));
    for(const name of await pg.evaluate(()=>Object.keys(orbitAQA))){
      await pg.locator('[data-vsub="'+name+'"]').first().evaluate(b=>b.click());
      await pg.waitForFunction(n=>document.querySelector(".aqa-list h2")?.textContent.startsWith(n),name);
      if(name!=="Spanish")await pg.selectOption(".aqa-list select","June 2022");
      if(!await pg.locator(".aqa-row a").count())throw Error(name+" links missing");
      if(await pg.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))throw Error(name+" overflows");
    }
  } finally {await ctx.close();}
});
await check("Vault opens questions while the initial attempt save is stalled",async()=>{
  let release, started;
  const gate=new Promise(resolve=>release=resolve);
  const saving=new Promise(resolve=>started=resolve);
  const {ctx,pg}=await glassContext({viewport:{width:390,height:844}},null,async pg=>{
    await pg.route("**/vault/**/*.json",route=>route.abort());
    await pg.route(SB+"/rest/v1/rpc/doc_put",async route=>{
      if(route.request().postData()?.includes("vault/attempts/")){
        started();
        await gate;
      }
      return route.fallback();
    });
  });
  pg.setDefaultTimeout(5000);
  try {
    await pg.evaluate(()=>location.hash="vault/paper/orbit-chem-p2h-a");
    await pg.click('#view-vault [data-vt="start"]');
    await pg.waitForSelector("#view-vault .vt-part");
    if(!await Promise.race([saving.then(()=>true),new Promise(r=>setTimeout(()=>r(false),3000))]))throw Error("Expected a queued save");
    await pg.waitForSelector('#vt-save[data-s="saving"]');
    release();
    await pg.waitForSelector('#vt-save[data-s="saved"]');
  } finally {release();await ctx.close();}
});
await check("Vault answers and marks a private paper before summaries arrive",async()=>{
  const paper=JSON.parse(fs.readFileSync(path.join(ROOT,"vault/examples/biology/orbit-bio-p1h-a.json")));
  paper.id="private-bio-restored";
  paper.series="June 2024";
  let release;
  const gate=new Promise(resolve=>release=resolve);
  const {ctx,pg}=await glassContext({viewport:{width:390,height:844}},null,async pg=>{
    await pg.route(SB+"/rest/v1/vault_papers**",async route=>{
      const params=new URL(route.request().url()).searchParams;
      const select=params.get("select");
      if(select.includes("subject:"))return json(route,[{id:paper.id,subject:paper.subject,paper:paper.paper,series:paper.series}]);
      if(select==="data" && params.get("id")==="eq."+paper.id)return json(route,[{data:paper}]);
      await gate;
      return json(route,[]);
    });
  });
  pg.setDefaultTimeout(7000);
  try {
    await pg.evaluate(()=>location.hash="vault");
    await pg.click('#view-vault [data-vsub="Biology"]');
    await pg.waitForSelector("#vt-list .vt-open");
    if(await pg.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))throw Error("Mobile library overflow");
    await pg.click('#view-vault a[href="#vault/paper/private-bio-restored"]');
    await pg.click('#view-vault [data-vt="start"]');
    const box=pg.locator('#vt-p-01-3 textarea').first();
    await box.fill("My saved biology answer");
    await pg.click('#vt-p-01-3 [data-act="mark"]');
    await pg.click('#vt-p-01-3 [data-act="self"][data-n="2"]');
    await pg.evaluate(()=>orbitVault.flush());
    release();
    await pg.reload();
    await pg.waitForSelector("#vt-p-01-3 .vt-score");
    if(await box.inputValue()!=="My saved biology answer")throw Error("Answer missing after reload");
  } finally {release();await ctx.close();}
});
await check("Vault opens private papers with missing tags while the public list stalls",async()=>{
  const paper=JSON.parse(fs.readFileSync(path.join(ROOT,"vault/examples/biology/orbit-bio-p1h-a.json")));
  const summary=JSON.parse(fs.readFileSync(path.join(ROOT,"vault/examples/index.json"))).papers.find(m=>m.id===paper.id);
  paper.id=summary.id="private-bio-untagged";
  delete summary.parts[0].topics;
  delete paper.questions[0].parts[0].topics;
  let release;
  const gate=new Promise(resolve=>release=resolve);
  const {ctx,pg}=await glassContext({viewport:{width:390,height:844}},null,async pg=>{
    await pg.route("**/vault-public.js*",route=>route.abort());
    await pg.route("**/vault/index.json",async route=>{await gate;await route.continue();});
    await pg.route(SB+"/rest/v1/vault_papers**",route=>{
      const select=new URL(route.request().url()).searchParams.get("select");
      return json(route,select==="data"?[{data:paper}]:[{id:paper.id,summary}]);
    });
  });
  pg.setDefaultTimeout(6500);
  try {
    await pg.evaluate(()=>location.hash="vault");
    await pg.click('#view-vault [data-vsub="Biology"]');
    await pg.click('#view-vault a[href="#vault/paper/private-bio-untagged"]');
    await pg.waitForSelector('#view-vault [data-vt="start"]');
    release();
    await pg.click('#view-vault [data-vt="start"]');
    await pg.waitForSelector("#view-vault .vt-part");
  } finally {release();await ctx.close();}
});
await check("Vault keeps slow private batches, retries a database timeout and offers earlier papers immediately",async()=>{
  const summary=JSON.parse(fs.readFileSync(path.join(ROOT,"vault/examples/index.json"))).papers.find(m=>m.id==="orbit-bio-p1h-a");
  const rows=Array.from({length:11},(_,i)=>({id:"bio-"+String(i).padStart(2,"0"),summary}));
  const calls=[];
  const {ctx,pg}=await glassContext({viewport:{width:1280,height:900}},null,async pg=>{
    await pg.route("**/vault-public.js*",route=>route.abort());
    await pg.route("**/vault/index.json",route=>json(route,{papers:[]}));
    await pg.route(SB+"/rest/v1/vault_papers**",async route=>{
      const params=new URL(route.request().url()).searchParams;
      if(params.get("select").includes("subject:"))return json(route,[]);
      calls.push([params.get("id"),params.get("limit")]);
      if(calls.length===1)return json(route,rows.slice(0,10));
      if(calls.length===2)return json(route,{code:"57014",message:"statement timeout"},400);
      await new Promise(resolve=>setTimeout(resolve,16000));
      return json(route,rows.slice(10));
    });
  });
  try {
    await pg.evaluate(()=>location.hash="vault");
    await pg.waitForSelector('#view-vault a[href="#vault/paper/bio-00"]',{timeout:6500});
    if(/Checking for/.test(await pg.locator('#view-vault').innerText()))throw Error("Checking message still shows");
    await pg.waitForSelector('#view-vault a[href="#vault/paper/bio-10"]',{timeout:25000});
    if(JSON.stringify(calls)!==JSON.stringify([[null,"10"],["gt.bio-09","10"],["gt.bio-09","3"]]))throw Error(JSON.stringify(calls));
    if(await pg.locator("#view-vault .vt-paper-wrap").count()!==11)throw Error("Lost or duplicated papers");
  } finally {await ctx.close();}
});
await check("Vault keeps local tools available and retries a failed private list",async()=>{
  let failed=true;
  const summary=JSON.parse(fs.readFileSync(path.join(ROOT,"vault/examples/index.json"))).papers.find(m=>m.id==="orbit-bio-p1h-a");
  const {ctx,pg}=await glassContext({viewport:{width:1280,height:900}},null,async pg=>{
    await pg.route("**/vault-public.js*",route=>route.abort());
    await pg.route("**/vault/index.json",route=>json(route,{papers:[]}));
    await pg.route(SB+"/rest/v1/vault_papers**",route=>failed?json(route,{message:"Temporarily unavailable"},400):json(route,[{id:summary.id,summary}]));
  });
  pg.setDefaultTimeout(8000);
  try {
    await pg.evaluate(()=>location.hash="vault");
    await pg.waitForSelector('#view-vault [data-vt="retry"]');
    failed=false;
    await pg.click('#view-vault [data-vt="retry"]');
    await pg.click('#view-vault [data-vsub="Biology"]');
    await pg.waitForSelector('#view-vault a[href="#vault/paper/orbit-bio-p1h-a"]');
  } finally {await ctx.close();}
});
await check("Practice works while the paper catalogue is stalled",async()=>{
  let release;
  const gate=new Promise(resolve=>release=resolve);
  const {ctx,pg}=await glassContext({viewport:{width:1280,height:900}},null,
    async pg=>{
      await pg.route("**/vault-public.js*",route=>route.abort());
      await pg.route("**/vault/index.json",async route=>{await gate; await route.continue();});
    });
  pg.setDefaultTimeout(10000);
  try {
    await pg.click('.gl-rail [data-place="exams"]');
    await pg.waitForSelector("#view-practice [data-course]",{timeout:3500});
    await pg.selectOption("#view-practice [data-course]","bio");
    await pg.waitForSelector("#view-practice [data-start] [data-review]",{timeout:8000});
    await pg.waitForSelector("#view-practice [data-history] >> text=Checking past papers");
    release();
    await pg.waitForSelector("#view-practice [data-history] a[href^='#vault']");
    if(await pg.inputValue("#view-practice [data-course]")!=="bio")throw Error("Lost subject after sync");
    await pg.click("#view-practice [data-start] [data-review]");
    await pg.waitForSelector("#view-biology [data-pq-show]");
    await pg.evaluate(()=>{
      orbitVault.loadIndex=()=>new Promise(()=>{});
      location.hash="practice/chem";
    });
    await pg.waitForSelector("#view-practice [data-start] [data-review]");
    await pg.click("#view-practice [data-start] [data-review]");
    await pg.waitForSelector("#view-chemistry [data-pq-show]");
  } finally {release();await ctx.close();}
});
await check("Practice reviews, topic search and readiness", async()=>{
  const {ctx,pg}=await glassContext({viewport:{width:390,height:844}});
  pg.setDefaultTimeout(12000);
  try {
    await pg.evaluate(()=>location.hash="practice/bio");
    await pg.waitForSelector("[data-start] [data-review]");
    await pg.evaluate(()=>orbitNotes.all());
    const audit=await pg.evaluate(()=>{
      const rows=SUBJECTS.map(d=>{
        const notes=d.subs.map(orbitPractice.notesOf);
        return [d.title,d.subs.length,notes.filter(Boolean).length,notes.filter(n=>n?.g9 || n?.tip).length,d.subs.filter(s=>orbitPractice.fullBank(s,1).length).length];
      });
      const attempt=(day,g)=>({at:+new Date(2026,0,day),qs:[{s:"s",i:"test",g,m:2}]});
      const history=[attempt(1,0),attempt(1,2),attempt(2,2),attempt(5,2)];
      if(orbitReviews.schedule(history)[0]?.due!=="2026-01-12" || orbitReviews.schedule([...history,attempt(12,2)]).length)throw Error("Review intervals");
      const index=buildSearch();
      if(!index.some(x=>x.question) || !index.some(x=>x.card))throw Error("Question search");
      return rows;
    });
    console.log("Topic audit (total, notes, Grade 9 guidance, practice)",audit);
    if(audit.some(([,n,notes,tips,questions])=>n!==notes || n!==questions || n!==tips))throw Error("Incomplete topic resources");
    if(await pg.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))throw Error("Practice overflow");
    await pg.click("#view-practice [data-quiet]");
    await pg.waitForSelector("#exit-quiet");
    if(await pg.isVisible(".gl-rail"))throw Error("Focus mode did not hide navigation");
    await pg.click("#exit-quiet");
    await pg.click("[data-start] [data-review]");
    await pg.click("[data-pq-show]:visible");
    await pg.click('[data-pq-mark="0"]:visible');
    await pg.click('.pq-run a[href="#practice"]:visible, .pq-go a[href="#practice"]:visible');
    await pg.waitForSelector("#view-practice article [data-review]");
    await pg.evaluate(()=>location.hash="readiness");
    await pg.waitForSelector("#view-readiness progress");
    if(await pg.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))throw Error("Readiness overflow");
  } finally {await ctx.close();}
});
await check("Welcome quiz, signup and password recovery fit a phone", async () => {
  const ctx = await browser.newContext({viewport:{width:360,height:800}, serviceWorkers:"block"});
  const pg = await ctx.newPage();
  pg.on("pageerror", e => errors.push(String(e)));
  pg.setDefaultTimeout(8000);
  await ctx.route(SB + "/**", fakeSupabase);
  try {
    await pg.goto(SITE + "welcome.html");
    await pg.click('#quiz button:text-is("Lady Macbeth")');
    await pg.waitForSelector('#fb:has-text("Correct")');
    if (await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth)) throw Error("Welcome overflows");
    await pg.click("#ctaBtn");
    await pg.waitForSelector("#f-up:visible");
    await pg.click("#t-in");
    await pg.click("#to-forgot");
    await pg.waitForSelector("#f-forgot:visible");
    if (await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth)) throw Error("Login overflows");
  } finally { await ctx.close(); }
});

await browser.close();
server.close();
console.log(failed ? `\n${failed} failed` : "\nAll passed");
process.exit(failed ? 1 : 0);
