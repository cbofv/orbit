/* The Orchard: service worker.
   - Pages (index.html, login.html) and config.js: network first, so you always
     get the latest version when online; the saved copy is used when offline.
   - Fingerprinted files (app.js?v=…): these never change at a given address,
     so they load straight from the device, with no download at all.
   Requests to other sites (Supabase, fonts) are never cached here.
   The list below is written by tools/stamp.py. */
/* stamp:start */
const CACHE = "orchard-d6d7296f";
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
  "app.js?v=bb8a58ae9a",
  "dock.js?v=6724f56fef",
  "fc.css?v=95b139438d",
  "fun.css?v=ad978aab9b",
  "fun.js?v=e17f2a8880",
  "game.css?v=ccb8bfb87d",
  "game.js?v=8bd25d0ae6",
  "glow.css?v=2fe63d86a4",
  "glow.js?v=2b4423c270",
  "layouts.css?v=015ebb0ea7",
  "minimal.css?v=023a13a39d",
  "mock-data.js?v=78d7646716",
  "mock.css?v=6022dbb321",
  "mock.js?v=8523e1fa92",
  "notes/biology.js?v=ad2ba8a8c1",
  "notes/cards-biology.js?v=254266d14f",
  "notes/cards-chemistry.js?v=0c49937eb9",
  "notes/cards-english-literature.js?v=dad8c34f18",
  "notes/cards-geography.js?v=552d0a2e2c",
  "notes/cards-physics.js?v=053eb500fd",
  "notes/cards-psychology.js?v=200e0ea6b4",
  "notes/cards-religious-studies.js?v=e839cd7573",
  "notes/cards-spanish.js?v=2f6cd1ed86",
  "notes/chemistry.js?v=ce8827052a",
  "notes/english-literature.js?v=0d37303e63",
  "notes/further-maths.js?v=fdf52f71a7",
  "notes/g9-biology.js?v=bbf2669e28",
  "notes/g9-chemistry.js?v=ebc1a572bb",
  "notes/g9-geography.js?v=188182e6f3",
  "notes/g9-physics.js?v=4a945198d0",
  "notes/g9-psychology.js?v=3ec5695202",
  "notes/g9-spanish.js?v=0a09409828",
  "notes/geography.js?v=a5cf8df83c",
  "notes/maths.js?v=b959688d5c",
  "notes/physics.js?v=b415c77c94",
  "notes/psychology.js?v=850b304577",
  "notes/religious-studies.js?v=47ae4a0203",
  "notes/spanish.js?v=a3fe7934d9",
  "phone.css?v=f690546a58",
  "phone.js?v=bf8b5c1341",
  "plan.css?v=8416088b7f",
  "plan.js?v=9d6f27a6c3",
  "prefs.css?v=3112f94fa7",
  "prefs.js?v=538550063e",
  "psy-studies-data.js?v=6003fbd110",
  "psy-studies-data2.js?v=aa253d06f4",
  "psy-studies.css?v=5e4c32bda7",
  "psy-studies.js?v=f8bf8da175",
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
  "ui.js?v=1590861acc",
  "util.js?v=71da016054",
  "vault-ink.js?v=f08718b298",
  "vault.css?v=f8aeae4c62",
  "vault.js?v=3605f61b04"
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
  const url = (e.notification.data && e.notification.data.url) || "./";
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(list => {
    for (const c of list) { if ("focus" in c) { if ("navigate" in c && url.includes("#")) c.navigate(url).catch(() => {}); return c.focus(); } }
    return self.clients.openWindow(url);
  }));
});
