/* Orbit: service worker.
   - Pages (index.html, login.html) and config.js: network first, so you always
     get the latest version when online; the saved copy is used when offline.
   - Fingerprinted files (app.js?v=…): these never change at a given address,
     so they load straight from the device, with no download at all.
   Requests to other sites (Supabase, fonts) are never cached here.
   The list below is written by tools/stamp.py. */
/* stamp:start */
const CACHE = "orbit-0827667b";
const SHELL = [
  "./",
  "icon.svg?v=o8",
  "dusk.webp",
  "index.html",
  "login.html",
  "welcome.html",
  "config.js",
  "icon-192.png?v=o8",
  "apple-touch-icon.png?v=o8",
  "icon-512.png?v=o8",
  "icon-maskable-512.png?v=o8",
  "manifest.webmanifest?v=o8",
  "account.css?v=f863a7c262",
  "account.js?v=5e60d405b2",
  "app.css?v=78f773e429",
  "app.js?v=fed49c0a6d",
  "aqa-papers.js?v=d47d6fa3c1",
  "coach.css?v=8d6c3433e2",
  "coach.js?v=265562541c",
  "fc.css?v=373c2b61a0",
  "fonts.css?v=c199887188",
  "fun.css?v=88d80007f4",
  "fun.js?v=f1b240feb6",
  "glass.css?v=3e98862eeb",
  "glass.js?v=92eb595329",
  "home-orbit.js?v=8b6d94f269",
  "labels.js?v=07435b2bc8",
  "labs.js?v=43df7a5617",
  "layouts.css?v=64e18092a9",
  "method.css?v=58d387a333",
  "method.js?v=9d4a5921e0",
  "minimal.css?v=6913d2afb6",
  "nav.js?v=e3282a809c",
  "notes.css?v=550e9ca4e8",
  "orbit.css?v=8432b70966",
  "phone.css?v=a900662d3a",
  "phone.js?v=d0b9d5e490",
  "plan.css?v=46050ce6d3",
  "plan.js?v=4c903a025c",
  "practice.css?v=5cbe55869c",
  "practice.js?v=7a07fc04a8",
  "prefs.css?v=09022d4c0b",
  "prefs.js?v=19cb80ffb6",
  "psy-studies-data.js?v=6bb9c5a3e7",
  "psy-studies-data2.js?v=c75acc64ad",
  "psy-studies.css?v=27dcbd8ea0",
  "psy-studies.js?v=5de4b60bdc",
  "quotes.css?v=042b8513ce",
  "reviews.js?v=648f79adbe",
  "revision-data.js?v=cb36d088e4",
  "revision.css?v=617b926ecb",
  "revision.js?v=cb3fcc7714",
  "sessions.js?v=a28450c189",
  "spanish-data.js?v=29e02a1a8d",
  "spanish-verbs.js?v=e1cfb091c1",
  "spanish.css?v=55ab4688ed",
  "spanish.js?v=03b8c543ba",
  "studio.css?v=f2f94be023",
  "studio.js?v=bc11b0f313",
  "study.css?v=d56be139cc",
  "supabase.js?v=59d39487c3",
  "tests.css?v=f70bb11f24",
  "tests.js?v=3eec45eefe",
  "ui.css?v=db6738b541",
  "ui.js?v=bcd96eab47",
  "util.js?v=55a7a27466",
  "vault-ink.js?v=a022066a07",
  "vault-public.js?v=dabd526ce4",
  "vault.css?v=0465e57d91",
  "vault.js?v=55811ac3e0",
  "workspace.css?v=78fa2a0b13",
  "workspace.js?v=c8fad5717a"
];
/* stamp:end */

/* A new version only downloads the files that changed: a fingerprinted file whose
   address is the same as before is copied over from the previous version's cache. */
async function install() {
  const c = await caches.open(CACHE);
  const old = (await caches.keys()).filter(k => k !== CACHE);
  await Promise.all(SHELL.map(async u => {
    if (u.includes("?v=")) {
      for (const k of old) {
        const hit = await (await caches.open(k)).match(u);
        if (hit) return c.put(u, hit);
      }
    }
    return c.add(u).catch(() => {});
  }));
}
self.addEventListener("install", e => {
  e.waitUntil(install().catch(() => {}).then(() => self.skipWaiting()));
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
