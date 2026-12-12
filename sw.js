/* Orbit: service worker.
   - Pages (index.html, login.html) and config.js: network first, so you always
     get the latest version when online; the saved copy is used when offline.
   - Fingerprinted files (app.js?v=…): these never change at a given address,
     so they load straight from the device, with no download at all.
   Requests to other sites (Supabase, fonts) are never cached here.
   The list below is written by tools/stamp.py. */
/* stamp:start */
const CACHE = "orbit-312cd697";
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
  "account.js?v=eac1bded7f",
  "app.css?v=68c751d4e9",
  "app.js?v=6f5c02eb4c",
  "dock.js?v=03b21047c9",
  "fc.css?v=373c2b61a0",
  "fonts.css?v=c199887188",
  "fun.css?v=88d80007f4",
  "fun.js?v=f1b240feb6",
  "glass.css?v=04d0133fa9",
  "glass.js?v=8060e5f41c",
  "home-orbit.js?v=43ec804ce4",
  "labels.js?v=1d34925d92",
  "labs.js?v=43df7a5617",
  "layouts.css?v=8143198b35",
  "minimal.css?v=2b34990e57",
  "notes.css?v=550e9ca4e8",
  "notes/biology.js?v=77c0c7da87",
  "notes/cards-biology.js?v=a0815b70bf",
  "notes/cards-chemistry.js?v=a8f2b7655c",
  "notes/cards-english-literature.js?v=a65c59e6cc",
  "notes/cards-geography.js?v=f1351b0a46",
  "notes/cards-physics.js?v=09f3fae3c3",
  "notes/cards-psychology.js?v=8d8d14a29c",
  "notes/cards-religious-studies.js?v=b21e2c3be1",
  "notes/cards-spanish.js?v=dc7ce834c2",
  "notes/chemistry.js?v=d2f46383b9",
  "notes/english-literature.js?v=ba8b165c68",
  "notes/exam-biology.js?v=cbcbb85565",
  "notes/exam-chemistry.js?v=b6f8b61a98",
  "notes/figs-biology.js?v=9636288983",
  "notes/figs-chemistry.js?v=0a07e3a317",
  "notes/figs-english-literature.js?v=bac9abe28d",
  "notes/figs-geography.js?v=3bf115a663",
  "notes/figs-maths.js?v=98d45b044d",
  "notes/figs-physics.js?v=e22e91cd71",
  "notes/figs-psychology.js?v=b25978b6d6",
  "notes/figs-religious-studies.js?v=ac0906935d",
  "notes/figs-spanish.js?v=91d28e4df0",
  "notes/further-maths.js?v=249a37091c",
  "notes/g9-biology.js?v=456e236fc6",
  "notes/g9-chemistry.js?v=16aa933088",
  "notes/g9-geography.js?v=2a523895b2",
  "notes/g9-physics.js?v=ff2f90ae2a",
  "notes/g9-psychology.js?v=fac00ecfed",
  "notes/geography.js?v=c1ee76cb1a",
  "notes/maths.js?v=16c0dda546",
  "notes/physics.js?v=e0971ed1dc",
  "notes/psychology.js?v=cd2437d170",
  "notes/religious-studies.js?v=81cc59f73e",
  "notes/spanish.js?v=08ece9e2da",
  "notes/videos-science.js?v=022e8f7950",
  "phone.css?v=0f6ef13872",
  "phone.js?v=d0b9d5e490",
  "plan.css?v=af4981b052",
  "plan.js?v=c86027b323",
  "practice.css?v=5cbe55869c",
  "practice.js?v=f89e3b5f74",
  "prefs.css?v=d9ec9abf6e",
  "prefs.js?v=c0e4860350",
  "psy-studies-data.js?v=6bb9c5a3e7",
  "psy-studies-data2.js?v=c75acc64ad",
  "psy-studies.css?v=27dcbd8ea0",
  "psy-studies.js?v=5de4b60bdc",
  "quotes.css?v=042b8513ce",
  "revision-data.js?v=cb36d088e4",
  "revision.css?v=617b926ecb",
  "revision.js?v=cb3fcc7714",
  "social.css?v=45986e6520",
  "social.js?v=c24a0c1da9",
  "spanish-data.js?v=29e02a1a8d",
  "spanish-verbs.js?v=e1cfb091c1",
  "spanish.css?v=55ab4688ed",
  "spanish.js?v=c768bf1c5e",
  "study.css?v=72770eb8a8",
  "supabase.js?v=59d39487c3",
  "tests.css?v=f70bb11f24",
  "tests.js?v=1cf003baf7",
  "ui.css?v=6fac51f1ad",
  "ui.js?v=622b0c31de",
  "util.js?v=55a7a27466",
  "vault-ink.js?v=a2973cb431",
  "vault.css?v=d5eb802830",
  "vault.js?v=b9f70e2eb0"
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
