/* The Orchard: Krillion and focus sounds.
   - Krillion (#games): rare-answer trivia, games/krillion.html, opened full screen
     in a frame that takes on the site's look.
   - Focus sounds: rain, waves or brown noise in the focus timer, made in the browser */
(function () {
  "use strict";
  const H = OrchardUtil.esc;
  const $ = id => document.getElementById(id);
  const Doc = window.orchardDoc || ((n, d) => ({ data: JSON.parse(JSON.stringify(d)), save() {}, on() {} }));
  const best = Doc("games", { best: {}, played: 0 });

  /* ================= Krillion ================= */
  const root = $("view-games");
  const G = { name: "Krillion", blurb: "Name the answer nobody else would. The rarer it is, the deeper you dive.",
    icon: '<path d="M3 8c3-2 6 2 9 0s6 2 9 0M3 13c3-2 6 2 9 0s6 2 9 0"/><path d="M12 17v4M10 19l2 2 2-2"/>' };
  const ico = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
  function hub() {
    const b = best.data.best.krillion;
    return `<div class="page-head"><h1 class="page-title">Krillion</h1><p class="page-sub">${H(G.blurb)}</p></div>
      <section class="gm-one glass">${ico(G.icon)}
        <div><b>Dive in</b><span>${b !== undefined ? `Your deepest dive: ${Number(b).toLocaleString("en-GB")} m` : "Opens full screen. Press Esc to come back."}</span></div>
        <button type="button" class="primary" data-game="krillion">Play</button></section>${reportsHTML()}`;
  }

  /* ----- the full-screen stage ----- */
  let ov = null, open = false;
  function openStage() {
    if (!ov) {
      ov = document.createElement("div");
      ov.className = "gm-full"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true");
      document.body.appendChild(ov);
      ov.addEventListener("click", e => { if (e.target.closest("[data-gexit]")) closeStage(); });
      ov.addEventListener("keydown", e => { if (e.key === "Escape") { e.preventDefault(); closeStage(); } });
    }
    open = true;
    ov.hidden = false; document.documentElement.classList.add("gm-open");
    try { if (ov.requestFullscreen && !document.fullscreenElement && matchMedia("(pointer: fine)").matches) ov.requestFullscreen().catch(() => {}); } catch (e) {}
    ov.innerHTML = `<header class="gm-bar"><button type="button" class="chip sm" data-gexit>✕ Exit</button><h2>${H(G.name)}</h2><div class="gm-hud"></div></header><main class="gm-body gm-krillion">${frameHTML()}</main>`;
    const fr = ov.querySelector(".gm-frame");
    if (fr) fr.addEventListener("load", () => { themeFrame(fr.contentDocument); try { fr.contentWindow.focus(); } catch (e) {} });
  }
  function closeStage() {
    open = false;
    if (ov) { ov.hidden = true; ov.innerHTML = ""; }
    document.documentElement.classList.remove("gm-open");
    try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) {}
    if (root && location.hash === "#games") root.innerHTML = hub();
  }

  /* ----- Krillion: its own page in a frame, dressed in the chosen theme ----- */
  // A hidden real card, primary button and chip, so the frame can copy exactly how this theme draws them
  const PROBE = '<div class="gm-probe" aria-hidden="true"><div class="glass"></div><button type="button" class="primary" tabindex="-1">.</button><button type="button" class="chip" tabindex="-1">.</button></div>';
  const frameHTML = () => `<iframe class="gm-frame" src="${H((root && root.dataset.src) || "games/krillion.html")}" title="${H(G.name)}" allow="clipboard-write"></iframe>${PROBE}`;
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
  // A finished dive: keep the deepest
  addEventListener("message", e => {
    const d = e.data, fr = ov && ov.querySelector(".gm-frame");
    if (e.origin !== location.origin || !d || d.krillion !== "finish" || !open || !fr || e.source !== fr.contentWindow) return;
    const metres = Math.max(0, Math.min(700, Math.round(+d.score || 0))) * 10;
    if (best.data.best.krillion === undefined || metres > best.data.best.krillion) best.data.best.krillion = metres;
    best.data.played = (best.data.played || 0) + 1; best.save();
  });
  /* Reports from Krillion's results ("this answer is wrong", "mine should count"), saved to your account */
  const reports = Doc("krillion-reports", { list: [] });
  reports.on(() => { if (root && location.hash === "#games" && !open) root.innerHTML = hub(); });
  addEventListener("message", e => {
    const d = e.data, fr = ov && ov.querySelector(".gm-frame");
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
      if (e.target.closest("[data-rep-clear]")) { if (confirm("Clear your Krillion reports?")) { reports.data.list = []; reports.save(); root.innerHTML = hub(); } return; }
    });
    root.addEventListener("click", e => { if (e.target.closest("[data-game]")) openStage(); });
    addEventListener("hashchange", () => { if (location.hash === "#games" && !open) root.innerHTML = hub(); if (location.hash !== "#games" && open) closeStage(); });
    if (location.hash === "#games") root.innerHTML = hub();
  }
  window.orchardGames = { open: openStage, close: closeStage };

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
