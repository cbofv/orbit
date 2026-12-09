/* The Orchard: service worker.
   - Pages (index.html, login.html) and config.js: network first, so you always
     get the latest version when online; the saved copy is used when offline.
   - Fingerprinted files (app.js?v=…): these never change at a given address,
     so they load straight from the device, with no download at all.
   Requests to other sites (Supabase, fonts) are never cached here.
   The list below is written by tools/stamp.py. */
/* stamp:start */
const CACHE = "orchard-3e44c0ee";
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
  "account.js?v=256b158a4e",
  "app.css?v=6b25724df0",
  "app.js?v=7537facd1a",
  "dock.js?v=7615b4bdae",
  "fc.css?v=95b139438d",
  "fonts.css?v=f021233954",
  "fun.css?v=6835aff6d1",
  "fun.js?v=31586ea694",
  "labels.js?v=a6d7e557c1",
  "labs.js?v=aadae72198",
  "layouts.css?v=7e4c487ac7",
  "minimal.css?v=e9a77278b1",
  "mock-data.js?v=bf896a805f",
  "mock.css?v=6022dbb321",
  "mock.js?v=5d4947f94a",
  "notes.css?v=66efc41fff",
  "notes/biology.js?v=6ac05d52e7",
  "notes/cards-biology.js?v=254266d14f",
  "notes/cards-chemistry.js?v=0c49937eb9",
  "notes/cards-english-literature.js?v=962e49806a",
  "notes/cards-geography.js?v=552d0a2e2c",
  "notes/cards-physics.js?v=053eb500fd",
  "notes/cards-psychology.js?v=200e0ea6b4",
  "notes/cards-religious-studies.js?v=c8359d06e0",
  "notes/cards-spanish.js?v=2f6cd1ed86",
  "notes/chemistry.js?v=80a51a6756",
  "notes/english-literature.js?v=8cae2e8219",
  "notes/figs-biology.js?v=05889b7fed",
  "notes/figs-chemistry.js?v=6a70ea80f5",
  "notes/figs-english-literature.js?v=a819a7d6bd",
  "notes/figs-geography.js?v=3c99c74ee0",
  "notes/figs-maths.js?v=decca7a012",
  "notes/figs-physics.js?v=422ff1e3e2",
  "notes/figs-psychology.js?v=f113fba28f",
  "notes/figs-religious-studies.js?v=7b5ca77e01",
  "notes/figs-spanish.js?v=352e57968e",
  "notes/further-maths.js?v=0c1dea8036",
  "notes/g9-biology.js?v=bbf2669e28",
  "notes/g9-chemistry.js?v=ebc1a572bb",
  "notes/g9-geography.js?v=02d4766560",
  "notes/g9-physics.js?v=4a945198d0",
  "notes/g9-psychology.js?v=3ec5695202",
  "notes/geography.js?v=ce8b9c2b6a",
  "notes/maths.js?v=6a457ae115",
  "notes/physics.js?v=2211fc9cff",
  "notes/psychology.js?v=38d98ea484",
  "notes/religious-studies.js?v=53b29a6c17",
  "notes/spanish.js?v=43fe09f6bc",
  "phone.css?v=12618da1e1",
  "phone.js?v=85c300dff7",
  "plan.css?v=8416088b7f",
  "plan.js?v=eaf343014a",
  "practice.css?v=9441d77b97",
  "practice.js?v=18c3ba0833",
  "prefs.css?v=9c42932801",
  "prefs.js?v=4998aaa260",
  "psy-studies-data.js?v=6003fbd110",
  "psy-studies-data2.js?v=aa253d06f4",
  "psy-studies.css?v=5e4c32bda7",
  "psy-studies.js?v=f8bf8da175",
  "quotes.css?v=042b8513ce",
  "revision-data.js?v=4dc319c230",
  "revision.css?v=37ed8aa81c",
  "revision.js?v=74ac71c980",
  "social.css?v=d86babd17d",
  "social.js?v=d21856d906",
  "spanish-data.js?v=f258a86155",
  "spanish-verbs.js?v=733a52669e",
  "spanish.css?v=55ab4688ed",
  "spanish.js?v=a960c578e2",
  "study.css?v=e2a62e53da",
  "supabase.js?v=59d39487c3",
  "ui.css?v=7a4279b06a",
  "ui.js?v=98d8c12a0c",
  "util.js?v=085e4e0b32",
  "vault-ink.js?v=c2d02d4d79",
  "vault.css?v=e947fe506a",
  "vault.js?v=4ebe8301fc"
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
