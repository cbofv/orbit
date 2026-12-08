/* The Orchard: Practice questions (a tab on every subject page).

   Every subtopic gets a bank of exam-style questions worth a range of marks, built from that
   subject's notes, so the questions always match what the notes teach:
     - exam-style questions with their ✓ mark schemes (the "Exam-style question" sections)
     - worked problems (the "Worked example" sections, with the working as the mark scheme)
     - short-answer questions from the hand-written cards (notes/cards-<subject>.js)
     - recall questions from the key facts (Spanish: translation both ways)
     - "describe and explain" questions from the explanation sections (1 mark per point, up to 6)
     - "spot the error" questions from the common mistakes
     - Psychology: the 9-mark question for each named study, with its plan and model answer
     - Maths and Further Maths: freshly generated questions at five levels (new ones every time)
   Practise one subtopic, quiz a whole topic, or the whole subject. Answers are marked by the
   student against the mark scheme (like the Vault), and results sync through orchardDoc. */
(function () {
  "use strict";
  if (typeof SUBJECTS === "undefined") return;
  const H = OrchardUtil.esc;
  const doc = window.orchardDoc ? window.orchardDoc("practice", { best: {}, topics: {}, redo: {} })
    : { data: { best: {}, topics: {}, redo: {} }, save() {}, on() {} };
  const rnd = n => Math.floor(Math.random() * n);
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  const strip = h => String(h || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
  const words = h => strip(h).split(" ").filter(Boolean).length;
  const NUMW = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6 };
  const MARKS = /\[\s*(\d+)\s*marks?(?:\s*\+\s*(\d+)\s*marks?([^\]]*))?\s*\]/i;
  const KIND = { exam: "Exam-style", worked: "Worked problem", card: "Short answer", fact: "Recall", trans: "Translation", explain: "Describe and explain", mistake: "Spot the error", nine: "Extended answer", gen: "Generated" };
  const BANDS = [["all", "All marks"], ["1-2", "1–2 marks"], ["3-4", "3–4 marks"], ["5-6", "5–6 marks"], ["7+", "7+ marks"]];
  const inBand = (m, b) => b === "all" || (b === "1-2" ? m <= 2 : b === "3-4" ? m >= 3 && m <= 4 : b === "5-6" ? m >= 5 && m <= 6 : m >= 7);
  const LEN_KEY = "orchard-pq-len";
  let quizLen = 10;
  try { quizLen = +localStorage.getItem(LEN_KEY) || 10; } catch (e) {}

  /* ---------------- Building the bank ---------------- */
  const notesOf = s => {
    const d = s.topic.def;
    if (d.mxn) return (d.mxn[s.topic.id] || {})[s.name];
    return typeof NOTES !== "undefined" ? (NOTES[s.topic.id] || {})[s.name] : null;
  };
  const isSpanish = s => s.topic.def.subject === "Spanish";

  function examQs(pts) {
    const out = []; let cur = null;
    pts.forEach(p => {
      const t = String(p).trim(); if (!t) return;
      if (/^✓/.test(t)) { if (cur) cur.ms.push(t.replace(/^✓\s*/, "")); return; }
      if (cur && !cur.ms.length && !MARKS.test(cur.q) && !MARKS.test(t)) { cur.q += "<br>" + t; return; }
      cur = { q: t, ms: [] }; out.push(cur);
    });
    return out.filter(x => x.ms.length).map(x => {
      const mm = x.q.match(MARKS); let m, est = false, note = "";
      if (mm) { m = +mm[1] + (mm[2] ? +mm[2] : 0); if (mm[2]) note = `${mm[1]} + ${mm[2]} marks${(mm[3] || "").trim() ? " " + mm[3].trim() : ""}`; }
      else {
        est = true;
        m = x.ms.reduce((a, l) => a + (/^marks? for/i.test(strip(l)) ? strip(l).replace(/^marks? for:?/i, "").split(/;/).filter(z => z.trim()).length - 1 : 0), x.ms.length);
        m = clamp(m, 1, 12);
      }
      return { q: x.q.replace(MARKS, "").trim(), ms: x.ms, m, est, note };
    });
  }
  const ASK = /^(calculate|work out|find|show that|explain|solve|simplify|expand|factorise|factorize|write|describe|suggest|use|balance|convert|estimate|determine|predict|compare|draw|give|state|how|what|why|which)\b/i;
  function workedQs(pts) {
    const t = pts.map(p => String(p).trim()).filter(Boolean);
    if (t.length >= 2 && (/\?$/.test(strip(t[0])) || ASK.test(strip(t[0])))) return [{ q: t[0], ms: t.slice(1), m: clamp(t.length - 1, 2, 6), est: true }];
    return t.map(p => {
      const i = p.indexOf("? ");
      if (i < 12 || i > p.length - 4 || /<[^>]*$/.test(p.slice(0, i))) return null;
      const a = p.slice(i + 2);
      return { q: p.slice(0, i + 1), ms: [a], m: words(a) > 14 ? 2 : 1, est: true };
    }).filter(Boolean);
  }
  function cardMarks(q, a) {
    const n = (strip(q).toLowerCase().match(/\b(two|three|four|five|six)\b/) || [])[1];
    if (n && !/\b(two|three|four|five|six) (times|years|days|weeks|minutes|hours|marks?)\b/i.test(strip(q))) return NUMW[n];
    const parts = strip(a).split(/;|\.\s+(?=[A-Z])/).filter(z => z.trim().length > 3).length;
    let m = clamp(parts, 1, 4);
    if (/^(explain|describe|evaluate|compare|suggest|outline|discuss)\b/i.test(strip(q))) m = Math.max(m, 2);
    return m;
  }
  const schemeOf = (a, m) => {
    if (m < 2) return [a];
    const parts = String(a).split(/;\s+/).filter(z => strip(z));
    return parts.length > 1 ? parts : [a];
  };
  const FACT = /^\s*<b>([^<]{1,70}?):?<\/b>:?\s+([\s\S]+)$/;
  const looksDefinition = t => /^(a|an|the|when|where|how|any|one|someone|something|people|information)\b/i.test(strip(t));
  const SKIP_EXPLAIN = /exam|worked|example|mistake|tip|model|plan|quotation|quotes|key quote|vocab|phrases|sentences|check yourself|summary table|^comparing them$/i;

  function factQs(s, pts, prefix) {
    const out = [];
    (pts || []).forEach((p, i) => {
      const m = String(p).match(FACT); if (!m) return;
      const label = m[1].trim(), text = m[2].trim();
      if (words(text) < 1 || strip(label).length < 2) return;
      if (isSpanish(s)) {
        if (words(label) <= 8 && words(text) <= 10) {
          out.push({ kind: "trans", q: `Translate into English: <b lang="es">${label}</b>`, ms: [text], m: 1, id: `${prefix}t${i}` });
          if (!/[()…]/.test(strip(text)) && !/\b(sing|pl|m|f)\./.test(strip(text))) out.push({ kind: "trans", q: `Translate into Spanish: <b>${text}</b>`, ms: [`<span lang="es">${label}</span>`], m: 1, id: `${prefix}r${i}` });
        }
        return;
      }
      const two = words(text) > 22 || /;/.test(strip(text));
      const q = looksDefinition(text) && words(label) <= 4
        ? `What is meant by <b>${label}</b>?`
        : `<b>${label}</b>: state the key point you need to know about this (${H(s.name)}).`;
      out.push({ kind: "fact", q, ms: schemeOf(text, two ? 2 : 1), m: two ? 2 : 1, id: `${prefix}f${i}` });
    });
    return out;
  }

  const BANK = new Map();
  function bankFor(s) {
    if (BANK.has(s.key)) return BANK.get(s.key);
    const n = notesOf(s) || {}, out = [];
    const add = (kind, x, id) => out.push(Object.assign({ kind, id: s.key + "#" + id, sub: s }, x));
    (n.more || []).forEach(([head, pts], si) => {
      pts = (pts || []).filter(p => typeof p === "string");
      const h = strip(head);
      if (/^(exam-style|exam question|practice question|try it|test yourself)/i.test(h)) examQs(pts).forEach((x, i) => add("exam", x, `e${si}_${i}`));
      else if (/^worked example/i.test(h)) workedQs(pts).forEach((x, i) => add("worked", x, `w${si}_${i}`));
      else if (/^common mistakes?/i.test(h)) pts.forEach((p, i) => {
        const t = strip(p), c = t.indexOf(": ");
        if (c < 6 || words(t.slice(0, c)) > 16 || words(t.slice(c + 2)) < 3) return;
        add("mistake", { q: `A student makes this mistake: <i>“${H(t.slice(0, c))}”</i>. Explain what is wrong and give the correct idea.`, ms: [H(t.slice(c + 2).replace(/^./, x => x.toUpperCase()))], m: 1 }, `m${si}_${i}`);
      });
      else {
        const labelled = pts.filter(p => FACT.test(p) && words(p) <= 14).length;
        if (pts.length && labelled / pts.length >= .6) { factQs(s, pts, `s${si}_`).forEach(x => add(x.kind, x, x.id)); return; }
        if (SKIP_EXPLAIN.test(h)) return;
        const good = pts.filter(p => strip(p).length > 25);
        if (good.length < 2) return;
        const m = Math.min(good.length, 6);
        add("explain", { q: `<b>${H(s.name)}: ${H(h)}.</b> Describe and explain the key points.`, ms: good, m, any: good.length > m }, `x${si}`);
      }
    });
    (n.qa || []).forEach(([q, a], i) => { const m = cardMarks(q, a); add("card", { q, ms: schemeOf(a, m), m }, `c${i}`); });
    factQs(s, n.p || n.facts, "").forEach(x => add(x.kind, x, x.id));
    // Psychology: the named study's 9-mark question
    if (s.topic.def.id === "psy") (window.PSY_NAMED || []).forEach(st => {
      if (!st.nine || !st.nine.q || norm(st.topic) !== norm(s.topic.name) || !sameStudy(st.name, s.name)) return;
      add("nine", { q: st.nine.q, ms: (st.nine.plan || []).concat(st.nine.how || []), m: 9, model: st.nine.model || [] }, "n_" + st.id);
    });
    // A longer "describe the key ideas" question, marked on the key points, wherever there isn't one worth 5+
    const keyPts = [].concat(n.p || [], n.steps || [], n.facts || []).filter(p => typeof p === "string" && strip(p).length > 12);
    if (keyPts.length >= 3 && !out.some(q => q.m >= 5) && !(s.topic.def.mxn && genCount(s))) {
      const m = Math.min(keyPts.length, 6);
      add("explain", { q: `<b>${H(s.name)}.</b> ${/technique|timing|how the papers|structure and form|tone|formula/i.test(s.name) ? "Explain what you need to know and do for this in the exam." : "Describe and explain the key ideas."}`, ms: keyPts, m, any: keyPts.length > m }, "k");
    }
    out.sort((a, b) => a.m - b.m);
    BANK.set(s.key, out);
    return out;
  }
  const norm = t => String(t || "").toLowerCase().replace(/et al\.?/g, "").replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
  function sameStudy(a, b) {
    a = norm(a); b = norm(b);
    if (a === b || b.startsWith(a) || a.startsWith(b)) return true;
    const first = x => x.split(" ").find(w => w.length > 3 && !/^(the|theory|study|of|and)$/.test(w));
    const yr = x => (x.match(/\b(1[89]\d\d|20\d\d)\b/) || [])[1];
    const fa = first(a), fb = first(b);
    return !!fa && fa === fb && (!yr(a) || !yr(b) || yr(a) === yr(b));
  }
  /* Maths and Further Maths: fresh generated questions, two at each level */
  function genFor(s, seed) {
    const g = window.orchardGen && window.orchardGen[s.topic.def.id]; if (!g) return [];
    const key = s.topic.id + "|" + s.name, out = [];
    if (!g.keys().includes(key)) return out;
    [1, 1, 2, 2, 3, 3, 4, 4, 5, 5].forEach((d, i) => {
      let it = null; try { it = g.make(key, d, (seed + i * 104729) >>> 0); } catch (e) {}
      if (!it) return;
      out.push({ kind: "gen", sub: s, id: null, lv: d, q: it.q, ms: (it.w || []).concat([`<b>Answer:</b> ${it.a}`]), m: clamp(+it.m || Math.ceil(d / 1.5) + 1, 1, 8) });
    });
    return out;
  }
  const hasGen = def => !!(window.orchardGen && window.orchardGen[def.id]);
  const genCount = s => { const g = window.orchardGen && window.orchardGen[s.topic.def.id]; return g && g.keys().includes(s.topic.id + "|" + s.name) ? 10 : 0; };
  const fullBank = (s, seed) => bankFor(s).concat(genFor(s, seed == null ? (Math.random() * 2 ** 31) >>> 0 : seed));

  /* ---------------- State ---------------- */
  const ST = {};
  const st = def => ST[def.id] || (ST[def.id] = { band: "all", run: null, open: new Set() });
  const pct = (g, t) => t ? Math.round(g / t * 100) : 0;
  const ragOf = p => p >= 80 ? "green" : p >= 50 ? "amber" : "red";
  const RAGL = { green: "Confident", amber: "Getting there", red: "Struggled" };

  function startRun(def, title, scope, qs, meta) {
    const s = st(def);
    if (!qs.length) { if (typeof toast === "function") toast("No questions match that mark range here. Try All marks."); return; }
    s.run = Object.assign({ title, scope, qs, i: 0, got: {}, shown: {}, ans: {}, done: false }, meta || {});
  }
  function pickSpread(groups, n) {
    // Round robin through the subtopics, so a topic quiz covers as many as it can
    const pools = shuffle(groups.filter(g => g.length).map(shuffle)), out = [];
    while (out.length < n && pools.some(p => p.length)) pools.forEach(p => { if (p.length && out.length < n) out.push(p.pop()); });
    return out;
  }
  const subsOf = (def, topicId) => def.subs.filter(s => !topicId || s.topic.id === topicId);
  function topicQuiz(def, topicId) {
    const s = st(def), seed = (Math.random() * 2 ** 31) >>> 0;
    const groups = subsOf(def, topicId).map((x, i) => fullBank(x, seed + i * 7).filter(q => inBand(q.m, s.band)));
    const n = quizLen === 999 ? groups.reduce((a, g) => a + g.length, 0) : quizLen;
    const qs = pickSpread(groups, n).sort((a, b) => a.m - b.m);
    const t = topicId && def.papers.flatMap(p => p.topics).find(x => x.id === topicId);
    startRun(def, t ? t.name : def.title + ": mixed", topicId ? "topic" : "subject", qs, { topicId });
  }
  function subQuiz(def, key) {
    const s = st(def), sub = def.subs.find(x => x.key === key); if (!sub) return;
    startRun(def, sub.name, "sub", fullBank(sub).filter(q => inBand(q.m, s.band)), { subKey: key });
  }
  function redoQuiz(def) {
    const ids = doc.data.redo || {}, qs = [];
    def.subs.forEach(sub => bankFor(sub).forEach(q => { if (ids[q.id]) qs.push(q); }));
    startRun(def, "Dropped marks", "redo", shuffle(qs).slice(0, 30).sort((a, b) => a.m - b.m));
  }
  const redoCount = def => { const ids = doc.data.redo || {}; let n = 0; def.subs.forEach(sub => bankFor(sub).forEach(q => { if (ids[q.id]) n++; })); return n; };

  function finish(def) {
    const r = st(def).run; if (!r || r.saved) return;
    r.saved = true; r.done = true;
    const by = {};
    r.qs.forEach((q, i) => {
      if (r.got[i] == null) return;
      const b = by[q.sub.key] || (by[q.sub.key] = { sub: q.sub, g: 0, t: 0 });
      b.g += r.got[i]; b.t += q.m;
      if (q.id) { if (r.got[i] < q.m) doc.data.redo[q.id] = 1; else delete doc.data.redo[q.id]; }
    });
    r.by = Object.values(by);
    const at = Date.now();
    r.by.forEach(b => { const p = pct(b.g, b.t), cur = doc.data.best[b.sub.key]; if (r.scope === "sub" && (!cur || p >= cur[0])) doc.data.best[b.sub.key] = [p, at]; });
    if (r.scope === "topic" && r.topicId) { const tg = r.by.reduce((a, b) => a + b.g, 0), tt = r.by.reduce((a, b) => a + b.t, 0), p = pct(tg, tt), k = def.id + "/" + r.topicId, cur = doc.data.topics[k]; if (!cur || p >= cur[0]) doc.data.topics[k] = [p, at]; }
    doc.save();
    document.dispatchEvent(new CustomEvent("orchard-grow", { detail: { kind: "practice", n: 1 } }));
  }

  /* ---------------- Drawing ---------------- */
  const range = qs => { if (!qs.length) return ""; const lo = Math.min(...qs.map(q => q.m)), hi = Math.max(...qs.map(q => q.m)); return lo === hi ? `${lo} mark${lo === 1 ? "" : "s"}` : `${lo}–${hi} marks`; };
  const chip = (txt, cls) => `<span class="pq-tag${cls ? " " + cls : ""}">${txt}</span>`;

  function home(def) {
    const s = st(def), topics = def.papers.flatMap(p => p.topics.map(t => [p, t]));
    let total = 0;
    const rows = topics.map(([p, t]) => {
      const subs = t.subs || def.subs.filter(x => x.topic.id === t.id);
      let tn = 0;
      const list = subs.map(sub => {
        const qs = bankFor(sub).filter(q => inBand(q.m, s.band)), gn = s.band === "all" || s.band !== "7+" ? genCount(sub) : 0, n = qs.length + gn;
        tn += n;
        const best = doc.data.best[sub.key], rag = (typeof syl !== "undefined" && syl.ratings[sub.key]) || "";
        return `<li class="pq-sub"><i class="dot ${rag || "none"}" title="${RAGL[rag] || "Not rated"}"></i>
          <div class="pq-sub-t"><b>${H(sub.name)}</b><span>${n ? `${n} question${n === 1 ? "" : "s"}${gn ? " · new ones each time" : ""} · ${range(qs.concat(gn ? [{ m: 1 }, { m: 5 }] : []))}` : "No questions in this mark range"}</span></div>
          ${best ? `<span class="pq-best ${ragOf(best[0])}" title="Your best score">${best[0]}%</span>` : ""}
          <button type="button" class="chip sm" data-pq-sub="${H(sub.key)}"${n ? "" : " disabled"}>Practise</button></li>`;
      }).join("");
      total += tn;
      const tb = doc.data.topics[def.id + "/" + t.id], open = s.open.has(t.id);
      return `<details class="pq-topic glass" data-pq-topic="${H(t.id)}"${open ? " open" : ""}>
        <summary><span class="pq-th"><b>${H(t.name)}</b><span>${p.name ? H(p.name) + " · " : ""}${subs.length} subtopics · ${tn} questions</span></span>
          ${tb ? `<span class="pq-best ${ragOf(tb[0])}" title="Best topic quiz">${tb[0]}%</span>` : ""}
          <button type="button" class="primary sm pq-tq" data-pq-tquiz="${H(t.id)}"${tn ? "" : " disabled"}>Quiz this topic</button>
          <svg class="pq-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5"/></svg></summary>
        <ul class="pq-subs">${list}</ul></details>`;
    }).join("");
    const rc = redoCount(def);
    return `<div class="pq-hero glass">
        <div><p class="block-label">Practice questions</p>
        <h2>${total.toLocaleString("en-GB")} exam-style questions${hasGen(def) ? ", plus fresh ones every time" : ""}</h2>
        <p class="muted">For every subtopic, worth ${H(range(def.subs.flatMap(x => bankFor(x))) || "a range of marks")}. Write your answer, check it against the mark scheme, then give yourself the marks. Practise one subtopic, quiz a whole topic, or mix the whole subject.</p></div>
        <div class="pq-controls">
          <div class="pq-bands" role="group" aria-label="Marks">${BANDS.map(([b, l]) => `<button type="button" class="chip sm" data-pq-band="${b}" aria-pressed="${s.band === b}">${l}</button>`).join("")}</div>
          <label class="pq-len">Quiz length <select data-pq-len>${[[5, "5"], [10, "10"], [20, "20"], [30, "30"], [999, "All"]].map(([v, l]) => `<option value="${v}"${quizLen === v ? " selected" : ""}>${l} questions</option>`).join("")}</select></label>
          <div class="pq-go"><button type="button" class="primary" data-pq-mix>Mixed quiz: whole subject</button>${rc ? `<button type="button" class="chip" data-pq-redo>Redo dropped marks <b>${rc}</b></button>` : ""}</div>
        </div></div>
      <div class="pq-topics">${rows}</div>`;
  }

  function markButtons(q, i, r) {
    const got = r.got[i];
    if (q.m <= 12) return `<div class="pq-marks" role="group" aria-label="Your mark">${Array.from({ length: q.m + 1 }, (_, k) => `<button type="button" class="pq-mk${got === k ? " on" : ""}" data-pq-mark="${k}" aria-pressed="${got === k}">${k}</button>`).join("")}</div>`;
    return `<div class="pq-marks"><input class="input pq-num" type="number" min="0" max="${q.m}" step="1" value="${got == null ? "" : got}" aria-label="Your mark out of ${q.m}"> <span class="muted">/ ${q.m}</span> <button type="button" class="chip sm" data-pq-setnum>Save mark</button></div>`;
  }
  function runView(def) {
    const r = st(def).run;
    if (r.done) return summary(def, r);
    const q = r.qs[r.i], i = r.i, shown = r.shown[i], got = r.got[i];
    const marked = Object.keys(r.got).length, gg = Object.values(r.got).reduce((a, b) => a + b, 0), gt = r.qs.reduce((a, x, k) => a + (r.got[k] != null ? x.m : 0), 0);
    const mt = q.note ? q.note : `${q.est ? "≈ " : ""}${q.m} mark${q.m === 1 ? "" : "s"}`;
    return `<div class="pq-run">
      <div class="pq-bar"><button type="button" class="chip sm" data-pq-back>← All practice</button>
        <div class="pq-bt"><b>${H(r.title)}</b><span>Question ${i + 1} of ${r.qs.length}${marked ? ` · ${gg} / ${gt} marks so far` : ""}</span></div>
        <div class="pq-prog" aria-hidden="true"><i style="width:${(i / r.qs.length) * 100}%"></i></div></div>
      <article class="pq-card glass">
        <div class="pq-meta">${chip(mt, "m")}${chip(q.kind === "gen" ? `Level ${q.lv}` : KIND[q.kind])}${r.scope !== "sub" ? chip(H(q.sub.name), "s") : ""}</div>
        <div class="pq-q">${q.q}</div>
        <label class="pq-ans"><span>Your answer</span><textarea class="input" data-pq-ans rows="${q.m >= 6 ? 8 : q.m >= 3 ? 5 : 2}" placeholder="${q.m >= 6 ? "Plan, then write in full sentences…" : "Type your answer…"}">${H(r.ans[i] || "")}</textarea></label>
        ${shown ? `<div class="pq-ms"><p class="block-label">Mark scheme${q.any ? ` <span class="muted">· any ${q.m} of these, 1 mark each</span>` : q.est ? ` <span class="muted">· points to look for</span>` : ""}</p>
            <ul>${q.ms.map(x => `<li>${x}</li>`).join("")}</ul>
            ${q.model && q.model.length ? `<details class="pq-model"><summary>Model answer</summary>${q.model.map(x => `<p>${x}</p>`).join("")}</details>` : ""}
          </div>
          <div class="pq-self"><p><b>How many marks did you get?</b> <span class="muted">Be strict: only give a mark if your answer says it.</span></p>${markButtons(q, i, r)}</div>`
          : `<div class="pq-act"><button type="button" class="primary" data-pq-show>Check against the mark scheme</button></div>`}
      </article>
      <div class="pq-nav"><button type="button" class="chip" data-pq-prev${i ? "" : " disabled"}>Previous</button>
        <button type="button" class="chip" data-pq-skip>${i === r.qs.length - 1 ? "Finish" : got != null ? "Next" : "Skip"}</button></div>
    </div>`;
  }
  function summary(def, r) {
    const tg = r.by.reduce((a, b) => a + b.g, 0), tt = r.by.reduce((a, b) => a + b.t, 0), p = pct(tg, tt), skipped = r.qs.length - Object.keys(r.got).length;
    const dropped = r.qs.filter((q, i) => r.got[i] != null && r.got[i] < q.m).length;
    return `<div class="pq-run">
      <div class="pq-bar"><button type="button" class="chip sm" data-pq-back>← All practice</button><div class="pq-bt"><b>${H(r.title)}</b><span>Finished</span></div></div>
      <div class="pq-sum glass">
        ${tt ? `<div class="pq-big ${ragOf(p)}"><b>${p}%</b><span>${tg} / ${tt} marks</span></div>
        <p>${p >= 80 ? "Excellent. You’re exam-ready on this." : p >= 50 ? "Good progress. Redo the questions you dropped marks on, then try again." : "Go back over the notes for this, then have another go."}${skipped ? ` <span class="muted">${skipped} skipped.</span>` : ""}</p>` : `<p>You didn’t mark any questions this time.</p>`}
        ${r.by.length ? `<table class="pq-tab"><thead><tr><th>Subtopic</th><th>Marks</th><th></th></tr></thead><tbody>${r.by.map(b => { const bp = pct(b.g, b.t); return `<tr><td>${H(b.sub.name)}</td><td>${b.g} / ${b.t}</td><td><span class="pq-best ${ragOf(bp)}">${bp}%</span></td></tr>`; }).join("")}</tbody></table>` : ""}
        <div class="pq-go">
          ${r.by.length ? `<button type="button" class="primary" data-pq-rate>${r.by.length === 1 ? `Rate this “${RAGL[ragOf(p)]}”` : "Update my ratings from this"}</button>` : ""}
          ${dropped ? `<button type="button" class="chip" data-pq-again="dropped">Redo the ${dropped} I dropped marks on</button>` : ""}
          <button type="button" class="chip" data-pq-again="all">${r.qs.some(q => q.kind === "gen") ? "Try again with new questions" : "Try again"}</button>
        </div>
        <p class="muted pq-note">Ratings: 80%+ Confident, 50%+ Getting there, below that Struggled.</p>
      </div>
      <div class="pq-review">${r.qs.map((q, i) => `<details class="pq-rv"><summary><span class="pq-rvm ${r.got[i] == null ? "skip" : r.got[i] === q.m ? "full" : r.got[i] ? "part" : "zero"}">${r.got[i] == null ? "–" : r.got[i]}/${q.m}</span><span class="pq-rvq">${H(strip(q.q).slice(0, 140))}${strip(q.q).length > 140 ? "…" : ""}</span></summary>
        <div class="pq-q">${q.q}</div>${r.ans[i] ? `<p class="pq-yours"><b>Your answer:</b> ${H(r.ans[i])}</p>` : ""}<ul class="pq-msl">${q.ms.map(x => `<li>${x}</li>`).join("")}</ul></details>`).join("")}</div>
    </div>`;
  }

  function draw(el, def) {
    const s = st(def);
    el.classList.add("pq");
    el.innerHTML = s.run ? runView(def) : home(def);
    if (!el.dataset.pqOn) { el.dataset.pqOn = "1"; bind(el, def); }
  }
  const redraw = (el, def, top) => { draw(el, def); if (top) { const y = el.getBoundingClientRect().top + scrollY - 90; if (scrollY > y) scrollTo({ top: Math.max(0, y), behavior: "smooth" }); } };

  function bind(el, def) {
    el.addEventListener("input", e => {
      const t = e.target;
      if (t.matches("[data-pq-ans]")) { const r = st(def).run; if (r) r.ans[r.i] = t.value.slice(0, 8000); }
    });
    el.addEventListener("change", e => {
      if (e.target.matches("[data-pq-len]")) { quizLen = +e.target.value || 10; try { localStorage.setItem(LEN_KEY, String(quizLen)); } catch (x) {} }
    });
    el.addEventListener("toggle", e => {
      const d = e.target; if (!d.matches || !d.matches("details[data-pq-topic]")) return;
      const o = st(def).open; d.open ? o.add(d.dataset.pqTopic) : o.delete(d.dataset.pqTopic);
    }, true);
    el.addEventListener("click", e => {
      const b = e.target.closest && e.target.closest("[data-pq-band],[data-pq-sub],[data-pq-tquiz],[data-pq-mix],[data-pq-redo],[data-pq-back],[data-pq-show],[data-pq-mark],[data-pq-setnum],[data-pq-prev],[data-pq-skip],[data-pq-rate],[data-pq-again]");
      if (!b || b.disabled) return;
      e.preventDefault();
      const s = st(def), r = s.run, ds = b.dataset;
      if (ds.pqBand) { s.band = ds.pqBand; return redraw(el, def); }
      if (ds.pqSub) { subQuiz(def, ds.pqSub); return redraw(el, def, true); }
      if (ds.pqTquiz) { topicQuiz(def, ds.pqTquiz); return redraw(el, def, true); }
      if (b.hasAttribute("data-pq-mix")) { topicQuiz(def, null); return redraw(el, def, true); }
      if (b.hasAttribute("data-pq-redo")) { redoQuiz(def); return redraw(el, def, true); }
      if (b.hasAttribute("data-pq-back")) {
        if (r && !r.done && Object.keys(r.got).length && !confirm("Leave this quiz? Questions you’ve marked so far will be saved.")) return;
        if (r && !r.done && Object.keys(r.got).length) finish(def);
        s.run = null; return redraw(el, def, true);
      }
      if (!r) return;
      if (b.hasAttribute("data-pq-show")) { r.shown[r.i] = true; redraw(el, def); el.querySelector(".pq-ms")?.scrollIntoView({ block: "nearest", behavior: "smooth" }); return; }
      if (ds.pqMark != null) { r.got[r.i] = +ds.pqMark; return next(el, def); }
      if (b.hasAttribute("data-pq-setnum")) { const v = el.querySelector(".pq-num"), n = Math.round(+v.value); if (!(n >= 0 && n <= r.qs[r.i].m)) { v.focus(); return; } r.got[r.i] = n; return next(el, def); }
      if (b.hasAttribute("data-pq-prev")) { r.i = Math.max(0, r.i - 1); return redraw(el, def, true); }
      if (b.hasAttribute("data-pq-skip")) return next(el, def);
      if (b.hasAttribute("data-pq-rate")) {
        if (typeof setRating === "function") r.by.forEach(x => setRating(x.sub.key, ragOf(pct(x.g, x.t))));
        if (typeof toast === "function") toast(r.by.length === 1 ? `Rated “${RAGL[ragOf(pct(r.by[0].g, r.by[0].t))]}”.` : `Updated ${r.by.length} ratings.`);
        if (typeof renderSubject === "function") renderSubject(def);
        b.disabled = true; return;
      }
      if (ds.pqAgain) {
        const old = r; s.run = null;
        if (ds.pqAgain === "dropped") startRun(def, old.title, old.scope, old.qs.filter((q, i) => old.got[i] != null && old.got[i] < q.m), { topicId: old.topicId, subKey: old.subKey });
        else if (old.scope === "sub") subQuiz(def, old.subKey);
        else if (old.scope === "topic") topicQuiz(def, old.topicId);
        else if (old.scope === "subject") topicQuiz(def, null);
        else redoQuiz(def);
        return redraw(el, def, true);
      }
    });
  }
  function next(el, def) {
    const r = st(def).run;
    if (r.i >= r.qs.length - 1) finish(def); else r.i++;
    redraw(el, def, true);
  }

  /* ---------------- Register the tab's renderer on every subject ---------------- */
  window.orchardPanes = window.orchardPanes || {};
  SUBJECTS.forEach(def => { (window.orchardPanes[def.id] = window.orchardPanes[def.id] || {}).practice = draw; });
  // The tab may already be open (e.g. a page reload while it was selected)
  SUBJECTS.forEach(def => { if (def.ui && def.ui.seg === "practice" && def.el && def.el.panes.practice) draw(def.el.panes.practice, def); });
  doc.on && doc.on(() => SUBJECTS.forEach(def => { const p = def.el && def.el.panes.practice; if (p && !p.hidden && !st(def).run) draw(p, def); }));

  /* For the tests and for anything else that wants the bank */
  window.orchardPractice = { bankFor, fullBank, count: def => def.subs.reduce((a, s) => a + bankFor(s).length + genCount(s), 0) };
})();
