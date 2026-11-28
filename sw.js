/* The Orchard: service worker.
   - Pages (index.html, login.html) and config.js: network first, so you always
     get the latest version when online; the saved copy is used when offline.
   - Fingerprinted files (app.js?v=…): these never change at a given address,
     so they load straight from the device, with no download at all.
   Requests to other sites (Supabase, fonts) are never cached here.
   The list below is written by tools/stamp.py. */
/* stamp:start */
const CACHE = "orchard-3d776065";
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
  "account.css?v=dd36b4fbaa",
  "account.js?v=e84d34b7d7",
  "app.css?v=49f602b317",
  "app.js?v=717ec8907f",
  "fc.css?v=95b139438d",
  "game-prompts.js?v=e1e16d990f",
  "game.css?v=ccb8bfb87d",
  "game.js?v=474223eb4e",
  "glow.css?v=2fe63d86a4",
  "glow.js?v=bf7fa84548",
  "phone.css?v=f690546a58",
  "phone.js?v=c34348fff0",
  "prefs.css?v=60b5149983",
  "prefs.js?v=9e51438cf1",
  "quotes.css?v=042b8513ce",
  "social.css?v=961a45bd54",
  "social.js?v=2749f797a7",
  "spanish-data.js?v=f879f8bda6",
  "spanish-verbs.js?v=733a52669e",
  "spanish.css?v=55ab4688ed",
  "spanish.js?v=05e698fe5a",
  "study.css?v=e2a62e53da",
  "supabase.js?v=59d39487c3",
  "ui.css?v=55c1d9ee7f",
  "ui.js?v=6852eb8a41",
  "vault-ink.js?v=f08718b298",
  "vault.css?v=f7a49051b5",
  "vault.js?v=2b89b46692"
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

self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(list => {
    for (const c of list) { if ("focus" in c) return c.focus(); }
    return self.clients.openWindow("./");
  }));
});
