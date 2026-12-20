/* Orbit: The Vault — past papers you answer on the site, marked question by question.

   Papers live in vault/papers/<subject>/<id>.json and are listed in vault/index.json
   (built by tools/vault_build.py; the format is in vault/README.md).

   Routes (all under the "vault" tab):
     #vault                       browse, filter and search
     #vault/paper/<paperId>       a paper's cover and questions
     #vault/check                 checks every paper's topic tags against the site

   Saved per person (account docs, or this device when signed out):
     data/users/<uid>/vault/attempts/<paperId>   status, answers, marks
     data/users/<uid>/vault/prefs                feedback mode and other choices */
(function () {
  "use strict";
  const view = document.getElementById("view-vault");
  if (!view) return;

  /* ---------- small helpers ---------- */
  const H = OrbitUtil.esc;
  const say = m => (typeof toast === "function" ? toast(m) : console.log(m));
  const CHEV = '<svg class="vt-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
  const ICON = {
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>',
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
  };
  const TYPE_LABEL = { mcq: "Multiple choice", short: "Short answer", calc: "Calculation", extended: "Extended response", diagram: "Diagram or graph" };
  const STATUS_LABEL = { new: "Not started", going: "In progress", done: "Completed" };
  /* Speaking tests (format "speaking") are cards to prepare and practise from: no answer boxes, no marking */
  const isSpeaking = m => !!m && m.format === "speaking";

  /* Question text uses a tiny, safe markup: **bold**, *italic*, x^{2}, CO_{2},
     a blank line for a new paragraph and a single line break for <br>. */
  function inline(s) {
    return H(s)
      .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
      .replace(/\^\{(.+?)\}/g, "<sup>$1</sup>")
      .replace(/_\{(.+?)\}/g, "<sub>$1</sub>")
      .replace(/(^|[\s(])\*(?=\S)(.+?)\*(?=[\s).,;:!?]|$)/g, "$1<i>$2</i>")
      .replace(/\n/g, "<br>");
  }
  const fmt = s => String(s || "").split(/\n{2,}/).map(p => `<p>${inline(p)}</p>`).join("");
  const plain = s => String(s || "").replace(/\*\*|\*|\^\{|_\{|\}/g, "").replace(/\s+/g, " ").trim();
  const mins = m => m >= 60 ? `${Math.floor(m / 60)} hr${m % 60 ? ` ${m % 60} mins` : ""}` : `${m} mins`;
  const fold = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

  /* ---------- the site's topics (shared with every subject page) ---------- */
  let TOPICS = null;
  function topics() {
    if (TOPICS) return TOPICS;
    TOPICS = new Map();
    (typeof ALL_SUBS !== "undefined" ? ALL_SUBS : []).forEach(s => TOPICS.set(s.key, {
      key: s.key, name: s.name, group: s.group, topic: s.topic.name, topicId: s.topic.id,
      subject: s.topic.def.subject, view: s.topic.def.view,
    }));
    return TOPICS;
  }
  const subjectDef = name => (typeof SUBJECTS !== "undefined" ? SUBJECTS : []).find(d => d.subject === name);
  const subjectIcon = name => (window.orbitSubjectIcon ? orbitSubjectIcon(name) : "");
  const subjectColour = name => { const d = subjectDef(name); return (d && typeof O_SUBJECT_COLOURS !== "undefined" && O_SUBJECT_COLOURS[d.view]) || "var(--ink-faint)"; };
  const subjectOrder = name => { const i = (typeof SUBJECTS !== "undefined" ? SUBJECTS : []).findIndex(d => d.subject === name); return i < 0 ? 99 : i; };

  /* ---------- papers ---------- */
  const V = { index: null, indexErr: null, papers: new Map(), loading: new Map(), virtual: new Map() };
  /* The list of papers: the samples published with the site, plus exam board papers kept
     privately in Supabase (vault_papers), which only admins and their friends can read. */
  const sbc = () => window.orbitAuth && window.orbitAuth.client;
  const sortKey = m => [m.subject, m.board, m.tier || "", String(9999 - (m.year || 0)), m.series, String(m.paperNum || 0).padStart(3, "0"), m.id].join("\u0001");
  // A stalled account or network request must not block the other catalogue.
  async function bounded(request, ms=15000) {
    let timer;
    try {
      return await Promise.race([request, new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error("Vault request timed out")), ms);
      })]);
    } finally { clearTimeout(timer); }
  }
  // The summary includes every question. Read a few papers at a time in
  // primary-key order, with a fresh deadline for each batch.
  function privateFailure({status,error}) {
    if (status===401 || /JWT/i.test(error?.message)) return "session";
    if (status===403 || error?.code==="42501") return "locked";
    if (error?.code==="57014" || status===408 || status===504) return "timeout";
    if (/does not exist|schema cache/i.test(error?.message)) return "setup";
    if (status===0) return "network";
    if (status===429 || status>=500) return "busy";
    return "error";
  }
  async function privateBatch(sb, after, size) {
    const controller = new AbortController();
    try {
      let query = sb.from("vault_papers").select("id,summary").order("id").limit(size);
      if (after) query = query.gt("id",after);
      const response = await bounded(query.abortSignal(controller.signal),45000);
      if (response.error) return {error:privateFailure(response)};
      return {rows:response.data || []};
    } catch (error) {
      controller.abort();
      return {error:error.message==="Vault request timed out" ? "timeout" : "network"};
    }
  }
  // A small directory keeps individual papers accessible during a slow question index download.
  async function loadDirectory(sb, directory) {
    const query = sb.from("vault_papers").select("id,subject:summary->>subject,paper:summary->>paper,series:summary->>series").order("id");
    const {data,error} = await bounded(query,15000);
    if (error || V.directory !== directory) return;
    for (const row of data || []) if (row.id && row.subject) directory.set(row.id,row);
    if (directory.size && parse()?.page === "home") render();
  }
  async function loadPrivateList(publish, directory) {
    const sb = sbc();
    if (!sb || !window.orbitAuth.me) return "session";
    try { await bounded(window.orbitAuth.me(),30000); }
    catch { return "session"; }
    loadDirectory(sb,directory).catch(()=>{}); // Optional shortcut, full list reports failures.
    let after = null, size = 10;
    while (true) {
      let result = await privateBatch(sb,after,size);
      if (["timeout","busy","network"].includes(result.error) && navigator.onLine) {
        size = 3;
        await new Promise(resolve=>setTimeout(resolve,1000));
        result = await privateBatch(sb,after,size);
      }
      if (result.error) return result.error;
      const rows = result.rows;
      if (!rows.length && !after) {
        const access = await bounded(sb.rpc("can_read_vault"),10000);
        if (access.error) return privateFailure(access);
        return access.data===false ? "locked" : null;
      }
      if (!rows.length) return null;
      const last = rows[rows.length-1].id;
      if (!last || last===after) return "error";
      if (!publish(rows.map(r=>({...r.summary,id:r.id,private:true,file:""})))) return null;
      if (rows.length<size) return null;
      after = last;
    }
  }
  async function loadPublicList() {
    if (window.orbitPublicVault) return window.orbitPublicVault;
    const res = await fetch("vault/index.json", { cache:"no-cache" });
    if (!res.ok) throw new Error(res.status);
    const { papers } = await res.json();
    if (!Array.isArray(papers)) throw new Error("Invalid paper catalogue");
    return { papers };
  }
  function loadIndex() {
    if (V.indexLoading || V.index) return V.indexLoading || Promise.resolve(V.index);
    V.index = [];
    V.privateErr = V.indexErr = null;
    const entries = new Map();
    V.directory = new Map();
    V.publish = publish;
    function publish(papers,isPrivate,notify=true) {
      if (V.publish !== publish) return false;
      const route = parse();
      const waiting = route?.id && !meta(route.id);
      for (const m of papers) {
        if (!m?.id || !m.subject || !Array.isArray(m.parts) || m.parts.some(p=>p?.id == null)) {
          V.indexErr = "invalid";
          continue;
        }
        // Some earlier uploads have untagged questions. They are still answerable.
        for (const p of m.parts) if (!Array.isArray(p.topics)) p.topics = [];
        if (isPrivate || !entries.has(m.id)) entries.set(m.id,m);
      }
      V.index = [...entries.values()].sort((a,b)=>sortKey(a).localeCompare(sortKey(b)));
      if (notify && papers.length && route && (route.page==="home" || (waiting && meta(route.id)))) render();
      return true;
    }
    V.publicPending = true;
    const publicList = bounded(loadPublicList()).then(({papers})=>publish(papers,false))
      .catch(()=>{ if (V.indexLoading===pending) V.indexErr="error"; })
      .finally(()=>{
        if (V.publish !== publish) return;
        V.publicPending = false;
        const id = parse()?.id;
        if (id && !meta(id) && !isVirtualId(id)) render();
      });
    const privateList = loadPrivateList(rows=>publish(rows,true),V.directory)
      .catch(error=>error.message==="Vault request timed out"?"timeout":"error")
      .then(error=>{ if (V.indexLoading===pending) V.privateErr=error; });
    const pending = Promise.all([publicList,privateList])
      .then(() => V.index)
      .finally(() => { if (V.indexLoading === pending) V.indexLoading = null; });
    V.indexLoading = pending;
    return pending;
  }
  function reloadIndex() {
    V.index = V.indexLoading = null;
    // Keep generated papers and their metadata together across catalogue retries.
    for (const id of V.papers.keys()) {
      if (!isGenId(id) && id !== A?.id) {
        V.papers.delete(id);
        V.virtual.delete(id);
        redoReady.delete(id);
      }
    }
    return loadIndex();
  }
  const meta = id => (V.index || []).find(p => p.id === id) || V.virtual.get(id);
  const listed = () => true;
  const backHTML = () => `<a class="vt-back" href="#vault">${ICON.back}The Vault</a>`;
  function loadPaper(id) {
    if (V.papers.has(id)) return Promise.resolve(V.papers.get(id));
    if (V.loading.has(id)) return V.loading.get(id);
    const m = meta(id);
    const publish = V.publish;
    const privatePaper = !m || m.private;
    if (privatePaper && !sbc()) return Promise.reject(new Error("Session unavailable"));
    const bundled = !privatePaper && window.orbitPublicVault?.files[m.file];
    const p = bounded(privatePaper
      ? sbc().from("vault_papers").select("data").eq("id", id).maybeSingle().then(({ data, error }) => { if (error || !data) throw new Error("not found"); return data.data; })
      : bundled ? JSON.parse(JSON.stringify(bundled))
      : fetch(m.file, { cache: "no-cache" }).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }), privatePaper ? 45000 : 15000)
      .then(d => {
        if (privatePaper && !meta(id)) {
          if (!publish([{...summaryOf(d),id}],true,false) || !meta(id)) throw new Error("Missing paper details");
        }
        prepare(d);
        V.papers.set(id, d);
        V.loading.delete(id);
        return d;
      })
      .catch(e => { V.loading.delete(id); throw e; });
    V.loading.set(id, p);
    return p;
  }
  /* Alternatives ("answer either 01 or 02") share an alt group and count once.
     A slot is one part, or a group of alternatives. */
  function slotsOf(parts) {
    const out = [], groups = new Map();
    parts.forEach(p => {
      if (!p.alt) return out.push([p]);
      if (!groups.has(p.alt)) { const g = []; groups.set(p.alt, g); out.push(g); }
      groups.get(p.alt).push(p);
    });
    return out;
  }
  /* The parts that count: from each group, the best-marked answer, else the one answered, else the first */
  function chosenParts(parts, answers) {
    return slotsOf(parts).map(g => {
      if (g.length === 1) return g[0];
      const marked = g.filter(p => (answers[p.id] || {}).mark).sort((a, b) => answers[b.id].mark.awarded - answers[a.id].mark.awarded);
      return marked[0] || g.find(p => isAnswered(answers[p.id])) || g[0];
    });
  }
  const slotAnswered = (g, answers) => g.some(p => isAnswered(answers[p.id]));
  /* Flat list of markable parts, each knowing its question */
  function prepare(d) {
    d.parts = [];
    d.questions.forEach(q => q.parts.forEach((p, i) => { if (!Array.isArray(p.topics)) p.topics = []; p.q = q; p.first = i === 0; d.parts.push(p); }));
  }

  /* ---------- saved progress ---------- */
  const S = { mode: "loading", attempts: {}, prefs: {}, col: null, prefsDoc: null, db: null, base: "" };
  let A = null; // the paper open for answering
  const LS_ATT = "orbit-vault-attempts", LS_PREFS = "orbit-vault-prefs";
  const readLS = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || "null") || d; } catch (e) { return d; } };
  const writeLS = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  function useLocal() {
    if (S.mode !== "loading") return;
    S.mode = "local";
    S.attempts = readLS(LS_ATT, {});
    S.prefs = readLS(LS_PREFS, {});
    document.dispatchEvent(new Event("orbit:history"));
    syncRateButtons();
    render();
  }
  async function initStore() {
    const fallback = setTimeout(useLocal, 10000);
    try {
      if (!window.orbitStore || typeof window.orbitStore.use !== "function") throw new Error("no runtime");
      const db = await window.orbitStore.use("db"), user = db ? await window.orbitStore.use("user") : null;
      const uid = user ? await user.id() : null;
      if (!db || !uid) throw new Error("no store");
      S.db = db; S.base = `data/users/${uid}/vault`;
      S.col = db.collection(`${S.base}/attempts`);
      S.prefsDoc = db.doc(`${S.base}/prefs`);
      S.prefsDoc.onSnapshot(snap => { S.prefs = (snap.exists && snap.data()) || {}; syncRateButtons(); }, () => {});
      S.col.onSnapshot(snap => {
        clearTimeout(fallback);
        const first = S.mode !== "db";
        if (first && V.privateErr === "error") reloadIndex().then(() => { if (!A) render(); });
        S.mode = "db";
        S.attempts = Object.fromEntries(snap.docs.map(d => [d.id, d.data()]));
        /* While a paper is open for answering, its working copy wins and the page isn't redrawn */
        if (A) S.attempts[A.id] = A.att;
        if (A && !first) return;
        document.dispatchEvent(new Event("orbit:history"));
        render();
      }, () => { clearTimeout(fallback); S.col = null; useLocal(); });
    } catch (e) { clearTimeout(fallback); useLocal(); }
  }
  /* Saves throw on failure, so callers can retry */
  async function saveAttempt(id, data) {
    data.updatedAt = Date.now();
    S.attempts[id] = data;
    if (S.mode === "db" && S.col) await S.col.doc(id).set(data);
    else writeLS(LS_ATT, S.attempts);
  }
  function savePrefs(patch) {
    Object.assign(S.prefs, patch);
    if (S.mode === "db" && S.prefsDoc) S.prefsDoc.set({ ...S.prefs }).catch(() => {});
    else writeLS(LS_PREFS, S.prefs);
  }
  /* Handwriting: one doc per answer, so typing doesn't re-upload drawings */
  const inkPath = (id, part) => `${id}--${part}`;
  async function loadInk(id, part) {
    if (S.mode === "db" && S.db) { const snap = await S.db.doc(`${S.base}/ink/${inkPath(id, part)}`).get(); return snap.exists ? snap.data() : null; }
    return readLS("orbit-vault-ink:" + inkPath(id, part), null);
  }
  async function saveInk(id, part, data) {
    if (S.mode === "db" && S.db) await S.db.doc(`${S.base}/ink/${inkPath(id, part)}`).set(data);
    else { try { localStorage.setItem("orbit-vault-ink:" + inkPath(id, part), JSON.stringify(data)); } catch (e) { throw new Error("This device is out of space for drawings."); } }
  }
  /* Clearing progress: "going" (in progress), "done" (completed) or "all".
     Removes the attempts and their handwriting; results already added to Grades
     and Past papers stay unless unlog is true. Returns how many were cleared. */
  const clearFilter = which => (id, a) => a && (which === "all" || which === id || (which === "done" && a.status === "completed") || (which === "going" && a.status !== "completed"));
  async function clearAttempts(which, unlog) {
    const keep = clearFilter(which);
    const ids = Object.keys(S.attempts).filter(id => keep(id, S.attempts[id]));
    if (!ids.length) return 0;
    // Drop an open copy without saving it, so it can't write the attempt back
    if (A && ids.includes(A.id)) { clearTimeout(SAVE.attempt); SAVE.ink.forEach(t => clearTimeout(t)); SAVE.ink.clear(); A.inks.forEach(x => x?.destroy()); A = null; }
    let inks = [];
    if (S.mode === "db" && S.db) { try { inks = (await S.db.collection(`${S.base}/ink`).get()).docs.map(d => d.id); } catch (e) {} }
    else { try { inks = Object.keys(localStorage).filter(k => k.startsWith("orbit-vault-ink:")).map(k => k.slice(18)); } catch (e) {} }
    await Promise.all(ids.map(async id => {
      if (unlog && S.attempts[id].logged && !S.attempts[id].logged.removed) await unlogResult(id);
      const mine = inks.filter(k => k.startsWith(id + "--"));
      if (S.mode === "db" && S.col) {
        await S.col.doc(id).delete();
        await Promise.all(mine.map(k => S.db.doc(`${S.base}/ink/${k}`).delete().catch(() => {})));
      } else mine.forEach(k => { try { localStorage.removeItem("orbit-vault-ink:" + k); } catch (e) {} });
      delete S.attempts[id];
    }));
    if (S.mode !== "db") writeLS(LS_ATT, S.attempts);
    return ids.length;
  }
  /* Two taps for anything that deletes: the first asks, the second does it */
  function sure(btn, question) {
    if (btn.dataset.sure) return true;
    btn.dataset.sure = "1"; btn.dataset.was = btn.textContent; btn.textContent = question; btn.classList.add("vt-danger");
    setTimeout(() => { if (btn.isConnected && btn.dataset.sure) { delete btn.dataset.sure; btn.textContent = btn.dataset.was; btn.classList.remove("vt-danger"); } }, 5000);
    return false;
  }

  /* Self-marked papers: no answer boxes, just the questions, the mark scheme and "Your mark".
     A paper can ask for it with "selfMark": true; these subjects always use it. */
  const SELF_MARK_SUBJECTS = new Set(["English Literature"]);
  const selfMode = d => !!d && (d.selfMark === true || SELF_MARK_SUBJECTS.has(d.subject));
  const isAnswered = x => !!(x && (String(x.text || "").trim() || String(x.final || "").trim() || (x.choice && x.choice.length) || x.ink > 0 || (x.mark && x.mark.by === "self")));

  /* Status of a paper for this person */
  function statusOf(m) {
    if (isSpeaking(m)) return { key: "view", label: "Speaking cards" };
    const a = S.attempts[m.id];
    if (!a) return { key: "new", label: STATUS_LABEL.new };
    if (a.status === "completed") {
      const score = a.score ?? 0, total = a.total ?? m.totalMarks;
      return { key: "done", label: `${score}/${total}`, pct: total ? Math.round(score / total * 100) : 0, score, total };
    }
    const slots = slotsOf(m.parts), answered = slots.filter(g => slotAnswered(g, a.answers || {})).length;
    return { key: "going", label: `${answered}/${slots.length} ${selfMode(m) ? "marked" : "answered"}`, pct: Math.round(answered / slots.length * 100) };
  }
  const statusPill = st => st.key === "view" ? `<span class="vt-status" data-s="view"><i aria-hidden="true"></i>${H(st.label)}</span>` : `<span class="vt-status" data-s="${st.key}"><i aria-hidden="true"></i>${st.key === "done" ? `Completed · <b>${H(st.label)}</b>` : H(st.key === "going" ? `In progress · ${st.label}` : st.label)}</span>`;

  /* ---------- browse state ---------- */
  const UI_KEY = "orbit-vault-ui";
  const ui = Object.assign({ subject: "all", status: "all", year: "all", tier: "all", board: "all", q: "" }, readLS(UI_KEY, {}));
  const saveUI = () => writeLS(UI_KEY, { subject: ui.subject, status: ui.status, year: ui.year, tier: ui.tier, board: ui.board });

  /* ---------- routing ---------- */
  function parse() {
    const parts = (location.hash || "").slice(1).split("/");
    if (parts[0] !== "vault") return null;
    if (parts[1] === "aqa") return {page:"aqa",id:parts[2]};
    if (parts[1] === "paper" && parts[2]) return { page: parts[3] === "answer" ? "answer" : parts[3] === "review" ? "review" : "paper", id: decodeURIComponent(parts[2]), part: parts[4] ? decodeURIComponent(parts[4]) : null };
    if (parts[1] === "check") return { page: "check" };
    if (parts[1] === "admin") return { page: "admin" };
    if (parts[1] === "redo") { const sub = parts[2] ? decodeURIComponent(parts[2]) : "all"; return { page: "answer", id: redoId(sub), part: null, redo: sub }; }
    if (parts[1] === "topic" && parts[2]) { const key = decodeURIComponent(parts[2]); return { page: "answer", id: topicId(key), part: null, topic: key }; }
    return { page: "home" };
  }
  function crumbs(r, extra) {
    const c = document.querySelector(".o-crumbs");
    if (!c) return;
    c.innerHTML = r.page === "home"
      ? `<a class="o-home" href="#home">Orbit</a><i aria-hidden="true"></i><b>The Vault</b>`
      : `<a href="#vault">The Vault</a><i aria-hidden="true"></i><b>${H(extra || "")}</b>`;
  }

  let lastRoute = "";
  function render() {
    const r = parse();
    if (!r) return;
    const key = location.hash;
    const fresh = key !== lastRoute;
    lastRoute = key;
    if (!V.index) loadIndex();
    if (r.page === "aqa") return renderBooklet(r);
    if (r.id && !isVirtualId(r.id) && !meta(r.id) && (V.directory.has(r.id) || !V.publicPending)) {
      return waitForPaper(r);
    }
    if (V.indexLoading && r.id && !isGenId(r.id) && !meta(r.id)) {
      view.innerHTML = skeleton();
      return;
    }
    if (r.redo && !redoReady.has(r.id)) {
      if (S.mode === "loading") { view.innerHTML = skeleton(); return; }
      view.innerHTML = skeleton();
      freshRedo(r.id).then(() => { redoReady.add(r.id); render(); }).catch(() => { redoReady.add(r.id); render(); });
      return;
    }
    if (r.id && isVirtualId(r.id) && !V.papers.has(r.id)) {
      if (isRedoId(r.id) && S.mode === "loading") { view.innerHTML = skeleton(); return; }
      view.innerHTML = skeleton();
      buildVirtual(r.id).then(d => { if (d) render(); else view.innerHTML = `<a class="vt-back" href="#vault">${ICON.back}The Vault</a><p class="empty">${isRedoId(r.id) ? "Nothing to redo. Every question you’ve lost marks on has been put right." : "There are no questions on that topic in the Vault yet."}</p>`; })
        .catch(() => { view.innerHTML = `<a class="vt-back" href="#vault">${ICON.back}The Vault</a><p class="empty">Couldn’t load those questions. Check your connection and try again.</p>`; });
      return;
    }
    if (r.page !== "paper" && r.id && isSpeaking(meta(r.id))) { location.replace(`#vault/paper/${encodeURIComponent(r.id)}`); return; }
    if (r.page === "answer") return renderAnswer(r);
    if (A) closeAnswer();
    if (r.page === "review") return renderReview(r);
    if (r.page === "paper") return renderPaper(r, fresh);
    if (r.page === "check") return renderCheck(r);
    if (r.page === "admin") return renderAdmin(r);
    const year = ui.year;
    try { renderHome(r, fresh); }
    catch (error) {
      console.error("Vault library", error);
      view.innerHTML = head() + `<p role="alert">Couldn’t display the full library. <button class="chip" data-vt="retry">Try again</button></p>
        <div class="desk-stack">${V.index.map(m => `<a class="desk-link" href="#vault/paper/${encodeURIComponent(m.id)}">${H(m.subject)} · ${H(m.paper)} · ${H(m.series)}</a>`).join("")}</div>`;
    }
    if (V.indexLoading && !V.index.length) ui.year = year;
  }
  const TABS = `<div class="o-ptabs" role="tablist" aria-label="The Vault"><a href="#vault" role="tab" aria-selected="CUR1">Past papers</a><a href="#past-papers" role="tab" aria-selected="CUR2">Logged papers</a></div>`;
  function catalogueStatus() {
    if (V.indexLoading) return '<p class="vt-res" role="status">Checking for uploaded past papers…</p>';
    const messages = [];
    if (V.privateErr === "locked") messages.push("Private papers need access from the site administrator.");
    else if (V.privateErr === "setup") messages.push("Private paper storage needs setting up.");
    else if (V.privateErr === "session") messages.push("Couldn’t confirm your session. Sign in again to see your papers.");
    else if (V.privateErr === "network") messages.push("Couldn’t reach the private library. Check your connection.");
    else if (V.privateErr === "timeout") messages.push("The private library took too long to respond.");
    else if (V.privateErr === "busy") messages.push("The private library is busy. Try again shortly.");
    else if (V.privateErr) messages.push("Couldn’t load the private paper list.");
    if (V.indexErr) messages.push(V.indexErr === "invalid" ? "Some paper details are incomplete." : "Couldn’t load the public paper list.");
    if (!messages.length) return "";
    return `<p role="status" class="vt-res">${messages.join(" ")} <button type="button" class="chip sm" data-vt="retry">Try again</button></p>`;
  }
  const head = (showStatus=true) => `<div class="page-head"><h1 class="page-title">The Vault</h1><p class="page-sub">Choose a series, answer the paper and check your work against the mark scheme.</p></div>${TABS.replace("CUR1","true").replace("CUR2","false")}${showStatus ? catalogueStatus() : ""}`;
  const skeleton = () => head() + `<div class="vt-skel" aria-hidden="true"><i></i><i></i><i></i></div>`;

  /* ---------- browse ---------- */
  function haystack(m) {
    if (m._hay) return m._hay;
    const T = topics();
    const tnames = [...new Set(m.parts.flatMap(p => p.topics))].map(k => T.get(k)).filter(Boolean).flatMap(t => [t.name, t.group, t.topic]);
    m._hay = fold([m.subject, m.board, m.spec, m.tier, m.series, m.year, m.paper, m.title, ...tnames].join(" "));
    m.parts.forEach(p => { p._hay = fold(p.text + " " + p.topics.map(k => (T.get(k) || {}).name || "").join(" ")); });
    return m._hay;
  }
  const bookmarked = (id,pid) => (S.prefs.savedQuestions || []).includes(id+"::"+pid);
  function search(list, q) {
    const words = fold(q).split(/\s+/).filter(Boolean);
    if (!words.length && !ui.marks && !ui.saved && !ui.challenge) return list.map(m => ({ m, hits: [] }));
    const out = [];
    list.forEach(m => {
      const hay = haystack(m);
      const hits = m.parts.filter(p => words.every(w => p._hay.includes(w) || hay.includes(w))
        && (!ui.saved || bookmarked(m.id,p.id))
        && (!ui.marks || +ui.marks === p.marks)
        && (!ui.challenge || ui.challenge === (p.marks<=2?"Short":p.marks<=4?"Standard":"Extended")));
      if ((ui.saved || ui.marks || ui.challenge) && !hits.length) return;
      if (words.every(w => hay.includes(w) || m.parts.some(p => p._hay.includes(w))) || hits.length) {
        const paperMatch = words.every(w => hay.includes(w));
        out.push({ m, hits: paperMatch && !hits.length ? [] : hits });
      }
    });
    return out;
  }

  /* ---------- the Vault home: one subject at a time, like a subject page ----------
     The subjects are tabs in the top bar, in the order you drag them into (saved on this device). */
  // Independent of account sync. Keep the chosen series when the Vault refreshes.
  const official = window.orbitAQA || {};
  const seriesChoice = new Map();
  // Keep the board's PDFs on its server. Only a student's own work goes into attempts.
  const boardPapers = new Map();
  const boardId = p => "aqa-" + p.qp.split("/").pop().split(".")[0];
  for (const [subject, course] of Object.entries(official)) {
    for (const p of course.papers) if (p.qp) boardPapers.set(boardId(p), { ...p, subject });
  }
  function bookletRow() {
    const id = String(A.d.parts.length + 1);
    const a = answerOf(id);
    const part = {id, label:"Question " + id, type:"extended", lines:6, topics:[]};
    A.d.parts.push(part);
    const list = view.querySelector(".aqa-answers");
    list.insertAdjacentHTML("beforeend", `<article class="vt-part glass" id="vt-p-${id}" data-part="${id}">
      <label>Question <input class="input" data-entry="number" maxlength="24" value="${H(a.number ?? id)}" aria-label="Question number"></label>
      ${answerHTML(part,a)}
      <label>Self-mark <input class="input" type="number" min="0" step="1" data-entry="points" value="${H(a.points ?? "")}" aria-label="Marks awarded">
      / <input class="input" type="number" min="1" step="1" data-entry="possible" value="${H(a.possible ?? "")}" aria-label="Marks available"></label>
    </article>`);
    if ((a.mode || defaultMode(part)) === "ink") mountInk(id);
    return list.lastElementChild;
  }
  function bookletScore() {
    let total = 0, earned = 0;
    for (const a of Object.values(A.att.answers)) {
      if (!a.possible && !a.points) continue;
      if (!a.points || !a.possible) continue;
      if (!Number.isInteger(+a.points) || !Number.isInteger(+a.possible) || +a.points < 0 || +a.points > +a.possible || +a.possible < 1) {
        view.querySelector(".aqa-score").textContent = "Check your marks";
        return;
      }
      total += +a.possible;
      earned += +a.points;
    }
    view.querySelector(".aqa-score").textContent = total ? `${earned} / ${total} marked` : "";
  }
  function renderBooklet(r) {
    if (A?.id === r.id && view.querySelector(".aqa-book")) return;
    if (A) closeAnswer();
    const paper = boardPapers.get(r.id);
    if (!paper) { view.innerHTML = backHTML() + "<p>Paper unavailable.</p>"; return; }
    if (S.mode === "loading") { view.innerHTML = backHTML() + '<p role="status">Checking saved answers…</p>'; return; }
    ui.subject = paper.subject;
    seriesChoice.set(ui.subject,paper.series);
    const title = [paper.subject, paper.title, paper.series].join(" · ");
    crumbs(r,title);
    const att = S.attempts[r.id] ? JSON.parse(JSON.stringify(S.attempts[r.id])) :
      {paperId:r.id, status:"in-progress", startedAt:Date.now(), answers:{}};
    A = {id:r.id, d:{id:r.id, subject:paper.subject, parts:[], booklet:true}, att, inks:new Map()};
    const resources = [["qp","Paper"],["ms","Mark scheme"],["extra","Insert"]].filter(([k])=>paper[k]);
    view.innerHTML = backHTML() + `<h2>${H(title)}</h2><div class="aqa-book">
      <section><div class="aqa-tools">${resources.map(([k,label])=>`<button type="button" class="chip sm" data-resource="${k}" aria-pressed="${k==="qp"}">${label}</button>`).join("")}
      <a target="_blank" rel="noopener noreferrer" href="${H(paper.qp)}">Open PDF ↗</a></div>
      <iframe title="AQA exam resource" referrerpolicy="no-referrer" src="${H(paper.qp)}"></iframe></section>
      <section><div class="aqa-tools"><b>Answers</b><span id="vt-save" role="status"></span><b class="aqa-score"></b></div>
      <div class="aqa-answers"></div><button class="primary" data-add-answer>+ Add question</button></section></div>`;
    const count = Object.keys(att.answers).length || 1;
    for (let i=0;i<count;i++) bookletRow();
    view.querySelectorAll(".vt-ta").forEach(grow);
    bookletScore();
    setSaveState();
    view.querySelector("[data-add-answer]").onclick = () => {
      const row = bookletRow();
      touched(row.dataset.part);
      row.querySelector("input").focus();
    };
    const tools = view.querySelector(".aqa-tools");
    tools.onclick = e => {
      const key = e.target.dataset.resource;
      if (!key) return;
      tools.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b===e.target)));
      tools.querySelector("a").href = view.querySelector("iframe").src = paper[key];
    };
  }
  function officialPapers(subject) {
    const course = official[subject];
    if (!course) return "";
    const series = [...new Set(course.papers.map(p=>p.series))];
    const active = seriesChoice.get(subject) || series[0];
    const link = (url,label) => url ? `<a href="${H(url)}" target="_blank" rel="noopener noreferrer">${label} ↗</a>` : "";
    return `<section class="aqa-list desk-box glass" aria-label="AQA resources">
      <header><div><small>AQA ${course.spec}${course.higher?" · Higher":""}</small>
      <h2>${H(subject)}</h2></div>
      ${series.length>1?`<select class="input" aria-label="AQA exam series" data-series>${series.map(x=>`<option ${x===active?"selected":""}>${x}</option>`).join("")}</select>`:""}</header>
      ${course.papers.filter(p=>p.series===active).map(p=>`<div class="aqa-row"><b>${H(p.title)}</b>
        <div><a class="aqa-answer" href="#vault/aqa/${boardId(p)}">${S.attempts[boardId(p)] ? "Continue" : "Answer paper"} →</a>${link(p.qp,"Question paper")}${link(p.ms,"Mark scheme")}
        ${link(p.extra,"Insert")}</div></div>`).join("")}
      </section>`;
  }
  view.addEventListener("change",e=>{
    if (!e.target.matches("[data-series]")) return;
    seriesChoice.set(ui.subject,e.target.value);
    e.target.closest(".aqa-list").outerHTML=officialPapers(ui.subject);
    view.querySelector("[data-series]").focus({preventScroll:true});
  });
  const VORDER = "orbit-vault-order";
  function vaultSubjects(all) {
    const saved = readLS(VORDER, []), pos = s => { const i = saved.indexOf(s); return i < 0 ? 100 + subjectOrder(s) : i; };
    return [...new Set(all.map(m => m.subject).concat(Object.keys(official)))].sort((a, b) => pos(a) - pos(b));
  }
  function subTabsHTML(subjects) {
    return `<nav class="seg vt-subtabs" aria-label="Subjects" title="Drag to rearrange">${subjects.map(s => `<button type="button" data-seg="${H(s)}" data-vsub="${H(s)}" aria-selected="${s === ui.subject}">${H(s)}</button>`).join("")}</nav>`;
  }
  function renderHome(r, fresh) {
    const all = V.index.filter(listed);
    const subjects = vaultSubjects(all.concat([...V.directory.values()]));
    if (!subjects.includes(ui.subject)) ui.subject = subjects.find(s => all.some(m => m.subject === s)) || (subjects.includes("Maths") ? "Maths" : subjects[0]) || "all";
    ui.board = ui.tier = "all";
    if (!all.length && !subjects.length) {
      view.innerHTML = head() + `<div class="o-empty"><b>No papers yet</b><p>Past papers appear here once they’ve been uploaded on Manage papers.</p><a class="primary o-empty-go vt-adm-link" href="#vault/admin" hidden>Manage papers</a></div>`;
      checkAdmin().then(ok => { const l = view.querySelector(".vt-adm-link"); if (l) l.hidden = !ok; });
      crumbs(r); return;
    }
    const sub = ui.subject, mine = all.filter(m => m.subject === sub);
    const sts = mine.map(statusOf), done = mine.filter((m, i) => sts[i].key === "done"), going = sts.filter(x => x.key === "going").length;
    const avg = done.length ? Math.round(done.reduce((a, m) => a + statusOf(m).pct, 0) / done.length) : null;
    const years = [...new Set(mine.map(m => m.year).filter(Boolean).map(String))].sort().reverse();
    if (!years.includes(ui.year)) ui.year = "all";
    const pool = mine.filter(m => ui.year === "all" || String(m.year) === ui.year);
    const found = search(pool.filter(m => ui.status === "all" || statusOf(m).key === ui.status), ui.q);
    const pct = mine.length ? Math.round(100 * done.length / mine.length) : 0;
    view.style.setProperty("--paper-tone", subjectColour(sub));
    const shortcuts = [...V.directory.values()].filter(m=>m.subject===sub && !meta(m.id));

    view.innerHTML = head(false) + subTabsHTML(subjects) + `
      <header class="library-cover" ${!mine.length && official[sub] ? "hidden" : ""}>
        <div class="library-ring" ${mine.length ? "" : "hidden"} style="--progress:${pct}%" aria-label="${pct}% complete"><b>${pct}%</b></div>
        <div><small>${mine.length ? "Past papers" : "Paper studio"}</small><h2>${H(sub)}</h2>
          <p>${mine.length ? done.length + " of " + mine.length + " complete" : "No papers yet"}</p></div>
        <div class="library-stats" ${mine.length ? "" : "hidden"}><div><b>${going}</b>In progress</div><div><b>${avg === null ? "—" : avg + "%"}</b>Average mark</div></div>
      </header>
      ${continueHTML()}
      ${shortcuts.map(m=>`<a class="desk-link" href="#vault/paper/${encodeURIComponent(m.id)}">${H([m.series,m.paper || m.id].filter(Boolean).join(" · "))} · Open paper →</a>`).join("")}
      <div class="vt-shead" ${mine.length ? "" : "hidden"}>
        <h2>Interactive papers</h2>
        ${years.length > 1 ? `<select aria-label="Filter by year" data-f="year"><option value="all">All years</option>${years.map(y => `<option ${ui.year === y ? "selected" : ""}>${H(y)}</option>`).join("")}</select>` : ""}
        <div class="vt-search" role="search">${ICON.search}
          <input id="vt-q" type="search" placeholder="Find a paper or question" autocomplete="off" spellcheck="false" aria-label="Search ${H(sub)} papers" value="${H(ui.q)}">
          <button type="button" class="icon-btn vt-q-clear" data-vt="clear" aria-label="Clear search"${ui.q ? "" : " hidden"}>${ICON.x}</button>
        </div>
      </div>
      <div class="vt-filter" role="group"${mine.length ? "" : " hidden"} aria-label="Show">${["all", "new", "going", "done"].map(x => `<button type="button" data-f="status" data-v="${x}" aria-pressed="${ui.status === x}">${x === "all" ? "All" : STATUS_LABEL[x]} <span>${x === "all" ? pool.length : pool.filter(m => statusOf(m).key === x).length}</span></button>`).join("")}</div>
      ${mine.length ? `<div class="question-filters">
        <select data-f="marks" aria-label="Question marks"><option value="">All marks</option>${[...new Set(mine.flatMap(m=>m.parts.map(p=>p.marks)))].sort((a,b)=>a-b).map(n=>`<option value="${+n}" ${+ui.marks===n?"selected":""}>${+n} mark${n===1?"":"s"}</option>`).join("")}</select>
        <select data-f="challenge" aria-label="Estimated difficulty by marks"><option value="">All difficulty estimates</option>${["Short","Standard","Extended"].map((x,i)=>`<option value="${x}" ${ui.challenge===x?"selected":""}>${x} · ${["1–2","3–4","5+"][i]} marks</option>`).join("")}</select>
        <select data-f="saved" aria-label="Bookmarks"><option value="">All questions</option><option value="yes" ${ui.saved?"selected":""}>Bookmarked</option></select></div>` : ""}
      ${redoHTML()}
      ${mine.length || !official[sub] ? `<div id="vt-list" aria-live="polite">${listHTML(found)}</div>` : ""}
      ${officialPapers(sub)}
      ${catalogueStatus()}
      ${gradesHTML()}
      ${practiseHTML()}
      ${progressHTML(done.length, going)}
      <p class="vt-foot">${autoRate() ? "Your topic ratings update from your results (<a href=\"#settings\">Settings</a>). " : ""}Every paper is marked against its mark scheme. <a class="vt-adm-link" href="#vault/admin" hidden>Manage papers</a></p>`;
    checkAdmin().then(ok => { view.querySelectorAll(".vt-adm-link").forEach(l => { l.hidden = !ok; }); });
    crumbs(r);
    if (window.orbitFitTabs) window.orbitFitTabs();
  }

  /* Dragging the subject tabs into your own order (mouse: press and move; touch: hold, then move) */
  (function subTabDrag() {
    let d = null, suppress = false;
    const tabs = bar => [...bar.querySelectorAll(":scope > [data-vsub]:not(.o-seg-off)")];
    view.addEventListener("pointerdown", e => {
      const t = e.target.closest(".vt-subtabs > [data-vsub]"); if (!t || e.button > 0) return;
      d = { t, bar: t.parentElement, x0: e.clientX, y0: e.clientY, on: false, touch: e.pointerType !== "mouse", timer: 0 };
      if (d.touch) d.timer = setTimeout(() => { if (d && !d.on) { d.on = true; d.t.classList.add("dragging"); } }, 320);
    });
    addEventListener("pointermove", e => {
      if (!d) return;
      const moved = Math.abs(e.clientX - d.x0) + Math.abs(e.clientY - d.y0);
      if (!d.on) { if (d.touch) { if (moved > 8) { clearTimeout(d.timer); d = null; } return; } if (moved < 6) return; d.on = true; d.t.classList.add("dragging"); d.bar.classList.add("o-sorting"); }
      e.preventDefault();
      const over = tabs(d.bar).find(x => { if (x === d.t) return false; const r = x.getBoundingClientRect(); return e.clientX >= r.left && e.clientX <= r.right; });
      if (over) { const list = tabs(d.bar), after = list.indexOf(over) > list.indexOf(d.t); d.bar.insertBefore(d.t, after ? over.nextSibling : over); }
    }, { passive: false });
    const end = () => {
      if (!d) return; clearTimeout(d.timer);
      if (d.on) {
        d.t.classList.remove("dragging"); d.bar.classList.remove("o-sorting");
        const order = [...d.bar.querySelectorAll(":scope > [data-vsub]")].map(x => x.dataset.vsub);
        writeLS(VORDER, order);
        suppress = true; setTimeout(() => { suppress = false; }, 60);
        if (window.orbitFitTabs) window.orbitFitTabs();
      }
      d = null;
    };
    addEventListener("pointerup", end); addEventListener("pointercancel", end);
    view.addEventListener("click", e => {
      const t = e.target.closest("[data-vsub]"); if (!t) return;
      e.stopImmediatePropagation(); e.preventDefault();
      if (suppress) return;
      if (ui.subject !== t.dataset.vsub) { ui.saved = ui.marks = ui.challenge = ""; ui.subject = t.dataset.vsub; ui.year = "all"; ui.q = ""; ui.status = "all"; saveUI(); render(); scrollTo(0, 0); }
    }, true);
    view.addEventListener("touchmove", e => { if (d && d.on) e.preventDefault(); }, { passive: false });
    view.addEventListener("contextmenu", e => { if (d) e.preventDefault(); });
  })();

  /* Papers you're partway through, most recent first */
  function continueHTML() {
    if (ui.q || ui.status !== "all") return "";
    const going = V.index.filter(m => listed(m) && statusOf(m).key === "going" && (ui.subject === "all" || m.subject === ui.subject))
      .sort((a, b) => (S.attempts[b.id].updatedAt || 0) - (S.attempts[a.id].updatedAt || 0)).slice(0, 3);
    if (!going.length) return "";
    return `<section class="vt-continue"><p class="block-label">Pick up where you left off</p><div class="vt-cont-row">${going.map(m => {
      const st = statusOf(m);
      return `<a class="vt-cont glass" href="#vault/paper/${encodeURIComponent(m.id)}/answer" style="--c:${subjectColour(m.subject)}"><span class="vt-cont-sub">${subjectIcon(m.subject)}${H(m.subject)}</span><b>${H(m.paper)}</b><small>${H(m.series)}</small><span class="vt-meter" aria-hidden="true"><i style="width:${st.pct}%"></i></span><small>${H(st.label)}</small></a>`;
    }).join("")}</div></section>`;
  }
  /* Starting again: clear in-progress papers, completed papers or everything */
  function progressHTML(nDone, nGoing) {
    if (!nDone && !nGoing) return "";
    return `<section class="vt-mine glass" aria-label="Your progress">
      <div class="vt-mine-text"><p class="vt-k">Your progress</p><p>${nGoing} in progress · ${nDone} completed. Clearing removes your answers, drawings and marks for those papers, so you can start them fresh.</p>
        <label class="vt-checkline"><input type="checkbox" id="vt-unlog"> Also remove their results from Grades and Past papers</label></div>
      <div class="vt-mine-acts">
        <button type="button" class="chip sm" data-vt="clear-going"${nGoing ? "" : " disabled"}>Clear in-progress papers</button>
        <button type="button" class="chip sm" data-vt="clear-done"${nDone ? "" : " disabled"}>Clear completed papers</button>
        <button type="button" class="chip sm" data-vt="clear-all">Start everything fresh</button>
      </div>
    </section>`;
  }
  function listHTML(found) {
    const uploads = found.filter(f=>f.m.private);
    if (uploads.length && uploads.length < found.length) return listHTML(uploads) + listHTML(found.filter(f=>!f.m.private));
    if (!found.length) return ui.q || ui.saved || ui.marks || ui.challenge || ui.year !== "all" || ui.status !== "all"
      ? `<p class="empty">No papers match. <button type="button" class="chip sm" data-vt="reset">Show all</button></p>`
      : `<p class="empty">No ${H(ui.subject)} papers yet.</p>`;
    const T = topics();
    const groups = new Map();
    found.forEach(f => { const k = [f.m.board, f.m.spec, f.m.tier].join("|"); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(f); });
    return [...groups.values()].map(g => {
      const m0 = g[0].m, series = new Map();
      g.forEach(f => { const k = `${f.m.year || ""}|${f.m.series}`; if (!series.has(k)) series.set(k, []); series.get(k).push(f); });
      return `<section class="vt-board">
        ${groups.size > 1 ? `<p class="vt-board-h">${H([m0.board, m0.spec, m0.tier && m0.tier + " tier"].filter(Boolean).join(" · "))}</p>` : ""}
        ${[...series.values()].map(sf => `<div class="vt-series">
          <h3 class="vt-series-h">${H(sf[0].m.series)}${sf[0].m.year && !String(sf[0].m.series).includes(String(sf[0].m.year)) ? ` <span>${sf[0].m.year}</span>` : ""}</h3>
          ${sf.map(f => paperRow(f, T)).join("")}
        </div>`).join("")}
      </section>`;
    }).join("");
  }

  function paperRow(f, T) {
    const m = f.m, st = statusOf(m);
    const facts = isSpeaking(m) ? [`${m.minutes} mins + ${m.prepMinutes || 15} mins preparation`, `${m.cards || 0} cards`, `${m.totalMarks} marks`]
      : [mins(m.minutes), `${m.totalMarks} marks`, m.calculator === false ? "No calculator" : m.calculator ? "Calculator" : ""].filter(Boolean);
    const hits = f.hits.map(p => {
      const t = T.get(p.topics[0]);
      return `<a class="vt-hit" href="#vault/paper/${encodeURIComponent(m.id)}/answer/${encodeURIComponent(p.id)}"><b>${H(p.label)}</b><span>${H(p.text)}</span>${t ? `<em>${H(t.name)}</em>` : ""}</a>`;
    }).join("");
    return `<div class="vt-paper-wrap">
      <a class="vt-paper glass" href="#vault/paper/${encodeURIComponent(m.id)}" data-s="${st.key}">
        <span class="vt-pnum">${H(m.paper)}</span>
        <span class="vt-pmain"><b>${H(m.title)}</b><small>${facts.map(H).join(" · ")}</small></span>
        <span class="vt-pside">${statusPill(st)}${st.key === "going" || st.key === "done" ? `<span class="vt-meter" aria-hidden="true"><i style="width:${st.pct}%"></i></span>` : ""}</span>
        <strong class="vt-open">${isSpeaking(m) ? "View cards" : st.key === "done" ? "Review" : st.key === "going" ? "Continue" : "Answer paper"} →</strong>
      </a>
      ${hits ? `<div class="vt-hits"><p>${f.hits.length} matching ${f.hits.length === 1 ? "question" : "questions"}</p>${hits}</div>` : ""}
    </div>`;
  }

  /* ---------- a paper ---------- */
  function figuresHTML(figs) {
    return (figs || []).map(f => {
      if (f.type === "image") return `<figure class="vt-fig${f.lineArt ? " line-art" : ""}"><img src="${H(f.src)}" alt="${H(f.alt)}" loading="lazy" decoding="async">${f.caption ? `<figcaption>${H(f.caption)}</figcaption>` : ""}</figure>`;
      if (f.type === "audio") return `<figure class="vt-fig vt-audio"><audio controls preload="metadata" src="${H(f.src)}" aria-label="${H(f.alt || "Recording")}"></audio>${f.caption ? `<figcaption>${H(f.caption)}</figcaption>` : ""}</figure>`;
      if (f.type === "table") return `<figure class="vt-fig">${f.caption ? `<figcaption>${H(f.caption)}</figcaption>` : ""}<div class="vt-table-wrap"><table class="vt-table">${f.head ? `<thead><tr>${f.head.map(c => `<th scope="col">${inline(c)}</th>`).join("")}</tr></thead>` : ""}<tbody>${f.rows.map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div></figure>`;
      if (f.type === "text") return `<figure class="vt-fig vt-extract">${f.caption ? `<figcaption>${H(f.caption)}</figcaption>` : ""}<div class="vt-extract-body">${fmt(f.body)}</div></figure>`;
      return "";
    }).join("");
  }
  function tagHTML(key) {
    const t = topics().get(key);
    if (!t) return `<span class="vt-tag unknown" title="This topic tag isn’t on the site: ${H(key)}">Unknown topic</span>`;
    return `<span class="vt-tag" title="${H(`${t.subject} › ${t.topic} › ${t.group}`)}"><span class="vt-tag-t">${H(t.topic)}</span>${H(t.name)}</span>`;
  }
  /* ---------- questions ---------- */
  const words = s => (String(s || "").match(/\S+/g) || []).length;
  const defaultMode = p => p.type === "diagram" ? "ink" : (S.prefs.inputMode === "ink" ? "ink" : "type");
  const sourceHTML = x => `<aside class="vt-source glass" id="vt-src-${H(x.id)}" aria-label="${H(x.title)}"><p class="vt-k">${H(x.title)}</p>${fmt(x.body)}${figuresHTML(x.figures)}</aside>`;

  function answerHTML(p, a) {
    if (p.type === "mcq") {
      const ch = a.choice || [];
      return `<div class="vt-opts vt-opts-ans" role="group" aria-label="Options${p.pick > 1 ? `, choose ${p.pick}` : ""}">${p.options.map(o => `<button type="button" class="vt-opt" data-opt="${H(o.key)}" aria-pressed="${ch.includes(o.key)}"><span class="vt-opt-k">${H(o.key)}</span><span class="vt-opt-t">${inline(o.text)}</span></button>`).join("")}</div>${p.pick > 1 ? `<p class="vt-pick">Choose ${p.pick}.</p>` : ""}`;
    }
    const mode = a.mode || defaultMode(p), calc = p.type === "calc";
    const long = p.type === "extended" || (p.lines || 0) >= 6 || p.marks >= 4;
    const rows = Math.max(2, Math.min(16, p.lines || (calc ? 3 : p.marks * 2)));
    return `<div class="vt-ans" data-mode="${mode}">
      <div class="vt-ans-top">
        <div class="vt-mode" role="group" aria-label="Answer by"><button type="button" data-mode="type" aria-pressed="${mode === "type"}">Type</button><button type="button" data-mode="ink" aria-pressed="${mode === "ink"}">Write</button></div>
        ${calc ? `<span class="vt-ans-k">Working</span>` : ""}
      </div>
      <div class="vt-pane-type"><textarea class="vt-ta" rows="${rows}" placeholder="${calc ? "Show your working" : "Type your answer"}" aria-label="${calc ? "Working" : "Answer"} for ${H(p.label)}"${calc ? ' spellcheck="false" autocapitalize="off" autocorrect="off"' : ""}>${H(a.text || "")}</textarea>${long ? `<p class="vt-wc" aria-live="polite">${words(a.text)} words</p>` : ""}</div>
      <div class="vt-pane-ink"></div>
      ${calc ? `<label class="vt-final"><span>Answer</span>${p.prefix ? `<i>${H(p.prefix)}</i>` : ""}<input class="input" data-final autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" value="${H(a.final || "")}" aria-label="Final answer for ${H(p.label)}">${p.units ? `<i>${H(p.units)}</i>` : ""}</label>` : ""}
    </div>`;
  }
  function partHTML(p, a) {
    return `<div class="vt-part" id="vt-p-${H(p.id)}" data-part="${H(p.id)}">
      <div class="vt-part-top"><span class="vt-label">${H(p.label)}</span><div class="vt-text">${partText(p)}</div><span class="vt-marks">${p.marks} ${p.marks === 1 ? "mark" : "marks"}</span></div>
      ${figuresHTML(p.figures)}
      <div class="vt-part-foot">${A && !A.d.virtual ? `<button type="button" class="chip sm" data-bookmark="${H(p.id)}" aria-pressed="${bookmarked(A.id,p.id)}">${bookmarked(A.id,p.id)?"★ Saved":"☆ Bookmark"}</button>` : ""}${p.topics.map(tagHTML).join("")}<span class="vt-type">${TYPE_LABEL[p.type] || ""}</span></div>
      ${A && selfMode(A.d) ? `${msHTML(p)}${selfMarkInputHTML(p, a || {})}` : `${answerHTML(p, a || {})}
      ${A ? `<div class="vt-result" aria-live="polite">${resultHTML(p, A.att.answers[p.id] || {})}</div>` : ""}`}
    </div>`;
  }
  const levelFor = (p, n) => { const L = (p.scheme.levels || []).find(l => n >= l.min && n <= l.max); return L ? L.level : (p.scheme.levels && n === 0 ? 0 : null); };
  function selfMarkInputHTML(p, a) {
    const m = a.mark && a.mark.by === "self" ? a.mark : null, spag = p.scheme.spag, main = p.marks - (spag ? spag.marks : 0);
    const mv = m ? m.awarded - (m.spag || 0) : "", sv = m && spag ? (m.spag ?? "") : "";
    const lv = m && p.scheme.levels ? levelFor(p, mv) : null;
    return `<div class="vt-selfmark" role="group" aria-label="Your mark for ${H(p.label)}">
      <label><span>Your mark</span><input class="input" type="number" inputmode="numeric" min="0" max="${main}" step="1" data-selfmark="main" value="${mv}" aria-label="Your mark out of ${main}"><i>/ ${main}</i></label>
      ${spag ? `<label><span>SPaG</span><input class="input" type="number" inputmode="numeric" min="0" max="${spag.marks}" step="1" data-selfmark="spag" value="${sv}" aria-label="Spelling, punctuation and grammar out of ${spag.marks}"><i>/ ${spag.marks}</i></label>` : ""}
      <span class="vt-sm-level" aria-live="polite">${lv ? `Level ${lv}` : ""}</span>
    </div>`;
  }
  function setSelfMark(partEl) {
    const pid = partEl.dataset.part, p = A.d.parts.find(x => x.id === pid), a = answerOf(pid), spag = p.scheme.spag, main = p.marks - (spag ? spag.marks : 0);
    const read = (sel, max) => { const el = partEl.querySelector(sel); if (!el || el.value === "") return null; const n = Math.max(0, Math.min(max, Math.round(+el.value))); if (+el.value !== n) el.value = n; return n; };
    const mv = read('[data-selfmark="main"]', main), sv = spag ? read('[data-selfmark="spag"]', spag.marks) : null;
    if (mv === null && sv === null) delete a.mark;
    else {
      const lv = p.scheme.levels ? levelFor(p, mv || 0) : null;
      a.mark = { awarded: (mv || 0) + (sv || 0), max: p.marks, level: lv || null, points: [], feedback: "", read: "", by: "self", sig: sigOf(a), at: Date.now(), ...(spag ? { spag: sv || 0, spagMax: spag.marks } : {}) };
    }
    const hint = partEl.querySelector(".vt-sm-level");
    if (hint) hint.textContent = a.mark && a.mark.level ? `Level ${a.mark.level}` : "";
    touched(pid);
  }

  /* ---------- a paper's cover ---------- */
  function renderPaper(r) {
    const m = meta(r.id);
    if (!m) { view.innerHTML = `${backHTML(r.id)}<p class="empty">That paper isn’t in the Vault.</p>`; crumbs(r, "Not found"); return; }
    const d = V.papers.get(r.id);
    crumbs(r, `${m.subject} ${m.paper}`);
    if (!d) return waitForPaper(r, renderPaper);
    if (isSpeaking(d)) return renderSpeaking(r, d);
    const st = statusOf(m), T = topics(), ans = (S.attempts[m.id] || {}).answers || {};
    const facts = [mins(d.minutes), `${d.totalMarks} marks`, d.calculator === false ? "No calculator" : d.calculator ? "Calculator allowed" : "", `${d.parts.length} questions`].filter(Boolean);
    const byTopic = new Map();
    d.parts.forEach(p => { const t = T.get(p.topics[0]); const k = t ? t.topic : "Other"; byTopic.set(k, (byTopic.get(k) || 0) + p.marks); });
    const action = st.key === "done" ? "Review paper" : st.key === "going" ? "Continue paper" : "Start paper";
    const go = p => `#vault/paper/${encodeURIComponent(d.id)}/answer/${encodeURIComponent(p.id)}`;

    view.innerHTML = `${backHTML(d.id)}
      <header class="vt-cover paper-head glass" style="--c:${subjectColour(d.subject)}">
        ${d.board ? `<strong class="board-stamp">${H(d.board)} · ${H(d.spec||d.qualification||"")} ${d.official?"":"· Practice"}</strong>`:""}
        <p class="eyebrow">${H([d.qualification || "GCSE", d.board, d.spec, d.tier && d.tier + " tier"].filter(Boolean).join(" · "))}</p>
        <h1 class="vt-title">${subjectIcon(d.subject)}${H(d.subject)} ${H(d.paper)}</h1>
        <p class="vt-subtitle">${H(d.title)}</p>
        <div class="paper-meta">${facts.map(f => `<span class="tag">${H(f)}</span>`).join("")}<span class="tag">${H(d.series)}${d.year && !d.series.includes(String(d.year)) ? " " + d.year : ""}</span>${d.official ? "" : `<span class="tag">Practice paper</span>`}</div>
        <div class="vt-cover-foot">${statusPill(st)}<span class="vt-cover-acts">${st.key !== "new" ? `<button type="button" class="chip" data-vt="clear-one">Clear my answers</button>` : ""}<button type="button" class="primary" data-vt="start">${action}</button></span></div>
      </header>
      <div class="vt-cols">
        <div class="vt-info glass">
          <p class="vt-k">Instructions</p>
          <ul class="vt-instr">${(d.instructions || []).map(i => `<li>${inline(i)}</li>`).join("")}</ul>
          ${reportHTML(d)}
          ${d.boundaries ? `<p class="vt-k">Grade boundaries</p><div class="vt-bounds">${Object.entries(d.boundaries.grades).sort((a, b) => b[0] - a[0]).map(([g, mk]) => `<span><b>${H(g)}</b>${mk}</span>`).join("")}</div>${d.boundaries.note ? `<p class="vt-note">${H(d.boundaries.note)}</p>` : ""}` : ""}
        </div>
        <div class="vt-info glass">
          <p class="vt-k">What it covers</p>
          <ul class="vt-cover-topics">${[...byTopic.entries()].sort((a, b) => b[1] - a[1]).map(([t, mk]) => `<li><span>${H(t)}</span><span class="vt-bar"><i style="width:${Math.round(mk / Math.max(...byTopic.values()) * 100)}%"></i></span><b>${mk}</b></li>`).join("")}</ul>
        </div>
      </div>
      <p class="block-label vt-qhead">Questions</p>
      <ol class="vt-qlist glass">${d.parts.map(p => {
        const t = T.get(p.topics[0]), done = isAnswered(ans[p.id]);
        return `<li><a href="${go(p)}"><span class="vt-label">${H(p.label)}</span><span class="vt-ql-t"><span>${H(plain((p.first && p.q.stem && !/^(This question|Read )/.test(p.q.stem) ? p.q.stem + " " : "") + p.text) || `Question ${p.label} · ${p.marks} ${p.marks === 1 ? "mark" : "marks"}`)}</span>${t ? `<small>${H(t.name)}</small>` : ""}</span><span class="vt-ql-m">${p.marks}</span><i class="vt-ql-dot" data-on="${done}" aria-label="${done ? "Answered" : "Not answered"}"></i></a></li>`;
      }).join("")}</ol>`;
  }
  /* ---------- a speaking test: cards to prepare and practise from ----------
     Nothing is answered or marked here. Each card shows what the student gets, and the teacher's
     part (for whoever practises with them) sits folded under it. "Tests" are rows of the board's
     sequence chart: one card from each part, as a student would get them on the day. */
  const SPK = { test: {} };
  const SPK_PARTS = [[1, "Part 1 · Role-play", 10], [2, "Part 2 · Reading aloud", 15], [3, "Part 3 · Photo card", 25]];
  function renderSpeaking(r, d) {
    const tests = d.tests || [], cur = tests.find(t => t.n === SPK.test[d.id]) || null;
    const cards = (d.cards || []).filter(c => !cur || cur.cards.includes(c.id));
    const card = c => `<article class="vt-spk-card glass" id="vt-card-${H(c.id)}">
        <header class="vt-spk-head"><b>${H(c.label)}</b>${c.theme ? `<span class="vt-spk-theme">${H(c.theme)}</span>` : ""}</header>
        ${figuresHTML(c.figures)}
        ${(c.teacher || []).length ? `<details class="vt-spk-teacher"><summary>Teacher’s part</summary><p class="vt-note">For whoever is testing you. Have a go at the card first.</p>${figuresHTML(c.teacher)}</details>` : ""}
      </article>`;
    view.innerHTML = `${backHTML(d.id)}
      <header class="vt-cover paper-head glass" style="--c:${subjectColour(d.subject)}">
        ${d.board ? `<strong class="board-stamp">${H(d.board)} · ${H(d.spec||d.qualification||"")} ${d.official?"":"· Practice"}</strong>`:""}
        <p class="eyebrow">${H([d.qualification || "GCSE", d.board, d.spec, d.tier && d.tier + " tier"].filter(Boolean).join(" · "))}</p>
        <h1 class="vt-title">${subjectIcon(d.subject)}${H(d.subject)} ${H(d.paper)}</h1>
        <p class="vt-subtitle">${H(d.title)}</p>
        <div class="paper-meta"><span class="tag">${d.minutes} mins</span><span class="tag">+ ${d.prepMinutes || 15} mins preparation</span><span class="tag">${d.totalMarks} marks</span><span class="tag">${(d.cards || []).length} cards</span><span class="tag">${H(d.series)}</span></div>
        <p class="vt-spk-lead">Cards to prepare and practise from. There’s nothing to answer or mark here.</p>
      </header>
      <div class="vt-cols">
        <div class="vt-info glass"><p class="vt-k">Instructions</p><ul class="vt-instr">${(d.instructions || []).map(i => `<li>${inline(i)}</li>`).join("")}</ul></div>
        <div class="vt-info glass"><p class="vt-k">How to practise</p><ul class="vt-instr">
          <li>Pick a test below: one role-play, one reading aloud task and one photo card, as you’d get them on the day.</li>
          <li>Give yourself 15 minutes to prepare all three, making notes but not writing on the cards.</li>
          <li>Then have someone read the <b>Teacher’s part</b> under each card while you do the test, and time it.</li>
        </ul></div>
      </div>
      ${tests.length ? `<div class="vt-filter vt-spk-tests" role="group" aria-label="Show"><button type="button" data-spk-test="0" aria-pressed="${!cur}">All cards</button>${tests.map(t => `<button type="button" data-spk-test="${t.n}" aria-pressed="${cur === t}">Test ${t.n}</button>`).join("")}</div>` : ""}
      ${SPK_PARTS.map(([n, name, mk]) => {
        const list = cards.filter(c => c.part === n);
        return list.length ? `<section class="vt-spk-part" aria-label="${H(name)}"><p class="block-label">${H(name)} <span class="vt-spk-mk">${mk} marks</span></p><div class="vt-spk-grid">${list.map(card).join("")}</div></section>` : "";
      }).join("")}
      ${d.guide && (d.guide.figures || []).length ? `<details class="vt-spk-guide glass"><summary>${H(d.guide.title || "Guidance for whoever is testing you")}</summary>${figuresHTML(d.guide.figures)}</details>` : ""}
      ${d.source ? `<p class="vt-foot">${H(d.source)}. © AQA.</p>` : ""}`;
  }
  view.addEventListener("click", e => {
    const b = e.target.closest("[data-spk-test]"); if (!b) return;
    const r = parse(), d = r && V.papers.get(r.id); if (!d) return;
    SPK.test[d.id] = +b.dataset.spkTest || 0;
    renderSpeaking(r, d);
    const bar = view.querySelector(".vt-spk-tests"); if (bar) bar.scrollIntoView({ block: "start", behavior: "smooth" });
  });
  function waitForPaper(r, then) {
    view.innerHTML = `${backHTML(r.id)}<div class="vt-skel" aria-hidden="true"><i></i><i></i></div>`;
    loadPaper(r.id).then(() => { if (parse()?.id === r.id) render(); })
      .catch(() => { if (parse()?.id === r.id) view.innerHTML = `${backHTML(r.id)}<p class="empty">Couldn’t load this paper. <button class="chip sm" data-vt="retry-paper">Try again</button></p>`; });
  }

  /* ---------- answering ----------
     A = the paper open for answering: { id, d, att, inks: Map(partId → canvas) }.
     Typed answers save to the attempt doc; each drawing saves to its own doc. */
  const SAVE = { attempt: 0, ink: new Map(), failed: false };
  function setSaveState() {
    const el = document.getElementById("vt-save");
    if (!el) return;
    const pending = SAVE.attempt || SAVE.ink.size || A?.writing;
    const s = SAVE.failed ? "error" : pending ? "saving" : "saved";
    el.dataset.s = s;
    const q = window.orbitSync && window.orbitSync.state();
    el.textContent = s === "error" ? "Not saved yet, retrying" : s === "saving" ? "Saving…" : S.mode !== "db" ? "Saved on this device" : q && q.waiting && !q.online ? "Saved on this device · syncs when you’re online" : "Saved";
  }
  addEventListener("orbit-sync", () => setSaveState());
  function answerOf(pid) { const a = A.att.answers; return a[pid] || (a[pid] = {}); }
  function touched(pid) {
    const a = answerOf(pid);
    a.at = Date.now();
    const host = view.querySelector(`#vt-p-${CSS.escape(pid)} .vt-result`);
    // Redraw when a mark goes out of date, or the Mark button should appear or go
    if (a.mark || a.markError || (host && !!host.querySelector(".vt-markbar") !== isAnswered(a))) renderResult(pid);
    clearTimeout(SAVE.attempt);
    SAVE.attempt = setTimeout(flushAttempt, 700);
    setSaveState(); updateProgress();
  }
  async function flushAttempt() {
    clearTimeout(SAVE.attempt); SAVE.attempt = 0;
    if (!A) return;
    const current = A;
    current.writing = (current.writing || 0) + 1;
    setSaveState();
    try {
      await saveAttempt(current.id, current.att);
      if (A === current) SAVE.failed = false;
    } catch (e) {
      if (A === current) {
        SAVE.failed = true;
        clearTimeout(SAVE.attempt);
        SAVE.attempt = setTimeout(flushAttempt, 5000);
      }
    } finally {
      current.writing--;
      setSaveState();
    }
  }
  function inkChanged(pid, api) {
    const a = answerOf(pid);
    a.ink = api.count(); a.inkRev = (a.inkRev || 0) + 1;
    touched(pid);
    clearTimeout(SAVE.ink.get(pid));
    SAVE.ink.set(pid, setTimeout(() => flushInk(pid), 1200));
    setSaveState();
  }
  async function flushInk(pid) {
    clearTimeout(SAVE.ink.get(pid)); SAVE.ink.delete(pid);
    if (!A || !A.inks.get(pid)) return;
    try { await saveInk(A.id, pid, A.inks.get(pid).data()); SAVE.failed = false; }
    catch (e) { SAVE.failed = true; SAVE.ink.set(pid, setTimeout(() => flushInk(pid), 5000)); if (/space/.test(e.message)) say(e.message); }
    setSaveState();
  }
  function flushAll() {
    if (!A) return Promise.resolve();
    const jobs = [...SAVE.ink.keys()].map(flushInk);
    if (SAVE.attempt) jobs.push(flushAttempt());
    return Promise.all(jobs);
  }
  function closeAnswer() {
    if (stopTimer(false)) saveSoon();
    flushAll();
    A.inks.forEach(x => x?.destroy());
    A = null;
  }
  async function mountInk(pid) {
    if (!A || A.inks.has(pid)) return;
    const host = view.querySelector(`#vt-p-${CSS.escape(pid)} .vt-pane-ink`);
    if (!host) return;
    const p = A.d.parts.find(x => x.id === pid), id = A.id;
    A.inks.set(pid, null);
    host.innerHTML = `<div class="vt-skel" aria-hidden="true"><i></i></div>`;
    let data = null;
    if (answerOf(pid).ink > 0) { try { data = await loadInk(id, pid); } catch (e) { say("Couldn’t load your drawing. Check your connection."); } }
    if (!A || A.id !== id || !host.isConnected) return;
    host.innerHTML = "";
    const lines = p.lines || (p.type === "diagram" ? 12 : p.marks * 2 + 2);
    const api = VaultInk.mount(host, { data, background: p.background || (p.type === "diagram" ? "grid" : "lined"), height: Math.max(260, Math.min(1400, lines * 44 + 40)), label: `Handwritten answer for ${p.label}`, figures: [...(p.figures || []), ...((p.q && p.q.figures) || [])].filter(f => f.type === "image"), onChange: x => inkChanged(pid, x) });
    A.inks.set(pid, api);
  }
  function updateProgress() {
    if (!A) return;
    const slots = slotsOf(A.d.parts), n = slots.filter(g => slotAnswered(g, A.att.answers)).length;
    const el = document.getElementById("vt-progress");
    if (el) el.textContent = `${n} of ${slots.length} ${selfMode(A.d) ? "marked" : "answered"}`;
    const bar = document.getElementById("vt-progress-bar");
    if (bar) bar.style.width = Math.round(n / slots.length * 100) + "%";
    view.querySelectorAll(".vt-jump [data-jump]").forEach(b => b.dataset.on = String(isAnswered(A.att.answers[b.dataset.jump])));
  }
  /* Late layout (fonts, figures, canvases) can move the question after the jump,
     so keep it in place for a moment, unless the student scrolls first. */
  let settle = 0;
  function scrollToPart(pid, smooth) {
    const el = document.getElementById("vt-p-" + pid);
    if (!el) return;
    el.scrollIntoView({ block: "start", behavior: smooth ? "smooth" : "auto" });
    // After a smooth scroll, the settling starts once it has had time to finish
    const run = ++settle, until = performance.now() + (smooth ? 2600 : 1500), from = performance.now() + (smooth ? 900 : 0), margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
    const stop = () => { settle++; ["wheel", "touchstart", "keydown", "pointerdown"].forEach(t => removeEventListener(t, stop, true)); };
    ["wheel", "touchstart", "keydown", "pointerdown"].forEach(t => addEventListener(t, stop, { capture: true, passive: true }));
    (function check() {
      if (run !== settle || !el.isConnected) return;
      if (performance.now() > until) return stop();
      if (performance.now() < from) return requestAnimationFrame(check);
      const top = el.getBoundingClientRect().top;
      if (Math.abs(top - margin) > 4 && scrollY + innerHeight < document.documentElement.scrollHeight - 2 || top - margin < -4) scrollTo(0, scrollY + top - margin);
      requestAnimationFrame(check);
    })();
  }

  function renderAnswer(r, force) {
    const m = meta(r.id);
    if (!m) return renderPaper(r);
    crumbs(r, m.gen ? `${m.subject} practice paper` : m.virtual ? `Practise: ${m.title}` : `${m.subject} ${m.paper}`);
    if (!V.papers.get(r.id)) return waitForPaper(r);
    if (S.mode === "loading") { view.innerHTML = `<div class="vt-skel" aria-hidden="true"><i></i><i></i><i></i></div>`; return; }
    /* Same paper already open: just move to the question */
    if (!force && A && A.id === r.id && view.querySelector(".vt-sit")) { if (r.part) requestAnimationFrame(() => scrollToPart(r.part)); return; }
    if (A) closeAnswer();
    const d = V.papers.get(r.id);
    const saved = S.attempts[r.id];
    A = { id: r.id, d, inks: new Map(), att: saved ? JSON.parse(JSON.stringify(saved)) : { paperId: r.id, status: "in-progress", startedAt: Date.now(), answers: {}, total: d.totalMarks } };
    A.att.answers = A.att.answers || {};
    const src = new Map((d.sources || []).map(s => [s.id, s])), shown = new Set();
    const locked = A.att.status === "completed";
    resumeTimerOnOpen();
    view.innerHTML = `<div class="vt-sit${!locked && T()?.simulate ? " exam-sim" : ""}${locked ? " vt-locked" : ""}" data-fb="${fbMode()}">
      <div class="vt-tbar glass" role="toolbar" aria-label="Paper tools">
        <a class="icon-btn vt-tbar-back" href="${d.virtual ? "#vault" : `#vault/paper/${encodeURIComponent(d.id)}`}" aria-label="${d.virtual ? "Back to the Vault" : "Back to the paper’s cover"}">${ICON.back}</a>
        <div class="vt-tbar-t"><b>${d.gen ? `${H(d.subject)} practice paper` : d.virtual ? `Practise: ${H(d.title)}` : `${H(d.subject)} ${H(d.paper)}`}</b><small><span id="vt-progress"></span> · <span id="vt-save" class="vt-save" data-s="saved"></span></small></div>
        ${(d.sources || []).map(s => `<button type="button" class="chip sm" data-vt="source" data-src="${H(s.id)}" aria-expanded="false">${H(s.title)}</button>`).join("")}
        ${locked ? `<a class="chip sm" href="#vault/paper/${encodeURIComponent(d.id)}/review">Review</a>` : `${selfMode(d) ? "" : `<div class="vt-fb" role="group" aria-label="When to show marks"><span class="vt-fb-k">Marks</span><button type="button" data-fb="each" aria-pressed="${fbMode() === "each"}" title="Show the mark and mark scheme as soon as you submit each question"><span class="l">After each</span><span class="s">Each</span></button><button type="button" data-fb="end" aria-pressed="${fbMode() === "end"}" title="Hide all marks until you hand in"><span class="l">At the end</span><span class="s">End</span></button></div>`}
        <button type="button" class="chip sm vt-timer" data-vt="timer" aria-expanded="false" aria-controls="vt-timerpanel"></button>`}
        <button type="button" class="chip sm" data-vt="jump" aria-expanded="false" aria-controls="vt-jump">Questions</button>
        <span class="vt-tbar-prog" aria-hidden="true"><i id="vt-progress-bar"></i></span>
      </div>
      ${summaryHTML()}
      <div class="vt-jump vt-timerpanel glass" id="vt-timerpanel" hidden></div>
      <nav class="vt-jump glass" id="vt-jump" aria-label="Go to a question" hidden>${d.parts.map(p => `<button type="button" data-jump="${H(p.id)}">${H(p.label)}</button>`).join("")}</nav>
      <div class="vt-questions">${d.questions.map(q => {
        let s = "";
        if (q.source && src.has(q.source) && !shown.has(q.source)) { shown.add(q.source); s = sourceHTML(src.get(q.source)); }
        const alt = q.parts[0] && q.parts[0].alt, altLabels = alt ? d.parts.filter(x => x.alt === alt).map(x => x.label) : [];
        return `${s}${alt ? `<p class="vt-alt-note"><b>Choose one.</b> Answer ${altLabels.length === 2 ? `either ${H(altLabels[0])} or ${H(altLabels[1])}` : `one of ${altLabels.map(H).join(", ")}`}. Only one counts.</p>` : ""}<section class="vt-q glass" aria-label="Question ${H(q.n)}">
          ${q.stem || (q.figures && q.figures.length) ? `<div class="vt-stem"><span class="vt-qn">${H(q.n)}</span><div>${fmt(q.stem)}${figuresHTML(q.figures)}</div></div>` : ""}
          ${q.parts.map(p => partHTML(p, A.att.answers[p.id])).join("")}
        </section>`;
      }).join("")}</div>
      <div class="vt-end glass">${locked ? `<p><b>Handed in.</b> Your marks are above each answer. Scroll to the top for your score.</p><a class="chip" href="#vault/paper/${encodeURIComponent(d.id)}">Back to the cover</a>` : (selfMode(d) ? `<p><b>End of paper.</b> Your marks save as you go. Hand in when you’ve marked every question to see your total and grade.</p><button type="button" class="primary" data-act="handin">Hand in</button>` : `<p><b>End of paper.</b> Your answers save as you go. Hand in when you’re ready. Questions with a fixed answer are marked instantly, and you mark the rest with the mark scheme.</p><button type="button" class="primary" data-act="handin">Hand in and mark</button>`)}</div>
      <aside class="vt-srcpanel glass" id="vt-srcpanel" hidden aria-label="Source"><div class="vt-srcpanel-head"><b></b><button type="button" class="icon-btn" data-vt="source-close" aria-label="Close">${ICON.x}</button></div><div class="vt-srcpanel-body"></div></aside>
    </div>`;
    if (locked) view.querySelectorAll(".vt-ans .vt-ta, .vt-ans [data-final], [data-selfmark]").forEach(x => { x.readOnly = true; });
    view.querySelectorAll(".vt-ta").forEach(grow);
    d.parts.forEach(p => { if (p.type !== "mcq" && (A.att.answers[p.id]?.mode || defaultMode(p)) === "ink") mountInk(p.id); });
    updateProgress(); setSaveState(); renderTimer();
    // Start only after existing attempts have loaded. Never block the editor on a write.
    if (!saved) flushAttempt();
    if (r.part) requestAnimationFrame(() => scrollToPart(r.part));
  }
  function grow(ta) { ta.style.height = "auto"; ta.style.height = ta.scrollHeight + 2 + "px"; }

  /* ---------- checking papers against the site's topics ---------- */
  function edits(a, b) {
    const d = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      let prev = d[0]; d[0] = i;
      for (let j = 1; j <= b.length; j++) { const t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = t; }
    }
    return d[b.length];
  }
  /* Up to two real tags close to a mistyped one: same subtopic name anywhere, else the nearest spelling in the same subject */
  function closest(key, keys) {
    const last = key.split("/").pop(), subj = key.split("/")[0];
    const same = keys.filter(x => x.endsWith("/" + last));
    if (same.length) return same.slice(0, 2);
    return keys.filter(x => x.startsWith(subj + "/"))
      .map(x => [x, Math.min(edits(key, x), edits(last, x.split("/").pop()) + 2)])
      .filter(([, n]) => n <= Math.max(3, Math.round(last.length / 4)))
      .sort((a, b) => a[1] - b[1]).slice(0, 2).map(([x]) => x);
  }
  function renderCheck(r) {
    crumbs(r, "Check papers");
    view.innerHTML = `<a class="vt-back" href="#vault">${ICON.back}The Vault</a><div class="page-head"><h1 class="page-title">Check papers</h1><p class="page-sub">Makes sure every topic tag matches a subtopic on the site.</p></div><div id="vt-check"><div class="vt-skel" aria-hidden="true"><i></i></div></div>`;
    const T = topics();
    Promise.all(V.index.map(m => loadPaper(m.id).then(d => [m, d], () => [m, null]))).then(rows => {
      const out = rows.map(([m, d]) => {
        const errs = [];
        if (!d) errs.push("The paper file couldn’t be loaded.");
        else {
          const def = subjectDef(d.subject);
          if (!def) errs.push(`“${d.subject}” isn’t a subject on the site.`);
          d.parts.forEach(p => p.topics.forEach(k => {
            if (!T.has(k)) {
              const near = closest(k, [...T.keys()]);
              errs.push(`${p.label}: unknown topic tag <code>${H(k)}</code>${near.length ? ` (did you mean ${near.map(n => `<code>${H(n)}</code>`).join(" or ")}?)` : ""}`);
            } else if (def && !k.startsWith(def.id + "/")) errs.push(`${p.label}: <code>${H(k)}</code> is a ${H(T.get(k).subject)} topic, not ${H(d.subject)}.`);
          }));
          const total = slotsOf(d.parts).reduce((a, g) => a + g[0].marks, 0);
          if (!isSpeaking(d) && total !== m.totalMarks) errs.push(m.private ? "This paper’s summary is out of date. Upload it again on Manage papers." : "The catalogue is out of date. Run <code>python3 tools/vault_build.py</code>.");
        }
        return `<div class="vt-check-row glass" data-ok="${!errs.length}"><b>${H(`${m.subject} ${m.paper}`)}</b><span>${H(m.series)} · <code>${H(m.file)}</code></span>${errs.length ? `<ul>${errs.map(e => `<li>${e}</li>`).join("")}</ul>` : (isSpeaking(d) ? `<p>Speaking test · ${(d.cards || []).length} cards.</p>` : `<p>All ${d.parts.length} questions are tagged with real subtopics.</p>`)}</div>`;
      });
      const box = document.getElementById("vt-check");
      if (box) box.innerHTML = out.join("");
    });
  }

  /* ---------- marking ----------
     Multiple choice, final numbers and exact forms are marked here, instantly.
     Everything else is marked by the student, with the mark scheme beside it. */
  const hashStr = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return h.toString(36); };
  const sigOf = a => hashStr(JSON.stringify([a.mode || "", a.text || "", a.final || "", a.choice || [], a.inkRev || 0]));
  const fresh = a => !!(a && a.mark && a.mark.sig === sigOf(a));

  /* "1 5/6", "11/6", "-2.5", "3.2 × 10^-3", "£36", "x = 6", "12 µm" → a number */
  function toNumber(raw, p) {
    let s = String(raw || "").trim().toLowerCase().replace(/[−–]/g, "-").replace(/,(?=\d{3}\b)/g, "").replace(/\s+/g, " ");
    if (p.prefix) s = s.replace(new RegExp("^" + p.prefix.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*"), "");
    s = s.replace(/^[a-z]\s*=\s*/, "").replace(/^£/, "");
    if (p.units) s = s.replace(new RegExp("\\s*" + p.units.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "$"), "");
    s = s.replace(/\s*(%|cm|mm|m|kg|g|µm|um|s)$/, "").trim();
    s = s.replace(/[¼½¾⅓⅔⅕⅙⅚⅛]/g, c => " " + ({ "¼": "1/4", "½": "1/2", "¾": "3/4", "⅓": "1/3", "⅔": "2/3", "⅕": "1/5", "⅙": "1/6", "⅚": "5/6", "⅛": "1/8" })[c]).trim();
    let m;
    if ((m = /^(-?\d+)\s+(\d+)\s*\/\s*(\d+)$/.exec(s))) { const w = +m[1]; return { v: w + Math.sign(w || 1) * (+m[2] / +m[3]), form: "mixed", simplest: gcd(+m[2], +m[3]) === 1 && +m[2] < +m[3] }; }
    if ((m = /^(-?\d+)\s*\/\s*(\d+)$/.exec(s))) return { v: +m[1] / +m[2], form: "fraction", simplest: gcd(Math.abs(+m[1]), +m[2]) === 1 };
    if ((m = /^(-?\d*\.?\d+)\s*(?:x|×|\*)\s*10\s*\^?\s*\(?(-?\d+)\)?$/.exec(s))) return { v: +m[1] * Math.pow(10, +m[2]), form: "standard" };
    if (/^-?\d*\.?\d+$/.test(s)) return { v: +s, form: "decimal" };
    return null;
  }
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  const targetOf = v => { const s = String(v); if (s.includes("/")) { const [a, b] = s.split("/").map(Number); return a / b; } return Number(s); };
  const normExact = s => String(s || "").toLowerCase().replace(/[−–]/g, "-").replace(/²/g, "^2").replace(/³/g, "^3").replace(/×/g, "*").replace(/\s+/g, "").replace(/^[a-z]\(?x\)?=/, "");
  const hasWorking = a => !!(String(a.text || "").trim() || a.ink > 0);
  const schemePoints = p => (p.scheme.points || []).map(x => ({ text: x.text, hit: true, comment: "" }));

  /* Returns a mark now, or null if it needs the marker */
  function ruleMark(p, a) {
    const max = p.marks, base = { max, level: p.scheme.levels ? 0 : null, read: "", confidence: "high", by: "rule" };
    if (!isAnswered(a)) return { ...base, awarded: 0, points: [], feedback: "Not answered." };
    if (p.type === "mcq") {
      const right = p.scheme.correct || [], ch = a.choice || [];
      const got = ch.filter(k => right.includes(k)).length - Math.max(0, ch.length - p.pick);
      const awarded = Math.max(0, Math.min(max, p.pick > 1 ? got : (got === 1 && ch.length === 1 ? max : 0)));
      return { ...base, awarded, points: p.options.map(o => ({ text: `${o.key}: ${plain(o.text)}`, hit: right.includes(o.key) === ch.includes(o.key), comment: right.includes(o.key) ? "correct answer" : "" })).filter((x, i) => right.includes(p.options[i].key) || ch.includes(p.options[i].key)),
        feedback: awarded === max ? "Correct." : `The answer is ${right.join(" and ")}.` };
    }
    const sch = p.scheme;
    if (sch.numeric && String(a.final || "").trim()) {
      const n = toNumber(a.final, p), want = targetOf(sch.numeric.value), tol = Number(sch.numeric.tolerance || 0) + 1e-9;
      const formOk = !sch.numeric.form || (n && n.form === sch.numeric.form && n.simplest !== false);
      if (n && Math.abs(n.v - want) <= tol && formOk) return { ...base, awarded: max, points: schemePoints(p), feedback: "Correct." };
      if (!hasWorking(a) && !(n && Math.abs(n.v - want) <= tol)) return { ...base, awarded: 0, points: [], feedback: "That answer isn’t right, and there’s no working to give method marks for. Show your working next time." };
      return null;
    }
    if (sch.exact && a.mode !== "ink") {
      const t = normExact(a.text);
      if (sch.exact.some(x => normExact(x) === t)) return { ...base, awarded: max, points: schemePoints(p), feedback: "Correct." };
    }
    return null;
  }

  /* Marks a question by its rules, or asks the student to mark it themselves */
  const SELF_ASK = "Check your answer against the mark scheme, then give yourself a mark.";
  function markPart(pid) {
    if (!A) return false;
    const p = A.d.parts.find(x => x.id === pid), a = answerOf(pid);
    const m = ruleMark(p, a);
    if (!m) { a.markError = { message: SELF_ASK, code: "self" }; touched(pid); renderResult(pid); return false; }
    if (A.att.answers[pid] !== a) return false;
    delete a.markError;
    a.mark = { ...m, sig: sigOf(a), at: Date.now() };
    touched(pid); renderResult(pid);
    return true;
  }
  function selfMark(pid, n) {
    const p = A.d.parts.find(x => x.id === pid), a = answerOf(pid);
    delete a.markError;
    a.mark = { awarded: n, max: p.marks, level: null, points: [], feedback: "Marked by you with the mark scheme.", read: "", by: "self", sig: sigOf(a), at: Date.now() };
    if (A.att.status === "completed") {
      const res = resultOf(A.d, A.att);
      Object.assign(A.att, { score: res.got, result: { score: res.got, total: res.total, pct: res.pct, grade: res.grade } });
      logResult(A.id, A.d, A.att);
      afterMarks(A.d, A.att);
      const sum = document.getElementById("vt-summary"); if (sum) sum.outerHTML = summaryHTML();
    }
    touched(pid); renderResult(pid);
  }
  /* ---------- showing a mark ---------- */
  function schemeHTML(p) {
    if (GEN.has(p)) return genScheme(p);
    const s = p.scheme, out = [];
    if (s.correct) out.push(`<p><b>Answer:</b> ${s.correct.map(k => { const o = p.options.find(x => x.key === k); return `${H(k)}${o ? ` (${inline(o.text)})` : ""}`; }).join(", ")}</p>`);
    if (s.numeric) out.push(`<p><b>Answer:</b> ${H(p.prefix ? p.prefix + " " : "")}${H(String(s.numeric.value).replace(/^(\d+)\/(\d+)$/, (m, a, b) => +a > +b && s.numeric.form === "mixed" ? `${Math.floor(a / b)} ${a % b}/${b}` : m))}${p.units ? " " + H(p.units) : ""}</p>`);
    if (s.answers && !s.numeric) out.push(`<p><b>Model answer:</b> ${s.answers.map(inline).join("; ")}</p>`);
    if (s.points && s.points.length) out.push(`<p class="vt-k">Marking points${s.max ? ` · any ${s.max}` : ""}</p><ol class="vt-ms-points">${s.points.map(x => `<li>${inline(x.text)}${(x.marks || 1) > 1 ? ` <i>[${x.marks}]</i>` : ""}</li>`).join("")}</ol>`);
    if (s.levels) out.push(`<p class="vt-k">Levels</p><ul class="vt-ms-levels">${[...s.levels].sort((x, y) => y.level - x.level).map(l => `<li><b>Level ${l.level}</b> <span>${l.min}–${l.max} marks</span><p>${inline(l.descriptor)}</p></li>`).join("")}</ul>`);
    if (s.indicative) out.push(`<p class="vt-k">Indicative content</p><ul class="vt-ms-points">${s.indicative.map(x => `<li>${inline(x)}</li>`).join("")}</ul>`);
    if (s.guidance) out.push(`<p class="vt-ms-guide"><b>Examiner guidance:</b> ${inline(s.guidance)}</p>`);
    if (s.figures && s.figures.length) out.push(figuresHTML(s.figures));
    const rep = p.report || (p.first && p.q && p.q.report);
    if (rep) out.push(`<div class="vt-ms-report"><b>From the examiner report</b>${fmt(rep)}</div>`);
    if (s.spag) out.push(`<p class="vt-k">Spelling, punctuation and grammar · ${s.spag.marks} marks</p><ul class="vt-ms-levels">${[...s.spag.bands].sort((x, y) => y.min - x.min).map(b => `<li><b>${H(b.name)}</b> <span>${b.min === b.max ? b.min : `${b.min}–${b.max}`} ${b.max === 1 ? "mark" : "marks"}</span><p>${inline(b.descriptor)}</p></li>`).join("")}</ul>`);
    return out.join("");
  }
  const msHTML = p => `<div class="vt-ms"><div class="vt-ms-head"><p class="vt-k">Mark scheme</p><button type="button" class="vt-link" data-act="ms-toggle" aria-expanded="true">Hide</button></div><div class="vt-ms-body">${schemeHTML(p)}</div></div>`;
  const BY = { rule: "Marked instantly", self: "Marked by you" };
  function resultHTML(p, a) {
    const done = A.att.status === "completed";
    const m = a.mark, stale = m && !fresh(a);
    if (a.markError) return `<div class="vt-res vt-res-err"><p>${H(SELF_ASK)}</p>${selfMarkHTML(p)}${msHTML(p)}</div>`;
    if (!m) return isAnswered(a) && !done ? `<div class="vt-markbar"><button type="button" class="primary sm vt-mark-btn" data-act="mark">Submit</button></div>` : "";
    const pct = m.max ? m.awarded / m.max : 0, tone = pct >= .999 ? "full" : pct > 0 ? "part" : "none";
    const hit = (m.points || []).filter(x => x.hit), miss = (m.points || []).filter(x => !x.hit);
    return `<div class="vt-res" data-tone="${tone}">
      <div class="vt-res-top">
        <span class="vt-score"><b>${m.awarded}</b>/${m.max}</span>
        <span class="vt-res-meta">${m.level ? `<span class="vt-level">Level ${m.level}</span>` : ""}${m.spagMax ? `<span class="vt-level">SPaG ${m.spag}/${m.spagMax}</span>` : ""}<span>${BY[m.by] || ""}</span></span>
        ${stale ? `<button type="button" class="chip sm" data-act="mark">Answer changed · mark again</button>` : ""}
      </div>
      ${m.feedback ? `<p class="vt-feedback">${H(m.feedback)}</p>` : ""}
      ${hit.length || miss.length ? `<ul class="vt-pts">${hit.map(x => `<li data-hit="true"><i aria-label="Got this">✓</i><span>${H(x.text)}${x.comment ? ` <em>${H(x.comment)}</em>` : ""}</span></li>`).join("")}${miss.map(x => `<li data-hit="false"><i aria-label="Missed this">✗</i><span>${H(x.text)}${x.comment ? ` <em>${H(x.comment)}</em>` : ""}</span></li>`).join("")}</ul>` : ""}
      ${msHTML(p)}
    </div>`;
  }
  const selfMarkHTML = p => `<div class="vt-self"><p class="vt-k">Your mark</p><div class="vt-self-btns" role="group" aria-label="Choose your mark">${Array.from({ length: p.marks + 1 }, (_, i) => `<button type="button" class="chip sm" data-act="self" data-n="${i}">${i}</button>`).join("")}</div></div>`;
  function renderResult(pid) {
    const host = view.querySelector(`#vt-p-${CSS.escape(pid)} .vt-result`);
    if (!host || !A) return;
    host.innerHTML = resultHTML(A.d.parts.find(x => x.id === pid), answerOf(pid));
  }

  /* ---------- handing in ---------- */
  function score() {
    let got = 0, max = 0, marked = 0;
    const parts = chosenParts(A.d.parts, A.att.answers);
    parts.forEach(p => { const a = A.att.answers[p.id]; max += p.marks; if (a && a.mark) { got += a.mark.awarded; marked++; } });
    return { got, max, marked, count: parts.length };
  }
  function summaryHTML() {
    const done = A.att.status === "completed", { got, max, marked, count } = score();
    if (!done) return "";
    const pct = Math.round(got / max * 100), waiting = count - marked, g = A.d.virtual && !A.d.gen ? null : gradeFor(A.d, got);
    return `<div class="vt-summary glass" id="vt-summary"><div><p class="vt-k">Handed in</p><p class="vt-sum-score"><b>${got}</b>/${max} <span>${pct}%</span>${g !== null ? `<span class="vt-grade">Grade ${gradeText(g)}</span>` : ""}</p>${waiting ? `<p class="vt-note">${waiting} ${waiting === 1 ? "question still needs" : "questions still need"} a mark. <button type="button" class="chip sm" data-vt="next-mark">Mark the next one</button></p>` : ""}</div><div class="vt-sum-acts"><a class="primary" href="#vault/paper/${encodeURIComponent(A.id)}/review">See the review</a><button type="button" class="chip" data-act="retake">Try this paper again</button></div></div>`;
  }
  async function handIn(btn) {
    const open = slotsOf(A.d.parts).filter(g => !slotAnswered(g, A.att.answers)).length;
    if (open && !btn.dataset.sure) { btn.dataset.sure = "1"; btn.textContent = `${open} ${selfMode(A.d) ? "without a mark" : "unanswered"} · hand in anyway`; return; }
    if(A.submitting) return;
    const sitting=A;
    sitting.submitting=true;
    try {
      await submitAttempt(btn,sitting);
    } catch {
      if(A===sitting){btn.disabled=false;say("Hand-in failed. Check your connection and try again.");}
    } finally {sitting.submitting=false;}
  }
  async function submitAttempt(btn,sitting){
    await flushAll();
    if(A!==sitting) return;
    const end = view.querySelector(".vt-end");
    btn.disabled = true;
    if (!selfMode(A.d)) await markMany(chosenParts(A.d.parts, A.att.answers).filter(p => !fresh(A.att.answers[p.id])), (n, of) => { if (end) end.querySelector("p").innerHTML = `<b>Marking…</b> ${n} of ${of} done`; });
    if (A!==sitting) return;
    stopTimer(true);
    const { got, max } = score();
    Object.assign(A.att, { status: "completed", completedAt: Date.now(), score: got, total: max });
    const res = resultOf(A.d, A.att);
    A.att.result = { score: res.got, total: res.total, pct: res.pct, grade: res.grade };
    await logResult(A.id, A.d, A.att);
    if(A!==sitting) return;
    afterMarks(A.d, A.att);
    if (isRedoId(A.id)) redoReady.delete(A.id);
    await flushAttempt();
    if(A!==sitting) return;
    if(document.fullscreenElement?.matches(".exam-sim")) document.exitFullscreen().catch(()=>{});
    location.hash = `#vault/paper/${encodeURIComponent(A.id)}/review`;
  }
  /* Marks several questions, three at a time */
  async function markMany(parts, onTick) {
    let n = 0;
    const queue = parts.slice();
    if (onTick) onTick(0, parts.length);
    const worker = async () => { while (queue.length && A) { const p = queue.shift(); answerOf(p.id); await markPart(p.id, { quiet: true }); n++; if (onTick) onTick(n, parts.length); } };
    await Promise.all([worker(), worker(), worker()]);
  }
  async function retake(id) {
    if (isRedoId(id)) { const d = V.papers.get(id); redoReady.delete(id); location.hash = id === "redo--all" || !d ? "#vault/redo" : `#vault/redo/${encodeURIComponent(d.subject)}`; return; }
    const old = (A && A.id === id) ? A.att : S.attempts[id];
    if (!old) return;
    const history = [...(old.history || []), { score: old.score, total: old.total, grade: old.result ? old.result.grade : undefined, startedAt: old.startedAt, completedAt: old.completedAt, timeMs: old.timer ? old.timer.elapsed : undefined }];
    const fresh = { paperId: id, history, status: "in-progress", startedAt: Date.now(), answers: {}, total: old.total };
    if (A && A.id === id) A.att = fresh;
    try { await saveAttempt(id, fresh); } catch (e) { say("Couldn’t save to your account. Check your connection."); }
    const want = `#vault/paper/${encodeURIComponent(id)}/answer`;
    if (location.hash === want) renderAnswer(parse(), true); else location.hash = want;
    scrollTo({ top: 0 });
  }

  /* ---------- when marks are shown ----------
     "each": a Submit button on every question shows the mark straight away.
     "end": nothing is shown until the paper is handed in. Remembered per student. */
  const fbMode = () => A?.att.timer?.simulate || S.prefs.feedback === "end" ? "end" : "each";
  async function setFeedback(mode) {
    if (!A || mode === fbMode()) return;
    savePrefs({ feedback: mode });
    const sit = view.querySelector(".vt-sit");
    sit.dataset.fb = mode;
    view.querySelectorAll(".vt-fb [data-fb]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.fb === mode)));
    if (mode === "end") { say("Marks are hidden until you hand in."); return; }
    // Switching to "after each": mark and show everything already answered
    const todo = A.d.parts.filter(p => isAnswered(A.att.answers[p.id]) && !fresh(A.att.answers[p.id]));
    if (!todo.length) { say("Marks will show as you submit each question."); return; }
    say(`Marking the ${todo.length} ${todo.length === 1 ? "question" : "questions"} you’ve answered…`);
    await markMany(todo);
    if (A) say("Marks are showing for the questions you’ve answered.");
  }

  /* ---------- exam mode ----------
     A countdown set to the real exam length. Saved with the paper:
     { limit, elapsed, since (while running), hidden, warned5, warnedEnd }.
     It pauses when the paper is closed, so it never runs on for days. */
  let timerTick = 0;
  const T = () => A && A.att.timer;
  const elapsedNow = t => t.elapsed + (t.since ? Date.now() - t.since : 0);
  const clock = ms => { const s = Math.max(0, Math.round(Math.abs(ms) / 1000)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(x).padStart(2, "0"); };
  function resumeTimerOnOpen() {
    const t = T();
    if (t && t.since && !t.simulate) {
      // The page was closed while it ran: count up to the last moment it was seen, then pause
      t.elapsed += Math.max(0, Math.min(Date.now(), t.seen || t.since) - t.since);
      t.since = null; t.paused = true;
    }
  }
  function timerAction(k) {
    if (!A) return;
    let t = T();
    if (k === "simulate") {
      const sit = view.querySelector(".vt-sit");
      sit.dataset.fb="end";
      sit.classList.add("exam-sim");
      document.getElementById("vt-timerpanel").hidden=true;
      view.querySelector('[data-vt="timer"]').setAttribute("aria-expanded","false");
      sit.requestFullscreen?.().catch(()=>{});
    }
    if (k === "start" || k === "simulate") { t = A.att.timer = { simulate:k==="simulate", limit: A.d.minutes * 60000, elapsed: 0, since: Date.now(), seen: Date.now(), hidden: false }; say(`Timer started: ${mins(A.d.minutes)}.`); }
    if (!t) return;
    if (k === "pause" && t.since) { t.elapsed = elapsedNow(t); t.since = null; t.paused = true; }
    if (k === "resume" && !t.since) { t.since = Date.now(); t.seen = Date.now(); t.paused = false; }
    if (k === "hide") t.hidden = !t.hidden;
    if (k === "stop") { delete A.att.timer; document.getElementById("vt-timerpanel").hidden = true; view.querySelector('[data-vt="timer"]')?.setAttribute("aria-expanded", "false"); }
    saveSoon(); renderTimer();
  }
  function stopTimer(final) {
    clearInterval(timerTick); timerTick = 0;
    const t = T();
    if (t?.simulate && !final) return false;
    if (t && t.since) { t.elapsed = elapsedNow(t); t.since = null; if (!final) t.paused = true; return true; }
    return false;
  }
  function saveSoon() { clearTimeout(SAVE.attempt); SAVE.attempt = setTimeout(flushAttempt, 400); setSaveState(); }
  function renderTimer() {
    const chip = view.querySelector('[data-vt="timer"]'), panel = document.getElementById("vt-timerpanel");
    const t = T();
    clearInterval(timerTick); timerTick = 0;
    if (!chip) return;
    if (!t) {
      chip.innerHTML = `${ICON.clock}<span>Exam mode</span>`; chip.dataset.state = "off";
      if (panel) panel.innerHTML = `<p>Time yourself like the real exam: <b>${H(mins(A.d.minutes))}</b>. You can pause or hide the timer at any time.</p><button type="button" class="primary sm" data-timer="start">Start the timer</button>${!selfMode(A.d) && A.d.minutes>0 ? `<p>Simulation hides feedback and hands in automatically at the deadline. Time continues away from the paper. Reopen it to submit if closed.</p><button type="button" class="primary sm" data-timer="simulate">Start simulation</button>`:""}`;
      return;
    }
    const draw = () => {
      const left = t.limit - elapsedNow(t), over = left < 0;
      chip.dataset.state = over ? "over" : t.since ? "on" : "paused";
      chip.innerHTML = `${ICON.clock}<span>${t.hidden ? (t.since ? "Timer on" : "Paused") : (over ? "+" : "") + clock(left)}${!t.hidden && !t.since ? " · paused" : ""}</span>`;
      chip.setAttribute("aria-label", t.hidden ? "Exam timer (time hidden)" : over ? `Over time by ${clock(left)}` : `${clock(left)} left`);
      if (t.since) {
        if (!t.warned5 && left <= 5 * 60000 && left > 0 && t.limit > 10 * 60000) { t.warned5 = true; say("5 minutes left."); saveSoon(); }
        if(t.simulate && left<=0){
          const submit=view.querySelector('[data-act="handin"]');
          if(submit && !submit.disabled && !A.submitting){
            submit.dataset.sure="1";
            handIn(submit);
          }
          return;
        }
        if (!t.warnedEnd && over) { t.warnedEnd = true; say("Time’s up. Finish the sentence you’re on, then hand in."); saveSoon(); }
        if (Date.now() - (t.seen || 0) > 30000) { t.seen = Date.now(); saveSoon(); }
      }
    };
    draw();
    if (t.since) timerTick = setInterval(() => { if (!A || !chip.isConnected) return clearInterval(timerTick); draw(); }, 1000);
    if(t.simulate && panel) {
      panel.innerHTML='<p>Simulation in progress. Answers submit at zero.</p><button class="chip" data-act="handin">Hand in early</button>';
      return;
    }
    if (panel) panel.innerHTML = `<p>${t.since ? "The timer is running." : "The timer is paused."} ${t.hidden ? "The time is hidden." : ""}</p>
      <div class="vt-timer-acts">${t.since ? `<button type="button" class="chip sm" data-timer="pause">Pause</button>` : `<button type="button" class="primary sm" data-timer="resume">Resume</button>`}
      <button type="button" class="chip sm" data-timer="hide">${t.hidden ? "Show the time" : "Hide the time"}</button>
      <button type="button" class="chip sm" data-timer="stop">Stop exam mode</button></div>`;
  }

  /* ---------- the review screen ----------
     After hand in: each answer beside its mark scheme, with the mark and feedback. */
  let reviewLost = false;
  function answerReviewHTML(p, a) {
    if (!isAnswered(a)) return `<p class="vt-muted">Not answered.</p>`;
    if (p.type === "mcq") {
      const right = p.scheme.correct || [];
      return `<ul class="vt-rv-opts">${p.options.filter(o => (a.choice || []).includes(o.key)).map(o => `<li data-ok="${right.includes(o.key)}"><span class="vt-opt-k">${H(o.key)}</span>${inline(o.text)}<i>${right.includes(o.key) ? "✓" : "✗"}</i></li>`).join("")}</ul>`;
    }
    const mode = a.mode || defaultMode(p), out = [];
    if (mode === "ink" && a.ink > 0) out.push(`<figure class="vt-fig line-art vt-rv-ink" data-ink-part="${H(p.id)}"><div class="vt-skel" aria-hidden="true"><i></i></div></figure>`);
    else if (String(a.text || "").trim()) out.push(`<div class="vt-rv-text">${H(a.text).replace(/\n/g, "<br>")}</div>`);
    if (String(a.final || "").trim()) out.push(`<p class="vt-rv-final"><span>Answer</span> ${H(p.prefix ? p.prefix + " " : "")}<b>${H(a.final)}</b>${p.units ? " " + H(p.units) : ""}</p>`);
    return out.join("") || `<p class="vt-muted">Not answered.</p>`;
  }
  function markReviewHTML(m) {
    if (!m) return `<p class="vt-muted">Not marked yet. Open the paper to mark this question.</p>`;
    const hit = (m.points || []).filter(x => x.hit), miss = (m.points || []).filter(x => !x.hit);
    return `${m.feedback ? `<p class="vt-feedback">${H(m.feedback)}</p>` : ""}
      ${hit.length || miss.length ? `<ul class="vt-pts">${hit.map(x => `<li data-hit="true"><i aria-label="Got this">✓</i><span>${H(x.text)}${x.comment ? ` <em>${H(x.comment)}</em>` : ""}</span></li>`).join("")}${miss.map(x => `<li data-hit="false"><i aria-label="Missed this">✗</i><span>${H(x.text)}${x.comment ? ` <em>${H(x.comment)}</em>` : ""}</span></li>`).join("")}</ul>` : ""}
`;
  }
  function renderReview(r) {
    const m = meta(r.id);
    if (!m) return renderPaper(r);
    crumbs(r, `${m.subject} ${m.paper} review`);
    if (!V.papers.get(r.id)) return waitForPaper(r);
    if (S.mode === "loading") { view.innerHTML = `<div class="vt-skel" aria-hidden="true"><i></i><i></i></div>`; return; }
    const d = V.papers.get(r.id), att = S.attempts[r.id], back = `#vault/paper/${encodeURIComponent(d.id)}`;
    if (!att || att.status !== "completed") { view.innerHTML = `<a class="vt-back" href="${back}">${ICON.back}${H(d.subject)} ${H(d.paper)}</a><p class="empty">Hand the paper in to see the review. <a class="chip sm" href="${back}/answer">Open the paper</a></p>`; return; }
    const ans = att.answers || {};
    const rows = chosenParts(d.parts, ans).map(p => ({ p, a: ans[p.id] || {}, m: (ans[p.id] || {}).mark }));
    const got = rows.reduce((t, x) => t + (x.m ? x.m.awarded : 0), 0), max = d.totalMarks, pct = Math.round(got / max * 100);
    const full = rows.filter(x => x.m && x.m.awarded === x.p.marks).length, some = rows.filter(x => x.m && x.m.awarded > 0 && x.m.awarded < x.p.marks).length, none = rows.length - full - some;
    const shown = reviewLost ? rows.filter(x => !x.m || x.m.awarded < x.p.marks) : rows;
    const time = att.timer ? att.timer.elapsed : null, grade = d.virtual && !d.gen ? null : gradeFor(d, got);
    const belowAll = !d.virtual && d.boundaries && grade === null;
    view.innerHTML = `<a class="vt-back" href="${back}">${ICON.back}${H(d.subject)} ${H(d.paper)}</a>
      ${att.history?.length ? `<div class="attempts"><b>Attempt comparison</b>${[...att.history,att].map((h,i)=>`<span>Try ${i+1} · ${+h.score}/${+h.total} <meter value="${+h.score}" max="${+h.total||1}"></meter></span>`).join("")}</div>`:""}
      <header class="vt-rv-head glass">
        <div><p class="eyebrow">Review</p><h1 class="vt-title">${subjectIcon(d.subject)}${H(d.subject)} ${H(d.paper)}</h1><p class="vt-subtitle">${H(d.title)}</p></div>
        <div class="vt-rv-score"><p class="vt-sum-score"><b>${got}</b>/${max} <span>${pct}%</span>${grade !== null ? `<span class="vt-grade" title="${H(d.boundaries.note || "From the grade boundaries")}">Grade ${gradeText(grade)}</span>` : belowAll ? `<span class="vt-grade">Below grade ${Math.min(...Object.keys(d.boundaries.grades).map(Number))}</span>` : ""}</p>
          <p class="vt-rv-counts"><span><i data-t="full"></i>${full} full marks</span><span><i data-t="part"></i>${some} part marks</span><span><i data-t="none"></i>${none} no marks</span>${time ? `<span>${clock(time)} taken</span>` : ""}</p></div>
      </header>
      ${!d.virtual ? `<p class="vt-logged">${att.logged && att.logged.removed ? "Not in your Grades or Past papers." : att.logged ? `${att.logged.gradeId ? `Added to <a href="#grades">Grades</a> (estimated grade ${gradeText(grade)}) and` : "Added to"} <a href="#past-papers">Past papers</a>. <button type="button" class="vt-link" data-vt="unlog">Remove</button>` : ""}${grade !== null && d.boundaries && d.boundaries.note ? ` <span class="vt-note">${H(d.boundaries.note)}</span>` : ""}</p>` : ""}
      ${reportsOf(d).length ? `<section class="vt-info glass vt-reports">${reportHTML(d)}</section>` : ""}
      ${topicsHTML(d, att)}
      <p class="block-label vt-rv-qs">Question by question</p>
      <div class="vt-rv-bar"><div class="chips" role="group" aria-label="Show"><button type="button" class="chip sm" data-vt="rv-filter" data-v="all" aria-pressed="${!reviewLost}">All questions</button><button type="button" class="chip sm" data-vt="rv-filter" data-v="lost" aria-pressed="${reviewLost}">Where I lost marks</button></div>
        <div class="vt-rv-acts"><a class="chip sm" href="${back}/answer">Open the paper</a><button type="button" class="chip sm" data-vt="rv-retake">Try this paper again</button></div></div>
      ${shown.length ? shown.map(({ p, a, m }) => {
        const tone = !m ? "" : m.awarded === p.marks ? "full" : m.awarded > 0 ? "part" : "none";
        const lead = p.first && p.q.stem && !/^(This question|Read )/.test(p.q.stem) ? `<div class="vt-rv-stem">${fmt(p.q.stem)}${figuresHTML(p.q.figures)}</div>` : "";
        return `<section class="vt-rv glass" data-tone="${tone}" aria-label="Question ${H(p.label)}">
          <div class="vt-rv-top"><span class="vt-label">${H(p.label)}</span><div class="vt-text">${lead}${partText(p)}${figuresHTML(p.figures)}</div>
            <span class="vt-rv-mark"><span>${m ? `<b>${m.awarded}</b>/${p.marks}` : `–/${p.marks}`}</span>${m && m.level ? `<small>Level ${m.level}${m.spagMax ? ` · SPaG ${m.spag}/${m.spagMax}` : ""}</small>` : ""}</span></div>
          ${selfMode(d) ? `<div class="vt-rv-cols vt-rv-one"><div class="vt-rv-col vt-rv-ms"><p class="vt-k">Mark scheme</p><div class="vt-ms-body">${schemeHTML(p)}</div></div></div>${m ? "" : `<div class="vt-rv-fb"><p class="vt-muted">You didn’t give this question a mark.</p></div>`}` : `<div class="vt-rv-cols">
            <div class="vt-rv-col"><p class="vt-k">Your answer</p>${answerReviewHTML(p, a)}</div>
            <div class="vt-rv-col vt-rv-ms"><p class="vt-k">Mark scheme</p><div class="vt-ms-body">${schemeHTML(p)}</div></div>
          </div>
          <div class="vt-rv-fb">${markReviewHTML(m)}</div>`}
        </section>`;
      }).join("") : `<p class="empty">Full marks on every question. Nothing to review.</p>`}`;
    // Handwritten answers: draw them from the saved strokes
    view.querySelectorAll("[data-ink-part]").forEach(async fig => {
      try {
        const data = await loadInk(d.id, fig.dataset.inkPart);
        if (!fig.isConnected) return;
        fig.innerHTML = data ? `<img src="${VaultInk.renderPNG(data, 1000)}" alt="Your handwritten answer">` : `<p class="vt-muted">Your drawing couldn’t be loaded.</p>`;
      } catch (e) { if (fig.isConnected) fig.innerHTML = `<p class="vt-muted">Your drawing couldn’t be loaded.</p>`; }
    });
  }

  /* ---------- results: grade, topics, Grades and greens ---------- */
  const GRADE_ORDER = ["9", "8", "7", "6", "5", "4", "3", "2", "1"];
  /* Estimated grade from the paper's boundaries: a number (0 = U), or null if it can't be told */
  function gradeFor(d, score) {
    const g = d.boundaries && d.boundaries.grades;
    if (!g) return null;
    for (const k of GRADE_ORDER) if (g[k] !== undefined && score >= g[k]) return +k;
    const lowest = Math.min(...Object.keys(g).map(Number));
    return d.tier === "Higher" || lowest <= 1 ? 0 : null; // below the lowest boundary: U on a Higher paper, otherwise unknown
  }
  const gradeText = g => g === null ? "" : g === 0 ? "U" : String(g);
  const RAG_FOR = pct => pct >= .8 ? "green" : pct >= .5 ? "amber" : "red";
  const RAG_NAME = { red: "Struggled", amber: "Getting there", green: "Confident" };
  /* Marks got and available for each subtopic (a question tagged with two subtopics counts for both) */
  function breakdown(d, answers) {
    const T = topics(), subs = new Map();
    chosenParts(d.parts, answers).forEach(p => {
      const m = (answers[p.id] || {}).mark;
      p.topics.forEach(k => {
        if (!subs.has(k)) subs.set(k, { key: k, t: T.get(k), got: 0, max: 0, marked: 0, n: 0, ans: 0 });
        const x = subs.get(k); x.max += p.marks; x.n++; if (isAnswered(answers[p.id])) x.ans++;
        if (m) { x.got += m.awarded; x.marked += p.marks; }
      });
    });
    const list = [...subs.values()].map(x => ({ ...x, pct: x.marked ? x.got / x.marked : null }));
    const byTopic = new Map();
    list.forEach(x => { const k = x.t ? x.t.topic : "Other"; if (!byTopic.has(k)) byTopic.set(k, []); byTopic.get(k).push(x); });
    return { list, byTopic };
  }
  function resultOf(d, att) {
    const answers = att.answers || {};
    const got = chosenParts(d.parts, answers).reduce((t, p) => t + (((answers[p.id] || {}).mark || {}).awarded || 0), 0);
    const total = d.totalMarks, pct = Math.round(got / total * 100);
    return { got, total, pct, grade: d.virtual && !d.gen ? null : gradeFor(d, got) };
  }
  const dayOf = ms => { const x = new Date(ms); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; };

  /* Adds (or updates) this sitting in Grades and the Past papers log. Ids are fixed per sitting,
     so marking a question later updates the same entries rather than adding new ones. */
  async function logResult(id, d, att) {
    if (d.virtual || !att || att.status !== "completed" || (att.logged && att.logged.removed)) return;
    const r = resultOf(d, att), stamp = (att.startedAt || att.completedAt || Date.now()).toString(36);
    const gradeId = `vault-${id}-${stamp}`, ppId = `vault-${id}-${stamp}`;
    const date = dayOf(att.completedAt || Date.now());
    const { list } = breakdown(d, att.answers || {});
    const weak = list.filter(x => x.pct !== null && x.pct < .5 && x.t).sort((a, b) => a.pct - b.pct).slice(0, 3).map(x => x.t.name);
    try {
      if (r.grade !== null && typeof restoreGrade === "function" && typeof gStore !== "undefined") {
        if (gStore.mode !== "db") gStore.results = gStore.results.filter(x => x.id !== gradeId);
        await restoreGrade({ id: gradeId, subject: d.subject, grade: r.grade, kind: "paper", title: `${d.paper}, ${d.series}`.slice(0, 80), score: r.pct, date, createdAt: att.completedAt || Date.now(), vault: id });
      }
      if (typeof pp !== "undefined" && typeof savePapers === "function") {
        const entry = { id: ppId, date, subject: d.subject, paper: d.paper.slice(0, 60), series: String(d.series).slice(0, 40), mark: r.got, total: r.total, grade: gradeText(r.grade),
          mins: att.timer ? Math.round(att.timer.elapsed / 60000) : 0, note: (weak.length ? `Lost marks on: ${weak.join(", ")}` : "").slice(0, 300), createdAt: att.completedAt || Date.now(), vault: id };
        pp.items = pp.items.filter(x => x.id !== ppId); pp.items.push(entry); savePapers(); if (typeof renderPapers === "function") renderPapers();
      }
      att.logged = { gradeId: r.grade !== null ? gradeId : null, ppId };
    } catch (e) { say("Couldn’t add this result to Grades. It’s still saved with the paper."); }
  }
  async function unlogResult(id) {
    const att = S.attempts[id];
    if (!att || !att.logged) return;
    try {
      if (att.logged.gradeId && typeof removeGrade === "function") await removeGrade(att.logged.gradeId);
      if (att.logged.ppId && typeof pp !== "undefined") { pp.items = pp.items.filter(x => x.id !== att.logged.ppId); savePapers(); if (typeof renderPapers === "function") renderPapers(); }
    } catch (e) {}
    att.logged = { removed: true };
    try { await saveAttempt(id, att); } catch (e) {}
  }

  /* The "By topic" section of the review */
  function topicsHTML(d, att) {
    const { list, byTopic } = breakdown(d, att.answers || {});
    const rated = list.filter(x => x.pct !== null && x.t);
    if (!rated.length) return "";
    const ratings = typeof syl !== "undefined" ? syl.ratings : {};
    const best = rated.filter(x => x.pct >= .8).sort((a, b) => b.pct - a.pct || b.max - a.max).slice(0, 3);
    const worst = rated.filter(x => x.pct < .5).sort((a, b) => a.pct - b.pct || b.max - a.max).slice(0, 3);
    const todo = rated.filter(x => x.ans && ratings[x.key] !== RAG_FOR(x.pct));
    const row = x => {
      const pct = x.pct === null ? null : Math.round(x.pct * 100), sug = x.pct === null || !x.ans ? null : RAG_FOR(x.pct), cur = ratings[x.key] || "", n = topicCount(x.key);
      return `<li class="vt-tp-row">
        <span class="vt-tp-name">${x.t ? H(x.t.name) : H(x.key)}<small>${x.got}/${x.marked || x.max} marks</small></span>
        <span class="vt-bar" aria-hidden="true"><i style="width:${pct || 0}%" data-r="${sug || ""}"></i></span>
        <b class="vt-tp-pct">${pct === null ? "–" : pct + "%"}</b>
        <span class="vt-tp-acts">${x.t ? `<button class="chip sm" data-note-key="${H(x.key)}">Notes</button>` : ""}${sug && x.t ? (cur === sug ? `<span class="vt-rated" title="Your rating"><i class="dot ${sug}"></i>${RAG_NAME[sug]}</span>` : `<button type="button" class="chip sm" data-vt="rate" data-key="${H(x.key)}" data-r="${sug}" title="${cur ? `Currently ${RAG_NAME[cur]}` : "Not rated yet"}"><i class="dot ${sug}"></i>Rate “${RAG_NAME[sug]}”</button>`) : ""}${n > (d.virtual ? 9e9 : 0) && x.t ? `<a class="chip sm" href="#vault/topic/${encodeURIComponent(x.key)}" title="Every question on this subtopic">Practise · ${n}</a>` : ""}</span>
      </li>`;
    };
    return `<section class="vt-topics glass" aria-label="Results by topic">
      ${att.autoRated && autoRate() ? `<p class="vt-autorated"><b>Ratings updated automatically.</b> ${att.autoRated.n ? `${att.autoRated.n} ${att.autoRated.n === 1 ? "subtopic was" : "subtopics were"} re-rated from this paper.` : "They already matched these results."} Turn this off in <a href="#settings">Settings → General</a>.</p>` : ""}
      <div class="vt-topics-head"><p class="block-label">By topic</p>${todo.length ? `<button type="button" class="chip sm" data-vt="rate-all">Apply ${todo.length} suggested ${todo.length === 1 ? "rating" : "ratings"}</button>` : `<span class="vt-note">Your ratings match these results.</span>`}</div>
      ${best.length || worst.length ? `<div class="vt-sw">${best.length ? `<div><p class="vt-k">Strongest</p><p>${best.map(x => `${H(x.t.name)} <b>${Math.round(x.pct * 100)}%</b>`).join(" · ")}</p></div>` : ""}${worst.length ? `<div><p class="vt-k">Needs work</p><p>${worst.map(x => `${H(x.t.name)} <b>${Math.round(x.pct * 100)}%</b>`).join(" · ")}</p></div>` : ""}</div>` : ""}
      ${[...byTopic.entries()].map(([topic, xs]) => {
        const g = xs.reduce((t, x) => t + x.got, 0), mx = xs.reduce((t, x) => t + (x.marked || 0), 0);
        return `<div class="vt-tp"><p class="vt-tp-h"><span>${H(topic)}</span><b>${mx ? Math.round(g / mx * 100) + "%" : "–"}</b></p><ul>${xs.sort((a, b) => (a.pct ?? 2) - (b.pct ?? 2)).map(row).join("")}</ul></div>`;
      }).join("")}
      <p class="vt-note">Suggested ratings: 80% or more is Confident, 50% or more is Getting there, below that is Struggled. Subtopics you didn’t answer aren’t rated. Ratings update the red, amber and green on your subject pages${autoRate() ? ", and are applied automatically when you hand a paper in (turn this off in <a href=\"#settings\">Settings → General</a>)" : ""}.</p>
    </section>`;
  }

  /* ---------- practise a topic: every question on one subtopic, from every paper ---------- */
  const topicId = key => "topic--" + key.split("/").join("--");
  const keyOfTopicId = id => id.slice(7).split("--").join("/");
  const isTopicId = id => /^topic--/.test(id || "");
  const isVirtualId = id => /^(topic|redo|gen)--/.test(id || "");
  function topicHits(key) { return (V.index || []).filter(listed).flatMap(m => m.parts.filter(p => p.topics.includes(key)).map(p => ({ m, p }))); }
  const topicCount = key => topicHits(key).length;
  /* Builds a practice paper from parts of other papers. hits: [{ m, pid }] */
  async function buildFrom(id, hits, info) {
    await Promise.all([...new Set(hits.map(h => h.m.id))].map(loadPaper));
    const sources = [], questions = [];
    hits.forEach(({ m, pid }) => {
      const src = V.papers.get(m.id); if (!src) return;
      const p = src.parts.find(x => x.id === pid); if (!p) return;
      const q = p.q, from = `*${src.subject} ${src.paper}, ${src.series}, question ${p.label}*`;
      if (q.source && !sources.some(s => s.id === `${m.id}--${q.source}`)) { const s = (src.sources || []).find(x => x.id === q.source); if (s) sources.push({ ...s, id: `${m.id}--${s.id}`, title: `${s.title} (${src.paper}, ${src.series})` }); }
      const { q: _q, first: _f, alt: _a, ...rest } = p;
      questions.push({ n: String(questions.length + 1), stem: [from, q.stem].filter(Boolean).join("\n\n"), figures: q.figures, source: q.source ? `${m.id}--${q.source}` : undefined,
        parts: [{ ...rest, report: rest.report || (p.first ? q.report : undefined), id: `${m.id}--${p.id}`, srcPaper: m.id, srcPart: p.id }] });
    });
    if (!questions.length) return null;
    const total = questions.reduce((s, q) => s + q.parts[0].marks, 0);
    const d = { id, virtual: true, subject: info.subject, qualification: "GCSE", board: hits[0].m.board, spec: null, tier: null, year: null, series: info.series,
      paper: info.paper, title: info.title, minutes: Math.max(5, Math.round(total * 1.1)), calculator: null, totalMarks: total, boundaries: null,
      instructions: info.instructions, sources, questions };
    prepare(d);
    V.papers.set(id, d);
    V.virtual.set(id, { id, virtual: true, subject: d.subject, board: d.board, paper: d.paper, title: d.title, series: d.series, minutes: d.minutes, totalMarks: total, qualification: "GCSE", parts: d.parts.map(p => ({ id: p.id, label: p.label, marks: p.marks, type: p.type, topics: p.topics, text: "" })), file: "" });
    return d;
  }
  async function buildTopic(id) {
    if (V.papers.has(id)) return V.papers.get(id);
    const key = keyOfTopicId(id), t = topics().get(key), hits = topicHits(key);
    if (!t || !hits.length) return null;
    return buildFrom(id, hits.map(h => ({ m: h.m, pid: h.p.id })), { subject: t.subject, series: "Topic practice", paper: "Topic practice", title: t.name,
      instructions: [`Every question on ${t.name} from the papers in the Vault.`, "Answer them the same way as a paper. They’re marked the same way too."] });
  }
  const buildVirtual = id => isRedoId(id) ? buildRedo(id) : isGenId(id) ? Promise.resolve(buildGen(id)) : buildTopic(id);

  /* ---------- practice papers made by the Maths and Further Maths paper maker ----------
     The id holds the paper code (gen--ma--<code>), and the same code always makes the same
     paper, so a made paper needs nothing stored but its id. Its questions come from the
     site's own question generators, so their text and mark schemes are trusted HTML
     (diagrams, fractions). Parts from anywhere else never are. */
  const isGenId = id => /^gen--(ma|fm)--/.test(id || "");
  const makers = () => window.orbitPaperMaker || {};
  const GEN = new WeakSet();
  function buildGen(id) {
    if (V.papers.has(id)) return V.papers.get(id);
    const [, kind, code] = /^gen--(ma|fm)--(.+)$/.exec(id) || [], mk = makers()[kind];
    const P = mk && mk.fromCode(code);
    if (!P) return null;
    const nc = P.calc === "nc", total = P.items.reduce((a, it) => a + it.m, 0);
    const questions = P.items.map((it, i) => {
      const part = { id: String(i + 1), label: String(i + 1), text: "", marks: it.m, type: "calc", lines: Math.max(3, it.m * 2), background: "grid",
        topics: it.sub ? [it.sub.key] : [], scheme: {}, genQ: it.q, genW: it.w, genA: it.a };
      GEN.add(part);
      return { n: String(i + 1), stem: "", parts: [part] };
    });
    const grades = {}; P.gradePct.forEach(([g, pct]) => { grades[g] = Math.ceil(pct * total); });
    const title = `${nc ? "Non-calculator" : "Calculator"} · ${P.lenName}`;
    const d = { id, virtual: true, gen: true, subject: mk.subject, qualification: "GCSE", board: "AQA", spec: null, tier: "Higher", year: null, series: "Practice papers",
      paper: "Practice paper", title, minutes: P.mins, calculator: !nc, totalMarks: total, boundaries: { grades, note: "A rough guide from typical Higher boundaries." }, selfMark: false,
      instructions: [`${P.items.length} questions, ${total} marks, ${P.mins} minutes. ${nc ? "No calculator." : "You may use a calculator."}`, "Questions get harder as you go, like a real paper. Show your working: method marks count.", `Paper code ${P.code}. The same code always makes the same paper.`],
      questions };
    prepare(d);
    V.papers.set(id, d);
    V.virtual.set(id, { id, virtual: true, gen: true, subject: d.subject, board: d.board, paper: d.paper, title, series: d.series, minutes: d.minutes, totalMarks: total, qualification: "GCSE", calculator: !nc,
      parts: d.parts.map(p => ({ id: p.id, label: p.label, marks: p.marks, type: p.type, topics: p.topics, text: "" })), file: "" });
    // Remember it on the list of papers you've made (synced with the rest of the Vault)
    const list = (S.prefs.gen || []).filter(x => x.id !== id);
    if (!(S.prefs.gen || []).some(x => x.id === id)) savePrefs({ gen: [{ id, at: Date.now() }, ...list].slice(0, 40) });
    return d;
  }
  /* Trusted text for made papers, plain text for everything else */
  const partText = p => GEN.has(p) ? p.genQ : fmt(p.text);
  const genScheme = p => `<p class="vt-k">Method</p><ol class="vt-ms-points">${p.genW.map(x => `<li>${x}</li>`).join("")}</ol><p><b>Answer:</b> ${p.genA}</p><p class="vt-ms-guide">A mark for each correct step, up to ${p.marks}. The right answer from correct working gets full marks.</p>`;
  /* ---------- questions to redo: every part you lost marks on, from every paper ----------
     A part leaves the list once you get full marks on it again (here, in topic practice or
     in a later sitting of its paper). The set for a round is kept in prefs.redoSets so it
     stays the same while you're answering it and when you review it. */
  const REDO_MAX = 30;
  const slug = t => String(t || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const redoId = sub => "redo--" + (sub === "all" ? "all" : slug(sub));
  const isRedoId = id => /^redo--/.test(id || "");
  const redoReady = new Set();
  function redoHits(subSlug) {
    const fixed = S.prefs.fixed || {}, out = [];
    (V.index || []).forEach(m => {
      if (m.virtual || !listed(m) || (subSlug !== "all" && slug(m.subject) !== subSlug)) return;
      const att = S.attempts[m.id];
      if (!att || att.status !== "completed") return;
      const when = att.completedAt || 0, ans = att.answers || {};
      m.parts.forEach(p => {
        const mk = (ans[p.id] || {}).mark;
        if (mk && mk.awarded < p.marks && !((fixed[`${m.id}--${p.id}`] || 0) >= when)) out.push({ m, pid: p.id, lost: p.marks - mk.awarded, topics: p.topics });
      });
    });
    return out;
  }
  async function freshRedo(id) {
    const att = S.attempts[id];
    if (att && att.status === "completed") {
      await clearAttempts(id, false);
      const sets = { ...(S.prefs.redoSets || {}) }; delete sets[id]; savePrefs({ redoSets: sets });
      V.papers.delete(id); V.virtual.delete(id);
    }
  }
  async function buildRedo(id) {
    if (V.papers.has(id)) return V.papers.get(id);
    const subSlug = id.slice(6), sets = S.prefs.redoSets || {};
    let hits;
    if (S.attempts[id] && sets[id]) {
      hits = sets[id].map(k => { const [pid0, ...rest] = k.split("--"); const m = meta(pid0); return m && { m, pid: rest.join("--") }; }).filter(Boolean);
    } else {
      /* Most marks lost first, then the most recent papers */
      hits = redoHits(subSlug).sort((a, b) => b.lost - a.lost).slice(0, REDO_MAX);
      hits.sort((a, b) => subjectOrder(a.m.subject) - subjectOrder(b.m.subject) || sortKey(a.m).localeCompare(sortKey(b.m)));
      savePrefs({ redoSets: { ...sets, [id]: hits.map(h => `${h.m.id}--${h.pid}`) } });
    }
    if (!hits.length) return null;
    const sub = subSlug === "all" ? null : hits[0].m.subject, left = redoHits(subSlug).length;
    return buildFrom(id, hits, { subject: sub || "All subjects", series: "Questions to redo", paper: "redo set", title: sub ? `${sub}: questions to redo` : "Questions to redo",
      instructions: [`${hits.length} ${hits.length === 1 ? "question" : "questions"} you lost marks on${left > hits.length ? ` (the ${REDO_MAX} worth the most marks; ${left - hits.length} more after these)` : ""}.`, "Get full marks on one and it leaves the list."] });
  }
  /* Parts answered for full marks in practice count as put right */
  function noteFixed(d, att) {
    if (!d.virtual) return;
    const fx = { ...(S.prefs.fixed || {}) }; let n = 0;
    d.parts.forEach(p => { const mk = ((att.answers || {})[p.id] || {}).mark; if (p.srcPaper && mk && mk.awarded >= p.marks && !fx[`${p.srcPaper}--${p.srcPart}`]) { fx[`${p.srcPaper}--${p.srcPart}`] = Date.now(); n++; } });
    if (n) savePrefs({ fixed: fx });
  }
  function redoHTML() {
    if (ui.q || S.mode === "loading") return "";
    const all = redoHits("all").filter(h => h.m.subject === ui.subject);
    if (!all.length) return "";
    const bySub = new Map();
    all.forEach(h => bySub.set(h.m.subject, (bySub.get(h.m.subject) || 0) + 1));
    const subs = [...bySub.entries()].sort((a, b) => subjectOrder(a[0]) - subjectOrder(b[0]));
    const going = Object.keys(S.attempts).filter(id => isRedoId(id) && S.attempts[id].status !== "completed");
    return `<section class="vt-redo glass" aria-label="Questions to redo">
      <div><p class="vt-k">Questions to redo</p><p class="vt-note">${all.length} ${all.length === 1 ? "question" : "questions"} where you lost marks. Get full marks and it drops off the list.</p></div>
      <div class="vt-pr-chips">${subs.map(([sub, n]) => `<a class="chip sm" href="#vault/redo/${encodeURIComponent(sub)}">${subjectIcon(sub)}${H(sub)}<span>${n}</span></a>`).join("")}</div>
      ${going.length ? `<p class="vt-note">You have a redo set in progress: ${going.map(id => `<a href="#vault/paper/${encodeURIComponent(id)}/answer">${H(id === "redo--all" ? "all subjects" : (subs.find(([s]) => slug(s) === id.slice(6)) || [id.slice(6)])[0])}</a>`).join(", ")}.</p>` : ""}
    </section>`;
  }

  /* ---------- auto ratings: hand a paper in and the topic ratings follow the results ---------- */
  const autoRate = () => S.prefs.autoRate !== false;
  function afterMarks(d, att) {
    noteFixed(d, att);
    if (!autoRate() || typeof setRating !== "function" || typeof syl === "undefined") return;
    const todo = breakdown(d, att.answers || {}).list.filter(x => x.pct !== null && x.ans && x.t && syl.ratings[x.key] !== RAG_FOR(x.pct));
    todo.forEach(x => setRating(x.key, RAG_FOR(x.pct)));
    att.autoRated = { at: Date.now(), n: ((att.autoRated && att.autoRated.n) || 0) + todo.length };
    if (todo.length) say(`${todo.length} topic ${todo.length === 1 ? "rating" : "ratings"} updated from your marks.`);
  }
  function syncRateButtons() {
    document.querySelectorAll("[data-vault-rate]").forEach(b => b.setAttribute("aria-pressed", String((b.dataset.vaultRate === "on") === autoRate())));
  }
  document.addEventListener("DOMContentLoaded", syncRateButtons);
  addEventListener("hashchange", syncRateButtons);
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-vault-rate]");
    if (!b) return;
    savePrefs({ autoRate: b.dataset.vaultRate === "on" });
    syncRateButtons();
    say(autoRate() ? "Topic ratings will follow your Vault results." : "Topic ratings won’t change unless you change them.");
  });

  /* ---------- grades over time: each subject's estimated grades, and a predicted grade ---------- */
  function gradePoints() {
    const bySub = new Map();
    (V.index || []).forEach(m => {
      const att = S.attempts[m.id];
      if (!att || m.virtual || !m.hasBoundaries) return;
      const pts = [];
      (att.history || []).forEach(h => { if (typeof h.grade === "number" && h.completedAt) pts.push({ t: h.completedAt, g: h.grade, m }); });
      if (att.status === "completed" && att.result && typeof att.result.grade === "number") pts.push({ t: att.completedAt || att.updatedAt || 0, g: att.result.grade, m });
      if (!pts.length) return;
      if (!bySub.has(m.subject)) bySub.set(m.subject, []);
      bySub.get(m.subject).push(...pts);
    });
    bySub.forEach(xs => xs.sort((a, b) => a.t - b.t));
    return bySub;
  }
  /* Predicted grade: the average of the last three papers, rounded */
  const predicted = xs => { const last = xs.slice(-3); return Math.round(last.reduce((t, x) => t + x.g, 0) / last.length); };
  function sparkSVG(xs, colour) {
    const W = 260, Hh = 92, L = 26, R = 8, T = 8, B = 16, n = xs.length;
    const x = i => n === 1 ? (L + W - R) / 2 : L + i * (W - L - R) / (n - 1), y = g => T + (9 - g) * (Hh - T - B) / 9;
    const day = t => new Date(t).toLocaleDateString(undefined, { day: "numeric", month: "short" });
    const grid = [9, 6, 3].map(g => `<line x1="${L}" x2="${W - R}" y1="${y(g)}" y2="${y(g)}"/><text x="${L - 6}" y="${y(g) + 3.5}">${g}</text>`).join("");
    const path = xs.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.g).toFixed(1)}`).join("");
    return `<svg class="vt-spark" viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Estimated grades over time: ${xs.map(p => gradeText(p.g)).join(", ")}" style="--c:${colour}">
      <g class="vt-spark-grid">${grid}</g>
      ${n > 1 ? `<path class="vt-spark-line" d="${path}"/>` : ""}
      ${xs.map((p, i) => `<g class="vt-spark-pt"><circle class="vt-spark-hit" cx="${x(i)}" cy="${y(p.g)}" r="11"/><circle class="vt-spark-dot" cx="${x(i)}" cy="${y(p.g)}" r="4.5"/><title>${H(`${p.m.paper}, ${p.m.series}: grade ${gradeText(p.g)} (${day(p.t)})`)}</title></g>`).join("")}
      <text class="vt-spark-x" x="${L}" y="${Hh - 3}">${H(day(xs[0].t))}</text>${n > 1 ? `<text class="vt-spark-x" x="${W - R}" y="${Hh - 3}" text-anchor="end">${H(day(xs[n - 1].t))}</text>` : ""}
    </svg>`;
  }
  function gradesHTML() {
    if (ui.q || S.mode === "loading") return "";
    const bySub = gradePoints();
    if (!bySub.size) return "";
    const subs = [...bySub.entries()].filter(([sub]) => ui.subject === "all" || sub === ui.subject).sort((a, b) => subjectOrder(a[0]) - subjectOrder(b[0]));
    if (!subs.length) return "";
    return `<section class="vt-grades" aria-label="Your grades over time"><p class="block-label">Your grades over time</p>
      <div class="vt-grades-row">${subs.map(([sub, xs]) => {
        const p = predicted(xs), prev = xs.length > 3 ? predicted(xs.slice(0, -3)) : null, trend = prev === null ? "" : p > prev ? "up" : p < prev ? "down" : "same";
        return `<div class="vt-gcard glass" style="--c:${subjectColour(sub)}">
          <div class="vt-gcard-top"><span>${subjectIcon(sub)}${H(sub)}</span><span class="vt-gpred"><small>Predicted</small><b>${gradeText(p)}</b>${trend ? `<em data-t="${trend}">${trend === "up" ? "▲ up" : trend === "down" ? "▼ down" : "steady"}</em>` : ""}</span></div>
          ${sparkSVG(xs.slice(-12), subjectColour(sub))}
          <details class="vt-gtable"><summary>${xs.length} ${xs.length === 1 ? "paper" : "papers"} · see the list</summary><ul>${xs.slice().reverse().map(x => `<li><span>${H(x.m.paper)}, ${H(x.m.series)}</span><b>${gradeText(x.g)}</b></li>`).join("")}</ul></details>
        </div>`;
      }).join("")}</div>
      <p class="vt-note">Grades are estimated from each paper’s grade boundaries. The predicted grade is the average of your last three papers in that subject.</p>
    </section>`;
  }
  /* A link for the subject pages (app.js asks for it when it draws a subtopic) */
  window.vaultTopicLink = key => {
    const n = topicCount(key);
    return n ? `<a class="chip vt-sublink" href="#vault/topic/${encodeURIComponent(key)}"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="14.5" rx="2.5"/><circle cx="12" cy="11.75" r="3.4"/></svg>Past paper questions · ${n}</a>` : "";
  };
  /* "Practise by topic" on the Vault page */
  const tpOpen = new Set();
  function practiseHTML() {
    const T = topics(), counts = new Map();
    (V.index || []).filter(listed).forEach(m => m.parts.forEach(p => p.topics.forEach(k => counts.set(k, (counts.get(k) || 0) + 1))));
    const bySub = new Map();
    counts.forEach((n, k) => { const t = T.get(k); if (!t) return; if (!bySub.has(t.subject)) bySub.set(t.subject, new Map()); const g = bySub.get(t.subject); if (!g.has(t.topic)) g.set(t.topic, []); g.get(t.topic).push({ k, t, n }); });
    [...bySub.keys()].forEach(k => { if (k !== ui.subject) bySub.delete(k); });
    if (!bySub.size) return "";
    tpOpen.add(ui.subject);
    return `<section class="vt-practise" aria-label="Practise by topic"><p class="block-label">Practise by topic</p><p class="vt-note">Every question on one subtopic, from every paper.</p>
      ${[...bySub.entries()].sort((a, b) => subjectOrder(a[0]) - subjectOrder(b[0])).map(([sub, g]) => `<div class="vt-pr-sub glass" style="--c:${subjectColour(sub)}">
        <button type="button" class="vt-pr-head" data-vt="tp-toggle" data-sub="${H(sub)}" aria-expanded="${tpOpen.has(sub)}">${subjectIcon(sub)}<b>${H(sub)}</b><span>${[...g.values()].reduce((t, xs) => t + xs.length, 0)} subtopics</span>${CHEV}</button>
        <div class="vt-pr-body"${tpOpen.has(sub) ? "" : " hidden"}>${[...g.entries()].map(([topic, xs]) => `<p class="vt-k">${H(topic)}</p><div class="vt-pr-chips">${xs.map(x => `<a class="chip sm" href="#vault/topic/${encodeURIComponent(x.k)}">${H(x.t.name)}<span>${x.n}</span></a>`).join("")}</div>`).join("")}</div>
      </div>`).join("")}</section>`;
  }

  /* ---------- managing private papers (admins) ----------
     Exam board papers are uploaded here into the vault_papers table rather than the
     public repository. Files come from tools/vault_build.py --bundle (or single papers). */
  const ADM = { checked: false, admin: false, staged: [], busy: false };
  async function checkAdmin() {
    if (S.mode === "loading") return false;
    if (ADM.checked) return ADM.admin;
    ADM.checked = true;
    const sb = sbc();
    if (!sb || S.mode !== "db") return false;
    try { const { data } = await sb.rpc("is_admin"); ADM.admin = data === true; } catch (e) { ADM.admin = false; }
    return ADM.admin;
  }
  /* The same summary tools/vault_build.py writes for the catalogue */
  function summaryOf(d) {
    const short = t => String(t || "").replace(/\*\*|[\^_]\{|\}/g, "").replace(/\n/g, " ").slice(0, 160);
    return { id: d.id, file: "", private: true, official: !!d.official, subject: d.subject, qualification: d.qualification || "GCSE", board: d.board, spec: d.spec || null, tier: d.tier || null,
      year: d.year || null, series: d.series, paper: d.paper, paperNum: d.paperNum || null, title: d.title, minutes: d.minutes, calculator: d.calculator ?? null, totalMarks: d.totalMarks, hasBoundaries: !!d.boundaries,
      ...(isSpeaking(d) ? { format: "speaking", prepMinutes: d.prepMinutes || 15, cards: (d.cards || []).length } : {}),
      parts: d.questions.flatMap(q => q.parts.map((p, i) => ({ id: p.id, label: p.label, marks: p.marks, type: p.type, topics: p.topics, text: short((i === 0 && q.stem ? q.stem + " " : "") + p.text), ...(p.alt ? { alt: p.alt } : {}) }))) };
  }
  /* The examiner report on a paper: a short summary and a link to the board's PDF */
  const reportsOf = d => (Array.isArray(d.report) ? d.report : d.report ? [d.report] : []).filter(r => r && (r.summary || r.url));
  function reportHTML(d) {
    const list = reportsOf(d);
    if (!list.length) return "";
    return list.map(r => {
      const safe = r.url && /^https:\/\//.test(r.url) ? r.url : "";
      return `<div class="vt-report"><p class="vt-k">Examiner report${r.title ? ` · ${H(r.title)}` : r.series ? ` · ${H(r.series)}` : ""}</p>${r.summary ? `<details class="vt-report-sum"${list.length > 1 ? "" : " open"}><summary>What the examiners said overall</summary>${fmt(r.summary)}</details>` : ""}${safe ? `<p><a class="chip sm" href="${H(safe)}" target="_blank" rel="noopener">Read the full report (PDF)</a></p>` : ""}</div>`;
    }).join("") + (d.parts.some(p => p.report || (p.q && p.q.report)) ? `<p class="vt-note">The examiner’s comments on each question are under its mark scheme.</p>` : "");
  }
  /* Examiner report add-ons: a file of reports that are added to papers already uploaded.
     { "vaultReports": 1, "reports": [{ "match": { "spec": "8461", "year": 2023, "month": "June", "paperNum": 1, "tier": "Higher" },
       "url": "https://…pdf", "series": "June 2023", "summary": "…", "questions": { "01.1": "…", "02": "…" } }] }
     A key that matches a part's label goes on that part; one that matches a whole question goes on the question. */
  const normLabel = l => String(l || "").toLowerCase().replace(/^\s*(question|q)\s*(?=\d)/, "").split(/[^a-z0-9]+/).filter(Boolean).map(t => /^\d+$/.test(t) ? String(+t) : t).join(".");
  const monthOf = series => (String(series || "").match(/jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec/i) || [""])[0].toLowerCase();
  function findReportTarget(match) {
    const mm = match || {};
    return (V.index || []).filter(m => m.private &&
      (!mm.spec || String(m.spec) === String(mm.spec)) && (!mm.year || +m.year === +mm.year) &&
      (!mm.month || monthOf(m.series) === String(mm.month).slice(0, 3).toLowerCase()) &&
      (!mm.paperNum || +m.paperNum === +mm.paperNum) && (!mm.tier || !m.tier || m.tier === mm.tier) &&
      (!mm.id || m.id === mm.id));
  }
  function applyReport(d, r) {
    /* A paper can have more than one report (e.g. one per religion); the same report sent again replaces itself */
    const entry = { url: r.url || "", series: r.series || "", summary: r.summary || "", ...(r.title ? { title: r.title } : {}) };
    const list = reportsOf(d).filter(x => !(x.url && x.url === entry.url) && !(!x.url && x.title === entry.title && x.series === entry.series));
    list.push(entry);
    d.report = list.length === 1 ? list[0] : list;
    const byPart = new Map(), byQ = new Map();
    d.questions.forEach(q => { byQ.set(normLabel(q.n), q); q.parts.forEach(p => byPart.set(normLabel(p.label), p)); });
    let n = 0; const missed = [];
    Object.entries(r.questions || {}).forEach(([k, text]) => {
      const key = normLabel(k), p = byPart.get(key), q = !p && byQ.get(key);
      if (p) { p.report = String(text); n++; } else if (q) { q.report = String(text); n++; } else missed.push(k);
    });
    return { n, missed };
  }
  /* A quick check in the browser; tools/vault_build.py does the full one */
  function quickCheck(d) {
    const errs = [], T = topics();
    if (!d || typeof d !== "object") return ["Not a paper."];
    if (!/^[a-z0-9][a-z0-9-]{0,79}$/.test(d.id || "")) errs.push("The id must be lower-case letters, numbers and hyphens.");
    if (!subjectDef(d.subject)) errs.push(`“${d.subject}” isn’t a subject on the site.`);
    if (isSpeaking(d)) {
      const cards = Array.isArray(d.cards) ? d.cards : [];
      if (!cards.length) errs.push("A speaking test needs its cards.");
      cards.forEach(c => { if (!c.id || !c.label || ![1, 2, 3].includes(c.part)) errs.push(`Card ${c.label || c.id || "?"} needs an id, a label and a part (1, 2 or 3).`); });
      return errs;
    }
    if (!Array.isArray(d.questions) || !d.questions.length) errs.push("It has no questions.");
    let total = 0; const alts = new Set(), ids = new Set();
    (d.questions || []).forEach(q => (q.parts || []).forEach(p => {
      if (ids.has(p.id)) errs.push(`Part ${p.id} appears twice.`); ids.add(p.id);
      if (!p.alt || !alts.has(p.alt)) total += p.marks || 0; if (p.alt) alts.add(p.alt);
      (p.topics || []).forEach(k => { if (!T.has(k)) errs.push(`${p.label}: unknown topic tag ${k}`); });
      if (!p.scheme) errs.push(`${p.label}: no mark scheme.`);
    }));
    if (total !== d.totalMarks) errs.push(`totalMarks is ${d.totalMarks} but the questions add up to ${total}.`);
    return errs;
  }
  async function stageFiles(files) {
    const out = [];
    for (const f of files) {
      let j;
      try { j = JSON.parse(await f.text()); } catch (e) { out.push({ name: f.name, errs: ["This file isn’t valid JSON."] }); continue; }
      if (j && j.vaultReports) {
        (j.reports || []).forEach(r => {
          const hits = findReportTarget(r.match), label = `Examiner report: ${[r.match && r.match.spec, r.series].filter(Boolean).join(" ")} Paper ${(r.match && r.match.paperNum) || "?"}`;
          out.push({ name: f.name, report: r, label, targets: hits.map(m => m.id), errs: hits.length ? [] : ["No uploaded paper matches this report."] });
        });
        continue;
      }
      const list = j && j.vaultBundle ? (j.papers || []).map(x => x.data) : [j];
      list.forEach(d => out.push({ name: f.name, d, errs: quickCheck(d) }));
    }
    ADM.staged = out;
    render();
  }
  async function uploadStaged() {
    const sb = sbc(), ok = ADM.staged.filter(x => (x.d || x.report) && !x.errs.length);
    if (!ok.length || ADM.busy) return;
    ADM.busy = true; render();
    let done = 0, failed = [];
    for (const x of ok) {
      if (x.report) {
        for (const id of x.targets) {
          try {
            const { data, error: e1 } = await sb.from("vault_papers").select("data").eq("id", id).maybeSingle();
            if (e1 || !data) throw new Error(e1 ? e1.message : "not found");
            const d = data.data; applyReport(d, x.report);
            const { error: e2 } = await sb.from("vault_papers").update({ data: d, updated_at: new Date().toISOString() }).eq("id", id);
            if (e2) throw e2;
            done++;
          } catch (e) { failed.push(`${id}: ${e.message}`); }
        }
        continue;
      }
      const { error } = await sb.from("vault_papers").upsert({ id: x.d.id, summary: summaryOf(x.d), data: x.d, updated_at: new Date().toISOString() }, { onConflict: "id" });
      if (error) failed.push(`${x.d.id}: ${error.message}`); else done++;
    }
    ADM.busy = false; ADM.staged = failed.length ? ADM.staged.filter(x => failed.some(f => (x.targets || [x.d && x.d.id]).some(id => f.startsWith(id + ":")))) : [];
    await reloadIndex();
    say(failed.length ? `Uploaded ${done}. ${failed.length} failed: ${failed[0]}` : `Updated ${done} ${done === 1 ? "paper" : "papers"}.`);
    render();
  }
  async function deletePaper(id, btn) {
    if (!btn.dataset.sure) { btn.dataset.sure = "1"; btn.textContent = "Delete for everyone?"; return; }
    const { error } = await sbc().from("vault_papers").delete().eq("id", id);
    if (error) return say("Couldn’t delete it: " + error.message);
    await reloadIndex(); say("Deleted."); render();
  }
  async function renderAdmin(r) {
    crumbs(r, "Manage papers");
    const back = `<a class="vt-back" href="#vault">${ICON.back}The Vault</a><div class="page-head"><h1 class="page-title">Manage papers</h1><p class="page-sub">Exam board papers are kept here, readable only by people who are signed in.</p></div>`;
    if (S.mode === "loading") { view.innerHTML = back + `<div class="vt-skel" aria-hidden="true"><i></i></div>`; return; }
    if (!(await checkAdmin())) { view.innerHTML = back + `<p class="empty">Only admins can manage papers.${S.mode !== "db" ? " Sign in first." : ""}</p>`; return; }
    if (parse()?.page !== "admin") return;
    const priv = (V.index || []).filter(m => m.private);
    const staged = ADM.staged;
    view.innerHTML = back + `
      ${V.privateErr === "setup" ? `<p class="vt-res vt-res-err">The papers table isn’t set up yet. Run <code>supabase/setup.sql</code> in Supabase, then reload.</p>` : ""}
      <section class="vt-info glass vt-adm">
        <p class="vt-k">Add or update papers</p>
        <p class="vt-note">Choose a <code>.vault.json</code> bundle (from <code>tools/vault_build.py --bundle</code>) or single paper files. A paper with the same id is replaced. Examiner report files (<code>.reports.json</code>) add their comments to the papers already here.</p>
        <label class="primary vt-file"><input type="file" accept=".json,application/json" multiple data-adm="files" hidden>Choose files</label>
        ${staged.length ? `<ul class="vt-adm-list">${staged.map(x => x.report
            ? `<li data-ok="${!x.errs.length}"><b>${H(x.label)}</b><span>${x.targets.length ? `Adds to ${x.targets.map(H).join(", ")} · ${Object.keys(x.report.questions || {}).length} question comments` : ""}</span>${x.errs.length ? `<ul>${x.errs.map(e => `<li>${H(e)}</li>`).join("")}</ul>` : ""}</li>`
            : `<li data-ok="${!!x.d && !x.errs.length}"><b>${H(x.d ? `${x.d.subject} ${x.d.paper}, ${x.d.series}` : x.name)}</b><span>${x.d ? `${H(x.d.id)} · ${isSpeaking(x.d) ? `${(x.d.cards || []).length} speaking cards` : `${x.d.totalMarks} marks`}${priv.some(m => m.id === x.d.id) ? " · replaces the current copy" : ""}` : ""}</span>${x.errs.length ? `<ul>${x.errs.slice(0, 6).map(e => `<li>${H(e)}</li>`).join("")}</ul>` : ""}</li>`).join("")}</ul>
          ${(() => { const n = staged.filter(x => (x.d || x.report) && !x.errs.length).length; return `<button type="button" class="primary" data-vt="adm-upload"${ADM.busy || !n ? " disabled" : ""}>${ADM.busy ? "Uploading…" : `Upload ${n} ${n === 1 ? "item" : "items"}`}</button>`; })()}` : ""}
      </section>
      <p class="block-label" style="margin-top:24px">Private papers (${priv.length})</p>
      ${priv.length ? `<div class="vt-adm-have">${priv.map(m => `<div class="vt-check-row glass"><b>${H(m.subject)} ${H(m.paper)} · ${H(m.series)}</b><span>${H(m.id)} · ${isSpeaking(m) ? `speaking test · ${m.cards || 0} cards` : `${m.totalMarks} marks · ${slotsOf(m.parts).length} questions`}</span><div class="vt-row-end"><a class="chip sm" href="#vault/paper/${encodeURIComponent(m.id)}">Open</a><button type="button" class="chip sm" data-vt="adm-delete" data-id="${H(m.id)}">Delete</button></div></div>`).join("")}</div>` : `<p class="empty">None yet.</p>`}`;
  }

  /* ---------- events ---------- */
  function openSource(id, btn) {
    const panel = document.getElementById("vt-srcpanel"), x = (A.d.sources || []).find(s => s.id === id);
    if (!panel || !x) return;
    const open = panel.hidden || panel.dataset.src !== id;
    view.querySelectorAll('[data-vt="source"]').forEach(b => b.setAttribute("aria-expanded", String(open && b === btn)));
    panel.hidden = !open; panel.dataset.src = id;
    if (open) { panel.querySelector(".vt-srcpanel-head b").textContent = x.title; panel.querySelector(".vt-srcpanel-body").innerHTML = fmt(x.body) + figuresHTML(x.figures); }
    view.classList.toggle("vt-src-open", open);
  }
  function onAct(b) {
    const partEl = b.closest(".vt-part"), pid = partEl && partEl.dataset.part, k = b.dataset.act;
    if (k === "ms-toggle") { const body = b.closest(".vt-ms").querySelector(".vt-ms-body"), open = body.hidden; body.hidden = !open; b.textContent = open ? "Hide" : "Show"; b.setAttribute("aria-expanded", String(open)); return; }
    if (k === "mark") return markPart(pid);
    if (k === "self") return selfMark(pid, +b.dataset.n);
    if (k === "handin") return handIn(b);
    if (k === "retake") return retake(A.id);
  }
  function choose(btn) {
    const partEl = btn.closest(".vt-part"), pid = partEl.dataset.part, p = A.d.parts.find(x => x.id === pid), a = answerOf(pid);
    const ch = new Set(a.choice || []), k = btn.dataset.opt;
    if (ch.has(k)) ch.delete(k);
    else if (p.pick > 1 && ch.size >= p.pick) { say(`You can choose ${p.pick}. Untick one first.`); return; }
    else { if (p.pick <= 1) ch.clear(); ch.add(k); }
    a.choice = p.options.map(o => o.key).filter(x => ch.has(x));
    partEl.querySelectorAll(".vt-opt").forEach(o => o.setAttribute("aria-pressed", String(ch.has(o.dataset.opt))));
    touched(pid);
  }
  function setMode(btn) {
    const partEl = btn.closest(".vt-part"), pid = partEl.dataset.part, p = A.d.parts.find(x => x.id === pid), mode = btn.dataset.mode;
    const box = partEl.querySelector(".vt-ans");
    if (box.dataset.mode === mode) return;
    box.dataset.mode = mode;
    box.querySelectorAll("[data-mode]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.mode === mode)));
    answerOf(pid).mode = mode;
    if (p.type !== "diagram" && S.prefs.inputMode !== mode) savePrefs({ inputMode: mode });
    if (mode === "ink") mountInk(pid); else { const ta = box.querySelector(".vt-ta"); if (ta) { grow(ta); ta.focus({ preventScroll: true }); } }
    touched(pid);
  }

  view.addEventListener("click", e => {
    const bookmark=e.target.closest("[data-bookmark]");
    if(bookmark && A){
      const key=A.id+"::"+bookmark.dataset.bookmark, saved=new Set(S.prefs.savedQuestions||[]);
      if(saved.has(key)) saved.delete(key); else saved.add(key);
      savePrefs({savedQuestions:[...saved]});
      bookmark.setAttribute("aria-pressed",String(saved.has(key)));
      bookmark.textContent=saved.has(key)?"★ Saved":"☆ Bookmark";
      return;
    }
    const f = e.target.closest("[data-f]");
    if (f && f.tagName === "BUTTON") {
      ui[f.dataset.f] = ui[f.dataset.f] === f.dataset.v && f.dataset.v !== "all" ? "all" : f.dataset.v;
      saveUI(); render(); return;
    }
    if (A) {
      const act = e.target.closest("[data-act]");
      if (act) return onAct(act);
      if (A.att.status === "completed" && e.target.closest(".vt-opt, .vt-mode")) return;
      const opt = e.target.closest(".vt-opt"); if (opt) return choose(opt);
      const md = e.target.closest(".vt-mode [data-mode]"); if (md) return setMode(md);
      const fb = e.target.closest(".vt-fb [data-fb]");
      if (fb) return setFeedback(fb.dataset.fb);
      const tp = e.target.closest("[data-timer]");
      if (tp) return timerAction(tp.dataset.timer);
      const j = e.target.closest("[data-jump]");
      if (j) { document.getElementById("vt-jump").hidden = true; view.querySelector('[data-vt="jump"]').setAttribute("aria-expanded", "false"); scrollToPart(j.dataset.jump, true); return; }
    }
    const b = e.target.closest("[data-vt]");
    if (b) {
      const act = b.dataset.vt;
      if (act === "clear") { ui.q = ""; render(); document.getElementById("vt-q")?.focus(); }
      if (act === "reset") { Object.assign(ui, { saved:"", marks:"", challenge:"", status: "all", year: "all", tier: "all", board: "all", q: "" }); saveUI(); render(); }
      if (act === "retry") { reloadIndex().then(render); render(); }
      if (act === "retry-paper") render();
      if (act === "start") startPaper(parse().id);
      if (act === "jump") { const n = document.getElementById("vt-jump"); n.hidden = !n.hidden; b.setAttribute("aria-expanded", String(!n.hidden)); const t = document.getElementById("vt-timerpanel"); if (t && !n.hidden) { t.hidden = true; view.querySelector('[data-vt="timer"]')?.setAttribute("aria-expanded", "false"); } }
      if (act === "timer") { const t = document.getElementById("vt-timerpanel"); t.hidden = !t.hidden; b.setAttribute("aria-expanded", String(!t.hidden)); renderTimer(); const n = document.getElementById("vt-jump"); if (n && !t.hidden) { n.hidden = true; view.querySelector('[data-vt="jump"]')?.setAttribute("aria-expanded", "false"); } }
      if (act === "rv-filter") { reviewLost = b.dataset.v === "lost"; render(); }
      if (act === "rv-retake") retake(parse().id);
      if (act === "adm-upload") uploadStaged();
      if (act === "adm-delete") deletePaper(b.dataset.id, b);
      if (act === "rate" && typeof setRating === "function") { setRating(b.dataset.key, b.dataset.r); say(`Rated “${RAG_NAME[b.dataset.r]}”.`); render(); }
      if (act === "rate-all" && typeof setRating === "function") {
        const id = parse().id, d = V.papers.get(id), att = S.attempts[id];
        const todo = breakdown(d, att.answers || {}).list.filter(x => x.pct !== null && x.ans && x.t && syl.ratings[x.key] !== RAG_FOR(x.pct));
        todo.forEach(x => setRating(x.key, RAG_FOR(x.pct)));
        say(`${todo.length} ${todo.length === 1 ? "rating" : "ratings"} updated.`); render();
      }
      if (act === "unlog") unlogResult(parse().id).then(() => { say("Removed from Grades and Past papers."); render(); });
      if (act === "tp-toggle") { const sub = b.dataset.sub, on = !tpOpen.has(sub); on ? tpOpen.add(sub) : tpOpen.delete(sub); b.setAttribute("aria-expanded", String(on)); b.nextElementSibling.hidden = !on; }
      if (act === "source") openSource(b.dataset.src, b);
      if (act === "next-mark" && A) { const p = chosenParts(A.d.parts, A.att.answers).find(x => { const an = A.att.answers[x.id]; return !(an && an.mark); }); if (p) scrollToPart(p.id, true); }
      if (act === "clear-going" || act === "clear-done" || act === "clear-all") {
        const which = act.slice(6), keep = clearFilter(which), n = Object.keys(S.attempts).filter(id => keep(id, S.attempts[id])).length;
        if (!n || !sure(b, `Clear ${n} ${n === 1 ? "paper" : "papers"}? Tap again`)) return;
        b.disabled = true; b.textContent = "Clearing…";
        clearAttempts(which, !!document.getElementById("vt-unlog")?.checked)
          .then(c => { say(c ? `Cleared ${c} ${c === 1 ? "paper" : "papers"}. They’re ready to start fresh.` : "Nothing to clear."); render(); })
          .catch(() => { say("Couldn’t clear everything. Check your connection and try again."); render(); });
      }
      if (act === "clear-one") {
        if (!sure(b, "Clear your answers and marks? Tap again")) return;
        const id = parse().id;
        if (!S.attempts[id] || id === "all" || id === "done" || id === "going") return;
        b.disabled = true;
        clearAttempts(id, false)
          .then(() => { say("Cleared. This paper is ready to start fresh."); render(); })
          .catch(() => { say("Couldn’t clear it. Check your connection and try again."); render(); });
      }
      if (act === "source-close") openSource(document.getElementById("vt-srcpanel").dataset.src, null);
    }
  });
  /* Tap a figure to see it full screen */
  let zoomEl = null;
  function zoom(img) {
    if (!zoomEl) {
      zoomEl = document.createElement("div");
      zoomEl.className = "vt-zoom"; zoomEl.setAttribute("role", "dialog"); zoomEl.setAttribute("aria-label", "Figure, full screen");
      zoomEl.innerHTML = `<button type="button" class="icon-btn vt-zoom-x" aria-label="Close">${ICON.x}</button><div class="vt-zoom-body"><img alt=""></div>`;
      zoomEl.addEventListener("click", e => { if (!e.target.closest("img") || e.target.closest(".vt-zoom-x")) closeZoom(); });
      document.body.appendChild(zoomEl);
    }
    const im = zoomEl.querySelector("img");
    im.src = img.src; im.alt = img.alt;
    zoomEl.classList.toggle("line-art", !!img.closest(".line-art"));
    zoomEl.hidden = false; document.documentElement.classList.add("vt-zoomed");
    zoomEl.querySelector(".vt-zoom-x").focus();
  }
  function closeZoom() { if (zoomEl && !zoomEl.hidden) { zoomEl.hidden = true; document.documentElement.classList.remove("vt-zoomed"); } }
  addEventListener("keydown", e => { if (e.key === "Escape") closeZoom(); });
  view.addEventListener("click", e => { const img = e.target.closest(".vt-fig img"); if (img && !e.target.closest("a")) zoom(img); });
  addEventListener("hashchange", closeZoom);

  view.addEventListener("change", e => {
    if (e.target.matches && e.target.matches('[data-adm="files"]')) { stageFiles([...e.target.files]); return; }
    const s = e.target.closest("select[data-f]");
    if (s) { ui[s.dataset.f] = s.value; saveUI(); render(); }
  });
  let qTimer;
  view.addEventListener("input", e => {
    const t = e.target;
    if (A && t.closest(".vt-result")) return;
    if (A && t.closest(".vt-part")) {
      if (A.att.status === "completed") return;
      const partEl = t.closest(".vt-part"), pid = partEl.dataset.part;
      if (A.d.booklet && t.dataset.entry) {
        answerOf(pid)[t.dataset.entry] = t.value;
        bookletScore();
        touched(pid);
      } else if (t.classList.contains("vt-ta")) {
        answerOf(pid).text = t.value; grow(t);
        const wc = partEl.querySelector(".vt-wc"); if (wc) { const n = words(t.value); wc.textContent = `${n} ${n === 1 ? "word" : "words"}`; }
        touched(pid);
      } else if (t.matches("[data-final]")) { answerOf(pid).final = t.value; touched(pid); }
      else if (t.matches("[data-selfmark]")) setSelfMark(partEl);
      return;
    }
    if (t.id !== "vt-q") return;
    ui.q = t.value;
    clearTimeout(qTimer);
    qTimer = setTimeout(() => {
      const box = document.getElementById("vt-list");
      if (!box) return;
      const list = V.index.filter(m => listed(m) && m.subject === ui.subject && (ui.status === "all" || statusOf(m).key === ui.status) && (ui.year === "all" || String(m.year) === ui.year) && (ui.board === "all" || m.board === ui.board) && (ui.tier === "all" || m.tier === ui.tier || !m.tier));
      box.innerHTML = listHTML(search(list, ui.q));
      view.querySelector(".vt-q-clear").hidden = !ui.q;
    }, 120);
  });
  view.addEventListener("keydown", e => {
    if (e.key === "Enter" && e.target.matches && e.target.matches("[data-final]")) e.target.blur();
    if (e.key === "Escape" && A) { const n = document.getElementById("vt-jump"); if (n && !n.hidden) { n.hidden = true; view.querySelector('[data-vt="jump"]').setAttribute("aria-expanded", "false"); } }
  });
  /* Save straight away when the page is hidden: switching apps, locking the iPad or closing the tab */
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") flushAll(); });
  addEventListener("pagehide", () => { if (A && T() && T().since) { T().seen = Date.now(); saveSoon(); } flushAll(); });
  /* Re-fit answer boxes when the iPad rotates */
  addEventListener("resize", () => { if (A) view.querySelectorAll(".vt-ta").forEach(grow); });

  function startPaper(id) {
    if (!meta(id)) return;
    location.hash = `#vault/paper/${encodeURIComponent(id)}/${S.attempts[id] && S.attempts[id].status === "completed" ? "review" : "answer"}`;
  }

  addEventListener("hashchange", () => { if (parse()) render(); else if (A) closeAnswer(); });
  if (parse()) render();
  loadIndex().then(() => {
    const route = parse();
    if (route && (!route.id || isVirtualId(route.id))) render();
  });
  initStore();

  /* For later stages and for testing */
  window.orbitVault = { missed: () => redoHits("all"), loadIndex, loadPaper, statusOf: id => meta(id) && statusOf(meta(id)), attempts: () => S.attempts, topics, flush: flushAll, open: () => A, mode: () => S.mode, test: { toNumber, ruleMark, applyReport, normLabel, redoHits } };
})();
