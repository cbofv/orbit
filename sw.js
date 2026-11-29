/* The Orchard: service worker.
   - Pages (index.html, login.html) and config.js: network first, so you always
     get the latest version when online; the saved copy is used when offline.
   - Fingerprinted files (app.js?v=…): these never change at a given address,
     so they load straight from the device, with no download at all.
   Requests to other sites (Supabase, fonts) are never cached here.
   The list below is written by tools/stamp.py. */
/* stamp:start */
const CACHE = "orchard-0928749c";
const SHELL = [
  "./",
  "index.html",
  "login.html",
  "welcome.html",
  "config.js",
  "icon.svg",
  "icon-192.png",
  "icon-512.png",
  "manifest.webmanifest",
  "account.css?v=f863a7c262",
  "account.js?v=9a7b03b549",
  "app.css?v=4d268506be",
  "app.js?v=ab43cca433",
  "fc.css?v=95b139438d",
  "fun.css?v=af2d19e7a7",
  "fun.js?v=90be4ff73a",
  "game.css?v=ccb8bfb87d",
  "game.js?v=8bd25d0ae6",
  "glow.css?v=2fe63d86a4",
  "glow.js?v=2b4423c270",
  "phone.css?v=f690546a58",
  "phone.js?v=bf8b5c1341",
  "plan.css?v=a8021c0f19",
  "plan.js?v=1253e3a30b",
  "prefs.css?v=44e348c179",
  "prefs.js?v=cc05a7db2d",
  "quotes.css?v=042b8513ce",
  "revision-data.js?v=4dc319c230",
  "revision.css?v=37ed8aa81c",
  "revision.js?v=9029da0924",
  "social.css?v=961a45bd54",
  "social.js?v=82b833558a",
  "spanish-data.js?v=f879f8bda6",
  "spanish-verbs.js?v=733a52669e",
  "spanish.css?v=55ab4688ed",
  "spanish.js?v=66271018b9",
  "study.css?v=e2a62e53da",
  "supabase.js?v=59d39487c3",
  "ui.css?v=2321f3cb66",
  "ui.js?v=de35343766",
  "util.js?v=71da016054",
  "vault-ink.js?v=f08718b298",
  "vault.css?v=8ffae3be68",
  "vault.js?v=7a13994139"
];
/* stamp:end */

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => {}))))
    .then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

async function fromNetwork(req) {
  try {
    const res = await fetch(req, { cache: "no-cache" });
    if (res && res.ok && res.type === "basic") {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
    }
    return res;
  } catch (err) {
    const hit = await caches.match(req, { ignoreSearch: req.mode === "navigate" });
    if (hit) return hit;
    if (req.mode === "navigate") { const home = await caches.match("index.html"); if (home) return home; }
    throw err;
  }
}

async function fingerprinted(req, url) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res && res.ok && res.type === "basic") {
    await cache.put(req, res.clone());
    // Drop older versions of the same file
    for (const k of await cache.keys()) {
      const u = new URL(k.url);
      if (u.pathname === url.pathname && u.search !== url.search) cache.delete(k);
    }
  }
  return res;
}

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith(url.searchParams.has("v") ? fingerprinted(req, url) : fromNetwork(req));
});

/* Study reminders, sent by supabase/functions/send-reminders */
self.addEventListener("push", e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { d = { body: e.data ? e.data.text() : "" }; }
  e.waitUntil(self.registration.showNotification(d.title || "Time to revise", {
    body: d.body || "Your revision plan has sessions today.",
    icon: "icon-192.png", badge: "icon-192.png", tag: d.tag || "orchard-plan",
    data: { url: d.url || "./#plan" }
  }));
});

self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || "./";
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(list => {
    for (const c of list) { if ("focus" in c) { if ("navigate" in c && url.includes("#")) c.navigate(url).catch(() => {}); return c.focus(); } }
    return self.clients.openWindow(url);
  }));
});
