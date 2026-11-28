/* The Orchard: Spanish toolkit.
   Adds the Spanish tabs (Vocab, Tenses, Verbs, Structures, Connectives,
   Phrases, Speaking) on top of the normal subject page. Uses spanish-verbs.js
   for conjugation and spanish-data.js for content. Typed answers feed the same
   spaced-repetition progress as the flashcards. */
(function () {
  "use strict";
  if (typeof NOTES === "undefined" || !window.SP_VERBS) return;
  const H = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const strip = h => String(h || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
  const rm = () => (typeof reduceMotion !== "undefined" && reduceMotion);
  const shuffleA = a => { const x = a.slice(); for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; };
  const ICO = {
    cards: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="14" height="12" rx="2"/><path d="M7 4h12a2 2 0 0 1 2 2v10"/></svg>',
    quiz: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17.5v.01"/></svg>',
    type: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="6" width="19" height="12" rx="2.5"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/></svg>',
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>',
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10-6.5z"/></svg>',
    chev: '<svg class="sp-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
    eye: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.8"/></svg>',
    timer: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9.5 2.5h5"/></svg>'
  };

  /* ---------- 1. Merge the extra vocabulary into the notes (so it becomes flashcards too) ---------- */
  (function mergeVocab() {
    /* Skip a new word if the same Spanish, or the same meaning, is already in that topic */
    const key = es => es.toLowerCase().replace(/\s+/g, "");
    const mean = en => en.toLowerCase().split(/\s*\/\s*|,\s*/).map(x => x.replace(/\(.*?\)/g, "").trim().replace(/s$/, "")).filter(Boolean);
    const all = new Set();
    ["spcore", "sp1", "sp2", "sp3"].forEach(t => Object.values(NOTES[t] || {}).forEach(n => (n.p || []).forEach(b => { const m = String(b).match(/^<b>([^<]+):<\/b>/); if (m) all.add(key(m[1])); })));
    Object.entries(window.SP_EXTRA_VOCAB || {}).forEach(([t, subs]) => Object.entries(subs).forEach(([name, pairs]) => {
      const n = NOTES[t] && NOTES[t][name]; if (!n) return;
      const meanings = new Set(n.p.flatMap(b => { const m = String(b).match(/^<b>[^<]+:<\/b>\s*(.*)$/); return m ? mean(strip(m[1])) : []; }));
      pairs.forEach(([es, en]) => {
        if (all.has(key(es)) || mean(en).some(x => meanings.has(x))) return;
        all.add(key(es)); mean(en).forEach(x => meanings.add(x)); n.p.push(`<b>${es}:</b> ${en}`);
      });
    }));
    try { CARD_CACHE = null; SEARCH_IX = null; } catch (e) {}
  })();

  const DEF = () => SUBJECTS.find(d => d.id === "sp");
  const VOCAB_TOPICS = ["spcore", "sp1", "sp2", "sp3"];
  /* Every vocab subtopic, with its word pairs */
  function vocabSubs() {
    const def = DEF(); if (!def) return [];
    return def.subs.filter(s => VOCAB_TOPICS.includes(s.topic.id) && !/^Model answer/.test(s.name)).map(s => {
      const n = (NOTES[s.topic.id] || {})[s.name] || { p: [] };
      const words = n.p.map(b => { const m = String(b).match(/^<b>([^<]+):<\/b>\s*([\s\S]*)$/); return m ? { es: strip(m[1]), en: strip(m[2]) } : null; }).filter(Boolean);
      return { s, words };
    });
  }
  /* The flashcard behind a word, so typed answers count towards its progress */
  let IX = null, IXsrc = null;
  function cardFor(subKey, es, dir) {
    if (typeof buildCards !== "function") return null;
    const all = buildCards();
    if (IXsrc !== all) { IXsrc = all; IX = new Map(); all.forEach(c => { if (c.kind === "label") IX.set(c.subKeys[0] + "|es|" + c.front, c); else if (c.kind === "reverse") IX.set(c.subKeys[0] + "|en|" + c.back, c); }); }
    return IX.get(subKey + (dir === "en" ? "|en|" : "|es|") + es) || null;
  }
  const boxOfWord = (subKey, es) => { const c = cardFor(subKey, es, "es"); return c && typeof boxOf === "function" ? boxOf(c) : 0; };
  const saveAll = () => { try { saveSyllabus(); } catch (e) {} };
  const learned = id => !!(syl.learned && syl.learned[id]);
  const setLearned = (id, on) => { if (on) syl.learned[id] = true; else delete syl.learned[id]; saveAll(); };

  /* ---------- 2. Answer checking: forgiving about accents, articles and small typos ---------- */
  const fold = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "");
  const norm = s => String(s).toLowerCase().replace(/[¿?¡!.,;:"“”‘’]/g, " ").replace(/…|\.\.\./g, " ").replace(/\s+/g, " ").trim();
  const ARTS = /^(el|la|los|las|un|una|unos|unas|the|to|a|an) /;
  function variants(ans) {
    let base = String(ans).replace(/\+ ?infinitivo|\+ ?infinitive/gi, "").replace(/…/g, " ");
    const out = new Set();
    const alts = base.split(/\s*\/\s*(?=[^\/]{3,})|,\s*|;\s*/).filter(a => a.replace(/\W/g, "").length >= 3);
    // whole answer with parenthetical notes dropped, plus every alternative
    [base, ...alts].forEach(a => {
      a = a.replace(/\(not [^)]*\)/gi, "");
      const plain = a.replace(/\([^)]*\)/g, " "), withParen = a.replace(/[()]/g, "");
      [plain, withParen].forEach(x => {
        // amigo/a → amigo, amiga ; hablador(a) handled above
        const m = x.match(/(\w+)o\/a\b/);
        if (m) { out.add(x.replace(/(\w+)o\/a\b/, "$1o")); out.add(x.replace(/(\w+)o\/a\b/, "$1a")); }
        else out.add(x);
      });
    });
    // “el / la mejor amigo/a” style: both articles
    const art = String(ans).match(/^(el|la|los|las) \/ (el|la|los|las) (.+)$/);
    if (art) variants(art[3]).forEach(v => { out.add(art[1] + " " + v); out.add(art[2] + " " + v); out.add(v); });
    return [...out].map(norm).filter(Boolean);
  }
  function lev(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 9;
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
  }
  /* → { ok, note } */
  function check(input, answers) {
    const got = norm(input); if (!got) return { ok: false };
    const vs = answers.flatMap(variants);
    if (vs.includes(got)) return { ok: true };
    const fg = fold(got);
    if (vs.some(v => fold(v) === fg)) return { ok: true, note: "Check your accents." };
    const noArt = v => v.replace(ARTS, "");
    if (vs.some(v => fold(noArt(v)) === fold(noArt(got)))) {
      const withArt = vs.find(v => ARTS.test(v) && fold(noArt(v)) === fold(noArt(got)));
      return { ok: true, note: withArt && /^(el|la|los|las) /.test(withArt) ? `Learn it with the article: ${withArt}.` : "" };
    }
    /* One slip is forgiven, but not o ↔ a: that changes the gender (hermanastro / hermanastra) */
    const genderSwap = (x, y) => x.length === y.length && [...x].some((ch, i) => ch !== y[i] && /[ao]/.test(ch) && /[ao]/.test(y[i]));
    if (fg.length > 5 && vs.some(v => lev(fold(v), fg) === 1 && !genderSwap(fold(v), fg))) return { ok: true, note: "Nearly: check the spelling." };
    return { ok: false };
  }

  /* ---------- 3. The typing test, shared by every tab ---------- */
  const ACCENTS = ["á", "é", "í", "ó", "ú", "ñ", "ü", "¿", "¡"];
  /* items: [{ prompt, sub, answers: [...], show, kicker, onResult(ok) }] */
  function typeTest(host, title, items, done) {
    const T = { items: shuffleA(items), i: 0, right: 0, wrong: [], state: "ask", last: null };
    host.classList.add("sp-testing");
    const render = () => {
      if (T.i >= T.items.length) return finish();
      const it = T.items[T.i], n = T.items.length;
      host.innerHTML = `<div class="sp-test glass">
        <div class="sp-test-top"><button type="button" class="sp-iconbtn" data-tt="quit" aria-label="End test">${ICO.x}</button><span class="sp-test-title">${H(title)}</span><span class="sp-test-n">${T.i + 1} / ${n}</span></div>
        <div class="sp-test-bar"><i style="width:${T.i / n * 100}%"></i></div>
        <p class="sp-test-k">${H(it.kicker || "Type the answer")}</p>
        <div class="sp-test-q">${H(it.prompt)}</div>
        ${it.sub ? `<p class="sp-test-sub">${H(it.sub)}</p>` : ""}
        <form class="sp-test-form" data-tt="form" autocomplete="off">
          <input class="input sp-test-in" name="a" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Your answer" placeholder="Your answer" ${T.state !== "ask" ? "readonly" : ""}>
          <button type="submit" class="primary">${T.state === "ask" ? "Check" : "Next"}</button>
        </form>
        ${T.state === "ask" ? `<div class="sp-accents">${ACCENTS.map(a => `<button type="button" data-acc="${a}" tabindex="-1">${a}</button>`).join("")}</div>` : ""}
        ${T.state !== "ask" ? `<div class="sp-test-fb ${T.last.ok ? "ok" : "bad"}"><b>${T.last.ok ? ICO.check + "Correct" : ICO.x + "Not quite"}</b>${T.last.ok && !T.last.note ? "" : `<span>${T.last.ok ? H(T.last.note) : "Answer: <strong>" + H(it.show) + "</strong>"}</span>`}${!T.last.ok && T.last.input ? `<span class="sp-test-you">You wrote: ${H(T.last.input)}</span>` : ""}</div>` : ""}
        <div class="sp-test-foot"><span>${ICO.check}${T.right} right</span><span>${ICO.x}${T.wrong.length} to go over</span>${T.state === "ask" ? `<button type="button" class="chip sm quiet" data-tt="skip">I don’t know</button>` : ""}</div>
      </div>`;
      const inp = host.querySelector(".sp-test-in");
      if (T.state !== "ask") inp.value = T.last.input || "";
      setTimeout(() => (T.state === "ask" ? inp : host.querySelector(".sp-test-form .primary")).focus({ preventScroll: true }), 30);
    };
    const answer = input => {
      const it = T.items[T.i], r = input === null ? { ok: false } : check(input, it.answers);
      T.last = { ...r, input: input || "" }; T.state = "shown";
      if (r.ok) T.right++; else T.wrong.push(it);
      if (it.onResult) it.onResult(r.ok);
      render();
    };
    const finish = () => {
      const n = T.items.length, pct = n ? Math.round(T.right / n * 100) : 0;
      host.innerHTML = `<div class="sp-test glass sp-test-done">
        <p class="sp-test-k">${H(title)}</p>
        <div class="sp-score"><b>${pct}%</b><span>${T.right} of ${n} right</span></div>
        <p class="sp-test-sub">${pct === 100 ? "Perfect. Come back tomorrow to make it stick." : pct >= 75 ? "Strong. Go over the few you missed." : "Keep going: the misses are the ones worth learning."}</p>
        ${T.wrong.length ? `<div class="sp-misses">${T.wrong.map(w => `<div><b>${H(w.prompt)}</b><span>${H(w.show)}</span></div>`).join("")}</div>` : ""}
        <div class="sp-test-btns">${T.wrong.length ? `<button type="button" class="primary" data-tt="retry">Retry the ${T.wrong.length} I missed</button>` : ""}<button type="button" class="${T.wrong.length ? "chip" : "primary"}" data-tt="again">Go again</button><button type="button" class="chip quiet" data-tt="quit">Done</button></div>
      </div>`;
      try { if (typeof burst === "function" && pct >= 90) { const r = host.querySelector(".sp-score").getBoundingClientRect(); burst(r.left + r.width / 2, r.top + 20, getComputedStyle(document.body).getPropertyValue("--acc") || "#fff"); } } catch (e) {}
    };
    host.onclick = e => {
      const acc = e.target.closest("[data-acc]");
      if (acc) { const inp = host.querySelector(".sp-test-in"); const a = inp.selectionStart ?? inp.value.length, b = inp.selectionEnd ?? a; inp.value = inp.value.slice(0, a) + acc.dataset.acc + inp.value.slice(b); inp.focus(); inp.setSelectionRange(a + 1, a + 1); return; }
      const b = e.target.closest("[data-tt]"); if (!b) return;
      const k = b.dataset.tt;
      if (k === "quit") { host.classList.remove("sp-testing"); host.onclick = host.onsubmit = null; done(); }
      else if (k === "skip") answer(null);
      else if (k === "retry") { T.items = shuffleA(T.wrong); T.i = 0; T.right = 0; T.wrong = []; T.state = "ask"; render(); }
      else if (k === "again") { T.items = shuffleA(T.items); T.i = 0; T.right = 0; T.wrong = []; T.state = "ask"; render(); }
    };
    host.onsubmit = e => {
      e.preventDefault();
      if (T.state === "ask") { const v = host.querySelector(".sp-test-in").value; if (!v.trim()) return; answer(v); }
      else { T.i++; T.state = "ask"; render(); }
    };
    render();
    host.scrollIntoView({ block: "start", behavior: rm() ? "auto" : "smooth" });
  }

  /* Pick how to practise a list of pairs */
  const studyDeck = (key, mode) => { if (typeof startStudy === "function") startStudy(key, mode, mode === "cards" ? "all" : undefined); };
  const pairItems = (pairs, dir, kicker, sub, link) => pairs.map(p => ({
    prompt: dir === "es" ? p.en : p.es, show: dir === "es" ? p.es : p.en, answers: [dir === "es" ? p.es : p.en],
    kicker: kicker || (dir === "es" ? "In Spanish" : "In English"), sub: p.sub || sub || "",
    onResult: link ? ok => { const c = cardFor(p.key, p.es, dir === "es" ? "en" : "es"); if (c && typeof setBox === "function") { setBox(c, ok); saveAll(); } } : null
  }));

  /* ===================================================================
     VOCAB
     =================================================================== */
  function renderVocab(el, def) {
    const st = def.ui.spv || (def.ui.spv = { sub: null, hide: "", q: "", shown: new Set() });
    const subs = vocabSubs();
    if (el.classList.contains("sp-testing")) return;
    const byTopic = VOCAB_TOPICS.map(tid => ({ t: topicById(tid), list: subs.filter(x => x.s.topic.id === tid) }));
    const total = subs.reduce((a, x) => a + x.words.length, 0);
    const mastered = subs.reduce((a, x) => a + x.words.filter(w => boxOfWord(x.s.key, w.es) >= 3).length, 0);
    const cur = st.sub ? subs.find(x => x.s.key === st.sub) : null;
    const q = st.q.trim().toLowerCase();
    let words = [];
    if (q) words = subs.flatMap(x => x.words.filter(w => fold(w.es.toLowerCase()).includes(fold(q)) || w.en.toLowerCase().includes(q)).map(w => ({ ...w, key: x.s.key, sub: x.s.name })));
    else if (cur) words = cur.words.map(w => ({ ...w, key: cur.s.key, sub: cur.s.name }));
    const tile = x => {
      const m = x.words.filter(w => boxOfWord(x.s.key, w.es) >= 3).length, p = x.words.length ? m / x.words.length * 100 : 0;
      return `<button type="button" class="sp-vtile" data-spv="${H(x.s.key)}" aria-pressed="${st.sub === x.s.key}"><b>${H(x.s.name)}</b><span>${x.words.length} words · ${m} mastered</span><i class="sp-mbar"><i style="width:${p}%"></i></i></button>`;
    };
    el.innerHTML = `<div class="sp-head glass">
        <div><p class="tc-k">Vocabulary</p><h2>${total.toLocaleString()} words across every AQA topic</h2><p>Pick a topic, cover one side to test yourself, then type your answers. Typed answers count towards your flashcard progress.</p></div>
        <div class="sp-head-stat"><b>${mastered}</b><span>mastered</span></div>
      </div>
      <div class="sp-toolbar">
        <label class="qx-search sp-search">${ICO.search}<input class="input" type="search" data-spvq placeholder="Search Spanish or English" value="${H(st.q)}" autocomplete="off" aria-label="Search vocabulary"></label>
      </div>
      ${q ? "" : byTopic.map(g => `<section class="sp-vgroup"><h3>${H(g.t.id === "spcore" ? "Essentials for every paper" : g.t.name)}</h3><div class="sp-vgrid">${g.list.map(tile).join("")}</div></section>`).join("")}
      <div data-r="spvlist"></div>`;
    const list = el.querySelector('[data-r="spvlist"]');
    if (!q && !cur) { list.innerHTML = ""; return; }
    const hide = st.hide;
    list.innerHTML = `<section class="sp-vlist glass" id="sp-vlist">
      <div class="sp-vlist-head">
        <div><p class="tc-k">${q ? "Search" : H(cur.s.topic.id === "spcore" ? "Essentials" : cur.s.topic.name.replace(/^Theme \d: /, ""))}</p><h3>${q ? `${words.length} match${words.length === 1 ? "" : "es"} for “${H(st.q)}”` : H(cur.s.name)}</h3></div>
        <div class="sp-seg" role="group" aria-label="Cover a side"><button type="button" data-sphide="" aria-pressed="${!hide}">Show both</button><button type="button" data-sphide="en" aria-pressed="${hide === "en"}">Cover English</button><button type="button" data-sphide="es" aria-pressed="${hide === "es"}">Cover Spanish</button></div>
      </div>
      ${words.length ? `<div class="sp-acts">
        <button type="button" class="primary" data-spvt="es">${ICO.type}Type the Spanish</button>
        <button type="button" class="chip" data-spvt="en">${ICO.type}Type the English</button>
        ${cur && !q ? `<button type="button" class="chip" data-spvd="cards">${ICO.cards}Flashcards</button><button type="button" class="chip" data-spvd="quiz">${ICO.quiz}Quiz</button>` : ""}
      </div>
      <div class="sp-words${hide ? " hide-" + hide : ""}">${words.map((w, i) => { const b = boxOfWord(w.key, w.es); const sh = st.shown.has(w.key + "|" + w.es); return `<div class="sp-word${sh ? " shown" : ""}" data-spw="${H(w.key + "|" + w.es)}" style="--i:${Math.min(i, 20)}"><span class="sp-es" lang="es">${H(w.es)}</span><span class="sp-en">${H(w.en)}</span>${q ? `<span class="sp-wsub">${H(w.sub)}</span>` : ""}<span class="sp-box" title="Mastery ${b} of 5">${[1, 2, 3, 4, 5].map(k => `<i class="${k <= b ? "on" : ""}"></i>`).join("")}</span></div>`; }).join("")}</div>` : `<p class="empty">No words match that.</p>`}
    </section>`;
    st.words = words;
  }
  function vocabClick(el, def, e) {
    const st = def.ui.spv, t = e.target;
    let b;
    if ((b = t.closest("[data-spv]"))) { st.sub = st.sub === b.dataset.spv ? null : b.dataset.spv; st.shown = new Set(); renderVocab(el, def); if (st.sub) el.querySelector("#sp-vlist")?.scrollIntoView({ block: "start", behavior: rm() ? "auto" : "smooth" }); return true; }
    if ((b = t.closest("[data-sphide]"))) { st.hide = b.dataset.sphide; st.shown = new Set(); renderVocab(el, def); return true; }
    if ((b = t.closest("[data-spw]"))) { if (!st.hide) return true; const k = b.dataset.spw; st.shown.has(k) ? st.shown.delete(k) : st.shown.add(k); b.classList.toggle("shown"); return true; }
    if ((b = t.closest("[data-spvd]"))) { studyDeck("sub:" + st.sub, b.dataset.spvd); return true; }
    if ((b = t.closest("[data-spvt]"))) {
      const dir = b.dataset.spvt, words = st.words || [];
      const title = st.q ? `Search: ${st.q}` : (vocabSubs().find(x => x.s.key === st.sub) || {}).s?.name || "Vocab";
      const host = el.querySelector("#sp-vlist");
      typeTest(host, title, pairItems(words, dir, null, null, true), () => renderVocab(el, def));
      return true;
    }
    return false;
  }

  /* ===================================================================
     TENSES
     =================================================================== */
  const PERSON_PICK = p => p === 2 ? ["él", "ella", "usted"][Math.floor(Math.random() * 3)] : p === 5 ? ["ellos", "ellas", "ustedes"][Math.floor(Math.random() * 3)] : SP_PERSONS[p].es;
  const PERSON_EN = { yo: "I", "tú": "you", "él": "he", ella: "she", usted: "you, formal", nosotros: "we", vosotros: "you all", ellos: "they", ellas: "they, f.", ustedes: "you all, formal" };
  const tenseName = id => (SP_TENSES.find(t => t.id === id) || {}).name || id;
  const GROUPS = [["all", "All verbs"], ["reg", "Regular"], ["stem", "Stem-changing"], ["irr", "Irregular"], ["refl", "Reflexive"]];
  function conjTable(verbs, tense) {
    return `<div class="sp-ctab" style="--n:${verbs.length}"><span class="sp-ctab-h"></span>${verbs.map(v => `<span class="sp-ctab-h" lang="es">${H(v)}</span>`).join("")}${SP_PERSONS.map((p, i) => `<span class="sp-ctab-p">${H(p.es.split(" / ")[0] === "él" ? "él / ella" : p.es.split(" / ")[0])}</span>${verbs.map(v => `<span lang="es">${H(spConj(v, tense)[i])}</span>`).join("")}`).join("")}</div>`;
  }
  function drillItems(tenses, group, n, onlyVerb) {
    /* Leave out forms nobody uses (estar in the continuous, haber as a main verb) */
    const SKIP = { haber: "*", ser: "cont", estar: "cont", poder: "cont", saber: "cont", ir: "cont" };
    const ok = (v, t) => !SKIP[v.v] || (SKIP[v.v] !== "*" && SKIP[v.v] !== t);
    const pool = onlyVerb ? SP_VERBS.filter(v => v.v === onlyVerb) : SP_VERBS.filter(v => (group === "all" || v.g === group) && v.v !== "haber");
    const items = [];
    let guard = 0;
    while (items.length < n && guard++ < 500) {
      const v = pool[Math.floor(Math.random() * pool.length)], t = tenses[Math.floor(Math.random() * tenses.length)], p = Math.floor(Math.random() * 6);
      if (!ok(v, t)) continue;
      const who = PERSON_PICK(p), form = spConj(v, t)[p];
      if (items.some(x => x.show === form && x.prompt === v.v)) continue;
      items.push({ prompt: v.v, kicker: `${tenseName(t)} · ${who}`, sub: `${v.en} · ${who} (${PERSON_EN[who]})`, show: form, answers: [form] });
    }
    return items;
  }
  function renderTenses(el, def) {
    if (el.classList.contains("sp-testing")) return;
    const st = def.ui.spt || (def.ui.spt = { tenses: new Set(["pres", "pret", "imp", "fut", "cond"]), group: "all", n: 10, open: new Set(), pi: null });
    const G = window.SP_TENSE_GUIDE;
    const frames = ["Past", "Present", "Future"];
    el.innerHTML = `<div class="sp-head glass">
        <div><p class="tc-k">Tenses</p><h2>Every tense you need, and a drill to make them automatic</h2><p>At Higher you need past, present and future in speaking and writing. Use two or three tenses in every answer, then add a subjunctive or si clause for top marks.</p></div>
      </div>
      <section class="sp-drill glass" id="sp-drill">
        <div class="sp-drill-head"><h3>${ICO.type}Conjugation drill</h3><p>Type the right form. Accents matter in the writing exam, so the drill tells you if you miss one.</p></div>
        <div class="sp-opt"><span>Tenses</span><div class="sp-chips">${SP_TENSES.map(t => `<button type="button" class="chip sm" data-sptt="${t.id}" aria-pressed="${st.tenses.has(t.id)}">${H(t.name)}</button>`).join("")}</div></div>
        <div class="sp-opt"><span>Verbs</span><div class="sp-chips">${GROUPS.map(([k, l]) => `<button type="button" class="chip sm" data-sptg="${k}" aria-pressed="${st.group === k}">${l}</button>`).join("")}</div></div>
        <div class="sp-opt"><span>Questions</span><div class="sp-chips">${[10, 20, 40].map(n => `<button type="button" class="chip sm" data-sptn="${n}" aria-pressed="${st.n === n}">${n}</button>`).join("")}</div></div>
        <div class="sp-drill-go"><button type="button" class="primary" data-spdrill${st.tenses.size ? "" : " disabled"}>${ICO.play}Start the drill</button><span>${st.tenses.size} tense${st.tenses.size === 1 ? "" : "s"} · ${GROUPS.find(g => g[0] === st.group)[1].toLowerCase()}</span></div>
      </section>
      <div class="sp-frames">${frames.map(f => `<section class="sp-frame"><h3 class="sp-frame-h">${f}</h3>${G.filter(g => g.frame === f).map(g => {
        const t = SP_TENSES.find(x => x.id === g.id), open = st.open.has(g.id);
        return `<div class="sp-tense${open ? " open" : ""}" id="sp-t-${g.id}">
          <button type="button" class="sp-tense-head" data-spto="${g.id}" aria-expanded="${open}"><span class="sp-lvl" data-l="${H(g.level)}">${H(g.level)}</span><b>${H(t.name)}</b><span class="sp-tense-en">${H(t.en)}</span>${ICO.chev}</button>
          ${open ? `<div class="sp-tense-body">
            <div class="sp-tcols">
              <div><h4>Use it for</h4><ul>${g.use.map(u => `<li>${H(u)}</li>`).join("")}</ul><h4>Signal words</h4><div class="sp-tags">${g.signals.map(s => `<span lang="es">${H(s)}</span>`).join("")}</div><h4>How to form it</h4><p>${H(g.how)}</p></div>
              <div><h4>Regular verbs</h4>${conjTable(g.model, g.id)}</div>
            </div>
            <h4>Key irregulars</h4>${conjTable(g.irr, g.id)}
            <h4>Examples</h4><div class="sp-exs">${g.ex.map(([es, en]) => `<div><b lang="es">${H(es)}</b><span>${H(en)}</span></div>`).join("")}</div>
            <h4>Watch out</h4><ul class="sp-watch">${g.watch.map(w => `<li>${H(w)}</li>`).join("")}</ul>
            <div class="sp-acts"><button type="button" class="primary" data-spdrill1="${g.id}">${ICO.type}Drill the ${H(t.name.toLowerCase())}</button></div>
          </div>` : ""}
        </div>`;
      }).join("")}</section>`).join("")}</div>
      <section class="sp-pi glass" id="sp-pi">${piHTML(st)}</section>`;
  }
  function piHTML(st) {
    const Q = window.SP_PRET_IMP;
    if (!st.pi) return `<div class="sp-drill-head"><h3>${ICO.quiz}Preterite or imperfect?</h3><p>The past-tense choice examiners love to test. ${Q.length} quick sentences, with the reason after each one.</p></div><div class="sp-acts"><button type="button" class="primary" data-sppi="start">${ICO.play}Start</button></div>`;
    const p = st.pi, it = p.items[p.i];
    if (!it) return `<div class="sp-drill-head"><h3>${ICO.quiz}Preterite or imperfect?</h3></div><div class="sp-score"><b>${Math.round(p.right / p.items.length * 100)}%</b><span>${p.right} of ${p.items.length} right</span></div><div class="sp-acts"><button type="button" class="primary" data-sppi="start">Go again</button><button type="button" class="chip quiet" data-sppi="close">Done</button></div>`;
    const opts = p.order[p.i];
    return `<div class="sp-drill-head"><h3>${ICO.quiz}Preterite or imperfect?</h3><p>${p.i + 1} of ${p.items.length}</p></div>
      <p class="sp-pi-s" lang="es">${H(it.s).replace("___", `<span class="sp-gap">${p.ans != null ? H(opts[p.ans]) : "…"}</span>`)}</p>
      <div class="sp-pi-opts">${opts.map((o, k) => `<button type="button" class="sp-pi-opt${p.ans != null ? (o === it.a ? " ok" : k === p.ans ? " bad" : " dim") : ""}" data-sppa="${k}"${p.ans != null ? " disabled" : ""} lang="es">${H(o)}</button>`).join("")}</div>
      ${p.ans != null ? `<p class="sp-pi-why ${opts[p.ans] === it.a ? "ok" : "bad"}"><b>${opts[p.ans] === it.a ? "Right." : "Not quite."}</b> ${H(it.why)}</p><div class="sp-acts"><button type="button" class="primary" data-sppi="next">Next</button></div>` : ""}`;
  }
  function tensesClick(el, def, e) {
    const st = def.ui.spt, t = e.target;
    let b;
    if ((b = t.closest("[data-sptt]"))) { const k = b.dataset.sptt; st.tenses.has(k) ? st.tenses.delete(k) : st.tenses.add(k); renderTenses(el, def); return true; }
    if ((b = t.closest("[data-sptg]"))) { st.group = b.dataset.sptg; renderTenses(el, def); return true; }
    if ((b = t.closest("[data-sptn]"))) { st.n = +b.dataset.sptn; renderTenses(el, def); return true; }
    if ((b = t.closest("[data-spto]"))) { const k = b.dataset.spto; st.open.has(k) ? st.open.delete(k) : st.open.add(k); renderTenses(el, def); if (st.open.has(k)) document.getElementById("sp-t-" + k)?.scrollIntoView({ block: "nearest", behavior: rm() ? "auto" : "smooth" }); return true; }
    if (t.closest("[data-spdrill]")) { typeTest(el.querySelector("#sp-drill"), "Conjugation drill", drillItems([...st.tenses], st.group, st.n), () => renderTenses(el, def)); return true; }
    if ((b = t.closest("[data-spdrill1]"))) { const k = b.dataset.spdrill1; typeTest(el.querySelector("#sp-drill"), tenseName(k) + " drill", drillItems([k], "all", 10), () => renderTenses(el, def)); return true; }
    if ((b = t.closest("[data-sppi]"))) {
      const k = b.dataset.sppi;
      if (k === "start") { const items = shuffleA(window.SP_PRET_IMP); st.pi = { items, i: 0, right: 0, ans: null, order: items.map(x => shuffleA([x.a, x.b])) }; }
      else if (k === "next") { st.pi.i++; st.pi.ans = null; }
      else st.pi = null;
      el.querySelector("#sp-pi").innerHTML = piHTML(st); return true;
    }
    if ((b = t.closest("[data-sppa]"))) { const p = st.pi; p.ans = +b.dataset.sppa; if (p.order[p.i][p.ans] === p.items[p.i].a) p.right++; el.querySelector("#sp-pi").innerHTML = piHTML(st); return true; }
    return false;
  }

  /* ===================================================================
     VERBS
     =================================================================== */
  const GLABEL = { reg: "Regular", stem: "Stem-changing", irr: "Irregular", refl: "Reflexive" };
  function renderVerbs(el, def) {
    if (el.classList.contains("sp-testing")) return;
    const st = def.ui.spvb || (def.ui.spvb = { q: "", g: "all", verb: null });
    if (st.verb) return renderVerb(el, def, st.verb);
    const q = fold(st.q.trim().toLowerCase());
    const list = SP_VERBS.filter(v => (st.g === "all" || v.g === st.g) && (!q || fold(v.v).includes(q) || v.en.toLowerCase().includes(q)));
    el.innerHTML = `<div class="sp-head glass"><div><p class="tc-k">Verbs</p><h2>${SP_VERBS.length} key verbs, fully conjugated</h2><p>Tap a verb to see every tense at once, then drill just that verb.</p></div></div>
      <div class="sp-toolbar"><label class="qx-search sp-search">${ICO.search}<input class="input" type="search" data-spvbq placeholder="Find a verb in Spanish or English" value="${H(st.q)}" autocomplete="off" aria-label="Find a verb"></label>
        <div class="sp-chips">${GROUPS.map(([k, l]) => `<button type="button" class="chip sm" data-spvbg="${k}" aria-pressed="${st.g === k}">${k === "all" ? "All" : l}</button>`).join("")}</div></div>
      <div class="sp-vbgrid">${list.map(v => `<button type="button" class="sp-vb" data-spverb="${H(v.v)}"><b lang="es">${H(v.v)}</b><span>${H(v.en)}</span><em data-g="${v.g}">${GLABEL[v.g]}</em></button>`).join("") || `<p class="empty">No verbs match that.</p>`}</div>`;
  }
  function renderVerb(el, def, inf) {
    const v = SP_VERBS.find(x => x.v === inf);
    el.innerHTML = `<div class="sp-vdetail">
      <button type="button" class="chip sm sp-back" data-spverb="">${ICO.back}All verbs</button>
      <div class="sp-head glass"><div><p class="tc-k">${GLABEL[v.g]} verb</p><h2 lang="es">${H(v.v)}</h2><p>${H(v.en)} · gerund <b lang="es">${H(spGerund(v))}</b> · past participle <b lang="es">${H(spParticiple(v))}</b></p></div>
        ${v.v === "haber" ? "" : `<div class="sp-head-act"><button type="button" class="primary" data-spverbdrill="${H(v.v)}">${ICO.type}Drill ${H(v.v)}</button></div>`}</div>
      <div id="sp-vdrill"></div>
      <div class="sp-vtables">${SP_TENSES.map(t => `<section class="sp-vtable"><h4>${H(t.name)}<span>${H(t.en)}</span></h4>${SP_PERSONS.map((p, i) => `<div><span>${H(p.es.split(" / ")[0] === "él" ? "él / ella" : p.es.split(" / ")[0])}</span><b lang="es">${H(spConj(v, t.id)[i])}</b></div>`).join("")}</section>`).join("")}</div>
    </div>`;
  }
  function verbsClick(el, def, e) {
    const st = def.ui.spvb, t = e.target;
    let b;
    if ((b = t.closest("[data-spvbg]"))) { st.g = b.dataset.spvbg; renderVerbs(el, def); return true; }
    if ((b = t.closest("[data-spverb]"))) { st.verb = b.dataset.spverb || null; renderVerbs(el, def); el.scrollIntoView({ block: "start", behavior: rm() ? "auto" : "smooth" }); return true; }
    if ((b = t.closest("[data-spverbdrill]"))) { const v = b.dataset.spverbdrill; typeTest(el.querySelector("#sp-vdrill"), v + ": every tense", drillItems(SP_TENSES.map(x => x.id), "all", 15, v), () => renderVerbs(el, def)); return true; }
    return false;
  }

  /* ===================================================================
     STRUCTURES
     =================================================================== */
  function renderStructures(el, def) {
    if (el.classList.contains("sp-testing")) return;
    const st = def.ui.sps || (def.ui.sps = { reveal: new Set(), p: null });
    const S = window.SP_STRUCTURES, cats = [...new Set(S.map(x => x.cat))];
    const n = S.filter(x => learned("sp:st:" + x.id)).length;
    el.innerHTML = `<div class="sp-head glass"><div><p class="tc-k">Complex structures</p><h2>${S.length} structures that lift an answer to the top band</h2><p>Learn a handful really well and use them in every piece of writing and speaking. Tick one off once you can produce it without looking.</p></div><div class="sp-head-stat"><b>${n}/${S.length}</b><span>learned</span></div></div>
      <section class="sp-practice glass" id="sp-sp">${structPractice(st)}</section>
      ${cats.map(c => `<section class="sp-cat"><h3>${H(c)}</h3><div class="sp-sgrid">${S.filter(x => x.cat === c).map(x => {
        const on = learned("sp:st:" + x.id), rv = st.reveal.has(x.id);
        return `<article class="sp-struct${on ? " is-learned" : ""}">
          <div class="sp-struct-top"><b lang="es">${H(x.es)}</b><button type="button" class="sp-tick" data-spst="${x.id}" aria-pressed="${on}" aria-label="${on ? "Learned. Tap to unmark" : "Mark as learned"}">${ICO.check}</button></div>
          <p class="sp-struct-en">${H(x.en)}</p>
          <div class="sp-ex"><b lang="es">${H(x.ex[0])}</b><span>${H(x.ex[1])}</span></div>
          <p class="sp-tip">${H(x.tip)}</p>
          <div class="sp-try"><span>Try it</span><p>${H(x.tr[0])}</p>${rv ? `<b lang="es">${H(x.tr[1])}</b>` : `<button type="button" class="chip sm" data-spsr="${x.id}">${ICO.eye}Show a model answer</button>`}</div>
        </article>`;
      }).join("")}</div></section>`).join("")}`;
  }
  function structPractice(st) {
    const S = window.SP_STRUCTURES;
    if (!st.p) return `<div class="sp-drill-head"><h3>${ICO.play}Translate with structures</h3><p>An English sentence appears: say or write it in Spanish using the structure, then check the model and be honest.</p></div><div class="sp-acts"><button type="button" class="primary" data-spsp="start">${ICO.play}Start (unlearned first)</button></div>`;
    const p = st.p, x = p.items[p.i];
    if (!x) return `<div class="sp-drill-head"><h3>${ICO.play}Translate with structures</h3></div><div class="sp-score"><b>${p.got}/${p.items.length}</b><span>produced without help</span></div><div class="sp-acts"><button type="button" class="primary" data-spsp="start">Another round</button><button type="button" class="chip quiet" data-spsp="close">Done</button></div>`;
    return `<div class="sp-drill-head"><h3>${ICO.play}Translate with structures</h3><p>${p.i + 1} of ${p.items.length} · use <b lang="es">${H(x.es)}</b></p></div>
      <p class="sp-big">${H(x.tr[0])}</p>
      ${p.shown ? `<p class="sp-model" lang="es">${H(x.tr[1])}</p><div class="sp-acts"><button type="button" class="chip" data-spsp="miss">${ICO.x}Not yet</button><button type="button" class="primary" data-spsp="got">${ICO.check}I got it</button></div>` : `<div class="sp-acts"><button type="button" class="primary" data-spsp="show">${ICO.eye}Show the model</button></div>`}`;
  }
  function structuresClick(el, def, e) {
    const st = def.ui.sps, t = e.target;
    let b;
    if ((b = t.closest("[data-spst]"))) { const id = "sp:st:" + b.dataset.spst; setLearned(id, !learned(id)); renderStructures(el, def); return true; }
    if ((b = t.closest("[data-spsr]"))) { st.reveal.add(b.dataset.spsr); renderStructures(el, def); return true; }
    if ((b = t.closest("[data-spsp]"))) {
      const k = b.dataset.spsp, S = window.SP_STRUCTURES;
      if (k === "start") { const a = shuffleA(S.filter(x => !learned("sp:st:" + x.id))), c = shuffleA(S.filter(x => learned("sp:st:" + x.id))); st.p = { items: [...a, ...c].slice(0, 8), i: 0, got: 0, shown: false }; }
      else if (k === "show") st.p.shown = true;
      else if (k === "got" || k === "miss") { const x = st.p.items[st.p.i]; if (k === "got") { st.p.got++; setLearned("sp:st:" + x.id, true); } st.p.i++; st.p.shown = false; }
      else st.p = null;
      if (k === "got" || k === "close" || (k === "start")) { renderStructures(el, def); return true; }
      el.querySelector("#sp-sp").innerHTML = structPractice(st); return true;
    }
    return false;
  }

  /* ===================================================================
     CONNECTIVES and PHRASES (same layout)
     =================================================================== */
  function renderBank(el, def, kind) {
    if (el.classList.contains("sp-testing")) return;
    const data = kind === "con" ? window.SP_CONNECTIVES : window.SP_PHRASES;
    const total = data.reduce((a, c) => a + c.items.length, 0);
    const head = kind === "con"
      ? `<h2>${total} connectives, grouped by the job they do</h2><p>Examiners reward linked, developed sentences. Aim for a different connective in every sentence, and use the “contrasting” and “results” ones to show off.</p>`
      : `<h2>${total} ready-made phrases for opinions, speaking and writing</h2><p>Learn these as chunks: they slot straight into any topic and make you sound fluent.</p>`;
    el.innerHTML = `<div class="sp-head glass"><div><p class="tc-k">${kind === "con" ? "Connectives" : "Phrases"}</p>${head}</div></div>
      <section class="sp-practice glass" data-r="bank-test"><div class="sp-drill-head"><h3>${ICO.type}Test yourself</h3><p>Type them from memory. Pick a group below or test the lot.</p></div>
        <div class="sp-acts"><button type="button" class="primary" data-spbt="all|es">${ICO.type}All: type the Spanish</button><button type="button" class="chip" data-spbt="all|en">${ICO.type}All: type the English</button>${kind === "con" ? `<button type="button" class="chip" data-spbd="cards">${ICO.cards}Flashcards</button>` : ""}</div></section>
      <div class="sp-bank">${data.map((c, ci) => `<section class="sp-bcat glass"><div class="sp-bcat-h"><h3>${H(c.cat)}</h3><button type="button" class="chip sm quiet" data-spbt="${ci}|es">${ICO.type}Test</button></div>
        <ul>${c.items.map(([es, en]) => `<li><b lang="es">${H(es)}</b><span>${H(en)}</span></li>`).join("")}</ul></section>`).join("")}</div>`;
    el._bank = data; el._kind = kind;
  }
  function bankClick(el, def, e) {
    const t = e.target, data = el._bank;
    let b;
    if ((b = t.closest("[data-spbt]"))) {
      const [which, dir] = b.dataset.spbt.split("|");
      const cats = which === "all" ? data : [data[+which]];
      const pairs = cats.flatMap(c => c.items.map(([es, en]) => ({ es, en, sub: c.cat })));
      const host = el.querySelector('[data-r="bank-test"]');
      typeTest(host, which === "all" ? (el._kind === "con" ? "All connectives" : "All phrases") : cats[0].cat, pairItems(pairs.length > 25 && which === "all" ? shuffleA(pairs).slice(0, 25) : pairs, dir), () => renderBank(el, def, el._kind));
      return true;
    }
    if ((b = t.closest("[data-spbd]"))) { const s = DEF().subs.find(x => x.topic.id === "spcore" && x.name === "Connectives"); if (s) studyDeck("sub:" + s.key, "cards"); return true; }
    return false;
  }

  /* ===================================================================
     SPEAKING
     =================================================================== */
  function renderSpeaking(el, def) {
    const st = def.ui.spk || (def.ui.spk = { th: "all", cur: null, en: false, model: false, open: new Set(), t: 0 });
    const Q = window.SP_SPEAKING, themes = ["all", ...new Set(Q.map(x => x.th))];
    const pool = Q.filter(x => st.th === "all" || x.th === st.th);
    const cur = st.cur != null ? Q[st.cur] : null;
    el.innerHTML = `<div class="sp-head glass"><div><p class="tc-k">Speaking</p><h2>Conversation practice with model answers</h2><p>For every answer aim for: an opinion and a reason, three time frames (past, present and future), and one complex structure. Speak out loud, ideally for 45 to 60 seconds.</p></div></div>
      <div class="sp-toolbar"><div class="sp-chips">${themes.map(t => `<button type="button" class="chip sm" data-spkth="${t}" aria-pressed="${st.th === t}">${t === "all" ? "All themes" : H(t)}</button>`).join("")}</div></div>
      <section class="sp-speak glass" id="sp-speak">
        ${cur ? `<div class="sp-speak-top"><span class="tc-k">${H(cur.th)} · ${H(cur.tp)}</span><span class="sp-timer" data-r="timer">${ICO.timer}<b>0:00</b></span></div>
          <p class="sp-big" lang="es">${H(cur.q)}</p>
          ${st.en ? `<p class="sp-speak-en">${H(cur.en)}</p>` : `<button type="button" class="chip sm quiet" data-spk="en">What does it mean?</button>`}
          ${st.model ? `<div class="sp-model-box"><p class="tc-k">Model answer</p><p lang="es">${H(cur.a)}</p><details><summary>In English</summary><p>${H(cur.aen)}</p></details></div>` : ""}
          <div class="sp-acts">${st.model ? "" : `<button type="button" class="chip" data-spk="model">${ICO.eye}Show the model answer</button>`}<button type="button" class="primary" data-spk="next">${ICO.play}Next question</button></div>`
        : `<div class="sp-drill-head"><h3>${ICO.play}Random question</h3><p>A question appears with a timer. Answer out loud, then compare with the model. ${pool.length} questions in this set.</p></div><div class="sp-acts"><button type="button" class="primary" data-spk="next">${ICO.play}Start</button></div>`}
      </section>
      <section class="sp-cat"><h3>All questions</h3><div class="sp-qlist">${pool.map(x => { const i = Q.indexOf(x), op = st.open.has(i); return `<div class="sp-q${op ? " open" : ""}"><button type="button" class="sp-q-head" data-spkq="${i}" aria-expanded="${op}"><span><b lang="es">${H(x.q)}</b><small>${H(x.en)} · ${H(x.tp)}</small></span>${ICO.chev}</button>${op ? `<div class="sp-q-body"><p lang="es">${H(x.a)}</p><p class="sp-q-en">${H(x.aen)}</p></div>` : ""}</div>`; }).join("")}</div></section>`;
    clearInterval(st.tick);
    if (cur) { const t0 = st.t || Date.now(); st.t = t0; const tick = () => { const b = el.querySelector('[data-r="timer"] b'); if (!b || !b.isConnected) { clearInterval(st.tick); return; } const s = Math.floor((Date.now() - t0) / 1000); b.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; b.parentElement.classList.toggle("warn", s >= 60); }; tick(); st.tick = setInterval(tick, 1000); }
  }
  function speakingClick(el, def, e) {
    const st = def.ui.spk, t = e.target;
    let b;
    if ((b = t.closest("[data-spkth]"))) { st.th = b.dataset.spkth; st.cur = null; renderSpeaking(el, def); return true; }
    if ((b = t.closest("[data-spkq]"))) { const i = +b.dataset.spkq; st.open.has(i) ? st.open.delete(i) : st.open.add(i); renderSpeaking(el, def); return true; }
    if ((b = t.closest("[data-spk]"))) {
      const k = b.dataset.spk, Q = window.SP_SPEAKING;
      if (k === "next") { const pool = Q.map((x, i) => i).filter(i => (st.th === "all" || Q[i].th === st.th) && i !== st.cur); st.cur = pool[Math.floor(Math.random() * pool.length)]; st.en = false; st.model = false; st.t = Date.now(); }
      else if (k === "en") st.en = true;
      else if (k === "model") st.model = true;
      renderSpeaking(el, def);
      if (k === "next") el.querySelector("#sp-speak")?.scrollIntoView({ block: "nearest", behavior: rm() ? "auto" : "smooth" });
      return true;
    }
    return false;
  }

  /* ---------- Wiring into the subject page ---------- */
  const PANES = {
    vocab: [renderVocab, vocabClick],
    tenses: [renderTenses, tensesClick],
    verbs: [renderVerbs, verbsClick],
    structures: [renderStructures, structuresClick],
    connectives: [(el, def) => renderBank(el, def, "con"), bankClick],
    phrases: [(el, def) => renderBank(el, def, "phr"), bankClick],
    speaking: [renderSpeaking, speakingClick]
  };
  window.orchardPanes = window.orchardPanes || {};
  window.orchardPanes.sp = {};
  Object.entries(PANES).forEach(([name, [render, click]]) => {
    window.orchardPanes.sp[name] = (el, def) => {
      el.classList.add("sp-pane");
      if (!el._spBound) {
        el._spBound = true;
        el.addEventListener("click", e => { if (!el.classList.contains("sp-testing") && click(el, def, e)) e.stopPropagation(); });
        el.addEventListener("input", e => {
          const d = DEF();
          if (e.target.matches("[data-spvq]")) { d.ui.spv.q = e.target.value; const pos = e.target.selectionStart; renderVocab(el, d); const i = el.querySelector("[data-spvq]"); i.focus(); try { i.setSelectionRange(pos, pos); } catch (er) {} }
          if (e.target.matches("[data-spvbq]")) { d.ui.spvb.q = e.target.value; const pos = e.target.selectionStart; renderVerbs(el, d); const i = el.querySelector("[data-spvbq]"); i.focus(); try { i.setSelectionRange(pos, pos); } catch (er) {} }
        });
      }
      render(el, def);
    };
  });
  /* Let other code (and tests) reach the engine and checker */
  window.orchardSpanish = { check, variants, vocabSubs, drillItems };
})();
