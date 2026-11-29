/* The Orchard: the fun side.
   - Games (#games): Match-up, Crossword, Conjugation sprint, Who said it?, Higher or lower
   - My Orchard (#orchard + a card on Home): a tree for each subject that grows as you study
   - Focus sounds: rain, waves or brown noise in the focus timer, made in the browser */
(function () {
  "use strict";
  const H = OrchardUtil.esc;
  const $ = id => document.getElementById(id);
  const say = m => { if (typeof toast === "function") toast(m); };
  const rnd = n => Math.floor(Math.random() * n);
  const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const Doc = window.orchardDoc || ((n, d) => ({ data: JSON.parse(JSON.stringify(d)), save() {}, on() {} }));
  const defs = () => (typeof SUBJECTS !== "undefined" ? SUBJECTS : []).filter(d => d.subs && d.subs.length);
  const colour = view => (typeof O_SUBJECT_COLOURS !== "undefined" && O_SUBJECT_COLOURS[view]) || "var(--acc)";
  const cards = () => { try { return typeof STUDY_READY !== "undefined" && STUDY_READY ? buildCards() : []; } catch (e) { return []; } };
  const plain = s => String(s || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
  const grow = (kind, n) => document.dispatchEvent(new CustomEvent("orchard-grow", { detail: { kind, n: n || 1 } }));
  const fold = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/\s+/g, " ").trim();

  const best = Doc("games", { best: {}, played: 0 });

  /* ================= Games ================= */
  const root = $("view-games");
  const G = { game: null, subject: "all", st: null };
  const GAMES = [
    { id: "match", name: "Match-up", blurb: "Pair each term with its meaning against the clock.", icon: '<path d="M4 6h6v5H4zM14 13h6v5h-6z"/><path d="M10 8.5h2.5a1.5 1.5 0 0 1 1.5 1.5v5.5"/>' },
    { id: "cross", name: "Crossword", blurb: "A fresh crossword made from your notes every time.", icon: '<path d="M4 4h5v5H4zM9 4h5v5H9zM9 9h5v5H9zM9 14h5v5H9zM14 9h5v5h-5z"/>' },
    { id: "conj", name: "Conjugation sprint", blurb: "60 seconds of Spanish verbs. How many can you get?", icon: '<path d="M12 4v4M12 8a6 6 0 1 0 6 6"/><path d="M12 14l3-3"/>' },
    { id: "who", name: "Who said it?", blurb: "A quote from your texts. Pick the speaker. Keep the streak going.", icon: '<path d="M5 6h14v9H10l-5 4z"/><path d="M9 10h6"/>' },
    { id: "hilo", name: "Higher or lower", blurb: "Which is bigger? Quick-fire number sense and physics.", icon: '<path d="M8 15l4-4 4 4M8 9l4-4 4 4"/>' },
  ];
  const ico = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
  function home() {
    return `<div class="page-head"><p class="eyebrow">Play</p><h1 class="page-title">Games</h1><p class="page-sub">Quick games built from your own subjects. Every right answer helps your orchard grow.</p></div>
      <div class="gm-grid">${GAMES.map(g => `<button type="button" class="gm-tile glass" data-game="${g.id}">${ico(g.icon)}<b>${g.name}</b><span>${g.blurb}</span>${best.data.best[g.id] ? `<em>Best: ${H(String(best.data.best[g.id]))}${g.id === "match" ? "s" : ""}</em>` : ""}</button>`).join("")}</div>`;
  }
  const subjectChips = (only) => `<div class="chips gm-subj">${[["all", "All subjects"], ...defs().filter(d => !only || only(d)).map(d => [d.id, d.title])].map(([k, l]) => `<button type="button" class="chip sm" data-gsub="${k}" aria-pressed="${G.subject === k}">${H(l)}</button>`).join("")}</div>`;
  const top = (title, extra) => `<div class="gm-top"><button type="button" class="chip sm" data-gback>All games</button><h2>${H(title)}</h2>${extra || ""}</div>`;
  const record = (id, v, lower) => { const b = best.data.best[id]; if (b === undefined || (lower ? v < b : v > b)) { best.data.best[id] = v; best.data.played++; best.save(); return true; } best.data.played++; best.save(); return false; };
  const pool = () => cards().filter(c => G.subject === "all" || c.defId === G.subject);

  /* ----- Match-up ----- */
  function matchNew() {
    // Clear term-and-meaning pairs only: no fill-in-the-gap cards
    const ok = t => t && !/…|\.\.\./.test(t) && !/^[“"]/.test(t);
    const cs = mix(pool().filter(c => ["reverse", "label", "point", "model"].includes(c.kind) && ok(plain(c.front)) && ok(plain(c.back)) && plain(c.back).length <= 80 && plain(c.front).length <= 60));
    const seen = new Set(), pick = [];
    for (const c of cs) { const a = plain(c.front), b = plain(c.back); if (seen.has(a) || seen.has(b)) continue; seen.add(a); seen.add(b); pick.push({ id: c.id, a, b }); if (pick.length === 6) break; }
    if (pick.length < 4) return null;
    return { pairs: pick, tiles: mix(pick.flatMap(p => [{ id: p.id, t: p.a, side: "a" }, { id: p.id, t: p.b, side: "b" }])), sel: null, done: new Set(), miss: 0, t0: Date.now(), bad: null };
  }
  function matchView() {
    const s = G.st;
    if (!s) return top("Match-up") + subjectChips() + '<p class="empty">Not enough cards for this subject yet. Try another.</p>';
    if (s.done.size === s.pairs.length) {
      const secs = Math.round((Date.now() - s.t0) / 1000) + s.miss * 3, nb = s.final === undefined ? record("match", secs, true) : false;
      if (s.final === undefined) { s.final = secs; s.nb = nb; grow("game", 3); }
      return top("Match-up") + `<section class="gm-end glass"><h3>${s.final} seconds</h3><p>${s.miss} wrong pair${s.miss === 1 ? "" : "s"} (+3s each).${s.nb ? " A new best!" : ""}</p><button type="button" class="primary" data-gnew>Play again</button></section>`;
    }
    return top("Match-up", `<span class="gm-clock" data-gclock>0s</span>`) + subjectChips() + `<div class="gm-match">${s.tiles.map((t, i) => `<button type="button" class="gm-card${s.done.has(t.id) ? " gone" : ""}${s.sel === i ? " sel" : ""}${s.bad && s.bad.includes(i) ? " bad" : ""} ${t.side}" data-mt="${i}"${s.done.has(t.id) ? " disabled" : ""}>${H(t.t)}</button>`).join("")}</div>`;
  }
  function matchTap(i) {
    const s = G.st, t = s.tiles[i];
    if (s.sel === null || s.sel === i) { s.sel = s.sel === i ? null : i; s.bad = null; render(); return; }
    const o = s.tiles[s.sel];
    if (o.id === t.id && o.side !== t.side) { s.done.add(t.id); s.sel = null; s.bad = null; }
    else { s.miss++; s.bad = [s.sel, i]; s.sel = null; }
    render();
  }

  /* ----- Crossword ----- */
  function crossWords() {
    const out = [], seen = new Set();
    pool().forEach(c => {
      const f = plain(c.front), b = plain(c.back);
      const one = w => /^[A-Za-zÁÉÍÓÚÑÜáéíóúñü]{3,12}$/.test(w);
      const cap = t => t.charAt(0).toUpperCase() + t.slice(1);
      const fair = (w, clue) => !fold(clue).includes(fold(w)) && !/…|\.\.\./.test(clue);
      if (one(b) && f.length <= 110 && fair(b, f)) out.push({ w: b, clue: cap(f) });
      else if (one(f) && b.length <= 120 && b.length >= 8 && fair(f, b)) out.push({ w: f, clue: cap(b) });
    });
    return mix(out).filter(x => { const k = fold(x.w); if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, 60);
  }
  function layout(list) {
    const N = 17, grid = Array.from({ length: N }, () => Array(N).fill("")), placed = [];
    const W = s => fold(s).toUpperCase().replace(/[^A-Z]/g, "");
    const fits = (w, r, c, dr, dc) => {
      if (r < 0 || c < 0 || r + dr * (w.length - 1) >= N || c + dc * (w.length - 1) >= N) return -1;
      const br = r - dr, bc = c - dc, ar = r + dr * w.length, ac = c + dc * w.length;
      if (br >= 0 && bc >= 0 && grid[br][bc]) return -1;
      if (ar < N && ac < N && grid[ar][ac]) return -1;
      let cross = 0;
      for (let i = 0; i < w.length; i++) {
        const rr = r + dr * i, cc = c + dc * i, g = grid[rr][cc];
        if (g) { if (g !== w[i]) return -1; cross++; continue; }
        const s1 = dr ? [rr, cc - 1] : [rr - 1, cc], s2 = dr ? [rr, cc + 1] : [rr + 1, cc];
        if ((s1[0] >= 0 && s1[1] >= 0 && grid[s1[0]][s1[1]]) || (s2[0] < N && s2[1] < N && grid[s2[0]][s2[1]])) return -1;
      }
      return cross;
    };
    const put = (x, w, r, c, dr, dc) => { for (let i = 0; i < w.length; i++) grid[r + dr * i][c + dc * i] = w[i]; placed.push({ ...x, ans: w, r, c, down: !!dr }); };
    const words = list.map(x => ({ ...x, W: W(x.w) })).filter(x => x.W.length >= 3).sort((a, b) => b.W.length - a.W.length);
    if (!words.length) return null;
    const f = words.shift(); put(f, f.W, Math.floor(N / 2), Math.floor((N - f.W.length) / 2), 0, 1);
    for (const x of words) {
      if (placed.length >= 10) break;
      let bestP = null;
      for (const p of placed) for (let i = 0; i < p.ans.length; i++) for (let j = 0; j < x.W.length; j++) {
        if (p.ans[i] !== x.W[j]) continue;
        const dr = p.down ? 0 : 1, dc = p.down ? 1 : 0;
        const r = (p.down ? p.r + i : p.r) - dr * j, c = (p.down ? p.c : p.c + i) - dc * j;
        const k = fits(x.W, r, c, dr, dc);
        if (k > 0 && (!bestP || k > bestP.k)) bestP = { r, c, dr, dc, k };
      }
      if (bestP) put(x, x.W, bestP.r, bestP.c, bestP.dr, bestP.dc);
    }
    if (placed.length < 4) return null;
    let r0 = N, r1 = 0, c0 = N, c1 = 0;
    placed.forEach(p => { const len = p.ans.length; r0 = Math.min(r0, p.r); c0 = Math.min(c0, p.c); r1 = Math.max(r1, p.r + (p.down ? len - 1 : 0)); c1 = Math.max(c1, p.c + (p.down ? 0 : len - 1)); });
    placed.forEach(p => { p.r -= r0; p.c -= c0; });
    // Number the starts, reading order
    const starts = [...new Set(placed.map(p => p.r * 100 + p.c))].sort((a, b) => a - b);
    placed.forEach(p => { p.n = starts.indexOf(p.r * 100 + p.c) + 1; });
    return { rows: r1 - r0 + 1, cols: c1 - c0 + 1, words: placed, fill: {}, checked: false };
  }
  function crossNew() { for (let t = 0; t < 6; t++) { const l = layout(crossWords()); if (l) return l; } return null; }
  function crossView() {
    const s = G.st;
    if (!s) return top("Crossword") + subjectChips() + '<p class="empty">Not enough one-word answers in this subject for a crossword. Try another, or All subjects.</p>';
    const cell = {};
    s.words.forEach(w => { for (let i = 0; i < w.ans.length; i++) { const r = w.r + (w.down ? i : 0), c = w.c + (w.down ? 0 : i); cell[r + "," + c] = cell[r + "," + c] || { ch: w.ans[i], n: 0 }; if (i === 0) cell[r + "," + c].n = w.n; } });
    const done = s.words.every(w => [...w.ans].every((ch, i) => (s.fill[(w.r + (w.down ? i : 0)) + "," + (w.c + (w.down ? 0 : i))] || "") === ch));
    if (done && !s.won) { s.won = true; record("cross", (best.data.best.cross || 0) + 1, false); grow("game", 4); setTimeout(() => say("Crossword finished. Brilliant."), 50); }
    let g = "";
    for (let r = 0; r < s.rows; r++) for (let c = 0; c < s.cols; c++) {
      const k = r + "," + c, x = cell[k];
      if (!x) { g += '<span class="cw-x"></span>'; continue; }
      const v = s.fill[k] || "", wrong = s.checked && v && v !== x.ch;
      g += `<label class="cw-c${wrong ? " bad" : ""}${s.checked && v === x.ch ? " ok" : ""}">${x.n ? `<i>${x.n}</i>` : ""}<input maxlength="1" data-cw="${k}" value="${H(v)}" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Square ${x.n || ""}"></label>`;
    }
    const clues = d => s.words.filter(w => w.down === d).sort((a, b) => a.n - b.n).map(w => `<li><b>${w.n}</b> ${H(w.clue)} <span>(${w.ans.length})</span></li>`).join("");
    return top("Crossword", `<span class="gm-acts"><button type="button" class="chip sm" data-cwcheck>Check</button><button type="button" class="chip sm" data-cwshow>Reveal</button><button type="button" class="chip sm" data-gnew>New</button></span>`) + subjectChips()
      + `<div class="cw-wrap"><div class="cw-grid" style="--cols:${s.cols}">${g}</div><div class="cw-clues"><div><p class="block-label">Across</p><ol>${clues(false)}</ol></div><div><p class="block-label">Down</p><ol>${clues(true)}</ol></div></div></div>`
      + (done ? '<section class="gm-end glass"><h3>Solved!</h3><button type="button" class="primary" data-gnew>Another crossword</button></section>' : "");
  }

  /* ----- Conjugation sprint ----- */
  const CONJ_T = ["pres", "pret", "imp", "fut", "cond", "near", "perf"];
  function conjQ() {
    const vs = window.SP_VERBS || [], ts = (window.SP_TENSES || []).filter(t => CONJ_T.includes(t.id));
    if (!vs.length || !ts.length || !window.spConj) return null;
    const v = vs[rnd(vs.length)], t = ts[rnd(ts.length)], p = rnd(6);
    if (p === 4 && Math.random() < .7) return conjQ(); // vosotros less often
    const forms = window.spConj(v.v, t.id);
    if (!forms || !forms[p]) return conjQ();
    return { v, t, p, ans: forms[p] };
  }
  function conjNew() { return { q: conjQ(), score: 0, wrong: [], end: 0, last: null, started: false }; }
  function conjView() {
    const s = G.st;
    if (!s.q) return top("Conjugation sprint") + '<p class="empty">The Spanish verbs haven’t loaded.</p>';
    if (s.end && Date.now() >= s.end) {
      if (!s.fin) { s.fin = true; s.nb = record("conj", s.score, false); grow("game", Math.ceil(s.score / 3)); }
      return top("Conjugation sprint") + `<section class="gm-end glass"><h3>${s.score} right</h3><p>${s.nb ? "A new best! " : ""}${s.wrong.length ? "Watch out for:" : "Not a single slip."}</p>
        ${s.wrong.length ? `<ul class="gm-wrong">${s.wrong.slice(-8).map(w => `<li>${H(w.q)} → <b lang="es">${H(w.a)}</b>${w.you ? ` <span>(you wrote ${H(w.you)})</span>` : ""}</li>`).join("")}</ul>` : ""}
        <button type="button" class="primary" data-gnew>Go again</button></section>`;
    }
    const P = window.SP_PERSONS || [];
    return top("Conjugation sprint", `<span class="gm-clock" data-gclock>${s.end ? Math.max(0, Math.ceil((s.end - Date.now()) / 1000)) : 60}s</span><span class="gm-score">${s.score}</span>`)
      + `<section class="gm-conj glass"><p class="eyebrow">${H(s.q.t.name)}</p><p class="gm-big" lang="es">${H(P[s.q.p] ? P[s.q.p].es : "")} · <b>${H(s.q.v.v)}</b></p><p class="muted">${H(s.q.v.en)}</p>
        <form data-conj><input class="input" lang="es" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${s.started ? "" : "Type to start the clock"}" aria-label="Your answer"><button type="submit" class="primary">Go</button></form>
        <div class="gm-acc">${"áéíóúñ".split("").map(ch => `<button type="button" class="chip sm" data-acc="${ch}">${ch}</button>`).join("")}</div>
        ${s.last ? `<p class="gm-last ${s.last.ok ? "ok" : "no"}">${s.last.ok ? (s.last.soft ? "Right, but mind the accent: " : "Right: ") : "It’s "}<b lang="es">${H(s.last.a)}</b></p>` : ""}</section>`;
  }
  function conjAnswer(val) {
    const s = G.st; if (!s.started) { s.started = true; s.end = Date.now() + 60000; }
    const a = s.q.ans, ok = val.trim().toLowerCase() === a.toLowerCase(), soft = !ok && fold(val) === fold(a);
    if (ok || soft) s.score++; else s.wrong.push({ q: `${(window.SP_PERSONS[s.q.p] || {}).es} ${s.q.v.v} (${s.q.t.name})`, a, you: val.trim() });
    s.last = { ok: ok || soft, soft, a };
    s.q = conjQ(); render();
  }

  /* ----- Who said it? ----- */
  function whoQ() {
    const qs = (typeof QUOTES !== "undefined" ? QUOTES : []).filter(q => q.who && (q.q || q.m) && !q.mine && (G.subject === "all" || (typeof SUBJECTS !== "undefined" && (SUBJECTS.find(d => d.subs.some(s => s.topic.id === q.t)) || {}).id === G.subject)));
    for (let t = 0; t < 30 && qs.length; t++) {
      const q = qs[rnd(qs.length)], same = [...new Set(qs.filter(x => x.t === q.t && x.who !== q.who).map(x => x.who))];
      if (same.length < 2) continue;
      return { q, options: mix([q.who, ...mix(same).slice(0, 3)]) };
    }
    return null;
  }
  function whoView() {
    const s = G.st;
    if (!s.q) return top("Who said it?") + subjectChips(d => (typeof QUOTES !== "undefined") && QUOTES.some(q => q.who && d.subs.some(x => x.topic.id === q.t))) + '<p class="empty">No quotes with speakers for this subject.</p>';
    const text = (typeof SUBJECTS !== "undefined" && SUBJECTS.flatMap(d => d.subs.map(x => x.topic)).find(t => t.id === s.q.q.t)) || { name: "" };
    return top("Who said it?", `<span class="gm-score">Streak ${s.streak}${best.data.best.who ? ` · best ${best.data.best.who}` : ""}</span>`) + subjectChips(d => (typeof QUOTES !== "undefined") && QUOTES.some(q => q.who && d.subs.some(x => x.topic.id === q.t)))
      + `<section class="gm-who glass"><p class="eyebrow">${H(text.name)}</p><blockquote>“${H(s.q.q.q || s.q.q.m)}”</blockquote>
        <div class="dr-opts-list">${s.q.options.map((o, i) => `<button type="button" class="dr-opt${s.ans !== undefined ? (o === s.q.q.who ? " right" : s.ans === i ? " wrong" : "") : ""}" data-who="${i}"${s.ans !== undefined ? " disabled" : ""}>${H(o)}</button>`).join("")}</div>
        ${s.ans !== undefined ? `<p class="gm-last">${H(s.q.q.where || "")}${s.q.q.shows ? ` · ${H(plain(s.q.q.shows))}` : ""}</p><div class="dr-next"><button type="button" class="primary" data-whonext>${s.over ? "Start a new streak" : "Next quote"}</button></div>` : ""}</section>`;
  }

  /* ----- Higher or lower ----- */
  const R = (a, b) => a + rnd(b - a + 1);
  const nice = x => +x.toPrecision(4);
  const HILO = [
    () => { const a = R(2, 9), b = R(2, 6); return [`${a}<sup>${b}</sup>`, a ** b, `${b}<sup>${a}</sup>`, b ** a]; },
    () => { const p = R(1, 9) * 5, n = R(4, 20) * 10, q = R(1, 9) * 5, m = R(4, 20) * 10; return [`${p}% of ${n}`, p * n / 100, `${q}% of ${m}`, q * m / 100]; },
    () => { const n = R(10, 120), k = Math.round(Math.sqrt(n)) + R(-1, 1); return [`√${n}`, Math.sqrt(n), String(k), k]; },
    () => { const a = R(1, 9), b = R(a + 1, 12), c = R(1, 9), d = R(c + 1, 12); return [`${a}/${b}`, a / b, `${c}/${d}`, c / d]; },
    () => { const x = R(1, 9) / 10, a = R(1, 4), b = R(a + 1, 9); return [String(x), x, `${a}/${b}`, a / b]; },
    () => { const a = R(2, 9) * 10 ** R(2, 5), b = R(1, 9) * 10 ** R(2, 5); return [`${(a / 10 ** Math.floor(Math.log10(a))).toFixed(0)} × 10<sup>${Math.floor(Math.log10(a))}</sup>`, a, `${(b / 10 ** Math.floor(Math.log10(b))).toFixed(0)} × 10<sup>${Math.floor(Math.log10(b))}</sup>`, b]; },
    () => { const m1 = R(1, 10), v1 = R(1, 10), m2 = R(1, 10), v2 = R(1, 10); return [`Kinetic energy of ${m1} kg at ${v1} m/s`, .5 * m1 * v1 * v1, `Kinetic energy of ${m2} kg at ${v2} m/s`, .5 * m2 * v2 * v2]; },
    () => { const v1 = R(2, 24), r1 = R(2, 12), v2 = R(2, 24), r2 = R(2, 12); return [`Current: ${v1} V across ${r1} Ω`, v1 / r1, `Current: ${v2} V across ${r2} Ω`, v2 / r2]; },
    () => { const m1 = R(1, 20), h1 = R(1, 20), m2 = R(1, 20), h2 = R(1, 20); return [`GPE of ${m1} kg lifted ${h1} m`, m1 * h1, `GPE of ${m2} kg lifted ${h2} m`, m2 * h2]; },
    () => { const f1 = R(5, 50) * 10, a1 = R(1, 10) / 10, f2 = R(5, 50) * 10, a2 = R(1, 10) / 10; return [`Pressure: ${f1} N on ${a1} m²`, f1 / a1, `Pressure: ${f2} N on ${a2} m²`, f2 / a2]; },
    () => { const m1 = R(2, 40) / 2, v1 = R(1, 10) / 10, m2 = R(2, 40) / 2, v2 = R(1, 10) / 10; return [`Density: ${m1} kg in ${v1} m³`, m1 / v1, `Density: ${m2} kg in ${v2} m³`, m2 / v2]; },
  ];
  function hiloQ() { for (let t = 0; t < 20; t++) { const [a, av, b, bv] = HILO[rnd(HILO.length)](); if (Math.abs(av - bv) > 1e-9 * Math.max(1, Math.abs(av))) return { a, av, b, bv }; } return null; }
  function hiloView() {
    const s = G.st, q = s.q;
    return top("Higher or lower", `<span class="gm-score">Score ${s.score}${best.data.best.hilo ? ` · best ${best.data.best.hilo}` : ""}</span>`)
      + `<section class="gm-hilo glass"><p class="muted">Which is bigger?</p><div class="hl-pair">
        <button type="button" class="hl-side${s.ans ? (q.av > q.bv ? " right" : s.ans === "a" ? " wrong" : "") : ""}" data-hl="a"${s.ans ? " disabled" : ""}><span>${q.a}</span>${s.ans ? `<b>${nice(q.av)}</b>` : ""}</button>
        <em>or</em>
        <button type="button" class="hl-side${s.ans ? (q.bv > q.av ? " right" : s.ans === "b" ? " wrong" : "") : ""}" data-hl="b"${s.ans ? " disabled" : ""}><span>${q.b}</span>${s.ans ? `<b>${nice(q.bv)}</b>` : ""}</button></div>
        ${s.ans ? `<div class="dr-next"><button type="button" class="primary" data-hlnext>${s.over ? "Play again" : "Next"}</button></div>` : ""}</section>`;
  }

  /* ----- driving the games ----- */
  const STARTERS = { match: matchNew, cross: crossNew, conj: conjNew, who: () => ({ q: whoQ(), streak: 0 }), hilo: () => ({ q: hiloQ(), score: 0 }) };
  const VIEWS = { match: matchView, cross: crossView, conj: conjView, who: whoView, hilo: hiloView };
  let clock = null;
  function render() {
    if (!root) return;
    root.innerHTML = G.game ? VIEWS[G.game]() : home();
    clearInterval(clock);
    if (G.game === "match" && G.st && G.st.done.size < G.st.pairs.length) clock = setInterval(() => { const c = root.querySelector("[data-gclock]"); if (c) c.textContent = Math.round((Date.now() - G.st.t0) / 1000) + "s"; }, 500);
    if (G.game === "conj" && G.st && G.st.end) clock = setInterval(() => { const left = Math.ceil((G.st.end - Date.now()) / 1000), c = root.querySelector("[data-gclock]"); if (left <= 0) { clearInterval(clock); render(); } else if (c) c.textContent = left + "s"; }, 250);
    const inp = root.querySelector("[data-conj] input"); if (inp) inp.focus({ preventScroll: true });
  }
  const open = id => { G.game = id; G.st = STARTERS[id](); render(); };
  if (root) {
    root.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.game) { if (["match", "cross", "who"].includes(b.dataset.game) && !cards().length && b.dataset.game !== "who") { say("Your notes are still loading."); return; } open(b.dataset.game); return; }
      if (b.dataset.gback !== undefined) { G.game = null; G.st = null; render(); return; }
      if (b.dataset.gsub) { G.subject = b.dataset.gsub; open(G.game); return; }
      if (b.dataset.gnew !== undefined) { open(G.game); return; }
      if (b.dataset.mt !== undefined) { matchTap(+b.dataset.mt); return; }
      if (b.dataset.cwcheck !== undefined) { G.st.checked = true; render(); return; }
      if (b.dataset.cwshow !== undefined) { G.st.words.forEach(w => { for (let i = 0; i < w.ans.length; i++) G.st.fill[(w.r + (w.down ? i : 0)) + "," + (w.c + (w.down ? 0 : i))] = w.ans[i]; }); G.st.won = true; render(); return; }
      if (b.dataset.acc) { const i = root.querySelector("[data-conj] input"); if (i) { const p = i.selectionStart ?? i.value.length; i.value = i.value.slice(0, p) + b.dataset.acc + i.value.slice(i.selectionEnd ?? p); i.focus(); i.setSelectionRange(p + 1, p + 1); } return; }
      if (b.dataset.who !== undefined) {
        const s = G.st, i = +b.dataset.who; s.ans = i;
        if (s.q.options[i] === s.q.q.who) { s.streak++; grow("game"); } else { s.over = true; record("who", s.streak, false); }
        render(); return;
      }
      if (b.dataset.whonext !== undefined) { const s = G.st; if (s.over) { s.streak = 0; s.over = false; } s.ans = undefined; s.q = whoQ(); render(); return; }
      if (b.dataset.hl) {
        const s = G.st, ok = b.dataset.hl === "a" ? s.q.av > s.q.bv : s.q.bv > s.q.av; s.ans = b.dataset.hl;
        if (ok) { s.score++; if (s.score % 3 === 0) grow("game"); } else { s.over = true; record("hilo", s.score, false); }
        render(); return;
      }
      if (b.dataset.hlnext !== undefined) { const s = G.st; if (s.over) { s.score = 0; s.over = false; } s.ans = null; s.q = hiloQ(); render(); }
    });
    root.addEventListener("submit", e => { const f = e.target.closest("[data-conj]"); if (!f) return; e.preventDefault(); const v = f.querySelector("input").value; if (!v.trim()) return; conjAnswer(v); });
    root.addEventListener("input", e => {
      const c = e.target.closest("[data-cw]"); if (!c) return;
      c.value = fold(c.value).toUpperCase().replace(/[^A-Z]/g, "").slice(-1);
      G.st.fill[c.dataset.cw] = c.value; G.st.checked = false;
      c.closest(".cw-c").classList.remove("bad", "ok");
      // Move along the word you're typing in
      if (c.value) {
        const [r, k] = c.dataset.cw.split(",").map(Number), dir = G.st.dir || "a";
        const next = root.querySelector(`[data-cw="${dir === "a" ? r + "," + (k + 1) : (r + 1) + "," + k}"]`) || root.querySelector(`[data-cw="${dir === "a" ? (r + 1) + "," + k : r + "," + (k + 1)}"]`);
        if (next) next.focus();
      }
      const done = G.st.words.every(w => [...w.ans].every((ch, i) => (G.st.fill[(w.r + (w.down ? i : 0)) + "," + (w.c + (w.down ? 0 : i))] || "") === ch));
      if (done) render();
    });
    root.addEventListener("focusin", e => {
      const c = e.target.closest("[data-cw]"); if (!c) return;
      const [r, k] = c.dataset.cw.split(",").map(Number);
      const across = root.querySelector(`[data-cw="${r},${k + 1}"]`) || root.querySelector(`[data-cw="${r},${k - 1}"]`);
      const down = root.querySelector(`[data-cw="${r + 1},${k}"]`) || root.querySelector(`[data-cw="${r - 1},${k}"]`);
      if (!across && down) G.st.dir = "d"; else if (across && !down) G.st.dir = "a";
    });
    root.addEventListener("keydown", e => {
      const c = e.target.closest("[data-cw]"); if (!c) return;
      const [r, k] = c.dataset.cw.split(",").map(Number), mv = { ArrowRight: [0, 1], ArrowLeft: [0, -1], ArrowDown: [1, 0], ArrowUp: [-1, 0] }[e.key];
      if (mv) { e.preventDefault(); G.st.dir = mv[0] ? "d" : "a"; const n = root.querySelector(`[data-cw="${r + mv[0]},${k + mv[1]}"]`); if (n) n.focus(); }
      if (e.key === "Backspace" && !c.value) { const p = root.querySelector(`[data-cw="${G.st.dir === "d" ? (r - 1) + "," + k : r + "," + (k - 1)}"]`); if (p) { e.preventDefault(); p.focus(); p.value = ""; G.st.fill[p.dataset.cw] = ""; } }
    });
    addEventListener("hashchange", () => { if (location.hash === "#games") render(); });
    if (location.hash === "#games") render();
  }

  /* ================= My Orchard ================= */
  const garden = Doc("orchard", { pts: {}, log: [] });
  document.addEventListener("orchard-grow", e => {
    const d = e.detail || {}, k = d.kind || "misc";
    garden.data.pts[k] = (garden.data.pts[k] || 0) + (d.n || 1);
    clearTimeout(garden._t); garden._t = setTimeout(() => garden.save(), 1500);
  });
  const STAGES = ["Seed", "Sprout", "Seedling", "Sapling", "Young tree", "Tree", "Blossoming", "Fruiting"];
  const AT = [0, 1, 4, 10, 20, 35, 55, 80];
  function treeStats() {
    const sessions = (typeof DATA !== "undefined" && DATA.sessions) || [];
    const ratings = (typeof syl !== "undefined" && syl.ratings) || {};
    return defs().map(def => {
      const mins = sessions.filter(s => s.subject === def.subject).reduce((a, s) => a + (+s.minutes || 0), 0);
      const g = def.subs.filter(s => ratings[s.key] === "green").length, a = def.subs.filter(s => ratings[s.key] === "amber").length;
      const pts = mins / 30 + g * 1.5 + a * .5;
      let stage = 0; AT.forEach((t, i) => { if (pts >= t) stage = i; });
      const next = AT[stage + 1];
      return { def, mins, g, a, pts, stage, toNext: next ? Math.max(0, next - pts) : 0, frac: next ? (pts - AT[stage]) / (next - AT[stage]) : 1, fruit: Math.min(14, g) };
    });
  }
  function streak() {
    const sessions = (typeof DATA !== "undefined" && DATA.sessions) || [];
    const days = new Set(sessions.map(s => s.date));
    const d = new Date(); let n = 0;
    const key = x => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
    if (!days.has(key(d))) d.setDate(d.getDate() - 1);
    while (days.has(key(d))) { n++; d.setDate(d.getDate() - 1); }
    const last = [...days].sort().pop();
    return { n, gap: last ? Math.round((new Date() - new Date(last)) / 864e5) : 99 };
  }
  /* A tree drawn from its stage. Leaf positions are seeded by subject so each tree keeps its shape. */
  function seeded(str) { let h = 2166136261; for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; }
  function treeSVG(t, small) {
    const r = seeded(t.def.id), c = colour(t.def.view), st = t.stage;
    const ground = `<ellipse cx="60" cy="132" rx="${small ? 36 : 44}" ry="7" fill="color-mix(in srgb, #5a8f3c 35%, var(--line))"/>`;
    if (st === 0) return `<svg viewBox="0 0 120 140" aria-hidden="true">${ground}<path d="M46 131c3-9 25-9 28 0z" fill="#7a5a3a"/><path d="M60 124v-5" stroke="#7fb24a" stroke-width="2" stroke-linecap="round"/><ellipse cx="57.5" cy="119" rx="3" ry="1.6" fill="#7fb24a" transform="rotate(-25 57.5 119)"/></svg>`;
    if (st === 1) return `<svg viewBox="0 0 120 140" aria-hidden="true">${ground}<path d="M60 131v-14" stroke="#6b8f3a" stroke-width="2.5" stroke-linecap="round"/><path d="M60 120c-7-1-10-6-10-10 6 0 10 4 10 10zM60 117c6-1 10-6 10-11-6 0-10 5-10 11z" fill="#7fb24a"/></svg>`;
    const h = [0, 0, 26, 42, 58, 70, 76, 80][st], w = [0, 0, 2.5, 4, 6, 8, 9, 10][st];
    const top = 131 - h, cr = [0, 0, 14, 22, 30, 36, 40, 42][st];
    let canopy = "";
    const blobs = 5 + st;
    for (let i = 0; i < blobs; i++) {
      const a = (i / blobs) * Math.PI * 2 + r() * .6, d = cr * (.35 + r() * .45);
      canopy += `<circle cx="${(60 + Math.cos(a) * d).toFixed(1)}" cy="${(top - cr * .35 + Math.sin(a) * d * .8).toFixed(1)}" r="${(cr * (.42 + r() * .25)).toFixed(1)}"/>`;
    }
    let extra = "";
    if (st >= 6) for (let i = 0; i < 9; i++) { const a = r() * Math.PI * 2, d = r() * cr * .9; extra += `<circle cx="${(60 + Math.cos(a) * d).toFixed(1)}" cy="${(top - cr * .35 + Math.sin(a) * d * .75).toFixed(1)}" r="2.2" fill="#fff" opacity=".85"/>`; }
    for (let i = 0; i < t.fruit && st >= 5; i++) { const a = r() * Math.PI * 2, d = (.3 + r() * .6) * cr; extra += `<circle cx="${(60 + Math.cos(a) * d).toFixed(1)}" cy="${(top - cr * .3 + Math.sin(a) * d * .75).toFixed(1)}" r="3.6" fill="${c}" stroke="rgba(0,0,0,.25)" stroke-width=".8"/>`; }
    const branches = st >= 4 ? `<path d="M60 ${top + h * .45} l-${cr * .5} -${cr * .45} M60 ${top + h * .3} l${cr * .45} -${cr * .5}" stroke="#7a5a3a" stroke-width="${w * .45}" stroke-linecap="round"/>` : "";
    return `<svg viewBox="0 0 120 140" aria-hidden="true">${ground}<path d="M60 131 L60 ${top}" stroke="#7a5a3a" stroke-width="${w}" stroke-linecap="round"/>${branches}<g fill="color-mix(in srgb, ${c} 30%, #4f9a45)" opacity=".95">${canopy}</g>${extra}</svg>`;
  }
  function sky(s) {
    const sunny = s.gap <= 1, cloudy = s.gap >= 3;
    return `<svg class="og-sky" viewBox="0 0 400 80" preserveAspectRatio="xMidYMin meet" aria-hidden="true">
      ${sunny ? `<circle cx="345" cy="34" r="${16 + Math.min(10, s.n)}" fill="#f5c451" opacity=".9"/>` : ""}
      ${cloudy ? '<g fill="var(--ink-faint)" opacity=".22"><circle cx="80" cy="34" r="9"/><circle cx="92" cy="29" r="12"/><circle cx="106" cy="34" r="9"/><rect x="80" y="34" width="26" height="9" rx="4"/><circle cx="270" cy="40" r="7"/><circle cx="280" cy="36" r="9"/><circle cx="291" cy="40" r="7"/><rect x="270" y="40" width="21" height="7" rx="3"/></g>' : ""}
    </svg>`;
  }
  const oRoot = $("view-orchard");
  function renderOrchard() {
    if (!oRoot) return;
    const ts = treeStats(), s = streak(), total = ts.reduce((a, t) => a + t.stage, 0), max = ts.length * (STAGES.length - 1);
    const fruit = ts.reduce((a, t) => a + t.fruit, 0), extra = Object.values(garden.data.pts).reduce((a, b) => a + b, 0);
    const nextUp = ts.filter(t => t.toNext > 0).sort((a, b) => a.toNext - b.toNext)[0];
    oRoot.innerHTML = `<div class="page-head"><p class="eyebrow">Play</p><h1 class="page-title">My Orchard</h1>
        <p class="page-sub">A tree for every subject. Study time makes them grow, and every topic you rate Confident becomes fruit. Keep a streak going and the sun comes out.</p></div>
      <section class="og-garden glass">${sky(s)}<div class="og-trees">${ts.map(t => `<button type="button" class="og-tree" data-ogo="${H(t.def.view)}" style="--c:${colour(t.def.view)}" aria-label="${H(t.def.title)}: ${STAGES[t.stage]}">${treeSVG(t)}<b>${H(t.def.title)}</b><span>${STAGES[t.stage]}</span><i class="og-bar"><i style="width:${Math.round(t.frac * 100)}%"></i></i></button>`).join("")}</div></section>
      <div class="og-stats">
        <div class="glass"><b>${s.n}</b><span>day streak${s.gap >= 3 ? " · your orchard misses you" : ""}</span></div>
        <div class="glass"><b>${fruit}</b><span>fruit (Confident topics)</span></div>
        <div class="glass"><b>${Math.round(total / Math.max(1, max) * 100)}%</b><span>of the orchard fully grown</span></div>
        <div class="glass"><b>${extra}</b><span>sunshine from drills, games and teaching</span></div>
      </div>
      <section class="og-how glass"><p class="block-label">How it grows</p><ul>
        <li><b>Study time</b>: every 30 minutes you log in a subject (the focus timer does it for you) grows its tree.</li>
        <li><b>Confident topics</b>: rate a topic green and it becomes a fruit; amber helps a little too.</li>
        <li><b>Your streak</b>: study on consecutive days and the sun shines. Three days off and clouds roll in.</li>
        ${nextUp ? `<li><b>Next to grow</b>: ${H(nextUp.def.title)} becomes a ${STAGES[nextUp.stage + 1].toLowerCase()} after about ${Math.max(5, Math.ceil(nextUp.toNext * 30 / 5) * 5)} more minutes or a couple more Confident topics.</li>` : ""}
      </ul></section>`;
  }
  /* Home card */
  function homeCard() {
    const home = $("view-home"); if (!home) return;
    let card = $("og-home");
    if (!card) {
      card = document.createElement("div"); card.className = "section og-home"; card.id = "og-home";
      const after = $("today"); if (after && after.nextSibling) after.parentNode.insertBefore(card, after.nextElementSibling); else home.appendChild(card);
    }
    const ts = treeStats(), s = streak();
    card.innerHTML = `<div class="section-head"><h2>My Orchard</h2><a href="#orchard">Visit</a></div>
      <a class="og-strip glass" href="#orchard" aria-label="Open My Orchard">${ts.map(t => `<span class="og-mini" title="${H(t.def.title)}: ${STAGES[t.stage]}">${treeSVG(t, true)}</span>`).join("")}
        <span class="og-cap">${s.n ? `${s.n} day streak` : "Study today to start a streak"} · ${ts.reduce((a, t) => a + t.fruit, 0)} fruit</span></a>`;
  }
  const refresh = () => { homeCard(); if (location.hash === "#orchard") renderOrchard(); };
  document.addEventListener("orchard-data", refresh);
  garden.on(refresh);
  if (oRoot) oRoot.addEventListener("click", e => { const b = e.target.closest("[data-ogo]"); if (b) location.hash = "#" + b.dataset.ogo; });
  addEventListener("hashchange", () => { if (location.hash === "#orchard") renderOrchard(); if (location.hash === "#home" || !location.hash) homeCard(); });
  setTimeout(refresh, 0);
  // Ratings load a little after the page; draw again once they have
  setTimeout(refresh, 2500);

  /* ================= Focus sounds ================= */
  const SOUNDS = [["off", "Off"], ["rain", "Rain"], ["waves", "Waves"], ["brown", "Brown noise"]];
  let snd = "off", vol = .5;
  try { const o = JSON.parse(localStorage.getItem("orchard-sounds") || "{}"); snd = o.s || "off"; vol = o.v ?? .5; } catch (e) {}
  let ctx = null, out = null, nodes = [], playing = null;
  function noise(kind) {
    const len = ctx.sampleRate * 4, buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch); let last = 0, b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        if (kind === "brown") { last = (last + .02 * w) / 1.02; d[i] = last * 3.5; }
        else { b0 = .99765 * b0 + w * .099; b1 = .963 * b1 + w * .2965; b2 = .57 * b2 + w * 1.0526; d[i] = (b0 + b1 + b2 + w * .1848) * .11; }
      }
    }
    const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; return s;
  }
  function stopSound() { nodes.forEach(n => { try { n.stop ? n.stop() : n.disconnect(); } catch (e) {} }); nodes = []; playing = null; }
  function playSound(kind) {
    if (kind === playing) return;
    stopSound();
    if (kind === "off") return;
    try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    if (ctx.state === "suspended") ctx.resume();
    out = out || ctx.createGain(); out.gain.value = vol * .6; out.connect(ctx.destination);
    if (kind === "brown") { const n = noise("brown"), lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 900; n.connect(lp).connect(out); n.start(); nodes.push(n, lp); }
    if (kind === "rain") {
      const n = noise("pink"), hp = ctx.createBiquadFilter(), lp = ctx.createBiquadFilter();
      hp.type = "highpass"; hp.frequency.value = 400; lp.type = "lowpass"; lp.frequency.value = 7000;
      n.connect(hp).connect(lp).connect(out); n.start(); nodes.push(n, hp, lp);
      const n2 = noise("brown"), g2 = ctx.createGain(); g2.gain.value = .35; n2.connect(g2).connect(out); n2.start(); nodes.push(n2, g2);
    }
    if (kind === "waves") {
      const n = noise("pink"), lp = ctx.createBiquadFilter(), g = ctx.createGain(), lfo = ctx.createOscillator(), depth = ctx.createGain();
      lp.type = "lowpass"; lp.frequency.value = 1200; g.gain.value = .55; lfo.frequency.value = .09; depth.gain.value = .45;
      lfo.connect(depth).connect(g.gain); n.connect(lp).connect(g).connect(out); n.start(); lfo.start(); nodes.push(n, lp, g, lfo, depth);
    }
    playing = kind;
  }
  const ftSheet = $("focus");
  if (ftSheet) {
    const box = document.createElement("div");
    box.className = "pref-group ft-sounds";
    const draw = () => { box.innerHTML = `<h3>Sounds</h3><div class="chips">${SOUNDS.map(([k, l]) => `<button type="button" class="chip" data-snd="${k}" aria-pressed="${snd === k}">${l}</button>`).join("")}</div>
      ${snd !== "off" ? `<label class="ft-vol"><span>Volume</span><input type="range" min="0" max="1" step="0.05" value="${vol}" data-vol aria-label="Sound volume"></label>` : ""}
      <p class="pref-hint">Plays while you focus and goes quiet on breaks. Made on your device, so it works offline.</p>`; };
    draw();
    const blocks = $("ft-blocks"); if (blocks) blocks.after(box); else ftSheet.querySelector(".sheet").appendChild(box);
    const keep = () => { try { localStorage.setItem("orchard-sounds", JSON.stringify({ s: snd, v: vol })); } catch (e) {} };
    box.addEventListener("click", e => { const b = e.target.closest("[data-snd]"); if (!b) return; snd = b.dataset.snd; keep(); draw(); sync(true); });
    box.addEventListener("input", e => { if (e.target.matches("[data-vol]")) { vol = +e.target.value; if (out) out.gain.value = vol * .6; keep(); } });
    // Follow the timer: on during focus, off on breaks and when it stops
    const running = () => typeof ft !== "undefined" && ft.phase === "focus" && !ft.paused;
    let previewTill = 0;
    function sync(preview) {
      if (preview) previewTill = Date.now() + 4000;
      const want = snd !== "off" && (running() || Date.now() < previewTill);
      if (want) playSound(snd); else stopSound();
    }
    setInterval(() => sync(false), 1000);
  }
})();
