/* The Orchard: the fun side.
   - Games (#games): each opens full screen with a start screen, the game, and a results screen.
     Match-up, Crossword, Conjugation sprint, Who said it?, Higher or lower, and Krillion (rare-answer
     trivia, games/krillion.html in a frame that takes on the chosen theme). Every game pays cash.
   - My Empire (#orchard + a card on Home): revision makes money. Spend it on property, cars,
     an armoury, bling, boats and jets. Businesses pay out every day you study.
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
  const cards = () => { try { return typeof STUDY_READY !== "undefined" && STUDY_READY ? buildCards() : []; } catch (e) { return []; } };
  const plain = s => String(s || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
  const fold = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
  const pay = n => { if (n > 0) document.dispatchEvent(new CustomEvent("orchard-grow", { detail: { kind: "cash", n: Math.round(n) } })); };
  const money = n => { n = Math.round(n); const a = Math.abs(n); return (n < 0 ? "-$" : "$") + (a >= 1e6 ? (a / 1e6).toFixed(a >= 1e8 ? 0 : a >= 1e7 ? 1 : 2).replace(/\.?0+$/, "") + "M" : a >= 1e4 ? Math.round(a / 1e3) + "K" : a.toLocaleString("en-GB")); };
  const full = n => "$" + Math.round(n).toLocaleString("en-GB");
  const dayKey = x => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;

  const best = Doc("games", { best: {}, played: 0 });

  /* ================= Games ================= */
  const root = $("view-games");
  const ok = t => t && !/…|\.\.\./.test(t) && !/^[“"]/.test(t);
  /* Term and meaning pairs, from one subject */
  function pairsFor(defId) {
    const seen = new Set(), out = [];
    cards().filter(c => c.defId === defId && ["reverse", "label", "point", "model"].includes(c.kind)).forEach(c => {
      const a = plain(c.front), b = plain(c.back);
      if (!ok(a) || !ok(b) || a.length > 55 || b.length > 85 || b.length < 2 || seen.has(a) || seen.has(b)) return;
      seen.add(a); seen.add(b); out.push({ id: c.id, a, b, topic: c.topicId, ctx: c.ctx });
    });
    return out;
  }
  const quoteSubjects = () => defs().filter(d => typeof QUOTES !== "undefined" && QUOTES.filter(q => q.who && !q.mine && d.subs.some(s => s.topic.id === q.t)).length >= 8);

  /* Higher or lower: real numbers from the GCSE, compared only within the same kind of thing */
  const HL = [
    ["Density", "kg/m³", [["Air", 1.2], ["Cork", 240], ["Ice", 920], ["Water", 1000], ["Aluminium", 2700], ["Iron", 7900], ["Lead", 11300], ["Mercury", 13600], ["Gold", 19300]]],
    ["Speed", "m/s", [["Walking", 1.5], ["Running", 3], ["Cycling", 6], ["Car in town", 13], ["Sound in air", 330], ["Sound in water", 1500], ["Passenger jet", 250], ["Fast train", 50], ["Light", 3e8]]],
    ["Size", "m", [["An atom", 1e-10], ["A nucleus", 1e-14], ["A virus", 1e-7], ["A bacterium", 1e-6], ["An animal cell", 2e-5], ["A red blood cell", 8e-6], ["Wavelength of visible light", 5e-7], ["Mount Everest", 8849], ["Earth’s radius", 6.4e6], ["Earth to the Sun", 1.5e11]]],
    ["Temperature", "°C", [["Absolute zero", -273], ["Oxygen boils", -183], ["Water freezes", 0], ["Room temperature", 20], ["Body temperature", 37], ["Ethanol boils", 78], ["Water boils", 100], ["Salt (NaCl) melts", 801], ["Iron melts", 1538], ["Surface of the Sun", 5500]]],
    ["Atomic number", "", [["Hydrogen", 1], ["Helium", 2], ["Carbon", 6], ["Nitrogen", 7], ["Oxygen", 8], ["Sodium", 11], ["Magnesium", 12], ["Chlorine", 17], ["Potassium", 19], ["Calcium", 20], ["Iron", 26], ["Copper", 29], ["Silver", 47], ["Iodine", 53], ["Gold", 79], ["Lead", 82], ["Uranium", 92]]],
    ["Relative formula mass (Mr)", "", [["CH₄", 16], ["NH₃", 17], ["H₂O", 18], ["O₂", 32], ["HCl", 36.5], ["CO₂", 44], ["NaCl", 58.5], ["H₂SO₄", 98], ["CaCO₃", 100], ["Glucose, C₆H₁₂O₆", 180]]],
    ["pH", "", [["Battery acid", 0.5], ["Stomach acid", 2], ["Vinegar", 3], ["Pure water", 7], ["Blood", 7.4], ["Sea water", 8], ["Baking soda solution", 9], ["Bleach", 12.5], ["Oven cleaner", 13.5]]],
    ["Share of the air", "%", [["Nitrogen", 78], ["Oxygen", 21], ["Argon", 0.9], ["Carbon dioxide", 0.04]]],
    ["Specific heat capacity", "J/kg °C", [["Lead", 130], ["Copper", 385], ["Iron", 450], ["Aluminium", 900], ["Ice", 2100], ["Water", 4200]]],
    ["Frequency", "Hz", [["Lowest sound humans hear", 20], ["UK mains electricity", 50], ["Middle C", 262], ["Highest sound humans hear", 20000], ["A bat’s call", 50000], ["Ultrasound scan", 2e6]]],
    ["How many", "", [["Heart chambers", 4], ["Chromosomes in a human gamete", 23], ["Teeth in an adult", 32], ["Chromosomes in a human body cell", 46], ["Resting heart rate (beats a minute)", 70], ["Bones in an adult", 206], ["Elements in the periodic table", 118]]],
  ];
  const sci = (v, u) => { const a = Math.abs(v); const s = a !== 0 && (a >= 1e5 || a < 1e-2) ? `${+(v / 10 ** Math.floor(Math.log10(a))).toFixed(1)} × 10<sup>${Math.floor(Math.log10(a))}</sup>` : v.toLocaleString("en-GB"); return s + (u ? " " + u : ""); };

  const GAMES = [
    { id: "match", name: "Match-up", blurb: "Three rounds. Match each term to its meaning as fast as you can.", pays: "Faster = more cash",
      icon: '<path d="M4 6h6v5H4zM14 13h6v5h-6z"/><path d="M10 8.5h2.5a1.5 1.5 0 0 1 1.5 1.5v5.5"/>', how: "Tap a term on the left, then its meaning on the right. A wrong pair adds 5 seconds. Three rounds, each from one topic." },
    { id: "cross", name: "Crossword", blurb: "A new crossword from one subject’s key terms every time.", pays: "$1,500 a word",
      icon: '<path d="M4 4h5v5H4zM9 4h5v5H9zM9 9h5v5H9zM9 14h5v5H9zM14 9h5v5h-5z"/>', how: "Tap a clue or a square and type. Check shows mistakes. Words you reveal don’t pay." },
    { id: "conj", name: "Conjugation sprint", blurb: "60 seconds of Spanish verbs. Type the right form.", pays: "$400 a verb",
      icon: '<path d="M12 4v4M12 8a6 6 0 1 0 6 6"/><path d="M12 14l3-3"/>', how: "You get a person, a verb and a tense. Type the form and press Enter. Missing accents count, but you’ll be told." },
    { id: "who", name: "Who said it?", blurb: "A quote from your texts. Name the speaker. Three lives.", pays: "$600 a quote",
      icon: '<path d="M5 6h14v9H10l-5 4z"/><path d="M9 10h6"/>', how: "Pick who says each quote. Three wrong answers and it’s over." },
    { id: "hilo", name: "Higher or lower", blurb: "Real science numbers. Is the next one higher or lower?", pays: "$500 a call",
      icon: '<path d="M8 15l4-4 4 4M8 9l4-4 4 4"/>', how: "You see one thing and its value. Is the next thing higher or lower? Each round sticks to one kind of number, like densities or pH. Three lives." },
    { id: "krillion", name: "Krillion", blurb: "Name the answer nobody else would. The rarer it is, the deeper you dive.", pays: "$50 a point", frame: true,
      icon: '<path d="M3 8c3-2 6 2 9 0s6 2 9 0M3 13c3-2 6 2 9 0s6 2 9 0"/><path d="M12 17v4M10 19l2 2 2-2"/>' },
  ];
  const bestText = (id, b) => id === "krillion" ? `${Number(b).toLocaleString("en-GB")} m` : `${b}${id === "match" ? "s" : ""}`;
  const ico = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
  function hub() {
    return `<div class="page-head"><p class="eyebrow">Play</p><h1 class="page-title">Games</h1><p class="page-sub">Quick games built from your own subjects. They open full screen, and every one pays cash into <a href="#orchard">your empire</a>.</p></div>
      <div class="gm-grid">${GAMES.map(g => `<button type="button" class="gm-tile glass" data-game="${g.id}">${ico(g.icon)}<b>${g.name}</b><span>${g.blurb}</span><em>${g.pays}${best.data.best[g.id] !== undefined ? ` · best ${H(bestText(g.id, best.data.best[g.id]))}` : ""}</em></button>`).join("")}</div>`;
  }

  /* ----- the full-screen stage ----- */
  let ov = null, G = null, clock = null;
  function openStage(id) {
    const g = GAMES.find(x => x.id === id); if (!g) return;
    G = { id, g, phase: g.frame ? "frame" : "setup", subject: G && G.subject, tenses: (G && G.tenses) || ["pres", "pret"], earned: 0 };
    if (!ov) {
      ov = document.createElement("div");
      ov.className = "gm-full"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true");
      document.body.appendChild(ov);
      ov.addEventListener("click", onClick); ov.addEventListener("submit", onSubmit); ov.addEventListener("input", onInput);
      ov.addEventListener("keydown", onKey); ov.addEventListener("focusin", onFocus);
    }
    ov.hidden = false; document.documentElement.classList.add("gm-open");
    try { if (ov.requestFullscreen && !document.fullscreenElement && matchMedia("(pointer: fine)").matches) ov.requestFullscreen().catch(() => {}); } catch (e) {}
    draw();
  }
  function closeStage() {
    clearInterval(clock); G = null;
    if (ov) { ov.hidden = true; ov.innerHTML = ""; }
    document.documentElement.classList.remove("gm-open");
    try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) {}
    if (root && location.hash === "#games") root.innerHTML = hub();
  }
  const hudHTML = () => {
    if (G && G.phase === "frame") return G.earned ? `<span class="gm-earn">+${full(G.earned)}</span>` : "";
    if (!G || G.phase !== "play") return "";
    const s = G.st, bits = [];
    if (s.lives !== undefined) bits.push(`<span class="gm-lives" aria-label="${s.lives} lives">${"♥".repeat(s.lives)}<i>${"♥".repeat(Math.max(0, 3 - s.lives))}</i></span>`);
    if (s.score !== undefined) bits.push(`<span class="gm-pts">${s.score}</span>`);
    if (G.id === "match") bits.push(`<span class="gm-clock" data-gclock>${Math.round((Date.now() - s.t0) / 1000 + s.pen)}s</span>`);
    if (G.id === "conj") bits.push(`<span class="gm-clock" data-gclock>${s.end ? Math.max(0, Math.ceil((s.end - Date.now()) / 1000)) : 60}s</span>`);
    return bits.join("");
  };
  function draw() {
    if (!ov || !G) return;
    const body = G.phase === "frame" ? frameHTML() : G.phase === "setup" ? setupHTML() : G.phase === "over" ? resultHTML() : VIEW[G.id]();
    ov.innerHTML = `<header class="gm-bar"><button type="button" class="chip sm" data-gexit>✕ Exit</button><h2>${H(G.g.name)}</h2><div class="gm-hud">${hudHTML()}</div></header><main class="gm-body gm-${G.id}">${body}</main>`;
    clearInterval(clock);
    if (G.phase === "play" && (G.id === "match" || G.id === "conj")) clock = setInterval(() => {
      const c = ov.querySelector("[data-gclock]"); if (!c || !G) return;
      if (G.id === "match") c.textContent = Math.round((Date.now() - G.st.t0) / 1000 + G.st.pen) + "s";
      else if (G.st.end) { const left = Math.ceil((G.st.end - Date.now()) / 1000); if (left <= 0) finish(G.st.score, G.st.score * 400, conjExtra(G.st)); else c.textContent = left + "s"; }
    }, 250);
    const f = ov.querySelector("[data-autofocus]"); if (f) f.focus({ preventScroll: true });
    const fr = ov.querySelector(".gm-frame");
    if (fr) fr.addEventListener("load", () => { themeFrame(fr.contentDocument); try { fr.contentWindow.focus(); } catch (e) {} });
  }

  /* ----- Krillion: its own page in a frame, dressed in the chosen theme ----- */
  // A hidden real card, primary button and chip, so the frame can copy exactly how this theme draws them
  const PROBE = '<div class="gm-probe" aria-hidden="true"><div class="glass"></div><button type="button" class="primary" tabindex="-1">.</button><button type="button" class="chip" tabindex="-1">.</button></div>';
  const frameHTML = () => `<iframe class="gm-frame" src="${H((root && root.dataset.src) || "games/krillion.html")}" title="${H(G.g.name)}" allow="clipboard-write"></iframe>${PROBE}`;
  const TOKENS = [["--bg", "--bg"], ["--ink", "--text"], ["--ink-soft", "--muted2"], ["--ink-faint", "--muted"], ["--acc", "--accent"], ["--acc2", "--accent2"],
    ["--grad", "--grad"], ["--acc-ink", "--acc-ink"], ["--glass", "--glass"], ["--glass-edge", "--brd"], ["--body", "--font"], ["--display", "--display"], ["--o-r-lg", "--radius"]];
  function themeFrame(doc) {
    if (!doc || !doc.documentElement) return;
    const h = doc.documentElement, me = document.documentElement, cs = getComputedStyle(document.body);
    const set = (k, v) => { v = String(v || "").trim(); if (v) h.style.setProperty(k, v); else h.style.removeProperty(k); };
    TOKENS.forEach(([from, to]) => set(to, cs.getPropertyValue(from)));
    set("--mesh", cs.getPropertyValue("--mesh") || cs.getPropertyValue("--bg"));
    set("--glass2", "color-mix(in srgb, var(--text) 7%, transparent)");
    h.style.colorScheme = getComputedStyle(me).colorScheme || "";
    h.dataset.kind = me.dataset.kind || "";
    h.classList.toggle("reduce-motion", me.classList.contains("reduce-motion"));
    h.style.fontSize = me.style.fontSize || "";
    const box = ov && ov.querySelector(".gm-probe");
    if (box) {
      const look = (el, pre) => {
        if (!el) return;
        const s = getComputedStyle(el), side = k => `${s["border" + k + "Width"]} ${s["border" + k + "Style"]} ${s["border" + k + "Color"]}`;
        set(pre + "-bg", s.backgroundColor); set(pre + "-img", s.backgroundImage); set(pre + "-shadow", s.boxShadow); set(pre + "-ink", s.color);
        set(pre + "-border", side("Top"));
        set(pre + "-bt", side("Top")); set(pre + "-br", side("Right")); set(pre + "-bb", side("Bottom")); set(pre + "-bl", side("Left"));
        set(pre + "-radius", parseFloat(s.borderTopLeftRadius) ? s.borderTopLeftRadius : "");
      };
      look(box.querySelector(".glass"), "--o-card"); look(box.querySelector(".primary"), "--o-pri"); look(box.querySelector(".chip"), "--o-chip");
      set("--o-card-radius", cs.getPropertyValue("--o-r-lg"));
    }
    // The theme's fonts
    document.querySelectorAll('link[rel="stylesheet"][href^="https://fonts.googleapis.com"]').forEach(l => {
      if (doc.head && !doc.head.querySelector(`link[href="${CSS.escape(l.href)}"]`)) { const c = doc.createElement("link"); c.rel = "stylesheet"; c.href = l.href; doc.head.appendChild(c); }
    });
  }
  // The frame calls this from its <head>, so it never shows in the wrong colours first
  window.orchardThemeFrame = themeFrame;
  // A finished dive pays into the empire
  addEventListener("message", e => {
    const d = e.data, fr = ov && ov.querySelector(".gm-frame");
    if (e.origin !== location.origin || !d || d.krillion !== "finish" || !G || G.id !== "krillion" || !fr || e.source !== fr.contentWindow) return;
    const score = Math.max(0, Math.min(700, Math.round(+d.score || 0))), metres = score * 10, cash = score * 50;
    if (best.data.best.krillion === undefined || metres > best.data.best.krillion) best.data.best.krillion = metres;
    best.data.played = (best.data.played || 0) + 1; best.save();
    pay(cash); G.earned += cash;
    const hud = ov.querySelector(".gm-hud"); if (hud) hud.innerHTML = hudHTML();
  });
  function setupHTML() {
    const g = G.g;
    let opts = "";
    if (g.id === "match" || g.id === "cross") {
      const list = defs().filter(d => (g.id === "match" ? pairsFor(d.id).length >= 12 : crossWords(d.id).length >= 6));
      if (!G.subject || !list.some(d => d.id === G.subject)) G.subject = list[0] && list[0].id;
      opts = list.length ? `<p class="block-label">Subject</p><div class="chips">${list.map(d => `<button type="button" class="chip" data-gsub="${d.id}" aria-pressed="${G.subject === d.id}">${H(d.title)}</button>`).join("")}</div>` : '<p class="empty">Your notes are still loading. Try again in a moment.</p>';
    }
    if (g.id === "who") {
      const list = quoteSubjects();
      if (!G.subject || !list.some(d => d.id === G.subject)) G.subject = list[0] && list[0].id;
      opts = list.length > 1 ? `<p class="block-label">Subject</p><div class="chips">${list.map(d => `<button type="button" class="chip" data-gsub="${d.id}" aria-pressed="${G.subject === d.id}">${H(d.title)}</button>`).join("")}</div>` : "";
    }
    if (g.id === "conj") {
      const T = (window.SP_TENSES || []).filter(t => ["pres", "pret", "imp", "fut", "cond", "perf", "near"].includes(t.id));
      opts = `<p class="block-label">Tenses</p><div class="chips">${T.map(t => `<button type="button" class="chip" data-gten="${t.id}" aria-pressed="${G.tenses.includes(t.id)}">${H(t.name)}</button>`).join("")}</div>`;
    }
    const b = best.data.best[g.id];
    return `<section class="gm-setup">${ico(g.icon)}<h3>${H(g.name)}</h3><p class="gm-how">${H(g.how)}</p>${opts}
      <p class="gm-meta">${H(g.pays)}${b !== undefined ? ` · your best: ${H(String(b))}${g.id === "match" ? " seconds" : ""}` : ""}</p>
      <button type="button" class="primary gm-go" data-gstart data-autofocus>Start</button></section>`;
  }
  function start() {
    const st = START[G.id]();
    if (!st) { say("Not enough material for that yet. Try another subject."); return; }
    G.st = st; G.phase = "play"; draw();
  }
  /* Ends a game: best score, cash, results */
  function finish(score, cash, extra) {
    if (!G || G.phase === "over") return;
    clearInterval(clock);
    const lower = G.id === "match", b = best.data.best[G.id];
    const nb = score !== null && (b === undefined || (lower ? score < b : score > b));
    if (nb) best.data.best[G.id] = score;
    best.data.played = (best.data.played || 0) + 1; best.save();
    pay(cash);
    G.res = { score, cash: Math.round(cash), nb, extra: extra || "" };
    G.phase = "over"; draw();
  }
  function resultHTML() {
    const r = G.res;
    return `<section class="gm-setup gm-result"><p class="eyebrow">${r.nb ? "New best" : "Game over"}</p>
      <h3>${G.id === "match" ? `${r.score} seconds` : `${r.score} ${G.id === "cross" ? "words" : "points"}`}</h3>
      <p class="gm-cash">+${full(r.cash)}<span>paid into your empire</span></p>${r.extra}
      <div class="gm-btns"><button type="button" class="primary" data-gagain data-autofocus>Play again</button><button type="button" class="chip" data-gsetup>Change options</button><a class="chip" href="#orchard" data-gexit>Spend it</a></div></section>`;
  }

  /* ----- Match-up: three rounds, each from one topic ----- */
  function matchRound(s) {
    const all = pairsFor(G.subject), by = {};
    all.forEach(p => (by[p.topic] = by[p.topic] || []).push(p));
    const topics = mix(Object.values(by).filter(l => l.length >= 5 && !s.used.includes(l[0].topic)));
    const list = topics[0] || mix(all.filter(p => !s.done.has(p.id)));
    const pick = mix(list).slice(0, 6);
    if (topics[0]) s.used.push(topics[0][0].topic);
    s.round++; s.pairs = pick; s.left = mix(pick); s.right = mix(pick); s.sel = null; s.got = new Set(); s.bad = null;
    s.title = topics[0] ? topics[0][0].ctx : "Mixed";
  }
  function matchView() {
    const s = G.st;
    return `<p class="gm-round">Round ${s.round} of 3 · ${H(s.title || "")}</p><div class="mt-cols">
      <div>${s.left.map(p => `<button type="button" class="mt-card a${s.got.has(p.id) ? " gone" : ""}${s.sel === p.id ? " sel" : ""}${s.bad && s.bad[0] === p.id ? " bad" : ""}" data-ma="${p.id}"${s.got.has(p.id) ? " disabled" : ""}>${H(p.a)}</button>`).join("")}</div>
      <div>${s.right.map(p => `<button type="button" class="mt-card b${s.got.has(p.id) ? " gone" : ""}${s.bad && s.bad[1] === p.id ? " bad" : ""}" data-mb="${p.id}"${s.got.has(p.id) ? " disabled" : ""}>${H(p.b)}</button>`).join("")}</div></div>
      <p class="gm-tip">Pick a term on the left, then its meaning.</p>`;
  }
  function matchPick(side, id) {
    const s = G.st;
    if (side === "a") { s.sel = s.sel === id ? null : id; s.bad = null; draw(); return; }
    if (!s.sel) { say("Pick a term on the left first."); return; }
    if (s.sel === id) { s.got.add(id); s.done.add(id); s.sel = null; s.bad = null; }
    else { s.pen += 5; s.bad = [s.sel, id]; s.miss++; s.sel = null; }
    if (s.got.size === s.pairs.length) {
      if (s.round >= 3) { const secs = Math.round((Date.now() - s.t0) / 1000 + s.pen); finish(secs, Math.max(3000, 24000 - secs * 150), `<p class="gm-sub">${s.miss} wrong pair${s.miss === 1 ? "" : "s"} (+5s each)</p>`); return; }
      matchRound(s);
    }
    draw();
  }

  /* ----- Crossword ----- */
  function crossWords(defId) {
    const out = [], seen = new Set();
    const one = w => /^[A-Za-zÁÉÍÓÚÑÜáéíóúñü]{3,12}$/.test(w);
    const fair = (w, clue) => clue.split(" ").length >= 3 && !fold(clue).includes(fold(w)) && ok(clue);
    cards().filter(c => c.defId === defId).forEach(c => {
      const f = plain(c.front), b = plain(c.back);
      if (one(f) && b.length <= 120 && fair(f, b)) out.push({ w: f, clue: b });
      else if (one(b) && f.length <= 110 && fair(b, f)) out.push({ w: b, clue: f });
    });
    return mix(out).filter(x => { const k = fold(x.w); if (seen.has(k)) return false; seen.add(k); return true; });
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
      if (placed.length >= 9) break;
      let bp = null;
      for (const p of placed) for (let i = 0; i < p.ans.length; i++) for (let j = 0; j < x.W.length; j++) {
        if (p.ans[i] !== x.W[j]) continue;
        const dr = p.down ? 0 : 1, dc = p.down ? 1 : 0;
        const r = (p.down ? p.r + i : p.r) - dr * j, c = (p.down ? p.c : p.c + i) - dc * j;
        const k = fits(x.W, r, c, dr, dc);
        if (k > 0 && (!bp || k > bp.k)) bp = { r, c, dr, dc, k };
      }
      if (bp) put(x, x.W, bp.r, bp.c, bp.dr, bp.dc);
    }
    if (placed.length < 5) return null;
    let r0 = N, r1 = 0, c0 = N, c1 = 0;
    placed.forEach(p => { const len = p.ans.length; r0 = Math.min(r0, p.r); c0 = Math.min(c0, p.c); r1 = Math.max(r1, p.r + (p.down ? len - 1 : 0)); c1 = Math.max(c1, p.c + (p.down ? 0 : len - 1)); });
    placed.forEach(p => { p.r -= r0; p.c -= c0; });
    const starts = [...new Set(placed.map(p => p.r * 100 + p.c))].sort((a, b) => a - b);
    placed.forEach(p => { p.n = starts.indexOf(p.r * 100 + p.c) + 1; });
    return { rows: r1 - r0 + 1, cols: c1 - c0 + 1, words: placed, fill: {}, checked: false, shown: new Set(), dir: "a" };
  }
  const cellsOf = w => [...w.ans].map((ch, i) => (w.r + (w.down ? i : 0)) + "," + (w.c + (w.down ? 0 : i)));
  const solved = (s, w) => cellsOf(w).every((k, i) => s.fill[k] === w.ans[i]);
  function crossView() {
    const s = G.st, cell = {};
    s.words.forEach(w => cellsOf(w).forEach((k, i) => { cell[k] = cell[k] || { ch: w.ans[i], n: 0 }; if (i === 0) cell[k].n = w.n; }));
    let g = "";
    for (let r = 0; r < s.rows; r++) for (let c = 0; c < s.cols; c++) {
      const k = r + "," + c, x = cell[k];
      if (!x) { g += '<span class="cw-x"></span>'; continue; }
      const v = s.fill[k] || "", wrong = s.checked && v && v !== x.ch;
      g += `<label class="cw-c${wrong ? " bad" : ""}${s.checked && v === x.ch ? " ok" : ""}">${x.n ? `<i>${x.n}</i>` : ""}<input maxlength="1" data-cw="${k}" value="${H(v)}" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Square ${x.n || ""}"></label>`;
    }
    const clues = d => s.words.filter(w => w.down === d).sort((a, b) => a.n - b.n).map(w => `<li class="${solved(s, w) ? "done" : ""}"><button type="button" data-clue="${w.n}${d ? "d" : "a"}"><b>${w.n}</b> ${H(w.clue)} <span>(${w.ans.length})</span></button></li>`).join("");
    const n = s.words.filter(w => solved(s, w)).length;
    return `<div class="cw-top"><span>${n} of ${s.words.length} solved</span><span class="gm-acts"><button type="button" class="chip sm" data-cwcheck>Check</button><button type="button" class="chip sm" data-cwshow>Reveal a word</button><button type="button" class="chip sm" data-cwdone>Finish</button></span></div>
      <div class="cw-wrap"><div class="cw-grid" style="--cols:${s.cols}">${g}</div><div class="cw-clues"><div><p class="block-label">Across</p><ol>${clues(false)}</ol></div><div><p class="block-label">Down</p><ol>${clues(true)}</ol></div></div></div>`;
  }
  function crossFinish() {
    const s = G.st, got = s.words.filter(w => solved(s, w) && !s.shown.has(w.n + (w.down ? "d" : "a"))).length;
    finish(got, got * 1500, `<p class="gm-sub">${s.words.length} words in the grid${s.shown.size ? `, ${s.shown.size} revealed` : ""}</p>`);
  }

  /* ----- Conjugation sprint ----- */
  function conjQ() {
    const vs = window.SP_VERBS || [], ts = (window.SP_TENSES || []).filter(t => G.tenses.includes(t.id));
    if (!vs.length || !ts.length || !window.spConj) return null;
    for (let k = 0; k < 20; k++) {
      const v = vs[rnd(vs.length)], t = ts[rnd(ts.length)], p = rnd(6);
      if (p === 4 && Math.random() < .7) continue; // vosotros less often
      const forms = window.spConj(v.v, t.id);
      if (forms && forms[p]) return { v, t, p, ans: forms[p] };
    }
    return null;
  }
  function conjView() {
    const s = G.st, P = window.SP_PERSONS || [];
    return `<section class="cj-card"><p class="eyebrow">${H(s.q.t.name)}</p><p class="gm-big" lang="es">${H(P[s.q.p] ? P[s.q.p].es : "")} · <b>${H(s.q.v.v)}</b></p><p class="muted">${H(s.q.v.en)}</p>
      <form data-conj><input class="input" lang="es" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${s.end ? "" : "Type to start the clock"}" aria-label="Your answer" data-autofocus><button type="submit" class="primary">Go</button></form>
      <div class="gm-acc">${"áéíóúñ".split("").map(ch => `<button type="button" class="chip sm" data-acc="${ch}">${ch}</button>`).join("")}</div>
      ${s.last ? `<p class="gm-last ${s.last.ok ? "ok" : "no"}">${s.last.ok ? (s.last.soft ? "Right, but mind the accent: " : "Right: ") : "It’s "}<b lang="es">${H(s.last.a)}</b></p>` : ""}</section>`;
  }
  function conjAnswer(val) {
    const s = G.st; if (!s.end) s.end = Date.now() + 60000;
    const a = s.q.ans, good = val.trim().toLowerCase() === a.toLowerCase(), soft = !good && fold(val) === fold(a);
    if (good || soft) s.score++; else s.wrong.push({ q: `${(window.SP_PERSONS[s.q.p] || {}).es} · ${s.q.v.v} · ${s.q.t.name}`, a, you: val.trim() });
    s.last = { ok: good || soft, soft, a }; s.q = conjQ(); draw();
  }
  const conjExtra = s => s.wrong.length ? `<ul class="gm-wrong">${s.wrong.slice(-6).map(w => `<li>${H(w.q)} → <b lang="es">${H(w.a)}</b>${w.you ? ` <span>(you wrote ${H(w.you)})</span>` : ""}</li>`).join("")}</ul>` : "";

  /* ----- Who said it? ----- */
  function whoQ(s) {
    const qs = (typeof QUOTES !== "undefined" ? QUOTES : []).filter(q => q.who && (q.q || q.m) && !q.mine && !s.seen.has(q.id) && defs().find(d => d.id === G.subject)?.subs.some(x => x.topic.id === q.t));
    for (let t = 0; t < 40 && qs.length; t++) {
      const q = qs[rnd(qs.length)], same = [...new Set(QUOTES.filter(x => x.t === q.t && x.who && x.who !== q.who).map(x => x.who))];
      if (same.length < 2) continue;
      s.seen.add(q.id);
      return { q, text: (defs().flatMap(d => d.subs.map(x => x.topic)).find(x => x.id === q.t) || { name: "" }).name, options: mix([q.who, ...mix(same).slice(0, 3)]) };
    }
    return null;
  }
  function whoView() {
    const s = G.st, q = s.q;
    return `<section class="wh-card"><p class="eyebrow">${H(q.text)}</p><blockquote>“${H(q.q.q || q.q.m)}”</blockquote>
      <div class="dr-opts-list">${q.options.map((o, i) => `<button type="button" class="dr-opt${s.ans !== undefined ? (o === q.q.who ? " right" : s.ans === i ? " wrong" : "") : ""}" data-who="${i}"${s.ans !== undefined ? " disabled" : ""}>${H(o)}</button>`).join("")}</div>
      ${s.ans !== undefined ? `<p class="gm-last">${H(q.q.where || "")}${q.q.shows ? ` · ${H(plain(q.q.shows))}` : ""}</p><div class="dr-next"><button type="button" class="primary" data-whonext data-autofocus>${s.lives ? "Next quote" : "See your score"}</button></div>` : ""}</section>`;
  }

  /* ----- Higher or lower ----- */
  function hlRound(s) {
    const cats = HL.filter(c => c[0] !== (s.cat && s.cat[0]));
    s.cat = cats[rnd(cats.length)]; s.deck = mix(s.cat[2]); s.cur = s.deck.pop(); s.next = s.deck.pop(); s.ans = null;
  }
  function hlView() {
    const s = G.st, [name, unit] = s.cat, up = s.next[1] > s.cur[1], same = s.next[1] === s.cur[1];
    return `<p class="gm-round">${H(name)}${unit ? ` (${H(unit)})` : ""}</p>
      <div class="hl-pair">
        <div class="hl-side known"><span>${H(s.cur[0])}</span><b>${sci(s.cur[1], unit)}</b></div>
        <div class="hl-mid">${s.ans ? `<p class="hl-verdict ${s.ans.ok ? "ok" : "no"}">${s.ans.ok ? "Yes!" : "No"}</p>` : `<button type="button" class="primary hl-btn" data-hl="up" data-autofocus>▲ Higher</button><button type="button" class="primary hl-btn" data-hl="down">▼ Lower</button>`}</div>
        <div class="hl-side${s.ans ? (s.ans.ok ? " right" : " wrong") : " hidden"}"><span>${H(s.next[0])}</span><b>${s.ans ? sci(s.next[1], unit) : "?"}</b></div>
      </div>
      ${s.ans ? `<div class="dr-next"><button type="button" class="primary" data-hlnext data-autofocus>${s.lives ? (s.deck.length ? "Next" : "New round") : "See your score"}</button></div>` : `<p class="gm-tip">Is ${H(s.next[0].toLowerCase())} ${same ? "" : ""}higher or lower than ${H(s.cur[0].toLowerCase())}?</p>`}`;
  }

  const START = {
    match: () => { if (!G.subject) return null; const s = { round: 0, used: [], done: new Set(), t0: Date.now(), pen: 0, miss: 0 }; matchRound(s); return s.pairs.length >= 4 ? s : null; },
    cross: () => { for (let t = 0; t < 8; t++) { const l = layout(crossWords(G.subject).slice(0, 40)); if (l) return l; } return null; },
    conj: () => { const s = { score: 0, wrong: [], end: 0, last: null, q: null }; s.q = conjQ(); return s.q ? s : null; },
    who: () => { if (!G.subject) return null; const s = { score: 0, lives: 3, seen: new Set() }; s.q = whoQ(s); return s.q ? s : null; },
    hilo: () => { const s = { score: 0, lives: 3 }; hlRound(s); return s; },
  };
  const VIEW = { match: matchView, cross: crossView, conj: conjView, who: whoView, hilo: hlView };

  /* ----- input ----- */
  function onClick(e) {
    const b = e.target.closest("button, a"); if (!b || !G) return;
    if (b.dataset.gexit !== undefined) { closeStage(); return; }
    if (b.dataset.gsub) { G.subject = b.dataset.gsub; draw(); return; }
    if (b.dataset.gten) { const t = b.dataset.gten; G.tenses = G.tenses.includes(t) ? G.tenses.filter(x => x !== t) : [...G.tenses, t]; if (!G.tenses.length) G.tenses = [t]; draw(); return; }
    if (b.dataset.gstart !== undefined || b.dataset.gagain !== undefined) { start(); return; }
    if (b.dataset.gsetup !== undefined) { G.phase = "setup"; draw(); return; }
    const s = G.st;
    if (b.dataset.ma) { matchPick("a", b.dataset.ma); return; }
    if (b.dataset.mb) { matchPick("b", b.dataset.mb); return; }
    if (b.dataset.cwcheck !== undefined) { s.checked = true; draw(); return; }
    if (b.dataset.cwshow !== undefined) {
      const w = s.words.find(x => !solved(s, x)); if (!w) return;
      cellsOf(w).forEach((k, i) => { s.fill[k] = w.ans[i]; }); s.shown.add(w.n + (w.down ? "d" : "a"));
      if (s.words.every(x => solved(s, x))) crossFinish(); else draw(); return;
    }
    if (b.dataset.cwdone !== undefined) { crossFinish(); return; }
    if (b.dataset.clue) { const n = +b.dataset.clue.slice(0, -1), d = b.dataset.clue.endsWith("d"), w = s.words.find(x => x.n === n && x.down === d); if (w) { s.dir = d ? "d" : "a"; const k = cellsOf(w).find(k => !s.fill[k]) || cellsOf(w)[0]; ov.querySelector(`[data-cw="${k}"]`)?.focus(); } return; }
    if (b.dataset.acc) { const i = ov.querySelector("[data-conj] input"); if (i) { const p = i.selectionStart ?? i.value.length; i.value = i.value.slice(0, p) + b.dataset.acc + i.value.slice(i.selectionEnd ?? p); i.focus(); i.setSelectionRange(p + 1, p + 1); } return; }
    if (b.dataset.who !== undefined && s.ans === undefined) {
      const i = +b.dataset.who; s.ans = i;
      if (s.q.options[i] === s.q.q.who) s.score++; else s.lives--;
      draw(); return;
    }
    if (b.dataset.whonext !== undefined) {
      if (!s.lives) { finish(s.score, s.score * 600); return; }
      s.ans = undefined; s.q = whoQ(s);
      if (!s.q) { finish(s.score, s.score * 600, '<p class="gm-sub">You got through every quote.</p>'); return; }
      draw(); return;
    }
    if (b.dataset.hl && !s.ans) {
      const up = s.next[1] >= s.cur[1], down = s.next[1] <= s.cur[1], good = b.dataset.hl === "up" ? up : down;
      s.ans = { ok: good }; if (good) s.score++; else s.lives--;
      draw(); return;
    }
    if (b.dataset.hlnext !== undefined) {
      if (!s.lives) { finish(s.score, s.score * 500); return; }
      if (s.deck.length) { s.cur = s.next; s.next = s.deck.pop(); s.ans = null; } else hlRound(s);
      draw();
    }
  }
  function onSubmit(e) { const f = e.target.closest("[data-conj]"); if (!f) return; e.preventDefault(); const v = f.querySelector("input").value; if (v.trim()) conjAnswer(v); }
  function onInput(e) {
    const c = e.target.closest("[data-cw]"); if (!c || !G) return;
    const s = G.st;
    c.value = fold(c.value).toUpperCase().replace(/[^A-Z]/g, "").slice(-1);
    s.fill[c.dataset.cw] = c.value; s.checked = false;
    c.closest(".cw-c").classList.remove("bad", "ok");
    if (c.value) {
      const [r, k] = c.dataset.cw.split(",").map(Number);
      const next = ov.querySelector(`[data-cw="${s.dir === "a" ? r + "," + (k + 1) : (r + 1) + "," + k}"]`);
      if (next) next.focus();
    }
    if (s.words.every(w => solved(s, w))) crossFinish();
    else { const t = ov.querySelector(".cw-top span"); if (t) t.textContent = `${s.words.filter(w => solved(s, w)).length} of ${s.words.length} solved`; ov.querySelectorAll(".cw-clues li").forEach(li => { const [n, d] = [parseInt(li.querySelector("button").dataset.clue), li.querySelector("button").dataset.clue.endsWith("d")]; const w = s.words.find(x => x.n === n && x.down === d); li.classList.toggle("done", !!w && solved(s, w)); }); }
  }
  function onFocus(e) {
    const c = e.target.closest("[data-cw]"); if (!c || !G) return;
    const [r, k] = c.dataset.cw.split(",").map(Number);
    const across = ov.querySelector(`[data-cw="${r},${k + 1}"]`) || ov.querySelector(`[data-cw="${r},${k - 1}"]`);
    const down = ov.querySelector(`[data-cw="${r + 1},${k}"]`) || ov.querySelector(`[data-cw="${r - 1},${k}"]`);
    if (!across && down) G.st.dir = "d"; else if (across && !down) G.st.dir = "a";
  }
  function onKey(e) {
    if (e.key === "Escape") { e.preventDefault(); closeStage(); return; }
    const c = e.target.closest("[data-cw]"); if (!c) return;
    const [r, k] = c.dataset.cw.split(",").map(Number), mv = { ArrowRight: [0, 1], ArrowLeft: [0, -1], ArrowDown: [1, 0], ArrowUp: [-1, 0] }[e.key];
    if (mv) { e.preventDefault(); G.st.dir = mv[0] ? "d" : "a"; ov.querySelector(`[data-cw="${r + mv[0]},${k + mv[1]}"]`)?.focus(); }
    if (e.key === "Backspace" && !c.value) { const p = ov.querySelector(`[data-cw="${G.st.dir === "d" ? (r - 1) + "," + k : r + "," + (k - 1)}"]`); if (p) { e.preventDefault(); p.focus(); p.value = ""; G.st.fill[p.dataset.cw] = ""; } }
  }
  if (root) {
    root.addEventListener("click", e => { const b = e.target.closest("[data-game]"); if (!b) return; if (!cards().length && !["hilo", "conj", "krillion"].includes(b.dataset.game)) { say("Your notes are still loading. Try again in a moment."); return; } openStage(b.dataset.game); });
    addEventListener("hashchange", () => { if (location.hash === "#games" && !G) root.innerHTML = hub(); if (location.hash !== "#games" && G) closeStage(); });
    if (location.hash === "#games") root.innerHTML = hub();
  }
  window.orchardGames = { open: openStage, close: closeStage };

  /* ================= My Empire ================= */
  const emp = Doc("orchard", { pts: {}, owned: {}, spent: 0, collected: 0 });
  document.addEventListener("orchard-grow", e => {
    const d = e.detail || {}, k = d.kind || "misc";
    emp.data.pts[k] = (emp.data.pts[k] || 0) + (d.n || 1);
    clearTimeout(emp._t); emp._t = setTimeout(() => emp.save(), 1200);
    if (k === "cash" && d.n) flash(d.n);
  });
  /* What earns money */
  const RATE = { drill: 150, teach: 2500, mixer: 4000, plan: 1500, game: 500, cash: 1 };
  const PER_MIN = 100, DAY_60 = 5000, DAY_120 = 5000, GREEN = 2500, AMBER = 750;

  /* Everything you can own. biz = cash paid each day you study 30+ minutes after buying it */
  const SHOP = [
    // City
    { id: "lockup", cat: "city", name: "Lock-up garage", price: 30e3, biz: 600, b: { w: 70, h: 46, roof: "flat", neon: "#33e1ff", sign: "LOCK-UP" } },
    { id: "carwash", cat: "city", name: "Car wash", price: 90e3, biz: 1800, b: { w: 90, h: 56, roof: "flat", neon: "#33e1ff", sign: "WASH" } },
    { id: "shop", cat: "city", name: "Corner shop", price: 180e3, biz: 3500, b: { w: 72, h: 80, roof: "flat", neon: "#3ddc84", sign: "24/7" } },
    { id: "club", cat: "city", name: "Nightclub", price: 500e3, biz: 10e3, b: { w: 100, h: 92, roof: "stepped", neon: "#ff3d8b", sign: "CLUB" } },
    { id: "dealer", cat: "city", name: "Car dealership", price: 1.2e6, biz: 24e3, b: { w: 120, h: 76, roof: "flat", neon: "#f5c451", sign: "MOTORS" } },
    { id: "penthouse", cat: "city", name: "Penthouse", price: 2e6, biz: 0, b: { w: 80, h: 190, roof: "spire", neon: "#c792ea", sign: "" } },
    { id: "casino", cat: "city", name: "Casino", price: 4e6, biz: 80e3, b: { w: 130, h: 130, roof: "dome", neon: "#ff3d8b", sign: "CASINO" } },
    { id: "mansion", cat: "city", name: "Hilltop mansion", price: 8e6, biz: 0, b: { w: 130, h: 70, roof: "mansion", neon: "#f5c451", sign: "" } },
    { id: "tower", cat: "city", name: "Skyscraper", price: 15e6, biz: 300e3, b: { w: 96, h: 240, roof: "spire", neon: "#33e1ff", sign: "HQ" } },
    { id: "island", cat: "city", name: "Private island", price: 30e6, biz: 0, b: { w: 150, h: 60, roof: "island", neon: "#3ddc84", sign: "" } },
    // Garage
    { id: "hatch", cat: "garage", name: "Hatchback", price: 8e3, car: { belt: 30, roof: 14, c: [14, 22, 92, 110], col: "#4a7fc1" } },
    { id: "bike", cat: "garage", name: "Street bike", price: 15e3, bike: { col: "#e8432e", fair: false } },
    { id: "lowrider", cat: "garage", name: "Lowrider", price: 35e3, car: { belt: 34, roof: 22, c: [40, 52, 96, 110], col: "#9b4dff", wr: 7 } },
    { id: "muscle", cat: "garage", name: "Muscle car", price: 50e3, car: { belt: 30, roof: 18, c: [40, 56, 92, 108], col: "#e8432e", stripe: true } },
    { id: "superbike", cat: "garage", name: "Superbike", price: 70e3, bike: { col: "#22d3ee", fair: true } },
    { id: "suv", cat: "garage", name: "Blacked-out SUV", price: 90e3, car: { belt: 26, roof: 8, c: [14, 20, 104, 116], col: "#1b1d22", wr: 10 } },
    { id: "sports", cat: "garage", name: "Sports car", price: 150e3, car: { belt: 32, roof: 20, c: [36, 58, 92, 114], col: "#ffcc00" } },
    { id: "super", cat: "garage", name: "Supercar", price: 300e3, car: { belt: 34, roof: 22, c: [44, 66, 90, 122], col: "#ff2d6f" } },
    { id: "armoured", cat: "garage", name: "Armoured truck", price: 400e3, car: { belt: 22, roof: 6, c: [10, 12, 110, 118], col: "#3b4a3b", wr: 10 } },
    { id: "hyper", cat: "garage", name: "Hypercar", price: 800e3, car: { belt: 36, roof: 24, c: [50, 70, 92, 126], col: "#22d3ee" } },
    { id: "goldhyper", cat: "garage", name: "Gold hypercar", price: 4e6, car: { belt: 36, roof: 24, c: [50, 70, 92, 126], col: "gold" } },
    // Armoury
    { id: "pistol", cat: "armory", name: "Pistol", price: 5e3, gun: "pistol" },
    { id: "revolver", cat: "armory", name: "Revolver", price: 12e3, gun: "revolver" },
    { id: "smg", cat: "armory", name: "SMG", price: 25e3, gun: "smg" },
    { id: "shotgun", cat: "armory", name: "Pump shotgun", price: 40e3, gun: "shotgun" },
    { id: "ar", cat: "armory", name: "Assault rifle", price: 75e3, gun: "ar" },
    { id: "sniper", cat: "armory", name: "Sniper rifle", price: 120e3, gun: "sniper" },
    { id: "lmg", cat: "armory", name: "Machine gun", price: 200e3, gun: "lmg" },
    { id: "minigun", cat: "armory", name: "Minigun", price: 450e3, gun: "minigun" },
    { id: "rpg", cat: "armory", name: "Rocket launcher", price: 700e3, gun: "rpg" },
    { id: "goldpistol", cat: "armory", name: "Gold pistol", price: 1.2e6, gun: "pistol", gold: true },
    { id: "goldar", cat: "armory", name: "Gold assault rifle", price: 3e6, gun: "ar", gold: true },
    // Bling
    { id: "goldchain", cat: "bling", name: "Gold chain", price: 3e3, bling: "chain" },
    { id: "grillz", cat: "bling", name: "Gold grillz", price: 8e3, bling: "grillz" },
    { id: "watch", cat: "bling", name: "Gold watch", price: 15e3, bling: "watch" },
    { id: "ring", cat: "bling", name: "Diamond ring", price: 30e3, bling: "ring" },
    { id: "icechain", cat: "bling", name: "Iced-out chain", price: 50e3, bling: "icechain" },
    { id: "icewatch", cat: "bling", name: "Iced-out watch", price: 90e3, bling: "icewatch" },
    { id: "plaque", cat: "bling", name: "Platinum plaque", price: 150e3, bling: "plaque" },
    // Air and sea
    { id: "jetski", cat: "air", name: "Jet ski", price: 25e3, air: "jetski" },
    { id: "speedboat", cat: "air", name: "Speedboat", price: 120e3, air: "speedboat" },
    { id: "heli", cat: "air", name: "Helicopter", price: 900e3, air: "heli" },
    { id: "yacht", cat: "air", name: "Superyacht", price: 2.5e6, air: "yacht" },
    { id: "jet", cat: "air", name: "Private jet", price: 6e6, air: "jet" },
  ];
  const CATS = [["city", "The city", "Businesses pay you every day you study 30 minutes or more."], ["garage", "The garage", ""], ["armory", "The armoury", ""], ["air", "Air and sea", ""], ["bling", "Bling", ""]];
  const RANKS = [[0, "Nobody"], [25e3, "Street rat"], [100e3, "Hustler"], [300e3, "Earner"], [1e6, "Made"], [3e6, "Boss"], [10e6, "Kingpin"], [30e6, "Tycoon"], [80e6, "Legend"]];

  /* ----- drawings ----- */
  const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
    <linearGradient id="emMetal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d646e"/><stop offset=".5" stop-color="#2b2f36"/><stop offset="1" stop-color="#16181c"/></linearGradient>
    <linearGradient id="emGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1b0"/><stop offset=".45" stop-color="#f5c451"/><stop offset="1" stop-color="#9a6a12"/></linearGradient>
    <linearGradient id="emGlass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd8ff"/><stop offset="1" stop-color="#20364a"/></linearGradient>
    <linearGradient id="emCash" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fe0a0"/><stop offset="1" stop-color="#2c8a4f"/></linearGradient>
  </defs></svg>`;
  const R = (x, y, w, h, r) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r || 1}"/>`;
  const PL = pts => `<polygon points="${pts}"/>`;
  const GUNS = {
    pistol: R(40, 14, 52, 9, 2) + R(44, 23, 34, 5) + PL("48,27 61,27 56,44 43,44") + R(92, 16, 4, 5) + '<path d="M60 28q5 9 12 0" fill="none" stroke="currentColor" stroke-width="2"/>',
    revolver: R(70, 15, 44, 6, 2) + R(42, 12, 30, 14, 3) + R(52, 10, 17, 18, 4) + PL("42,24 55,24 50,44 35,42") + PL("40,13 43,7 47,13") + '<path d="M56 27q4 8 10 0" fill="none" stroke="currentColor" stroke-width="2"/>',
    smg: R(30, 14, 58, 12, 2) + R(88, 17, 24, 5) + R(64, 26, 8, 18) + PL("44,26 55,26 50,40 40,40") + R(8, 16, 22, 6) + R(5, 14, 5, 13, 1),
    shotgun: R(40, 13, 94, 5) + R(52, 19, 70, 4) + R(86, 18, 24, 7, 2) + R(28, 13, 30, 12, 2) + PL("2,17 30,13 30,25 10,33 2,31"),
    ar: R(36, 13, 50, 11, 2) + R(86, 16, 38, 4) + R(86, 13, 26, 10, 2) + PL("113,13 115,6 117,13") + '<path d="M60 24h10q2 10 7 18h-10q-5-8-7-18z"/>' + PL("44,24 53,24 49,39 40,39") + PL("6,14 36,14 36,24 12,29 6,29") + R(44, 8, 32, 4),
    sniper: R(72, 17, 66, 3) + R(34, 14, 42, 10, 2) + R(46, 3, 36, 7, 3) + R(42, 4, 6, 5) + R(80, 4, 6, 5) + R(54, 10, 3, 4) + R(70, 10, 3, 4) + PL("2,15 34,14 34,24 22,26 14,32 2,32") + PL("44,24 52,24 48,36 40,36") + '<path d="M112 20l-6 16M112 20l6 16" stroke="currentColor" stroke-width="2"/>',
    lmg: R(30, 12, 58, 14, 2) + R(88, 16, 46, 4) + R(88, 13, 22, 10, 2) + R(52, 26, 22, 16, 2) + PL("4,14 30,12 30,26 4,29") + '<path d="M50 12q10-8 22 0" fill="none" stroke="currentColor" stroke-width="2.5"/>' + '<path d="M122 20l-6 16M122 20l6 16" stroke="currentColor" stroke-width="2"/>',
    minigun: [12, 14.5, 17, 19.5, 22, 24.5].map(y => R(62, y, 74, 2, 1)).join("") + R(28, 8, 38, 26, 5) + R(36, 2, 22, 6, 2) + R(40, 34, 9, 12, 2) + R(12, 12, 18, 18, 4) + '<path d="M32 34q-10 10 0 14" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="2 2"/>',
    rpg: R(18, 18, 98, 9, 3) + PL("116,22.5 124,12 138,22.5 124,33") + R(56, 27, 7, 13, 2) + R(78, 27, 7, 13, 2) + R(62, 9, 12, 9, 2),
  };
  const gunSVG = (it, cls) => `<svg viewBox="0 0 140 50" class="${cls || ""}" aria-hidden="true"><g fill="url(#${it.gold ? "emGold" : "emMetal"})" stroke="${it.gold ? "#7a520c" : "#6b7380"}" stroke-width=".6" color="${it.gold ? "#c99a2e" : "#4a505a"}">${GUNS[it.gun]}</g></svg>`;
  function carSVG(it) {
    const { belt, roof, c, col, wr, stripe } = it.car, x0 = 10, x1 = 150, base = 48, w = wr || 9, gold = col === "gold";
    const fill = gold ? "url(#emGold)" : col;
    const body = `M${x0} ${base} V${belt + 4} Q${x0} ${belt} ${x0 + 8} ${belt} L${c[0]} ${belt} L${c[1]} ${roof} L${c[2]} ${roof} L${c[3]} ${belt} L${x1 - 10} ${belt + 2} Q${x1} ${belt + 4} ${x1} ${belt + 12} V${base} Z`;
    const m = (c[1] + c[2]) / 2;
    const win = `M${c[0] + 5} ${belt} L${c[1] + 3} ${roof + 3} L${m - 1} ${roof + 3} V${belt} Z M${m + 2} ${roof + 3} L${c[2] - 2} ${roof + 3} L${c[3] - 5} ${belt} H${m + 2} Z`;
    const wheel = x => `<circle cx="${x}" cy="${base}" r="${w}" fill="#0c0d10"/><circle cx="${x}" cy="${base}" r="${w * .5}" fill="${gold ? "url(#emGold)" : "#b9c0ca"}"/>`;
    return `<svg viewBox="0 0 160 62" aria-hidden="true"><ellipse cx="80" cy="${base + w - 1}" rx="70" ry="3" fill="rgba(0,0,0,.35)"/><path d="${body}" fill="${fill}" stroke="rgba(0,0,0,.4)"/>${stripe ? `<path d="M${x0 + 6} ${belt + 6} H${x1 - 6}" stroke="#fff" stroke-width="3" opacity=".8"/>` : ""}<path d="${win}" fill="url(#emGlass)"/><rect x="${x1 - 6}" y="${belt + 5}" width="5" height="3" fill="#ffe08a"/><rect x="${x0}" y="${belt + 5}" width="4" height="3" fill="#ff4d4d"/>${wheel(x0 + 30)}${wheel(x1 - 30)}</svg>`;
  }
  function bikeSVG(it) {
    const { col, fair } = it.bike;
    return `<svg viewBox="0 0 160 62" aria-hidden="true"><ellipse cx="80" cy="57" rx="56" ry="3" fill="rgba(0,0,0,.35)"/><circle cx="40" cy="44" r="13" fill="none" stroke="#0c0d10" stroke-width="5"/><circle cx="122" cy="44" r="13" fill="none" stroke="#0c0d10" stroke-width="5"/>
      <path d="M40 44 L66 28 L100 28 L122 44 M66 28 L80 44 L100 28" stroke="#aab2bd" stroke-width="3" fill="none"/>
      ${fair ? `<path d="M64 20 Q90 8 120 22 L118 34 L96 34 L84 26 L64 28 Z" fill="${col}"/>` : `<path d="M70 22 H98 L104 30 H72 Z" fill="${col}"/>`}<path d="M52 20 H76 L74 24 H54 Z" fill="#111"/><path d="M110 20 L116 14" stroke="#aab2bd" stroke-width="3"/></svg>`;
  }
  const AIR = {
    jetski: '<path d="M18 50 L122 50 L142 40 L62 36 L32 40 Z" fill="#ffcc00"/><path d="M58 36 L82 36 L80 30 L62 30 Z" fill="#111"/><path d="M96 38 L104 24" stroke="#aab2bd" stroke-width="3"/><path d="M10 56 Q40 50 70 56 T130 56" stroke="#33e1ff" stroke-width="2" fill="none" opacity=".6"/>',
    speedboat: '<path d="M8 48 H128 L152 34 H40 Z" fill="#f4f6f8"/><path d="M8 48 H128 L134 44 H12 Z" fill="#e8432e"/><path d="M70 34 L82 22 H96 L92 34 Z" fill="url(#emGlass)"/><path d="M4 56 Q40 50 80 56 T156 56" stroke="#33e1ff" stroke-width="2" fill="none" opacity=".6"/>',
    yacht: '<path d="M4 52 L150 52 L158 38 H12 Z" fill="#f4f6f8"/><path d="M26 38 V28 H126 L138 38 Z" fill="#e9edf1"/><path d="M44 28 V19 H110 L118 28 Z" fill="#dfe4ea"/><path d="M30 33 H120 M48 24 H108" stroke="#1d2a38" stroke-width="3"/><path d="M80 19 V6" stroke="#aab2bd" stroke-width="2"/><path d="M2 58 Q40 52 80 58 T158 58" stroke="#33e1ff" stroke-width="2" fill="none" opacity=".6"/>',
    heli: '<ellipse cx="66" cy="36" rx="28" ry="14" fill="#1b1d22"/><path d="M90 32 L150 29 L150 35 L92 42 Z" fill="#1b1d22"/><circle cx="150" cy="30" r="7" fill="none" stroke="#aab2bd" stroke-width="1.5"/><path d="M46 32 Q52 24 66 24 L70 36 H44 Z" fill="url(#emGlass)"/><path d="M12 16 H122" stroke="#aab2bd" stroke-width="3"/><path d="M66 22 V17" stroke="#aab2bd" stroke-width="3"/><path d="M42 54 H92 M52 50 V54 M80 50 V54" stroke="#aab2bd" stroke-width="2.5"/>',
    jet: '<path d="M8 38 Q12 30 30 30 H140 Q158 32 158 36 Q158 40 140 42 H30 Q12 42 8 38Z" fill="#f4f6f8"/><path d="M70 40 L54 60 H70 L98 40Z" fill="#c9d1da"/><path d="M20 30 L12 10 H24 L40 30Z" fill="#c9d1da"/><path d="M140 32 Q150 33 154 36 H140Z" fill="url(#emGlass)"/>' + [50, 62, 74, 86, 98, 110, 122].map(x => `<circle cx="${x}" cy="35" r="2" fill="#20364a"/>`).join("") + '<path d="M30 37 H140" stroke="#f5c451" stroke-width="1.5"/>',
  };
  const airSVG = it => `<svg viewBox="0 0 160 62" aria-hidden="true">${AIR[it.air]}</svg>`;
  function blingSVG(it) {
    const k = it.bling, beads = (n, col, r) => Array.from({ length: n }, (_, i) => { const a = Math.PI * (i / (n - 1)); return `<circle cx="${(40 - Math.cos(a) * 28).toFixed(1)}" cy="${(14 + Math.sin(a) * 34).toFixed(1)}" r="${r}" fill="${col}"/>`; }).join("");
    const g = {
      chain: beads(22, "url(#emGold)", 2.6) + '<circle cx="40" cy="54" r="8" fill="url(#emGold)"/><text x="40" y="58" font-size="10" font-weight="900" text-anchor="middle" fill="#7a520c">$</text>',
      icechain: beads(26, "#e8f7ff", 2.4) + '<path d="M40 44 L52 54 L40 70 L28 54 Z" fill="#bfefff" stroke="#fff"/><path d="M28 54 H52 M40 44 L36 54 L40 70 L44 54 Z" stroke="#7fd6ff" fill="none" stroke-width=".8"/>',
      watch: '<rect x="31" y="6" width="18" height="68" rx="4" fill="url(#emGold)"/><circle cx="40" cy="40" r="17" fill="url(#emGold)"/><circle cx="40" cy="40" r="12" fill="#14161a"/><path d="M40 40 V31 M40 40 L47 43" stroke="#f5c451" stroke-width="2"/>',
      icewatch: '<rect x="31" y="6" width="18" height="68" rx="4" fill="#d7dde4"/><circle cx="40" cy="40" r="18" fill="#e8f7ff"/>' + Array.from({ length: 16 }, (_, i) => { const a = i / 16 * Math.PI * 2; return `<circle cx="${(40 + Math.cos(a) * 15.5).toFixed(1)}" cy="${(40 + Math.sin(a) * 15.5).toFixed(1)}" r="1.6" fill="#fff"/>`; }).join("") + '<circle cx="40" cy="40" r="11" fill="#14161a"/><path d="M40 40 V32 M40 40 L46 44" stroke="#bfefff" stroke-width="2"/>',
      ring: '<circle cx="40" cy="48" r="17" fill="none" stroke="url(#emGold)" stroke-width="6"/><path d="M28 26 L34 18 H46 L52 26 L40 38 Z" fill="#bfefff" stroke="#fff"/>',
      grillz: '<path d="M10 40 Q40 58 70 40" fill="none" stroke="#3a1020" stroke-width="16" stroke-linecap="round"/>' + [14, 22, 30, 38, 46, 54, 62].map((x, i) => `<rect x="${x}" y="${36 + Math.abs(3 - i) * -1 + 3}" width="7" height="10" rx="2" fill="${i % 3 === 1 ? "#e8f7ff" : "url(#emGold)"}"/>`).join(""),
      plaque: '<rect x="12" y="6" width="56" height="68" rx="3" fill="#1b1d22" stroke="url(#emGold)" stroke-width="3"/><circle cx="40" cy="34" r="17" fill="#e3e7ec"/><circle cx="40" cy="34" r="4" fill="#1b1d22"/><rect x="22" y="58" width="36" height="5" fill="url(#emGold)"/>',
    }[k];
    return `<svg viewBox="0 0 80 80" aria-hidden="true">${g}</svg>`;
  }
  /* A building; lit when owned */
  function buildingSVG(it, own, mini) {
    const { w, h, roof, neon, sign } = it.b, W = mini ? 160 : w + 20, Hh = mini ? 250 : h + 40, x = (W - w) / 2, y = Hh - h - 4;
    if (roof === "island") return `<svg viewBox="0 0 ${W} ${Hh}" aria-hidden="true"><ellipse cx="${W / 2}" cy="${Hh - 10}" rx="${w / 2}" ry="12" fill="${own ? "#e9d6a0" : "#2a2d33"}"/><path d="M${W / 2} ${Hh - 18} Q${W / 2 + 6} ${Hh - 50} ${W / 2 - 2} ${Hh - 70}" stroke="${own ? "#8a5a2b" : "#3a3d44"}" stroke-width="4" fill="none"/>${own ? `<path d="M${W / 2 - 2} ${Hh - 70} q-20 -2 -28 10 M${W / 2 - 2} ${Hh - 70} q20 -6 28 6 M${W / 2 - 2} ${Hh - 70} q-6 -16 -22 -16 M${W / 2 - 2} ${Hh - 70} q12 -16 26 -10" stroke="#3ddc84" stroke-width="5" fill="none" stroke-linecap="round"/>` : ""}</svg>`;
    let win = "";
    const cols = Math.max(2, Math.floor(w / 14)), rows = Math.max(1, Math.floor((h - 18) / 14));
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) win += `<rect x="${x + 6 + c * ((w - 12) / cols)}" y="${y + 14 + r * 14}" width="${(w - 12) / cols - 4}" height="7" fill="${own ? ((r * 7 + c * 3) % 5 ? "#ffd97a" : "#6a5a2a") : "#1e2126"}"/>`;
    const top = roof === "spire" ? `<path d="M${x + w / 2} ${y - 40} L${x + w / 2 - 6} ${y} H${x + w / 2 + 6} Z" fill="${own ? neon : "#2a2d33"}"/>` : roof === "dome" ? `<path d="M${x + 10} ${y} Q${x + w / 2} ${y - 40} ${x + w - 10} ${y} Z" fill="${own ? "#3a2a4a" : "#2a2d33"}" stroke="${own ? neon : "none"}" stroke-width="2"/>` : roof === "stepped" ? `<rect x="${x + 14}" y="${y - 12}" width="${w - 28}" height="12" fill="${own ? "#24202a" : "#2a2d33"}"/>` : roof === "mansion" ? `<path d="M${x - 6} ${y + 2} L${x + w / 2} ${y - 30} L${x + w + 6} ${y + 2} Z" fill="${own ? "#5a3a2a" : "#2a2d33"}"/>` : "";
    return `<svg viewBox="0 0 ${W} ${Hh}" aria-hidden="true">${top}<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${own ? "#22252c" : "#17191d"}" stroke="${own ? neon : "#2a2d33"}" stroke-width="${own ? 1.5 : 1}"/>${win}${own && sign ? `<text x="${x + w / 2}" y="${y + 11}" font-size="10" font-weight="900" text-anchor="middle" fill="${neon}" style="filter:drop-shadow(0 0 3px ${neon})">${sign}</text>` : ""}</svg>`;
  }
  const art = (it, own) => it.gun ? gunSVG(it) : it.car ? carSVG(it) : it.bike ? bikeSVG(it) : it.air ? airSVG(it) : it.bling ? blingSVG(it) : buildingSVG(it, own, true);

  /* ----- the books ----- */
  function books() {
    const sessions = (typeof DATA !== "undefined" && DATA.sessions) || [];
    const per = {}; sessions.forEach(s => { per[s.date] = (per[s.date] || 0) + (+s.minutes || 0); });
    const mins = Object.values(per).reduce((a, b) => a + b, 0);
    const days60 = Object.values(per).filter(m => m >= 60).length, days120 = Object.values(per).filter(m => m >= 120).length;
    const ratings = (typeof syl !== "undefined" && syl.ratings) || {};
    let green = 0, amber = 0; Object.values(ratings).forEach(r => { if (r === "green") green++; else if (r === "amber") amber++; });
    const pts = emp.data.pts || {}, owned = emp.data.owned || {};
    const events = Object.entries(pts).reduce((a, [k, n]) => a + (RATE[k] || 0) * n, 0);
    const studyDays = Object.keys(per).filter(d => per[d] >= 30).sort();
    let biz = 0, perDay = 0;
    SHOP.filter(i => i.biz && owned[i.id]).forEach(i => { perDay += i.biz; biz += i.biz * studyDays.filter(d => d > owned[i.id]).length; });
    const study = mins * PER_MIN + days60 * DAY_60 + days120 * DAY_120, topics = green * GREEN + amber * AMBER;
    const earned = study + topics + events;
    const cash = earned + (emp.data.collected || 0) - (emp.data.spent || 0);
    const pending = Math.max(0, biz - (emp.data.collected || 0));
    const assets = SHOP.filter(i => owned[i.id]).reduce((a, i) => a + i.price, 0);
    const worth = cash + pending + assets;
    // Streak
    const d = new Date(); let streak = 0;
    if (!per[dayKey(d)]) d.setDate(d.getDate() - 1);
    while (per[dayKey(d)]) { streak++; d.setDate(d.getDate() - 1); }
    const today = per[dayKey(new Date())] || 0;
    let ri = 0; RANKS.forEach((r, i) => { if (worth >= r[0]) ri = i; });
    return { mins, study, topics, events, green, amber, cash, pending, assets, worth, perDay, streak, today, rank: RANKS[ri][1], next: RANKS[ri + 1], prev: RANKS[ri][0], owned, count: Object.keys(owned).length };
  }

  /* ----- the stash: your cash, in bricks and gold bars ----- */
  function stashSVG(cash) {
    const bricks = Math.max(0, Math.min(480, Math.floor(cash / 10e3))), bars = Math.max(0, Math.min(240, Math.floor((cash - 4.8e6) / 100e3)));
    let out = "", n = 0;
    // Pallets of cash: bundles of notes stacked brick-style, 6 across and 10 high
    for (let p = 0; n < bricks && p < 8; p++) {
      const px = 14 + p * 122;
      out += `<rect x="${px - 4}" y="198" width="118" height="7" rx="1" fill="#7a5532"/><rect x="${px}" y="205" width="9" height="7" fill="#4a3320"/><rect x="${px + 51}" y="205" width="9" height="7" fill="#4a3320"/><rect x="${px + 101}" y="205" width="9" height="7" fill="#4a3320"/>`;
      for (let r = 0; r < 10 && n < bricks; r++) for (let c = 0; c < 6 && n < bricks; c++, n++) {
        const x = px + c * 18.4 + (r % 2 ? 0 : 1.5), y = 187 - r * 11;
        out += `<g transform="translate(${x.toFixed(1)} ${y})"><rect width="17" height="10" rx="1.2" fill="url(#emCash)" stroke="#1c5a33" stroke-width=".7"/><rect x="6.5" width="4" height="10" fill="#efe6c6"/><rect x="1.5" y="1.5" width="4" height="1.2" fill="#bff2cf" opacity=".7"/></g>`;
      }
    }
    // Gold bars on top of everything once you're rich
    for (let i = 0; i < bars; i++) {
      const row = Math.floor(i / 40), col = i % 40, x = 14 + col * 24.5 + (row % 2) * 12, y = 76 - row * 8;
      if (y < 2) break;
      out += `<path d="M${x} ${y + 8} L${x + 3} ${y} H${x + 19} L${x + 22} ${y + 8} Z" fill="url(#emGold)" stroke="#7a520c" stroke-width=".5"/>`;
    }
    if (!bricks) out += `<text x="500" y="120" text-anchor="middle" font-size="18" fill="#7a8290">Study to fill this room with cash</text>`;
    return `<svg viewBox="0 0 1000 214" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${out}</svg>`;
  }
  function skylineSVG(owned) {
    let x = 0, parts = "";
    SHOP.filter(i => i.cat === "city").forEach(it => {
      const own = !!owned[it.id], { w, h } = it.b, W = w + 20, Hh = h + 40;
      parts += buildingSVG(it, own).replace("<svg ", `<svg x="${x}" y="${290 - Hh}" width="${W}" height="${Hh}" `);
      if (!own) parts += `<text x="${x + W / 2}" y="286" font-size="9" text-anchor="middle" fill="#5a606a">FOR SALE</text>`;
      x += W;
    });
    return `<svg viewBox="0 0 ${x} 290" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${parts}</svg>`;
  }

  const oRoot = $("view-orchard");
  let filter = null;
  function renderEmpire() {
    if (!oRoot) return;
    const B = books(), owned = B.owned;
    const prog = B.next ? Math.min(1, (B.worth - B.prev) / (B.next[0] - B.prev)) : 1;
    const nextBuy = SHOP.filter(i => !owned[i.id] && i.price > B.cash).sort((a, b) => a.price - b.price)[0];
    oRoot.innerHTML = `${DEFS}<div class="em">
      <header class="em-head">
        <div><p class="em-eye">My empire · ${H(B.rank)}</p><h1 class="em-worth">${full(B.worth)}</h1><p class="em-sub">net worth · ${B.count} of ${SHOP.length} owned</p>
          <div class="em-rank"><i style="width:${Math.round(prog * 100)}%"></i></div><p class="em-sub">${B.next ? `${money(B.next[0] - B.worth)} to ${H(B.next[1])}` : "Top rank. Legend."}</p></div>
        <div class="em-tiles">
          <div class="glass"><b>${full(B.cash)}</b><span>cash to spend</span></div>
          <div class="glass"><b>${money(B.perDay)}</b><span>business income each study day</span></div>
          <div class="glass"><b>${B.streak}</b><span>day streak</span></div>
          <div class="glass"><b>${B.today} min</b><span>studied today${B.today < 30 && B.perDay ? " · 30 opens your businesses" : ""}</span></div>
        </div>
        ${B.pending ? `<button type="button" class="primary em-collect" data-collect>Collect ${full(B.pending)} from your businesses</button>` : ""}
      </header>
      <section class="em-room glass"><p class="em-label">The stash</p>${stashSVG(B.cash)}</section>
      <section class="em-sky glass"><p class="em-label">The city</p>${skylineSVG(owned)}</section>
      <div class="em-filter chips">${[["", "Everything"], ...CATS.map(c => [c[0], c[1]])].map(([k, l]) => `<button type="button" class="chip sm" data-emf="${k}" aria-pressed="${(filter || "") === k}">${H(l)} <span>${k ? SHOP.filter(i => i.cat === k && owned[i.id]).length + "/" + SHOP.filter(i => i.cat === k).length : ""}</span></button>`).join("")}</div>
      ${CATS.filter(c => !filter || c[0] === filter).map(([k, name, note]) => `<section class="em-cat em-${k}"><div class="em-cat-h"><p class="em-label">${H(name)} <span>${SHOP.filter(i => i.cat === k && owned[i.id]).length}/${SHOP.filter(i => i.cat === k).length}</span></p>${note ? `<span class="em-note">${H(note)}</span>` : ""}</div>
        <div class="em-grid">${SHOP.filter(i => i.cat === k).map(it => { const own = !!owned[it.id], can = !own && B.cash >= it.price; return `<button type="button" class="em-item glass${own ? " own" : can ? " can" : " lock"}" data-buy="${it.id}"${own ? ' aria-disabled="true"' : ""}>
          <span class="em-art">${art(it, own)}</span><b>${H(it.name)}</b><span class="em-price">${own ? "OWNED" : money(it.price)}</span>${it.biz ? `<em>+${money(it.biz)} a study day</em>` : ""}</button>`; }).join("")}</div></section>`).join("")}
      <section class="em-how glass"><p class="em-label">How you get paid</p><ul>
        <li><b>${full(PER_MIN)}</b> for every minute of study you log (the focus timer logs it for you) <span>${full(B.study)} so far</span></li>
        <li><b>${full(DAY_60)}</b> bonus for every day you do an hour, and another ${full(DAY_120)} for two hours</li>
        <li><b>${full(GREEN)}</b> for each topic rated Confident, <b>${full(AMBER)}</b> for Getting there <span>${full(B.topics)} so far</span></li>
        <li><b>${full(RATE.drill)}</b> per right answer in the Equation drill, <b>${full(RATE.plan)}</b> per Revision plan session ticked off, <b>${full(RATE.teach)}</b> per Teach it back, <b>${full(RATE.mixer)}</b> per Exam mixer</li>
        <li><b>Games</b> pay out by score. <b>Businesses</b> pay every day you study 30 minutes or more after buying them.</li>
      </ul>${nextBuy ? `<p class="em-next">Next up: <b>${H(nextBuy.name)}</b>. ${money(nextBuy.price - B.cash)} to go, about ${Math.ceil((nextBuy.price - B.cash) / PER_MIN / 60)} hours of study.</p>` : ""}</section>
    </div>`;
  }
  function buy(id) {
    const it = SHOP.find(i => i.id === id), B = books();
    if (!it || B.owned[id]) return;
    if (B.cash < it.price) { say(`${it.name} costs ${full(it.price)}. You need ${full(it.price - B.cash)} more.`); return; }
    if (!confirm(`Buy the ${it.name} for ${full(it.price)}?`)) return;
    emp.data.owned = { ...emp.data.owned, [id]: dayKey(new Date()) };
    emp.data.spent = (emp.data.spent || 0) + it.price;
    emp.save(); renderEmpire(); homeCard();
    say(`${it.name} bought.${it.biz ? ` It pays ${full(it.biz)} every day you study 30 minutes.` : ""}`);
  }
  /* A quick "+$" when money comes in */
  let flashT = null, flashN = 0;
  function flash(n) {
    flashN += n; clearTimeout(flashT);
    let el = $("em-flash"); if (!el) { el = document.createElement("div"); el.id = "em-flash"; el.className = "em-flash"; document.body.appendChild(el); }
    el.textContent = "+" + full(flashN); el.classList.remove("go"); void el.offsetWidth; el.classList.add("go");
    flashT = setTimeout(() => { flashN = 0; }, 2500);
  }
  /* Home card */
  function homeCard() {
    const home = $("view-home"); if (!home) return;
    let card = $("og-home");
    if (!card) {
      card = document.createElement("div"); card.className = "section og-home"; card.id = "og-home";
      const after = $("today"); if (after && after.nextElementSibling) after.parentNode.insertBefore(card, after.nextElementSibling); else home.appendChild(card);
    }
    const B = books(), mine = SHOP.filter(i => B.owned[i.id] && !i.b).slice(-10).reverse();
    card.innerHTML = `${DEFS}<div class="section-head"><h2>My empire</h2><a href="#orchard">Open</a></div>
      <a class="em-strip glass" href="#orchard" aria-label="Open My empire">
        <span class="em-strip-top"><b>${full(B.worth)}</b><span>${H(B.rank)} · ${full(B.cash)} cash${B.pending ? ` · ${money(B.pending)} to collect` : ""}</span></span>
        <span class="em-strip-items">${mine.length ? mine.map(i => `<i>${art(i, true)}</i>`).join("") : "<em>Study to start earning. Every minute pays.</em>"}</span></a>`;
  }
  const refresh = () => { homeCard(); if (location.hash === "#orchard") renderEmpire(); };
  document.addEventListener("orchard-data", refresh);
  emp.on(refresh);
  if (oRoot) oRoot.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.buy) { buy(b.dataset.buy); return; }
    if (b.dataset.emf !== undefined) { filter = b.dataset.emf || null; renderEmpire(); return; }
    if (b.dataset.collect !== undefined) { const B = books(); emp.data.collected = (emp.data.collected || 0) + B.pending; emp.save(); flash(B.pending); renderEmpire(); homeCard(); }
  });
  addEventListener("hashchange", () => { if (location.hash === "#orchard") renderEmpire(); if (location.hash === "#home" || !location.hash) homeCard(); });
  setTimeout(refresh, 0);
  setTimeout(refresh, 2500); // ratings arrive a little after the page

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
    const drawSnd = () => { box.innerHTML = `<h3>Sounds</h3><div class="chips">${SOUNDS.map(([k, l]) => `<button type="button" class="chip" data-snd="${k}" aria-pressed="${snd === k}">${l}</button>`).join("")}</div>
      ${snd !== "off" ? `<label class="ft-vol"><span>Volume</span><input type="range" min="0" max="1" step="0.05" value="${vol}" data-vol aria-label="Sound volume"></label>` : ""}
      <p class="pref-hint">Plays while you focus and goes quiet on breaks. Made on your device, so it works offline.</p>`; };
    drawSnd();
    const blocks = $("ft-blocks"); if (blocks) blocks.after(box); else ftSheet.querySelector(".sheet").appendChild(box);
    const keep = () => { try { localStorage.setItem("orchard-sounds", JSON.stringify({ s: snd, v: vol })); } catch (e) {} };
    box.addEventListener("click", e => { const b = e.target.closest("[data-snd]"); if (!b) return; snd = b.dataset.snd; keep(); drawSnd(); sync(true); });
    box.addEventListener("input", e => { if (e.target.matches("[data-vol]")) { vol = +e.target.value; if (out) out.gain.value = vol * .6; keep(); } });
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
