/* Orbit — account bridge (Supabase).
   The app saves through window.orbitStore.use("db") / use("user"). This file
   provides those, backed by Supabase and the signed-in account, and adds
   an Account panel to Settings. */
(function () {
  "use strict";

  const cfg = window.ORBIT_CONFIG || {};
  const toLogin = q => location.replace("login.html" + (q || ""));
  if (!window.supabase || !/^https:\/\//.test(cfg.supabaseUrl || "") || !cfg.supabaseKey || /PASTE_/.test(cfg.supabaseKey + cfg.supabaseUrl)) { toLogin(); return; }

  const sb = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseKey);
  const clone = v => (v === undefined ? undefined : JSON.parse(JSON.stringify(v)));
  const toMe = u => {
    const providers = (u.app_metadata && u.app_metadata.providers) || [u.app_metadata && u.app_metadata.provider].filter(Boolean);
    const meta = u.user_metadata || {};
    return {
      id: u.id, email: u.email, name: meta.name || meta.full_name || u.email.split("@")[0],
      created: u.created_at, lastIn: u.last_sign_in_at, pendingEmail: u.new_email || "",
      google: providers.includes("google"),
      // Accounts made with Google have no password until they choose one
      hasPassword: providers.includes("email") || !providers.length,
    };
  };

  const toHome = () => location.replace("welcome.html");
  const mePromise = sb.auth.getSession().then(({ data }) => {
    if (!data.session) { toHome(); throw new Error("Signed out"); }
    return toMe(data.session.user);
  });
  sb.auth.onAuthStateChange(ev => { if (ev === "SIGNED_OUT") toHome(); });

  window.orbitAuth = {
    url: cfg.supabaseUrl.replace(/\/+$/, ""),
    key: cfg.supabaseKey,
    me: () => mePromise,
    client: sb,
    token: async () => { const { data } = await sb.auth.getSession(); if (!data.session) { toLogin(); throw new Error("Signed out"); } return data.session.access_token; },
  };

  /* ---------- talking to the docs table ----------
     Every saved document has a version number that goes up by one on each save.
     A save says which version it was based on; if the account holds a newer one
     (another device saved in between), the two are merged here and saved again.
     Changes wait in a queue on this device (IndexedDB) until the account has them,
     so nothing is lost offline or when the tab closes before a save finishes.
     If the database hasn't been updated with supabase/setup.sql yet ("legacy"),
     saving falls back to plain overwrites, as before. */
  let uid = null;
  let legacy = false;
  const prefix = () => `data/users/${uid}/`;
  function rel(path) {
    if (!path.startsWith(prefix())) throw new Error("Bad path");
    return path.slice(prefix().length);
  }
  /* Errors worth retrying later: no connection, a timeout, the server busy or waking up */
  const isNet = res => res.status === 0 || res.status === 408 || res.status === 429 || res.status >= 500 ||
    /failed to fetch|network|load failed|timed? ?out|fetch/i.test((res.error && res.error.message) || "");
  const isLegacy = err => err && (err.code === "42703" || err.code === "PGRST202" || err.code === "42883" || /could not find the function|column .*version/i.test(err.message || ""));
  async function check(res) {
    if (res.error) {
      if (res.status === 401 || /JWT/i.test(res.error.message || "")) {
        const { data } = await sb.auth.getSession();
        if (!data.session) toLogin();
      }
      if (isLegacy(res.error)) { legacy = true; throw Object.assign(new Error("legacy"), { legacy: true }); }
      throw Object.assign(new Error(res.error.message || "Couldn’t reach your account."), { net: isNet(res) || !navigator.onLine });
    }
    return res.data;
  }
  /* Runs a request, and once more the old way if the database is still on the old setup */
  async function withLegacy(fn) {
    try { return await fn(); } catch (e) { if (e.legacy) return fn(); throw e; }
  }
  const cols = () => (legacy ? "path,data" : "path,data,version");
  async function allRows(likePattern) {
    return withLegacy(async () => {
      const out = [];
      for (let from = 0; ; from += 1000) {
        let qy = sb.from("docs").select(cols()).eq("user_id", uid).order("path").range(from, from + 999);
        if (likePattern) qy = qy.like("path", likePattern);
        const rows = await check(await qy);
        out.push(...rows);
        if (rows.length < 1000) return out;
      }
    });
  }
  /* What the account held when this device last saw each document: path -> { v, data } */
  const known = new Map();
  async function fetchCol(path) {
    const r = rel(path);
    const like = r.replace(/[\\%_]/g, c => "\\" + c) + "/%";
    const rows = (await allRows(like)).filter(x => !x.path.slice(r.length + 1).includes("/"));
    rows.forEach(x => known.set(prefix() + x.path, { v: x.version || 0, data: x.data }));
    return { docs: rows.map(x => ({ id: x.path.slice(r.length + 1), data: x.data })) };
  }
  async function fetchDoc(path) {
    const row = await withLegacy(async () => check(await sb.from("docs").select(cols()).eq("user_id", uid).eq("path", rel(path)).maybeSingle()));
    if (row) known.set(path, { v: row.version || 0, data: row.data }); else known.set(path, { v: 0, data: undefined });
    return row ? { exists: true, data: row.data } : { exists: false };
  }

  /* ---------- merging two versions of a document ----------
     base: what both started from. Where only one side changed a field, that change
     is kept. Where both changed the same field, objects are merged field by field,
     and otherwise this device's change wins. */
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const isObj = v => v !== null && typeof v === "object" && !Array.isArray(v);
  function merge3(base, local, remote) {
    if (remote === undefined || remote === null) return local;
    if (!isObj(local) || !isObj(remote)) return same(local, base) ? remote : local;
    const b = isObj(base) ? base : {}, out = {};
    new Set([...Object.keys(local), ...Object.keys(remote)]).forEach(k => {
      const l = local[k], r = remote[k], o = b[k];
      let v;
      if (same(l, o)) v = r;
      else if (same(r, o) || same(l, r)) v = l;
      else v = isObj(l) && isObj(r) ? merge3(o, l, r) : l;
      if (v !== undefined) out[k] = v;
    });
    return out;
  }

  /* ---------- the queue of changes waiting to reach the account ---------- */
  const IDB = (() => {
    let dbp = null, ok = true;
    const open = () => dbp || (dbp = new Promise((res, rej) => {
      const r = indexedDB.open("orbit-sync", 1);
      r.onupgradeneeded = () => { r.result.createObjectStore("ops"); r.result.createObjectStore("snaps"); };
      r.onsuccess = () => carryOver(r.result).then(res);
      r.onerror = () => rej(r.error);
    }));
    /* This site used to be called The Orchard: changes still waiting in its old queue
       ("orchard-sync") move into this one, then the old queue is deleted. */
    const carryOver = db => new Promise(done => {
      let old;
      try { old = indexedDB.open("orchard-sync"); } catch (e) { return done(db); }
      old.onupgradeneeded = () => old.transaction.abort(); // there was no old queue
      old.onerror = old.onblocked = () => done(db);
      old.onsuccess = () => {
        const from = old.result, names = ["ops", "snaps"].filter(n => from.objectStoreNames.contains(n));
        const finish = () => { from.close(); try { indexedDB.deleteDatabase("orchard-sync"); } catch (e) {} done(db); };
        if (!names.length) return finish();
        const rt = from.transaction(names, "readonly"), got = {};
        names.forEach(n => { const st = rt.objectStore(n), ks = st.getAllKeys(), vs = st.getAll(); ks.onsuccess = () => (got[n] = got[n] || {}).k = ks.result; vs.onsuccess = () => (got[n] = got[n] || {}).v = vs.result; });
        rt.oncomplete = () => {
          const wt = db.transaction(names, "readwrite");
          names.forEach(n => { const st = wt.objectStore(n), g = got[n] || {}; (g.k || []).forEach((k, i) => st.put(g.v[i], k)); });
          wt.oncomplete = finish; wt.onerror = wt.onabort = () => { from.close(); done(db); };
        };
        rt.onerror = rt.onabort = () => { from.close(); done(db); };
      };
    });
    const tx = async (store, mode, fn) => {
      const db = await open();
      return new Promise((res, rej) => {
        const t = db.transaction(store, mode), req = fn(t.objectStore(store));
        t.oncomplete = () => res(req && req.result);
        t.onerror = t.onabort = () => rej(t.error);
      });
    };
    const safe = p => p.catch(() => { ok = false; return undefined; });
    return {
      get ok() { return ok; },
      put: (store, k, v) => safe(tx(store, "readwrite", s => s.put(v, k))),
      del: (store, k) => safe(tx(store, "readwrite", s => s.delete(k))),
      get: (store, k) => safe(tx(store, "readonly", s => s.get(k))),
      entries: store => safe(tx(store, "readonly", s => s.getAll())).then(v => v || []),
      clear: store => safe(tx(store, "readwrite", s => s.clear())),
    };
  })();

  const ops = new Map(); // full path -> { path, t: "put" | "merge" | "del", data, base, baseData, seq, uid }
  const waiters = new Map(); // full path -> [{ resolve, reject }]
  let seq = 0, online = navigator.onLine, epoch = 0, queueReady = null;
  const opKey = path => `${uid}|${path}`;
  function store(op) {
    const { path, t, data, base, baseData, seq } = op;
    op.persisted = IDB.put("ops", opKey(path), { path, t, data, base, baseData, seq, uid });
  }
  function acknowledgeLocal(op) {
    // Reloaded entries are already durable and have no waiting callers.
    if (!op.persisted) return;
    const through = op.seq;
    op.persisted.then(() => {
      const error = IDB.ok ? null : new Error("Device storage unavailable. Keep this page open.");
      settle(op.path, error, through);
      if (error) setStatus();
    });
  }

  function loadQueue() {
    return IDB.entries("ops").then(list => {
      list.filter(op => op && op.uid === uid).forEach(op => { ops.set(op.path, op); seq = Math.max(seq, op.seq || 0); });
      setStatus();
      if (ops.size) flush();
    });
  }

  const applyOp = (state, op) => op.t === "del" ? { exists: false }
    : op.t === "merge" ? { exists: true, data: { ...(state && state.exists && isObj(state.data) ? state.data : {}), ...op.data } }
    : { exists: true, data: op.data };

  /* Lays changes that haven't reached the account yet over what it sent back */
  function overlay(kind, path, state) {
    if (!ops.size) return state;
    if (kind === "doc") { const op = ops.get(path); return op ? applyOp(state, op) : state; }
    const pre = path + "/";
    let docs = state.docs;
    ops.forEach((op, p) => {
      if (!p.startsWith(pre) || p.slice(pre.length).includes("/")) return;
      const id = p.slice(pre.length), cur = docs.find(d => d.id === id);
      const next = applyOp(cur ? { exists: true, data: cur.data } : { exists: false }, op);
      docs = docs.filter(d => d.id !== id);
      if (next.exists) docs.push({ id, data: next.data });
    });
    return { docs };
  }

  function enqueue(path, next) {
    const prev = ops.get(path), k = known.get(path);
    let op;
    if (prev && next.t === "merge") op = prev.t === "del" ? { ...prev, t: "put", data: next.data } : { ...prev, data: { ...prev.data, ...next.data } };
    else if (prev) op = { ...prev, t: next.t, data: next.data };
    else op = { path, t: next.t, data: next.data, base: k ? k.v : null, baseData: k ? k.data : undefined };
    op.seq = ++seq;
    ops.set(path, op);
    store(op);
    return op;
  }

  /* Sends one change. Returns the account's new { v, data } for that document. */
  async function send(op, signal) {
    const request = async query => {
      const response = await query.abortSignal(signal);
      if (signal.aborted) throw signal.reason;
      return check(response);
    };
    const r = rel(op.path);
    if (op.t === "del") {
      await request(sb.from("docs").delete().eq("user_id", uid).eq("path", r));
      return { v: 0, data: undefined };
    }
    if (legacy) {
      let data = op.data;
      if (op.t === "merge") { const cur = await fetchDoc(op.path); data = { ...(cur.data || {}), ...op.data }; }
      await request(sb.from("docs").upsert({ user_id: uid, path: r, data, updated_at: new Date().toISOString() }, { onConflict: "user_id,path" }));
      return { v: 0, data };
    }
    if (op.t === "merge") {
      const res = await request(sb.rpc("doc_merge", { p_path: r, p_patch: op.data }));
      return { v: res.version, data: res.data };
    }
    let data = op.data, base = op.base, merged = false;
    for (let i = 0; i < 5; i++) {
      const res = await request(sb.rpc("doc_put", { p_path: r, p_data: data, p_base: base === undefined ? null : base }));
      if (signal.aborted) throw signal.reason;
      if (res.ok) {
        if (merged && ops.get(op.path) === op) { applyLocal(op.path, { t: "put", data }); say("Merged with changes from your other device."); }
        return { v: res.version, data };
      }
      // Another device saved first: merge, then try again on top of its version
      const next = merge3(op.baseData, data, res.data);
      merged = merged || !same(next, data);
      data = next; base = res.version;
    }
    throw new Error("This changed on another device at the same time. Try again.");
  }

  // Bound the entire operation, including auth refresh and legacy reads.
  // Aborted writes stay in IndexedDB and retry with the same document ID.
  async function sendWithDeadline(op) {
    const controller = new AbortController();
    let timer;
    const timeout = new Promise((_, reject) => {
      timer = setTimeout(() => {
        reject(Object.assign(new Error("Sync timed out"), { net: true }));
        controller.abort();
      }, 8000);
    });
    try {
      return await Promise.race([withLegacy(() => send(op, controller.signal)), timeout]);
    } finally { clearTimeout(timer); }
  }

  const rejected = new Set();
  let flushing = null, retryTimer = 0, retryWait = 4000;
  function flush() {
    if (!uid) return Promise.resolve();
    if (!flushing) flushing = run().finally(() => {
      flushing = null;
      setStatus();
      // A write can arrive after the last waiter resolves but before finally runs.
      if (ops.size && !retryTimer) flush();
    });
    return flushing;
  }
  function settle(path, err, through = Infinity) {
    const pending = [];
    for (const w of waiters.get(path) || []) {
      if (w.seq > through) pending.push(w);
      else if (err) w.reject(err);
      else w.resolve();
    }
    if (pending.length) waiters.set(path, pending);
    else waiters.delete(path);
  }
  async function run() {
    clearTimeout(retryTimer);
    retryTimer = 0;
    for (;;) {
      const op = [...ops.values()].sort((a, b) => a.seq - b.seq)[0];
      if (!op) { retryWait = 4000; return; }
      setStatus(true);
      let res;
      try { res = await sendWithDeadline(op); }
      catch (e) {
        if (e.net) {
          // Offline or the server is unreachable: keep the queue and try again later
          online = false;
          ops.forEach(acknowledgeLocal);
          // Retry other documents first so a single stuck upload cannot starve them.
          if (ops.get(op.path) === op && ops.size > 1) {
            op.seq = ++seq;
            store(op);
          }
          retryTimer = setTimeout(flush, retryWait);
          retryWait = Math.min(retryWait * 2, 60000);
          return;
        }
        // An older request must never erase edits made while it was in flight.
        if (ops.get(op.path) !== op) { settle(op.path, e, op.seq); continue; }
        // The account refused this change: drop it and show what the account holds
        rejected.add(op.path);
        ops.delete(op.path); IDB.del("ops", opKey(op.path));
        settle(op.path, e);
        subs.forEach(s => refresh(s, true));
        continue;
      }
      rejected.delete(op.path);
      online = true; epoch++;
      known.set(op.path, { v: res.v, data: res.data });
      settle(op.path, null, op.seq);
      const now = ops.get(op.path);
      if (now === op || (now && now.seq === op.seq)) { ops.delete(op.path); IDB.del("ops", opKey(op.path)); }
      else if (now) { now.base = res.v; now.baseData = res.data; store(now); } // a newer change is waiting on top of this one
    }
  }
  addEventListener("online", () => { online = true; retryWait = 4000; flush(); });
  addEventListener("offline", () => { online = false; setStatus(); });

  /* ---------- the "Saving… / Offline" pill ---------- */
  let pill = null, pillTimer = 0;
  function setStatus(sending) {
    const n = ops.size;
    const state = !n ? "saved" : !online ? "offline" : "saving";
    window.dispatchEvent(new CustomEvent("orbit-sync", { detail: { waiting: n, online } }));
    if (!document.body) return;
    if (!pill) {
      pill = document.createElement("div");
      pill.className = "sync-pill"; pill.setAttribute("role", "status"); pill.setAttribute("aria-live", "polite"); pill.hidden = true;
      document.body.appendChild(pill);
    }
    clearTimeout(pillTimer);
    if (!n && rejected.size) {
      pill.hidden = false;
      pill.dataset.s = "error";
      pill.textContent = "Account rejected a change · Try saving it again";
      return;
    }
    if (state === "saved") {
      if (!pill.hidden) { pill.dataset.s = "saved"; pill.textContent = "All changes saved"; pillTimer = setTimeout(() => { pill.hidden = true; }, 1800); }
      return;
    }
    // Only show "Saving…" if it takes a moment, so quick saves don't flash
    const show = () => {
      pill.dataset.s = state;
      pill.textContent = state === "offline"
        ? !IDB.ok ? "Not saved · Keep this page open" : `Offline · ${n} ${n === 1 ? "change" : "changes"} waiting · Retrying automatically`
        : "Saving…";
      pill.hidden = false;
    };
    if (state === "offline" || !pill.hidden) show(); else pillTimer = setTimeout(() => { if (ops.size) show(); }, sending ? 900 : 1500);
  }
  window.orbitSync = { state: () => ({ waiting: ops.size, online, failed: rejected.size, storage: IDB.ok }), flush };
  addEventListener("beforeunload", e => { if (ops.size && !IDB.ok) { e.preventDefault(); e.returnValue = ""; } });

  /* ---------- live-ish document store ---------- */
  const subs = new Map(); // key -> { kind, path, cbs:Set, state, sig }

  const snapOf = (kind, path, state) => kind === "col"
    ? { docs: state.docs.map(d => ({ id: d.id, data: () => clone(d.data) })), get size() { return state.docs.length; }, get empty() { return !state.docs.length; } }
    : { id: path.split("/").pop(), exists: !!state.exists, data: () => (state.exists ? clone(state.data) : undefined) };

  function notify(sub) {
    const snap = snapOf(sub.kind, sub.path, sub.state);
    sub.cbs.forEach(c => { try { c.next(snap); } catch (e) { console.error(e); } });
  }
  const snapKey = sub => `${uid}|${sub.kind}:${sub.path}`;
  async function refresh(sub, force) {
    await queueReady;
    const at = epoch;
    try {
      const fetched = sub.kind === "col" ? await fetchCol(sub.path) : await fetchDoc(sub.path);
      // A change reached the account while this was loading: load again so nothing jumps back
      if (at !== epoch && !force) return refresh(sub);
      const sig0 = JSON.stringify(fetched);
      if (sub.raw !== sig0) { sub.raw = sig0; IDB.put("snaps", snapKey(sub), fetched); }
      const state = overlay(sub.kind, sub.path, fetched);
      const sig = JSON.stringify(state);
      if (!force && sig === sub.sig) return;
      sub.state = state; sub.sig = sig; notify(sub);
    } catch (e) {
      if (sub.state) return;
      // Offline at start: show what this device saw last time, plus its waiting changes
      const saved = await IDB.get("snaps", snapKey(sub));
      if (saved) { sub.state = overlay(sub.kind, sub.path, saved); sub.sig = JSON.stringify(sub.state); notify(sub); }
      else sub.cbs.forEach(c => c.error && c.error(e));
    }
  }
  function subscribe(kind, path, next, error) {
    const key = kind + ":" + path;
    let sub = subs.get(key);
    const entry = { next, error };
    if (!sub) { sub = { kind, path, cbs: new Set(), state: null, sig: null }; subs.set(key, sub); }
    sub.cbs.add(entry);
    if (sub.state) Promise.resolve().then(() => entry.next(snapOf(kind, path, sub.state)));
    else refresh(sub, true);
    return () => sub.cbs.delete(entry);
  }

  /* Show a change at once */
  function applyLocal(path, op) {
    const doc = subs.get("doc:" + path);
    if (doc && doc.state) { doc.state = clone(applyOp(doc.state, op)); doc.sig = JSON.stringify(doc.state); notify(doc); }
    const i = path.lastIndexOf("/"), parent = path.slice(0, i), id = path.slice(i + 1);
    const col = subs.get("col:" + parent);
    if (col && col.state) {
      const cur = col.state.docs.find(d => d.id === id);
      const next = applyOp(cur ? { exists: true, data: cur.data } : { exists: false }, op);
      const docs = col.state.docs.filter(d => d.id !== id);
      if (next.exists) docs.push({ id, data: clone(next.data) });
      col.state = { docs }; col.sig = JSON.stringify(col.state); notify(col);
    }
  }
  /* Show a change at once, then save it. Resolves once the account has it, or once
     it is safely queued on this device while offline. Rejects if the account refuses it. */
  async function write(path, t, data) {
    rel(path);
    await queueReady;
    const op = { t, data: data === undefined ? undefined : clone(data) };
    applyLocal(path, op);
    const queued = enqueue(path, op);
    const done = new Promise((resolve, reject) => { const w = waiters.get(path) || []; w.push({ resolve, reject, seq: queued.seq }); waiters.set(path, w); });
    setStatus();
    if (!online) acknowledgeLocal(queued);
    if (!retryTimer) flush();
    return done;
  }
  const newId = () => Date.now().toString(36) + Array.from(crypto.getRandomValues(new Uint8Array(8)), b => (b % 36).toString(36)).join("");

  function docRef(path) {
    return {
      id: path.split("/").pop(), path,
      set: data => write(path, "put", data),
      update: patch => write(path, "merge", patch),
      delete: () => write(path, "del"),
      get: async () => { await queueReady; return snapOf("doc", path, overlay("doc", path, await fetchDoc(path))); },
      onSnapshot: (next, error) => subscribe("doc", path, next, error),
    };
  }
  function colRef(path) {
    return {
      path,
      doc: id => docRef(`${path}/${id || newId()}`),
      add: async data => { const ref = docRef(`${path}/${newId()}`); await ref.set(data); return ref; },
      get: async () => { await queueReady; return snapOf("col", path, overlay("col", path, await fetchCol(path))); },
      onSnapshot: (next, error) => subscribe("col", path, next, error),
    };
  }
  const dbApi = { collection: colRef, doc: docRef };

  /* Pick up changes made on other devices, and send anything still waiting */
  function refreshAll() {
    if (document.visibilityState !== "visible" || !uid) return;
    if (ops.size) flush();
    if (!flushing) subs.forEach(s => refresh(s));
  }
  setInterval(refreshAll, 30000);
  document.addEventListener("visibilitychange", refreshAll);
  addEventListener("focus", refreshAll);

  window.orbitStore = window.orbitStore || {};
  window.orbitStore.use = async function (name) {
    const me = await mePromise;
    uid = me.id;
    if (!queueReady) queueReady = loadQueue();
    if (name === "db") return dbApi;
    if (name === "user") return { id: async () => me.id, name: async () => me.name, email: async () => me.email };
    return null;
  };

  /* ---------- account panel ---------- */
  const DATA_KEYS = ["orbit-revplan", "orbit-sessions", "orbit-events", "orbit-grades", "orbit-papers", "orbit-ratings", "orbit-syl-extra", "orbit-goal", "orbit-targets", "orbit-timer", "orbit-last", "orbit-reading", "orbit-vault-attempts", "orbit-vault-prefs"];
  const clearLocal = () => {
    window.orbitSessions?.clearDraft();
    try { localStorage.removeItem("orbit-revplan:"+uid); DATA_KEYS.forEach(k => localStorage.removeItem(k)); Object.keys(localStorage).filter(k => k.startsWith("orbit-vault-ink:")).forEach(k => localStorage.removeItem(k)); } catch (e) {} };
  const escH = OrbitUtil.esc;
  const say = msg => (typeof window.toast === "function" ? window.toast(msg) : alert(msg));

  async function verifyPassword(email, password) {
    const { error } = await sb.auth.signInWithPassword({ email, password });
    if (error) throw new Error(/invalid/i.test(error.message) ? "That password isn’t right." : error.message);
  }
  async function signOut() {
    if (ops.size) {
      await flush();
      if (ops.size && !confirm(`${ops.size} ${ops.size === 1 ? "change hasn’t" : "changes haven’t"} reached your account yet, because you’re offline. Sign out anyway and lose ${ops.size === 1 ? "it" : "them"}?`)) return;
    }
    clearLocal();
    await Promise.all([IDB.clear("ops"), IDB.clear("snaps")]);
    try { await sb.auth.signOut(); } catch (e) {}
    location.replace("welcome.html");
  }
  async function exportData() {
    const rows = await allRows(null);
    const blob = new Blob([JSON.stringify({ app: "orbit", version: 1, exportedAt: new Date().toISOString(), docs: rows.map(r => ({ path: r.path, data: r.data })) }, null, 1)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `orbit-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }
  async function importData(b) {
    if (!b || !["orbit", "the-orchard"].includes(b.app) || !Array.isArray(b.docs)) throw new Error("That file isn’t an Orbit backup.");
    const rows = b.docs
      .filter(d => typeof d.path === "string" && /^[\w\-]+(\/[\w\-]+)*$/.test(d.path) && d.path.length <= 300 && d.data && typeof d.data === "object")
      .map(d => ({ user_id: uid, path: d.path, data: d.data, updated_at: new Date().toISOString() }));
    for (let i = 0; i < rows.length; i += 200) {
      await check(await sb.from("docs").upsert(rows.slice(i, i + 200), { onConflict: "user_id,path" }));
    }
    return rows.length;
  }

  const longDate = iso => { try { return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }); } catch (e) { return ""; } };
  function syncText() {
    const st = window.orbitSync ? window.orbitSync.state() : { waiting: 0, online: true };
    if (st.failed) return "Some changes were rejected. Try saving them again.";
    return st.waiting ? `${st.waiting} ${st.waiting === 1 ? "change" : "changes"} waiting to sync${st.online ? "…" : " (offline)"}` : "Everything is saved to your account";
  }
  function panelHTML(me) {
    const initial = OrbitUtil.initials(me.name);
    const how = me.google && me.hasPassword ? "Google or email" : me.google ? "Google" : "email and password";
    return `
      <h3>Account</h3>
      <div class="acct-card">
        <span class="acct-avatar" aria-hidden="true">${escH(initial)}</span>
        <div class="acct-who"><span class="acct-k">Display name</span><b id="acct-name">${escH(me.name)}</b><span>${escH(me.email)}</span></div>
        <button type="button" class="chip" data-acct="name" aria-expanded="false">Edit name</button>
        <button type="button" class="chip" id="acct-signout">Sign out</button>
      </div>
      <dl class="acct-facts">
        ${me.created ? `<div><dt>Member since</dt><dd>${escH(longDate(me.created))}</dd></div>` : ""}
        <div><dt>Signs in with</dt><dd>${escH(how)}</dd></div>
        <div><dt>Sync</dt><dd id="acct-sync">${escH(syncText())}</dd></div>
      </dl>
      ${me.pendingEmail ? `<p class="pref-hint acct-pending">Waiting for you to confirm your new email, ${escH(me.pendingEmail)}. Check both inboxes for the links.</p>` : ""}
      <p class="pref-hint">Everything you log is saved to this account, so it follows you to any device you sign in on. Your picture uses your initials.</p>
      <div class="chips acct-actions">
        <button type="button" class="chip" data-acct="email" aria-expanded="false">Change email</button>
        <button type="button" class="chip" data-acct="password" aria-expanded="false">${me.hasPassword ? "Change password" : "Add a password"}</button>
        <button type="button" class="chip" id="acct-export">Download my data</button>
        <button type="button" class="chip" data-acct="import" aria-expanded="false">Restore a backup</button>
        <button type="button" class="chip" id="acct-everywhere">Sign out everywhere</button>
        <button type="button" class="chip acct-danger" data-acct="delete" aria-expanded="false">Delete account</button>
      </div>

      <form class="acct-form" data-form="name" hidden>
        <label class="field"><span>Display name</span><input class="input" name="name" autocomplete="nickname" maxlength="40" required value="${escH(me.name)}"></label>
        <p class="pref-hint">Shown on Home and in the top bar. Your picture is your initials, so it changes with it.</p>
        <p class="acct-err" role="alert"></p>
        <div class="acct-row"><button class="primary" type="submit">Save display name</button><button class="chip" type="button" data-cancel>Cancel</button></div>
      </form>

      <form class="acct-form" data-form="email" hidden>
        <label class="field"><span>New email</span><input class="input" type="email" name="email" autocomplete="email" required></label>
        ${me.hasPassword ? `<input type="email" name="username" autocomplete="username" value="${escH(me.email)}" hidden><label class="field"><span>Your password</span><input class="input" type="password" name="password" autocomplete="current-password" required></label>` : ""}
        <p class="pref-hint">We’ll email a confirmation link to both your old and new address. The change happens once you’ve opened them.</p>
        <p class="acct-err" role="alert"></p>
        <div class="acct-row"><button class="primary" type="submit">Change email</button><button class="chip" type="button" data-cancel>Cancel</button></div>
      </form>

      <form class="acct-form" data-form="password" hidden>
        <input type="email" name="username" autocomplete="username" value="${escH(me.email)}" hidden>
        ${me.hasPassword ? `<label class="field"><span>Current password</span><input class="input" type="password" name="current" autocomplete="current-password" required></label>` : `<p class="pref-hint">You sign in with Google. Adding a password lets you sign in with your email too.</p>`}
        <label class="field"><span>New password</span><input class="input" type="password" name="next" autocomplete="new-password" minlength="8" required placeholder="At least 8 characters"></label>
        <p class="acct-strength" aria-live="polite"></p>
        <p class="acct-err" role="alert"></p>
        <div class="acct-row"><button class="primary" type="submit">${me.hasPassword ? "Update password" : "Add password"}</button><button class="chip" type="button" data-cancel>Cancel</button></div>
        ${me.hasPassword ? `<p class="pref-hint">Your other devices will be signed out.</p>` : ""}
      </form>

      <form class="acct-form" data-form="import" hidden>
        <label class="field"><span>Orbit backup file (.json)</span><input class="input" type="file" name="file" accept="application/json,.json" required></label>
        <p class="pref-hint">Items in the backup replace the matching items in your account. Nothing else is removed.</p>
        <p class="acct-err" role="alert"></p>
        <div class="acct-row"><button class="primary" type="submit">Restore</button><button class="chip" type="button" data-cancel>Cancel</button></div>
      </form>

      <form class="acct-form" data-form="delete" hidden>
        <p class="pref-hint acct-warn">This permanently deletes your account and everything in it: study sessions, grades, exams, past papers, Vault answers and revision progress. It can’t be undone. You might want to download your data first.</p>
        ${me.hasPassword ? `<label class="field"><span>Type your password to confirm</span><input class="input" type="password" name="password" autocomplete="current-password" required></label>`
          : `<label class="field"><span>Type DELETE to confirm</span><input class="input" name="word" autocomplete="off" required></label>`}
        <p class="acct-err" role="alert"></p>
        <div class="acct-row"><button class="primary acct-danger-btn" type="submit">Delete my account</button><button class="chip" type="button" data-cancel>Cancel</button></div>
      </form>`;
  }

  /* A rough guide to how hard a password is to guess */
  function strength(pw) {
    if (!pw) return "";
    let score = 0;
    if (pw.length >= 8) score++;
    if (pw.length >= 12) score++;
    if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score++;
    if (/\d/.test(pw)) score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;
    if (/^(.)\1+$|password|qwerty|123456|orbit/i.test(pw)) score = 0;
    return pw.length < 8 ? "Too short: use at least 8 characters." : ["Weak: easy to guess.", "Weak: easy to guess.", "OK.", "Good.", "Strong.", "Very strong."][score];
  }
  window.orbitStrength = strength;

  function mountPanel(me) {
    const head = document.querySelector("#prefs .prefs-head");
    if (!head || document.getElementById("acct")) return;
    const g = document.createElement("div");
    g.className = "pref-group"; g.id = "acct";
    g.innerHTML = panelHTML(me);
    head.after(g);

    const forms = g.querySelectorAll(".acct-form");
    const toggles = g.querySelectorAll("[data-acct]");
    const show = name => {
      forms.forEach(f => {
        const on = f.dataset.form === name && f.hidden;
        f.hidden = !on; f.querySelector(".acct-err").textContent = "";
        if (on) { const i = f.querySelector("input:not([hidden])"); if (i) i.focus(); }
      });
      toggles.forEach(t => t.setAttribute("aria-expanded", String(!g.querySelector(`[data-form="${t.dataset.acct}"]`).hidden)));
    };
    toggles.forEach(t => t.addEventListener("click", () => show(t.dataset.acct)));
    g.querySelectorAll("[data-cancel]").forEach(b => b.addEventListener("click", () => show(null)));
    g.querySelector("#acct-signout").addEventListener("click", signOut);
    const everywhere = g.querySelector("#acct-everywhere");
    everywhere.addEventListener("click", async () => {
      if (!everywhere.dataset.sure) { everywhere.dataset.sure = "1"; everywhere.textContent = "Sign out on every device? Tap again"; everywhere.classList.add("acct-danger"); return; }
      everywhere.disabled = true;
      if (ops.size) await flush();
      try { await sb.auth.signOut({ scope: "global" }); } catch (e) {}
      clearLocal(); await Promise.all([IDB.clear("ops"), IDB.clear("snaps")]);
      location.replace("welcome.html");
    });
    const syncEl = g.querySelector("#acct-sync");
    addEventListener("orbit-sync", () => { if (syncEl.isConnected) syncEl.textContent = syncText(); });
    const pw = g.querySelector('[data-form="password"] [name="next"]'), pwHint = g.querySelector(".acct-strength");
    pw.addEventListener("input", () => { pwHint.textContent = strength(pw.value); });
    g.querySelector("#acct-export").addEventListener("click", () => exportData().catch(e => say(e.message)));

    const handle = (name, fn) => {
      const f = g.querySelector(`[data-form="${name}"]`);
      f.addEventListener("submit", async e => {
        e.preventDefault();
        const btn = f.querySelector('[type="submit"]'), err = f.querySelector(".acct-err");
        btn.disabled = true; err.textContent = "";
        try { await fn(f); } catch (x) { err.textContent = x.message; } finally { btn.disabled = false; }
      });
    };
    handle("name", async f => {
      const name = f.name.value.trim().replace(/\s+/g, " ").slice(0, 40);
      if (!name) throw new Error("Please enter a display name.");
      const { error } = await sb.auth.updateUser({ data: { name } });
      if (error) throw new Error(error.message);
      me.name = name;
      g.querySelector("#acct-name").textContent = me.name;
      g.querySelector(".acct-avatar").textContent = OrbitUtil.initials(me.name); g.querySelector(".acct-avatar").classList.remove("has-pic");
      document.querySelectorAll(".o-avatar").forEach(a => { a.textContent = OrbitUtil.initials(name); a.classList.remove("has-pic"); });
      greet(me); show(null); say("Display name updated.");
    });
    handle("email", async f => {
      const email = f.email.value.trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Please enter a valid email address.");
      if (email === me.email.toLowerCase()) throw new Error("That’s already your email.");
      if (me.hasPassword) await verifyPassword(me.email, f.password.value).catch(() => { throw new Error("That password isn’t right."); });
      const { error } = await sb.auth.updateUser({ email }, { emailRedirectTo: new URL("login.html", location.href).href });
      if (error) throw new Error(/rate limit/i.test(error.message) ? "Too many emails have been sent recently. Please try again in an hour." : /already/i.test(error.message) ? "There’s already an account with that email." : error.message);
      f.reset(); show(null); say(`Check ${email} and ${me.email} for confirmation links.`);
    });
    handle("password", async f => {
      if (f.next.value.length < 8) throw new Error("Your new password needs at least 8 characters.");
      if (me.hasPassword) await verifyPassword(me.email, f.current.value).catch(() => { throw new Error("Your current password isn’t right."); });
      const { error } = await sb.auth.updateUser({ password: f.next.value });
      if (error) throw new Error(/same/i.test(error.message) ? "That’s the password you already have." : error.message);
      if (me.hasPassword) { try { await sb.auth.signOut({ scope: "others" }); } catch (e) {} }
      const added = !me.hasPassword;
      me.hasPassword = true;
      f.reset(); pwHint.textContent = ""; show(null); say(added ? "Password added. You can now sign in with your email too." : "Password updated.");
    });
    handle("import", async f => {
      const file = f.file.files[0];
      if (!file) throw new Error("Choose a backup file first.");
      let data;
      try { data = JSON.parse(await file.text()); } catch (e) { throw new Error("That file isn’t an Orbit backup."); }
      const n = await importData(data);
      say(`Restored ${n} item${n === 1 ? "" : "s"}. Reloading…`);
      setTimeout(() => location.reload(), 900);
    });
    handle("delete", async f => {
      if (me.hasPassword) await verifyPassword(me.email, f.password.value);
      else if (f.word.value.trim().toUpperCase() !== "DELETE") throw new Error("Type DELETE to confirm.");
      const { error } = await sb.rpc("delete_my_account");
      if (error) throw new Error(error.message);
      clearLocal(); IDB.clear("ops"); IDB.clear("snaps");
      try { await sb.auth.signOut({ scope: "local" }); } catch (e) {}
      toLogin("?deleted=1");
    });
  }

  function greet(me) {
    const el = document.getElementById("greeting");
    if (!el) return;
    const base = el.dataset.base || el.textContent.replace(/,.*$/, "");
    el.dataset.base = base;
    const first = me.name.split(" ")[0];
    el.textContent = first ? `${base}, ${first}` : base;
  }

  const ready = new Promise(r => (document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", r) : r()));
  Promise.all([mePromise, ready]).then(([me]) => { mountPanel(me); greet(me); }).catch(() => {});
})();
