/* Orbit: Tests.
   The Tests page lists practice tests. Each test is a set of questions answered by
   typing, one at a time, on the same full-screen layout as the flashcards. Answers
   aren't marked: after each one you get a short tip on what a strong answer has,
   and at the end you can read back everything you wrote.
   Answers are kept on this device (localStorage), so a test can be left part way
   and the last attempt can be read again later.
   Add a test with one entry in TESTS below. */
(function () {
  "use strict";
  const view = document.getElementById("view-tests");
  if (!view) return;
  const H = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const rm = () => (typeof reduceMotion !== "undefined" && reduceMotion) || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const touch = () => matchMedia("(hover: none)").matches;

  /* ---------- The tests ----------
     q: the question as it is asked; en: what it means; tf: the time frame it wants;
     tip: what a strong answer has, shown after you answer. */
  const TESTS = [
    {
      id: "sp-speaking-dec-2026", subject: "Spanish", title: "December 2026 Speaking Test",
      blurb: "Conversation questions on where you live, shopping and your town. Type your answer in Spanish as if you were saying it.",
      lang: "es", placeholder: "Escribe tu respuesta en español…",
      qs: [
        { q: "¿Dónde vives exactamente y cómo es tu barrio?", en: "Where do you live exactly and what is your neighbourhood like?", tf: "Present", tip: "Vivo en… cerca de… · Mi barrio es tranquilo / ruidoso · Hay… Then give an opinion with a reason: Me encanta porque…" },
        { q: "¿Cómo es tu casa? Descríbela.", en: "What is your house like? Describe it.", tf: "Present", tip: "Vivo en una casa adosada / un piso · Tiene tres dormitorios · En la planta baja hay… · Arriba está… Add an adjective with every room." },
        { q: "¿Cuál es tu habitación favorita de la casa y por qué?", en: "What is your favourite room in the house and why?", tf: "Present", tip: "Mi habitación favorita es… porque… · Lo que más me gusta es que… · Paso mucho tiempo allí para + infinitive." },
        { q: "¿Qué hay para hacer en tu ciudad o pueblo para los jóvenes?", en: "What is there to do in your town or village for young people?", tf: "Present", tip: "Hay un polideportivo, un cine… · Se puede + infinitive (se puede ir de compras) · Desafortunadamente, no hay mucho que hacer para los jóvenes." },
        { q: "¿Qué es lo que más y lo que menos te gusta de la zona donde vives?", en: "What do you like most and least about the area where you live?", tf: "Present", tip: "Lo que más me gusta es… · Lo que menos me gusta es… · Sin embargo… Two opinions, each with a reason." },
        { q: "¿Te gusta ir de compras? ¿Con quién vas normalmente?", en: "Do you like going shopping? Who do you normally go with?", tf: "Present", tip: "(No) me gusta nada ir de compras porque… · Normalmente voy con… · Suelo ir los sábados (suelo + infinitive = I usually)." },
        { q: "¿Qué tiendas hay en el centro de tu ciudad?", en: "What shops are there in your town centre?", tf: "Present", tip: "Hay una panadería, una carnicería, una librería y unos grandes almacenes · Mi tienda favorita es… porque…" },
        { q: "¿Prefieres comprar en tiendas físicas o por internet? ¿Por qué?", en: "Do you prefer shopping in physical stores or online? Why?", tf: "Present", tip: "Prefiero comprar… porque es más barato / cómodo · Por un lado… por otro lado… · Puedes probarte la ropa en una tienda." },
        { q: "¿Alguna vez tuviste un problema al comprar algo en una tienda o por internet?", en: "Have you ever had a problem when buying something in a shop or online?", tf: "Past", tip: "Preterite for what happened, imperfect for description: Una vez compré unas zapatillas pero eran demasiado pequeñas / estaban rotas · Las devolví y me dieron un reembolso." },
        { q: "¿Qué hiciste en tu ciudad el fin de semana pasado?", en: "What did you do in your town last weekend?", tf: "Past", tip: "Preterite: fui, vi, comí, salí, jugué, compré · El sábado por la mañana… luego… después… · Fue divertido / aburrido." },
        { q: "¿Fuiste de compras recientemente? ¿Qué compraste?", en: "Did you go shopping recently? What did you buy?", tf: "Past", tip: "Sí, fui de compras el sábado pasado con… · Compré… · Me costó veinte euros · Fue una ganga (a bargain)." },
        { q: "¿Cómo era tu barrio o tu casa cuando eras más joven?", en: "What was your neighbourhood or house like when you were younger?", tf: "Past (imperfect)", tip: "Imperfect for what used to be: Cuando era más joven vivía en… · Había un parque · Mi casa era más pequeña y tenía… · Jugaba en la calle." },
        { q: "¿Cómo ha cambiado tu pueblo en los últimos años?", en: "How has your village changed in the past few years?", tf: "Past (perfect)", tip: "Perfect tense: Ha cambiado mucho · Han construido un centro comercial / casas nuevas · Antes había… pero ahora hay…" },
        { q: "¿Qué vas a hacer en tu zona este fin de semana?", en: "What are you going to do in your area this weekend?", tf: "Future", tip: "Voy a + infinitive: Voy a ir al cine, vamos a comer en un restaurante · Si hace buen tiempo, iré al parque (si + present, then future)." },
        { q: "¿Cómo sería tu casa ideal?", en: "What would your ideal house be like?", tf: "Conditional", tip: "Conditional: Mi casa ideal sería grande y moderna · Tendría una piscina · Estaría en la costa · Habría un jardín enorme." },
        { q: "¿Dónde te gustaría vivir en el futuro: en el campo, en la costa o en una gran ciudad?", en: "Where would you like to live in the future: in the countryside, on the coast, or in a big city?", tf: "Conditional / future", tip: "Me gustaría vivir en… porque sería más… · Top-band extra: Cuando sea mayor, viviré en… (cuando + subjunctive, then future)." },
        { q: "Si fueras alcalde o alcaldesa de tu ciudad, ¿qué cambiarías?", en: "If you were mayor of your town, what would you change?", tf: "Conditional", tip: "Si fuera alcalde / alcaldesa, construiría… · Cambiaría… · Habría más… Imperfect subjunctive + conditional is a top-band structure." },
        { q: "¿Cuáles son las ventajas y desventajas de vivir en una ciudad grande comparado con un pueblo?", en: "What are the advantages and disadvantages of living in a big city compared to a village?", tf: "Present", tip: "Una ventaja de vivir en una ciudad es que hay más… · Sin embargo, una desventaja es que… · El pueblo es más tranquilo que la ciudad (comparatives)." },
        { q: "¿Qué problemas medioambientales hay en tu zona y cómo se pueden solucionar?", en: "What environmental problems are there in your area and how can they be solved?", tf: "Present / opinion", tip: "Hay mucha contaminación / basura en las calles · Se debería + infinitive (se debería reciclar más) · Es importante que usemos el transporte público (subjunctive)." }
      ]
    }
  ];
  const testById = id => TESTS.find(t => t.id === id);

  /* ---------- Saved answers (this device) ---------- */
  const KEY = "orbit-tests-v1";
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; } };
  let store = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} };
  const rec = id => (store[id] = store[id] || { draft: {}, last: null, done: 0, at: null });
  const words = s => (String(s).trim().match(/\S+/g) || []).length;
  const ago = iso => {
    if (!iso) return "";
    const d = Math.round((Date.now() - new Date(iso).getTime()) / 86400000);
    return d <= 0 ? "today" : d === 1 ? "yesterday" : d < 7 ? `${d} days ago` : new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  };

  /* ---------- The Tests page ---------- */
  const ICO = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10-6.5z"/></svg>',
    chev: '<svg class="tst-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
    type: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="6" width="19" height="12" rx="2.5"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    got: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-5-5 5 5-5 5"/></svg>',
    say: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></svg>'
  };
  const sicon = s => (window.orbitSubjectIcon ? window.orbitSubjectIcon(s) : "");
  function renderPage() {
    store = load();
    view.innerHTML = `<div class="page-head"><p class="eyebrow">Practice</p><h1 class="page-title">Tests</h1><p class="page-sub">Practise for upcoming tests. Type your answers one question at a time. They aren’t marked: you get a tip after each one and can read them all back at the end.</p></div>
      <div class="tst-list">${TESTS.map(t => {
        const r = store[t.id] || {}, drafted = Object.values(r.draft || {}).filter(v => String(v).trim()).length;
        const status = drafted ? `${drafted} of ${t.qs.length} answered so far` : r.at ? `Last practised ${ago(r.at)} · ${r.done}/${t.qs.length} answered` : "Not practised yet";
        return `<article class="tst-card glass" data-test="${H(t.id)}">
          <div class="tst-top">
            <span class="tst-subj">${sicon(t.subject)}${H(t.subject)}</span>
            <span class="tst-tag">${ICO.type}Typed answers</span>
          </div>
          <h2>${H(t.title)}</h2>
          <p class="tst-blurb">${H(t.blurb)}</p>
          <p class="tst-meta">${t.qs.length} questions · not marked · <span>${H(status)}</span></p>
          <div class="tst-acts">
            <button type="button" class="primary" data-tst-practice="${H(t.id)}">${ICO.play}${drafted ? "Carry on" : "Practice"}</button>
            ${drafted ? `<button type="button" class="chip" data-tst-practice="${H(t.id)}" data-fresh="1">Start again</button>` : ""}
            ${r.last ? `<button type="button" class="chip" data-tst-review="${H(t.id)}">Read my last answers</button>` : ""}
          </div>
          <details class="tst-qs"><summary>See the questions${ICO.chev}</summary>
            <ol>${t.qs.map(q => `<li><span lang="${H(t.lang)}">${H(q.q)}</span><small>${H(q.en)}</small></li>`).join("")}</ol>
          </details>
        </article>`;
      }).join("")}</div>`;
  }
  view.addEventListener("click", e => {
    const r = e.target.closest("[data-tst-review]");
    if (r) { showReview(r.dataset.tstReview); }
  });
  /* Practice buttons work from anywhere (the Tests page, the Spanish Speaking tab) */
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-tst-practice]");
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    start(b.dataset.tstPractice, !!b.dataset.fresh);
  }, true);
  window.addEventListener("hashchange", () => { if (location.hash.slice(1).split("/")[0] === "tests") renderPage(); });
  renderPage();

  /* ---------- The session ---------- */
  document.body.insertAdjacentHTML("beforeend", `<div class="study tst-study" id="tst" hidden tabindex="-1" role="dialog" aria-modal="true" aria-label="Test practice">
    <div class="study-top">
      <button type="button" class="st-close" data-tact="close" aria-label="End practice">${ICO.close}</button>
      <div class="study-progress" aria-hidden="true"><i data-r="bar"></i></div>
      <div class="study-count" data-r="count" aria-live="polite"></div>
    </div>
    <div class="study-title"><span class="st-mode">Test</span><b data-r="title"></b></div>
    <div class="study-body" data-r="body"></div>
    <div class="st-fb" data-r="fb" hidden></div>
    <div class="study-hint" data-r="hint"></div>
  </div>`);
  const ov = document.getElementById("tst"), $r = n => ov.querySelector(`[data-r="${n}"]`);
  let T = null, back = null;
  const ACCENTS = ["á", "é", "í", "ó", "ú", "ñ", "ü", "¿", "¡"];

  function start(id, fresh) {
    const t = testById(id); if (!t) return;
    const r = rec(id);
    if (fresh) r.draft = {};
    save();
    /* Carry on from the first question without an answer */
    let i = t.qs.findIndex((q, k) => !String(r.draft[k] || "").trim());
    if (i < 0) i = 0;
    T = { t, i, saved: false, ended: false, showEn: localStorage.getItem("orbit-tests-en") === "1" };
    back = document.activeElement;
    ov.hidden = false; document.body.classList.add("studying");
    if (!rm()) { ov.classList.remove("opening"); void ov.offsetWidth; ov.classList.add("opening"); }
    $r("title").textContent = t.title;
    renderQ(true);
  }
  function close() {
    if (T && !T.ended) keepDraft();
    ov.hidden = true; document.body.classList.remove("studying");
    $r("fb").hidden = true; T = null;
    if (!view.hidden) renderPage();
    if (back && document.contains(back)) back.focus({ preventScroll: true });
  }
  const box = () => ov.querySelector(".tst-input");
  function keepDraft() {
    const b = box(); if (!b || !T) return;
    rec(T.t.id).draft[T.i] = b.value; save();
  }
  function progress() {
    const n = T.t.qs.length, d = rec(T.t.id).draft, done = T.t.qs.filter((q, k) => String(d[k] || "").trim()).length;
    $r("count").textContent = `${Math.min(T.i + 1, n)} / ${n}`;
    $r("bar").style.width = (done / n * 100) + "%";
  }
  function renderQ(enter) {
    const t = T.t, q = t.qs[T.i];
    if (!q) { finish(); return; }
    T.saved = false;
    $r("fb").hidden = true; $r("fb").className = "st-fb";
    progress();
    const r = rec(t.id), draft = r.draft[T.i] || "", prev = r.last && r.last[T.i];
    $r("body").innerHTML = `<div class="qz tst-q${enter && !rm() ? " in" : ""}">
        <p class="qz-ctx">${H(t.subject)} · Question ${T.i + 1} of ${t.qs.length} · <span class="tst-tf">${H(q.tf)}</span></p>
        <h2 class="qz-ask" lang="${H(t.lang)}">${H(q.q)}<button type="button" class="say" data-lang="es-ES" data-say="${H(q.q)}" aria-label="Hear the question" title="Hear the question">${ICO.say}</button></h2>
        <p class="tst-en"${T.showEn ? "" : " hidden"}>${H(q.en)}</p>
        <button type="button" class="tst-en-btn" data-tact="en">${T.showEn ? "Hide English" : "Show English"}</button>
        <label class="tst-field">
          <span class="sr-only">Your answer</span>
          <textarea class="tst-input" lang="${H(t.lang)}" rows="6" spellcheck="false" autocapitalize="sentences" placeholder="${H(t.placeholder)}">${H(draft)}</textarea>
        </label>
        <div class="tst-tools">
          <div class="tst-keys" role="group" aria-label="Insert accents">${ACCENTS.map(a => `<button type="button" data-key="${a}" tabindex="-1">${a}</button>`).join("")}</div>
          <span class="tst-wc" data-r="wc">${words(draft)} words</span>
        </div>
        ${prev && String(prev).trim() ? `<details class="tst-prev"><summary>Your answer last time</summary><p lang="${H(t.lang)}">${H(prev)}</p></details>` : ""}
        <div class="tst-foot">
          ${T.i > 0 ? `<button type="button" class="chip" data-tact="prev">Back</button>` : "<span></span>"}
          <button type="button" class="qz-skip" data-tact="skip">Skip</button>
          <button type="button" class="primary" data-tact="save">Save answer${ICO.next}</button>
        </div>
      </div>`;
    $r("hint").innerHTML = touch() ? "" : "<kbd>Ctrl</kbd>+<kbd>Enter</kbd> save <kbd>Esc</kbd> end (answers are kept)";
    $r("body").scrollTop = 0;
    const b = box();
    b.addEventListener("input", () => { ov.querySelector('[data-r="wc"]').textContent = `${words(b.value)} words`; keepDraft(); });
    setTimeout(() => { b.focus({ preventScroll: true }); b.setSelectionRange(b.value.length, b.value.length); }, rm() ? 0 : 80);
  }
  function saveAnswer() {
    if (!T || T.saved || T.ended) return;
    const b = box(), v = b.value.trim();
    if (!v) { b.focus(); b.classList.remove("nudge"); void b.offsetWidth; b.classList.add("nudge"); return; }
    keepDraft();
    T.saved = true;
    b.readOnly = true;
    ov.querySelector(".tst-q").classList.add("saved");
    const q = T.t.qs[T.i], n = words(v), last = T.i + 1 >= T.t.qs.length;
    progress();
    const fb = $r("fb");
    fb.className = "st-fb good tst-fb";
    fb.innerHTML = `<div class="fb-in">
        <span class="fb-ico">${ICO.got}</span>
        <div class="fb-text"><b>Answer saved · ${n} word${n === 1 ? "" : "s"}</b><p><strong>A strong answer:</strong> <span lang="es">${H(q.tip)}</span></p>${n < 25 ? '<p class="fb-more">Aim for 40 words or more: that’s about 30 seconds of speaking.</p>' : ""}</div>
        <button type="button" class="primary fb-next" data-tact="next">${last ? "Finish" : "Continue"}${ICO.next}</button>
      </div>`;
    fb.hidden = false;
    fb.querySelector(".fb-next").focus({ preventScroll: true });
  }
  function go(d) { if (!T) return; if (!T.saved) keepDraft(); T.i = Math.max(0, T.i + d); renderQ(true); }
  function finish() {
    const t = T.t, r = rec(t.id);
    T.ended = true;
    $r("fb").hidden = true;
    const ans = t.qs.map((q, k) => String(r.draft[k] || "").trim());
    const done = ans.filter(Boolean).length, total = ans.reduce((a, s) => a + words(s), 0);
    if (done) { r.last = ans; r.done = done; r.at = new Date().toISOString(); r.draft = {}; save(); }
    $r("count").textContent = `${t.qs.length} / ${t.qs.length}`; $r("bar").style.width = "100%";
    $r("body").innerHTML = summaryHTML(t, ans, done, total, true);
    $r("hint").innerHTML = touch() ? "" : "<kbd>Esc</kbd> close";
    ov.querySelector(".tst-sum .primary")?.focus({ preventScroll: true });
  }
  function summaryHTML(t, ans, done, total, fresh) {
    return `<div class="result tst-sum">
      <h2>${fresh ? (done === t.qs.length ? "All done." : done ? "Saved." : "No answers this time.") : "Your last answers"}</h2>
      <div class="stats three">
        <div class="stat"><span class="v">${done}/${t.qs.length}</span><span class="k">Answered</span></div>
        <div class="stat"><span class="v">${total}</span><span class="k">Words</span></div>
        <div class="stat"><span class="v">${done ? Math.round(total / done) : 0}</span><span class="k">Words per answer</span></div>
      </div>
      <p class="result-sub">Read them back out loud, then add a tense or opinion where one is missing</p>
      <div class="tst-answers">${t.qs.map((q, k) => `<div class="tst-ans${ans[k] ? "" : " empty"}"><span class="miss-q" lang="${H(t.lang)}">${k + 1}. ${H(q.q)}</span>${ans[k] ? `<p lang="${H(t.lang)}">${H(ans[k])}</p>` : "<p>Skipped</p>"}</div>`).join("")}</div>
      <div class="result-actions"><button type="button" class="primary" data-tst-practice="${H(t.id)}" data-fresh="1">Practise again</button><button type="button" class="chip" data-tact="close">Done</button></div>
    </div>`;
  }
  function showReview(id) {
    const t = testById(id), r = rec(id); if (!t || !r.last) return;
    T = { t, i: t.qs.length, saved: true, ended: true };
    back = document.activeElement;
    ov.hidden = false; document.body.classList.add("studying");
    $r("title").textContent = t.title; $r("fb").hidden = true;
    $r("count").textContent = ago(r.at); $r("bar").style.width = "100%";
    const total = r.last.reduce((a, s) => a + words(s), 0);
    $r("body").innerHTML = summaryHTML(t, r.last, r.last.filter(Boolean).length, total, false);
    $r("hint").innerHTML = touch() ? "" : "<kbd>Esc</kbd> close";
    ov.focus({ preventScroll: true });
  }
  ov.addEventListener("click", e => {
    const k = e.target.closest("[data-key]");
    if (k) {
      const b = box(); if (!b || b.readOnly) return;
      const s = b.selectionStart, en = b.selectionEnd;
      b.setRangeText(k.dataset.key, s, en, "end"); b.focus(); b.dispatchEvent(new Event("input"));
      return;
    }
    const a = e.target.closest("[data-tact]"); if (!a) return;
    switch (a.dataset.tact) {
      case "close": close(); break;
      case "save": saveAnswer(); break;
      case "next": go(1); break;
      case "skip": go(1); break;
      case "prev": go(-1); break;
      case "en": {
        T.showEn = !T.showEn; try { localStorage.setItem("orbit-tests-en", T.showEn ? "1" : "0"); } catch (er) {}
        ov.querySelector(".tst-en").hidden = !T.showEn; a.textContent = T.showEn ? "Hide English" : "Show English"; break;
      }
    }
  });
  document.addEventListener("keydown", e => {
    if (ov.hidden || !T) return;
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(); return; }
    if (T.ended) return;
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); T.saved ? go(1) : saveAnswer(); return; }
    if (T.saved && e.key === "Enter" && !e.target.closest("textarea")) { e.preventDefault(); go(1); }
  }, true);

  /* For other code and the smoke tests */
  window.orbitTests = { TESTS, start, renderPage };
})();
