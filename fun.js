/* Orbit: Games and focus sounds.
   - Games (#games): a library of square tiles. A game (#games/krillion) plays on the
     site, between the top bar and the dock, in a frame that takes on the site's look.
   - Focus sounds: rain, waves or brown noise in the focus timer, made in the browser */
(function () {
  "use strict";
  const H = OrbitUtil.esc;
  const $ = id => document.getElementById(id);
  const Doc = window.orbitDoc || ((n, d) => ({ data: JSON.parse(JSON.stringify(d)), save() {}, on() {} }));
  const best = Doc("games", { best: {}, played: 0 });

  /* ================= Games =================
     #games is a library of square tiles; #games/<id> plays that game on the site,
     filling the space between the top bar and the dock (never the browser's full screen). */
  const root = $("view-games");
  const COVER_KRILLION = `<svg viewBox="0 0 200 200" aria-hidden="true">
    <defs>
      <linearGradient id="krc-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d7bb0"/><stop offset=".25" stop-color="#0c3f66"/><stop offset=".6" stop-color="#051a32"/><stop offset="1" stop-color="#010307"/></linearGradient>
      <linearGradient id="krc-ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cdeeff" stop-opacity=".32"/><stop offset="1" stop-color="#cdeeff" stop-opacity="0"/></linearGradient>
      <radialGradient id="krc-glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#a6f3ff" stop-opacity=".5"/><stop offset=".5" stop-color="#4fc8ff" stop-opacity=".14"/><stop offset="1" stop-color="#4fc8ff" stop-opacity="0"/></radialGradient>
      <linearGradient id="krc-body" x1="0" y1="-1" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#b6ecff"/></linearGradient>
      <filter id="krc-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.6"/></filter>
    </defs>
    <rect width="200" height="200" fill="url(#krc-sea)"/>
    <g fill="url(#krc-ray)"><path d="M70 0h18L56 150H44z"/><path d="M118 0h9l-4 120h-7z"/><path d="M160 0h22l-14 170h-10z"/></g>
    <g fill="#ffffff" fill-opacity=".5" font-family="ui-monospace, Menlo, monospace" font-size="6.5"><text x="14" y="22">0 m</text><text x="14" y="58">1,000 m</text><text x="14" y="94">3,000 m</text></g>
    <g stroke="#ffffff" stroke-opacity=".18"><path d="M14 27h22M14 63h22M14 99h22M14 45h10M14 81h10"/></g>
    <circle cx="114" cy="104" r="62" fill="url(#krc-glow)"/>
    <g class="krc-krill"><g transform="translate(112 96) rotate(30)">
      <g stroke="#dff7ff" stroke-width="1.1" stroke-linecap="round" fill="none" opacity=".9"><path d="M40 -3c22-2 44 6 58 22"/><path d="M40 1c18 4 34 14 42 28"/></g>
      <path d="M42 0C34 -15 4 -19 -20 -14C-38 -10 -51 0 -57 15C-50 13 -44 10 -38 8C-20 3 0 5 18 7C30 8 38 5 42 0Z" fill="url(#krc-body)"/>
      <path d="M-57 15l-10 9 8 6 8-6 6 6 5-8z" fill="#e6f9ff"/>
      <g stroke="#0c3f66" stroke-opacity=".3" stroke-width="1.1" fill="none" stroke-linecap="round"><path d="M-42 -4c3 4 4 9 3 13M-30 -9c3 5 3 11 2 15M-18 -12c2 6 2 12 1 17M-6 -13c2 6 2 13 1 18M8 -12c1 6 1 12 0 18"/></g>
      <g stroke="#e6f9ff" stroke-width="1.1" stroke-linecap="round" fill="none"><path d="M-30 7l-3 9M-22 6l-2 10M-14 5l-1 10M-6 5l0 10M2 6l1 10M10 6l2 10M18 7l3 9M26 7l4 8"/></g>
      <circle cx="31" cy="-5" r="3.6" fill="#03101f"/><circle cx="32.2" cy="-6.2" r="1.1" fill="#fff"/>
      <g fill="#7ff3ff" filter="url(#krc-blur)"><circle cx="-26" cy="5" r="2.4"/><circle cx="-10" cy="4" r="2.4"/><circle cx="6" cy="5" r="2.4"/><circle cx="22" cy="6" r="2.2"/></g>
      <g fill="#dffcff"><circle cx="-26" cy="5" r="1.1"/><circle cx="-10" cy="4" r="1.1"/><circle cx="6" cy="5" r="1.1"/><circle cx="22" cy="6" r="1"/></g>
    </g></g>
    <g class="krc-bubs" fill="none" stroke="#cdeeff" stroke-opacity=".55"><circle cx="66" cy="136" r="2.6"/><circle cx="60" cy="123" r="1.7"/><circle cx="64" cy="112" r="1.2"/><circle cx="150" cy="66" r="1.8"/><circle cx="156" cy="54" r="1.2"/></g>
    <g fill="#ffffff"><circle cx="30" cy="150" r=".9" opacity=".45"/><circle cx="176" cy="40" r=".8" opacity=".4"/><circle cx="188" cy="120" r="1" opacity=".3"/><circle cx="140" cy="150" r=".8" opacity=".35"/><circle cx="96" cy="40" r=".7" opacity=".35"/></g>
    <text x="16" y="186" fill="#ffffff" font-family="Inter, system-ui, sans-serif" font-size="19" font-weight="700" letter-spacing="2.6">KRILLION</text>
  </svg>`;
  const GAMES = [
    { id: "krillion", name: "Krillion", blurb: "Name the answer nobody else would.", cover: COVER_KRILLION,
      src: () => (root && root.dataset.src) || "games/krillion.html",
      meta: () => { const b = best.data.best.krillion; return b !== undefined ? `Deepest dive ${Number(b).toLocaleString("en-GB")} m` : "Rare-answer trivia"; } },
  ];
  const playingGame = () => { const m = (location.hash || "").match(/^#games\/([\w-]+)/); return m && GAMES.find(g => g.id === m[1]); };
  window.orbitCrumb = window.orbitCrumb || {};
  GAMES.forEach(g => { window.orbitCrumb["games/" + g.id] = g.name; });
  if (window.orbitUpdateCrumbs) window.orbitUpdateCrumbs();

  function library() {
    return `<div class="page-head"><h1 class="page-title">Games</h1><p class="page-sub">A short break between revision sessions.</p></div>
      <div class="gl-grid">${GAMES.map(g => `<a class="gl-game" href="#games/${g.id}" aria-label="Play ${H(g.name)}">
          <span class="gl-cover">${g.cover}</span><span class="gl-name">${H(g.name)}</span><span class="gl-meta">${H(g.meta())}</span></a>`).join("")}
        <div class="gl-game gl-soon" aria-hidden="true"><span class="gl-cover"><i></i></span><span class="gl-name">More soon</span><span class="gl-meta">New games land here</span></div>
      </div>${reportsHTML()}`;
  }

  /* ----- playing a game: a frame fixed between the top bar and the dock ----- */
  let stage = null, open = false;
  function placeStage() {
    if (!stage) return;
    const bar = document.querySelector(".topbar"), r = bar && bar.getBoundingClientRect();
    stage.style.setProperty("--gm-top", Math.max(0, Math.round(r ? r.bottom : 0)) + "px");
  }
  function openStage(g) {
    if (!stage) {
      stage = document.createElement("div");
      stage.className = "gm-stage";
      document.body.appendChild(stage);
      addEventListener("resize", placeStage);
    }
    open = g.id;
    document.documentElement.classList.add("gm-on");
    stage.hidden = false;
    stage.innerHTML = `<iframe class="gm-frame" src="${H(g.src())}" title="${H(g.name)}" allow="clipboard-write"></iframe>${PROBE}`;
    placeStage(); requestAnimationFrame(placeStage);
    const fr = stage.querySelector(".gm-frame");
    fr.addEventListener("load", () => { themeFrame(fr.contentDocument); try { fr.contentWindow.focus(); } catch (e) {} });
  }
  function closeStage() {
    open = false;
    if (stage) { stage.hidden = true; stage.innerHTML = ""; }
    document.documentElement.classList.remove("gm-on");
  }
  function sync() {
    const g = playingGame(), here = (location.hash || "").split("/")[0] === "#games";
    if (g) { if (open !== g.id) openStage(g); return; }
    if (open) closeStage();
    if (here && root) root.innerHTML = library();
  }
  const frame = () => stage && stage.querySelector(".gm-frame");

  /* ----- A game's page in a frame, dressed in the site's theme ----- */
  // A hidden real card, primary button and chip, so the frame can copy exactly how this theme draws them
  const PROBE = '<div class="gm-probe" aria-hidden="true"><div class="glass"></div><button type="button" class="primary" tabindex="-1">.</button><button type="button" class="chip" tabindex="-1">.</button></div>';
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
    const box = stage && stage.querySelector(".gm-probe");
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
    document.querySelectorAll('link[rel="stylesheet"][href^="fonts.css"]').forEach(l => {
      if (doc.head && !doc.head.querySelector(`link[href="${CSS.escape(l.href)}"]`)) { const c = doc.createElement("link"); c.rel = "stylesheet"; c.href = l.href; doc.head.appendChild(c); }
    });
  }
  // The frame calls this from its <head>, so it never shows in the wrong colours first
  window.orbitThemeFrame = themeFrame;
  // A finished dive: keep the deepest
  addEventListener("message", e => {
    const d = e.data, fr = frame();
    if (e.origin !== location.origin || !d || d.krillion !== "finish" || open !== "krillion" || !fr || e.source !== fr.contentWindow) return;
    const metres = Math.max(0, Math.min(700, Math.round(+d.score || 0))) * 10;
    if (best.data.best.krillion === undefined || metres > best.data.best.krillion) best.data.best.krillion = metres;
    best.data.played = (best.data.played || 0) + 1; best.save();
  });
  /* Reports from Krillion's results ("this answer is wrong", "mine should count"), saved to your account */
  const reports = Doc("krillion-reports", { list: [] });
  reports.on(() => { if (root && location.hash === "#games") root.innerHTML = library(); });
  addEventListener("message", e => {
    const d = e.data, fr = frame();
    if (e.origin !== location.origin || !d || d.krillion !== "report" || !fr || e.source !== fr.contentWindow || !d.report) return;
    const r = d.report, clean = x => String(x || "").slice(0, 200);
    reports.data.list = (reports.data.list || []).concat({ q: clean(r.q), p: clean(r.p), kind: clean(r.kind), text: clean(r.text), mine: clean(r.mine), at: +r.at || Date.now() }).slice(-200);
    reports.save();
  });
  const KIND = { wrong: "Wrong answer", missing: "Should count", other: "Other" };
  const reportText = () => (reports.data.list || []).map(r => `${r.p} | ${KIND[r.kind] || r.kind}${r.mine ? ` (I said: ${r.mine})` : ""} | ${r.text}`).join("\n");
  function reportsHTML() {
    const list = reports.data.list || [];
    if (!list.length) return "";
    return `<section class="gm-reps glass"><div class="gm-reps-head"><b>Your reports</b><span>${list.length}</span>
        <button type="button" class="chip sm" data-rep-copy>Copy all</button><button type="button" class="chip sm" data-rep-clear>Clear</button></div>
      <ul>${list.slice().reverse().map(r => `<li><b>${H(r.p)}</b><span>${H(KIND[r.kind] || r.kind)}${r.mine ? ` · you said “${H(r.mine)}”` : ""}</span><p>${H(r.text)}</p></li>`).join("")}</ul>
      <p class="gm-reps-hint">Copy these and send them on, so the answers can be fixed.</p></section>`;
  }
  if (root) {
    root.addEventListener("click", e => {
      if (e.target.closest("[data-rep-copy]")) { navigator.clipboard?.writeText(reportText()).then(() => { if (typeof toast === "function") toast("Reports copied."); }, () => {}); return; }
      if (e.target.closest("[data-rep-clear]")) { if (confirm("Clear your Krillion reports?")) { reports.data.list = []; reports.save(); root.innerHTML = library(); } return; }
    });
    addEventListener("hashchange", sync);
    sync();
  }
  best.on && best.on(() => { if (root && location.hash === "#games") root.innerHTML = library(); });
  window.orbitGames = { open: id => { location.hash = "#games/" + (id || "krillion"); }, close: () => { location.hash = "#games"; } };

  /* ================= Focus sounds ================= */
  const SOUNDS = [["off", "Off"], ["rain", "Rain"], ["waves", "Waves"], ["brown", "Brown noise"]];
  let snd = "off", vol = .5;
  try { const o = JSON.parse(localStorage.getItem("orbit-sounds") || "{}"); snd = o.s || "off"; vol = o.v ?? .5; } catch (e) {}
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
    const keep = () => { try { localStorage.setItem("orbit-sounds", JSON.stringify({ s: snd, v: vol })); } catch (e) {} };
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
