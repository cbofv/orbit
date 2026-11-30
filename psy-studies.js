/* The Orchard: Psychology → Named Studies.
   Every named study and theory in AQA GCSE Psychology (8182): for studies the aim,
   procedure, results and conclusion (APRC), key facts and a full evaluation; for
   theories the key ideas, evidence and evaluation. Each has its own flashcards and a
   9-mark question with a model answer.
   The content lives in psy-studies-data.js (PSY_NAMED). Progress (cards known, 9-mark
   drafts) is saved to the account at data/users/<uid>/psy-studies, or on this device
   when signed out. */
(function () {
  "use strict";
  const H = s => OrchardUtil.esc(String(s == null ? "" : s));
  /* Content uses <b>…</b> and <i>…</i> only; everything else is escaped */
  const rich = s => H(s).replace(/&lt;(\/?)(b|i)&gt;/g, "<$1$2>");
  const ALL = () => (window.PSY_NAMED || []);
  const TOPICS = ["Memory", "Perception", "Development", "Social influence", "Language, thought and communication", "Brain and neuropsychology", "Psychological problems"];
  const U = { view: null, paper: "all", kind: "all", q: "", deck: null, i: 0, flip: false, all: false };

  /* ---------- saved progress ---------- */
  const LS = "orchard-psy-studies";
  const P = { known: {}, drafts: {}, doc: null };
  try { Object.assign(P, JSON.parse(localStorage.getItem(LS) || "{}")); } catch (e) {}
  let saveT = 0;
  function save() {
    clearTimeout(saveT);
    saveT = setTimeout(() => {
      const data = { known: P.known, drafts: P.drafts };
      if (P.doc) P.doc.set(data).catch(() => {});
      else try { localStorage.setItem(LS, JSON.stringify(data)); } catch (e) {}
    }, 500);
  }
  (async () => {
    try {
      if (!window.orchardStore || !window.orchardStore.use) return;
      const db = await window.orchardStore.use("db"), user = db && await window.orchardStore.use("user");
      const uid = user && await user.id();
      if (!db || !uid) return;
      P.doc = db.doc(`data/users/${uid}/psy-studies`);
      P.doc.onSnapshot(snap => {
        const d = (snap.exists && snap.data()) || {};
        P.known = d.known || {}; P.drafts = d.drafts || {};
        const el = document.querySelector('[data-pane="studies"]');
        if (el && !el.hidden && !el.contains(document.activeElement)) render(el);
      }, () => {});
    } catch (e) {}
  })();
  const cardId = (s, i) => `${s.id}:${i}`;
  const knownIn = s => s.cards.filter((c, i) => P.known[cardId(s, i)]).length;

  /* ---------- the list ---------- */
  function match(s) {
    if (U.paper !== "all" && String(s.paper) !== U.paper) return false;
    if (U.kind !== "all" && s.kind !== U.kind) return false;
    if (U.q) { const hay = [s.name, s.title, s.topic, s.oneLine].join(" ").toLowerCase(); if (!U.q.toLowerCase().split(/\s+/).every(w => hay.includes(w))) return false; }
    return true;
  }
  function listHTML() {
    const list = ALL().filter(match), nStudies = ALL().filter(s => s.kind === "study").length, nTheories = ALL().length - nStudies;
    const chip = (k, v, l) => `<button type="button" class="chip sm" data-ns-f="${k}" data-v="${v}" aria-pressed="${U[k] === v}">${l}</button>`;
    const cardsAll = list.reduce((t, s) => t + s.cards.length, 0), knownAll = list.reduce((t, s) => t + knownIn(s), 0);
    return `<div class="ns-head">
        <p class="muted">Every named study (${nStudies}) and theory (${nTheories}) in AQA GCSE Psychology. Studies are set out as <b>A</b>im, <b>P</b>rocedure, <b>R</b>esults and <b>C</b>onclusion, with key facts and a full evaluation. Each one ends with flashcards and a 9-mark question.</p>
        <div class="ns-tools">
          <div class="chips">${chip("paper", "all", "Both papers")}${chip("paper", "1", "Paper 1")}${chip("paper", "2", "Paper 2")}</div>
          <div class="chips">${chip("kind", "all", "Studies and theories")}${chip("kind", "study", "Studies")}${chip("kind", "theory", "Theories")}</div>
          <input class="input ns-search" type="search" placeholder="Search, e.g. Milgram or memory" value="${H(U.q)}" aria-label="Search named studies">
        </div>
        ${list.length ? `<button type="button" class="primary sm ns-allcards" data-ns="all-cards">Flashcards on everything shown · ${knownAll}/${cardsAll} known</button>` : ""}
      </div>
      ${TOPICS.map(t => {
        const xs = list.filter(s => s.topic === t);
        if (!xs.length) return "";
        return `<section class="ns-topic"><h3>${H(t)} <span>Paper ${xs[0].paper}</span></h3><div class="ns-grid">${xs.map(s => {
          const k = knownIn(s), d = (P.drafts[s.id] || "").trim();
          return `<button type="button" class="ns-card glass" data-ns-open="${H(s.id)}">
            <span class="ns-kind" data-k="${s.kind}">${s.kind === "study" ? "Study" : "Theory"}</span>
            <b>${H(s.name)}</b><small>${H(s.title)}</small>
            <span class="ns-meter" aria-hidden="true"><i style="width:${Math.round(k / s.cards.length * 100)}%"></i></span>
            <span class="ns-prog">${k}/${s.cards.length} cards known${d ? " · 9-marker drafted" : ""}</span>
          </button>`;
        }).join("")}</div></section>`;
      }).join("") || `<p class="empty">Nothing matches. <button type="button" class="chip sm" data-ns="reset">Clear filters</button></p>`}`;
  }

  /* ---------- one study or theory ---------- */
  const para = xs => (xs || []).map(x => `<p>${rich(x)}</p>`).join("");
  const bullets = xs => `<ul>${(xs || []).map(x => `<li>${rich(x)}</li>`).join("")}</ul>`;
  function evalHTML(s) {
    const pt = x => `<li><b>${rich(x[0])}</b> ${rich(x[1])}</li>`;
    return `<section class="ns-sec"><h3>Evaluation</h3><div class="ns-eval">
      <div class="ns-ev" data-t="plus"><p class="ns-k">Strengths</p><ul>${s.strengths.map(pt).join("")}</ul></div>
      <div class="ns-ev" data-t="minus"><p class="ns-k">Weaknesses</p><ul>${s.weaknesses.map(pt).join("")}</ul></div>
    </div>${s.evalNote ? `<p class="ns-note">${rich(s.evalNote)}</p>` : ""}</section>`;
  }
  function cardsHTML(s) {
    return `<section class="ns-sec" id="ns-cards"><h3>Flashcards <span class="ns-count">${knownIn(s)}/${s.cards.length} known</span></h3>
      <div class="ns-deck" data-nsdeck="${H(s.id)}">${deckHTML([s])}</div></section>`;
  }
  function deckHTML(studies) {
    const cards = studies.flatMap(s => s.cards.map((c, i) => ({ s, i, q: c[0], a: c[1] })));
    if (!cards.length) return "";
    const key = studies.map(s => s.id).join(",");
    if (U.deck !== key) { U.deck = key; U.i = 0; U.flip = false; U.order = cards.map((c, i) => i); }
    const c = cards[U.order[U.i % cards.length]], kn = !!P.known[cardId(c.s, c.i)];
    return `<div class="ns-fc${U.flip ? " flipped" : ""}" data-ns="flip" role="button" tabindex="0" aria-label="Flashcard. Tap to turn over.">
        <div class="ns-fc-in"><div class="ns-fc-face ns-fc-front">${studies.length > 1 ? `<small>${H(c.s.name)}</small>` : ""}<p>${rich(c.q)}</p><span>Tap to turn over</span></div>
        <div class="ns-fc-face ns-fc-back">${studies.length > 1 ? `<small>${H(c.s.name)}</small>` : ""}<p>${rich(c.a)}</p></div></div>
      </div>
      <div class="ns-fc-bar">
        <button type="button" class="chip sm" data-ns="prev" aria-label="Previous card">‹</button>
        <span>${(U.i % cards.length) + 1} / ${cards.length}${kn ? " · known" : ""}</span>
        <button type="button" class="chip sm" data-ns="next" aria-label="Next card">›</button>
        <button type="button" class="chip sm" data-ns="shuffle">Shuffle</button>
        <button type="button" class="chip sm" data-ns="again">Still learning</button>
        <button type="button" class="primary sm" data-ns="know">Know it</button>
      </div>`;
  }
  function nineHTML(s) {
    const n = s.nine, draft = P.drafts[s.id] || "", wc = draft.trim() ? draft.trim().split(/\s+/).length : 0;
    return `<section class="ns-sec ns-nine" id="ns-nine"><h3>9-mark question</h3>
      <p class="ns-q">${rich(n.q)} <b>[9 marks]</b></p>
      <div class="ns-how"><p class="ns-k">What gets the marks</p>${bullets(n.how)}
        <p class="ns-levels"><span><b>Level 3 (7–9):</b> accurate, detailed knowledge; thorough, effective evaluation; clear and coherent, specialist terms used well.</span><span><b>Level 2 (4–6):</b> mostly accurate knowledge; some effective evaluation; mostly clear.</span><span><b>Level 1 (1–3):</b> limited knowledge; little or no effective evaluation; lacks clarity.</span></p></div>
      <label class="ns-draft"><span class="ns-k">Write your answer <em>${wc} ${wc === 1 ? "word" : "words"} · aim for about 250–300</em></span>
        <textarea class="input" rows="9" data-ns-draft="${H(s.id)}" placeholder="Plan first: what you’ll describe, then two or three developed evaluation points and a conclusion.">${H(draft)}</textarea></label>
      <details class="ns-model"><summary>Show the plan and a model answer</summary>
        <p class="ns-k">Plan</p>${bullets(n.plan)}
        <p class="ns-k">Model answer (Level 3)</p><div class="ns-model-a">${para(n.model)}</div>
      </details>
    </section>`;
  }
  function detailHTML(s) {
    const idx = ALL().findIndex(x => x.id === s.id), prev = ALL()[idx - 1], next = ALL()[idx + 1];
    const facts = `<section class="ns-sec ns-facts glass"><h3>Key facts</h3><dl>${s.facts.map(([k, v]) => `<div><dt>${H(k)}</dt><dd>${rich(v)}</dd></div>`).join("")}</dl></section>`;
    const body = s.kind === "study"
      ? `<section class="ns-sec ns-aprc">
          <div class="ns-a" data-l="A"><h3><i>A</i>Aim</h3>${para(s.aim)}</div>
          <div class="ns-a" data-l="P"><h3><i>P</i>Procedure</h3><ol>${s.procedure.map(x => `<li>${rich(x)}</li>`).join("")}</ol></div>
          <div class="ns-a" data-l="R"><h3><i>R</i>Results</h3>${bullets(s.results)}</div>
          <div class="ns-a" data-l="C"><h3><i>C</i>Conclusion</h3>${para(s.conclusion)}</div>
        </section>`
      : `<section class="ns-sec"><h3>The theory</h3>${s.points.map(([h, t]) => `<div class="ns-pt"><p class="ns-k">${H(h)}</p>${para([].concat(t))}</div>`).join("")}</section>
         ${s.evidence ? `<section class="ns-sec"><h3>Evidence</h3>${bullets(s.evidence)}</section>` : ""}`;
    return `<button type="button" class="ns-back" data-ns="back">‹ All named studies</button>
      <header class="ns-top glass"><p class="eyebrow">${H(s.topic)} · Paper ${s.paper} · ${s.kind === "study" ? "Named study" : "Theory"}</p>
        <h2>${H(s.name)}</h2><p class="ns-title">${H(s.title)}</p><p class="ns-one">${rich(s.oneLine)}</p>
        <nav class="ns-jump"><a href="#ns-cards" data-ns-jump="ns-cards">Flashcards</a><a href="#ns-nine" data-ns-jump="ns-nine">9-marker</a></nav></header>
      ${facts}${body}${evalHTML(s)}
      ${s.tips ? `<section class="ns-sec ns-tips"><h3>Exam tips</h3>${bullets(s.tips)}</section>` : ""}
      ${cardsHTML(s)}${nineHTML(s)}
      <nav class="ns-pn">${prev ? `<button type="button" class="chip" data-ns-open="${H(prev.id)}">‹ ${H(prev.name)}</button>` : "<span></span>"}${next ? `<button type="button" class="chip" data-ns-open="${H(next.id)}">${H(next.name)} ›</button>` : ""}</nav>`;
  }
  function allCardsHTML() {
    const list = ALL().filter(match);
    return `<button type="button" class="ns-back" data-ns="back">‹ All named studies</button>
      <header class="ns-top glass"><p class="eyebrow">Flashcards</p><h2>${list.length} studies and theories</h2><p class="ns-one">Cards from everything in your current filter. Mark the ones you know and they’ll show as known on each study.</p></header>
      <section class="ns-sec"><div class="ns-deck" data-nsdeck="all">${deckHTML(list)}</div></section>`;
  }

  function render(el) {
    const s = U.view && ALL().find(x => x.id === U.view);
    el.innerHTML = `<div class="ns">${U.all ? allCardsHTML() : s ? detailHTML(s) : listHTML()}</div>`;
  }
  function redrawDeck(el) {
    const host = el.querySelector(".ns-deck");
    if (!host) return render(el);
    const studies = U.all ? ALL().filter(match) : [ALL().find(x => x.id === U.view)];
    host.innerHTML = deckHTML(studies);
    const c = el.querySelector(".ns-count"); if (c && !U.all) c.textContent = `${knownIn(studies[0])}/${studies[0].cards.length} known`;
  }
  function currentCard() {
    const studies = U.all ? ALL().filter(match) : [ALL().find(x => x.id === U.view)];
    const cards = studies.flatMap(s => s.cards.map((c, i) => ({ s, i })));
    return { cards, c: cards[U.order[U.i % cards.length]] };
  }
  function top(el) { const t = el.getBoundingClientRect().top + scrollY - 90; if (scrollY > t) scrollTo({ top: Math.max(0, t) }); }

  (window.orchardPanes = window.orchardPanes || {}).psy = Object.assign((window.orchardPanes || {}).psy || {}, {
    studies(el) {
      render(el);
      if (el.dataset.wired) return;
      el.dataset.wired = "1";
      el.addEventListener("click", e => {
        const f = e.target.closest("[data-ns-f]");
        if (f) { U[f.dataset.nsF] = f.dataset.v; render(el); return; }
        const o = e.target.closest("[data-ns-open]");
        if (o) { U.view = o.dataset.nsOpen; U.all = false; U.deck = null; render(el); top(el); return; }
        const j = e.target.closest("[data-ns-jump]");
        if (j) { e.preventDefault(); document.getElementById(j.dataset.nsJump)?.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
        const b = e.target.closest("[data-ns]");
        if (!b) return;
        const k = b.dataset.ns;
        if (k === "back") { U.view = null; U.all = false; render(el); top(el); return; }
        if (k === "reset") { Object.assign(U, { paper: "all", kind: "all", q: "" }); render(el); return; }
        if (k === "all-cards") { U.all = true; U.view = null; U.deck = null; render(el); top(el); return; }
        const { cards, c } = currentCard();
        if (!cards.length) return;
        if (k === "flip") { U.flip = !U.flip; b.classList.toggle("flipped", U.flip); return; }
        if (k === "next") { U.i = (U.i + 1) % cards.length; U.flip = false; }
        if (k === "prev") { U.i = (U.i - 1 + cards.length) % cards.length; U.flip = false; }
        if (k === "shuffle") { U.order = U.order.map(v => [Math.random(), v]).sort((a, b2) => a[0] - b2[0]).map(x => x[1]); U.i = 0; U.flip = false; }
        if (k === "know" || k === "again") {
          const id = cardId(c.s, c.i);
          if (k === "know") P.known[id] = 1; else delete P.known[id];
          save(); U.i = (U.i + 1) % cards.length; U.flip = false;
        }
        redrawDeck(el);
      });
      el.addEventListener("keydown", e => {
        if (e.target.matches(".ns-fc") && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); e.target.click(); }
      });
      el.addEventListener("input", e => {
        const t = e.target;
        if (t.matches(".ns-search")) { U.q = t.value; clearTimeout(U.qt); U.qt = setTimeout(() => { const pos = t.selectionStart; render(el); const n = el.querySelector(".ns-search"); if (n) { n.focus(); n.setSelectionRange(pos, pos); } }, 200); return; }
        if (t.dataset.nsDraft) {
          P.drafts[t.dataset.nsDraft] = t.value.slice(0, 8000); save();
          const n = t.value.trim() ? t.value.trim().split(/\s+/).length : 0, em = t.closest(".ns-draft").querySelector("em");
          if (em) em.textContent = `${n} ${n === 1 ? "word" : "words"} · aim for about 250–300`;
        }
      });
    },
  });
})();
