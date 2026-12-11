/* Orbit: the Nova interface (Settings → Look → Interface).

   Builds Nova's moving parts while <html data-ui="nova"> is set:
     - the sky: aurora light and curtains, a rolling grid, stars in the palette's
       colours that shift with the pointer and join up into constellations
       round it, shooting stars, and a warp jump each time you change page
     - the pointer: a soft light, a ring that grows over things you can press,
       cards that tilt and light up under it, sparks where you click, and dock
       icons that swell as you pass over them
     - page titles that decode themselves, pages that arrive with a flourish,
       and a progress line showing how far down the page you are
     - the Nova button in the top bar: colours, effects, and Switch to Original
     - Home's dashboard round the solar system: a live exam countdown, today's
       ring, streak, a week of bars, your level (with a level-up celebration),
       subject confidence, quick actions and a line of study tips
   Changing palette, effects or interface wipes the new look in as a circle
   from where you pressed. Choosing Original removes every one of these again,
   so the page is exactly as it was. Nothing here changes saved data. */
(function () {
  "use strict";
  const root = document.documentElement, body = document.body;
  const on = () => root.dataset.ui === "nova";
  const still = () => root.classList.contains("reduce-motion");
  const fx = () => root.dataset.nvfx !== "calm" && !still(); // the busy effects
  const fine = matchMedia("(hover: hover) and (pointer: fine)");
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

  let built = false;
  const undo = []; // everything build() did, to put back on teardown
  const listen = (target, type, fn, opts) => { target.addEventListener(type, fn, opts); undo.push(() => target.removeEventListener(type, fn, opts)); };
  const add = (parent, node, before) => { parent.insertBefore(node, before || null); undo.push(() => node.remove()); return node; };
  const every = (fn, ms) => { const id = setInterval(fn, ms); undo.push(() => clearInterval(id)); };
  const later = (fn, ms) => { const id = setTimeout(fn, ms); undo.push(() => clearTimeout(id)); };

  /* The palette's colours, as [r, g, b], read from nova.css */
  let PAL = { n1: [45, 226, 198], n2: [124, 242, 156], n3: [139, 123, 255], n4: [232, 121, 249] };
  function readPalette() {
    const cs = getComputedStyle(root), trip = k => { const n = cs.getPropertyValue(k).trim().split(/\s+/).map(Number); return n.length === 3 && n.every(x => x >= 0) ? n : null; };
    PAL = { n1: trip("--n1") || PAL.n1, n2: trip("--n2") || PAL.n2, n3: trip("--n3") || PAL.n3, n4: trip("--n4") || PAL.n4 };
  }
  const css = c => `rgb(${c[0]},${c[1]},${c[2]})`;

  /* ---------- the sky ---------- */
  let warp = 0, warpAt = 0; // 1 just after changing page, falling back to 0
  function sky() {
    const wrap = add(body, el("div", "nv-sky", `<i class="nv-blob b1"></i><i class="nv-blob b2"></i><i class="nv-blob b3"></i><i class="nv-blob b4"></i><i class="nv-curtain"></i><i class="nv-sun"></i><i class="nv-floor"></i><canvas class="nv-stars"></canvas>`), body.firstChild);
    wrap.setAttribute("aria-hidden", "true");
    const cv = wrap.querySelector("canvas"), ctx = cv.getContext("2d");
    let W = 0, H = 0, dpr = 1, stars = [], shots = [], mx = 0, my = 0, px = 0, py = 0, cx = -999, cy = -999, raf = 0, last = 0, nextShot = 2;
    const tint = i => [[255, 255, 255], PAL.n1, PAL.n2, PAL.n3, PAL.n4][i];
    function size() {
      dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(280, W * H / 6500));
      stars = Array.from({ length: n }, (_, i) => ({
        x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.3 + .25, z: Math.random() * .9 + .1,
        tw: Math.random() * 6.28, sp: .6 + Math.random() * 1.8, c: i % 5 === 0 ? 1 + (i % 4) : 0
      }));
      draw(0);
    }
    function draw(t) {
      ctx.clearRect(0, 0, W, H);
      px += (mx - px) * .05; py += (my - py) * .05;
      const near = [], busy = fx(), w = warp, ox = W / 2, oy = H / 2;
      for (const s of stars) {
        const a = still() ? .7 : .45 + .55 * Math.abs(Math.sin(t * s.sp * .6 + s.tw));
        let x = s.x - px * s.z * 22, y = s.y - py * s.z * 22;
        x = ((x % W) + W) % W; y = ((y % H) + H) % H;
        const c = tint(s.c), al = a * (.35 + s.z * .65);
        if (w > .02) {
          // Warp: every star streaks away from the middle of the screen
          const dx = x - ox, dy = y - oy, k = w * w * s.z * .55;
          ctx.strokeStyle = `rgba(${c[0]},${c[1]},${c[2]},${Math.min(1, al + w * .5)})`; ctx.lineWidth = s.r * (1 + w); ctx.lineCap = "round";
          ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + dx * k, y + dy * k); ctx.stroke();
          continue;
        }
        ctx.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${al})`;
        ctx.beginPath(); ctx.arc(x, y, s.r, 0, 6.283); ctx.fill();
        if (s.r > 1.2 && a > .85) { ctx.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},.13)`; ctx.beginPath(); ctx.arc(x, y, s.r * 4.5, 0, 6.283); ctx.fill(); }
        if (busy && cx > -900) { const d = Math.hypot(x - cx, y - cy); if (d < 170) near.push([x, y, d]); }
      }
      // Constellations: stars near the pointer join up with it and with each other
      if (near.length) {
        const c = PAL.n1, c2 = PAL.n2;
        ctx.lineWidth = .8;
        near.sort((a, b) => a[2] - b[2]).slice(0, 14).forEach((p, i, arr) => {
          ctx.strokeStyle = `rgba(${c[0]},${c[1]},${c[2]},${(1 - p[2] / 170) * .55})`;
          ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(p[0], p[1]); ctx.stroke();
          for (let j = i + 1; j < arr.length; j++) {
            const q = arr[j], d = Math.hypot(p[0] - q[0], p[1] - q[1]);
            if (d < 90) { ctx.strokeStyle = `rgba(${c2[0]},${c2[1]},${c2[2]},${(1 - d / 90) * .3})`; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
          }
        });
      }
      for (const m of shots) {
        const k = m.life / m.max, tail = 160 * (1 - Math.abs(k - .5) * 1.4), c = m.c;
        const g = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * tail, m.y - m.vy * tail);
        g.addColorStop(0, `rgba(255,255,255,${.95 * (1 - k)})`); g.addColorStop(.3, `rgba(${c[0]},${c[1]},${c[2]},${.6 * (1 - k)})`); g.addColorStop(1, `rgba(${c[0]},${c[1]},${c[2]},0)`);
        ctx.strokeStyle = g; ctx.lineWidth = 1.8; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(m.x - m.vx * tail, m.y - m.vy * tail); ctx.stroke();
      }
    }
    function frame(now) {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
      if (document.hidden) return;
      // by the clock, not per frame, so a slow device never gets stuck mid-warp
      warp = warpAt ? Math.max(0, 1 - (performance.now() - warpAt) / 540) : 0;
      if (!warp) warpAt = 0;
      nextShot -= dt;
      if (nextShot <= 0) {
        nextShot = 3 + Math.random() * 6;
        const ang = .3 + Math.random() * .55, sp = 750 + Math.random() * 450;
        shots.push({ x: Math.random() * W * .8 + W * .1, y: Math.random() * H * .35, vx: Math.cos(ang), vy: Math.sin(ang), sp, life: 0, max: .9 + Math.random() * .5, c: [PAL.n1, PAL.n2, PAL.n3, PAL.n4][Math.floor(Math.random() * 4)] });
      }
      shots = shots.filter(m => { m.life += dt; m.x += m.vx * m.sp * dt; m.y += m.vy * m.sp * dt; return m.life < m.max; });
      draw(now / 1000);
    }
    function start() { cancelAnimationFrame(raf); last = 0; if (still()) { shots = []; warp = 0; draw(0); } else raf = requestAnimationFrame(frame); }
    size(); start();
    listen(window, "resize", size);
    listen(window, "pointermove", e => { mx = e.clientX / (W || 1) - .5; my = e.clientY / (H || 1) - .5; if (e.pointerType === "mouse") { cx = e.clientX; cy = e.clientY; } }, { passive: true });
    listen(document, "pointerleave", () => { cx = cy = -999; });
    const mo = new MutationObserver(() => { readPalette(); start(); });
    mo.observe(root, { attributes: true, attributeFilter: ["class", "data-nvtheme", "data-nvfx"] });
    undo.push(() => { cancelAnimationFrame(raf); mo.disconnect(); });
  }

  /* ---------- the pointer ---------- */
  function burst(x, y, n, spread) {
    const cols = [PAL.n1, PAL.n2, PAL.n3, PAL.n4].map(css);
    for (let i = 0; i < n; i++) {
      const s = el("i", "nv-spark"), a = (i / n) * 6.283 + Math.random() * .5, d = spread * (.6 + Math.random() * .8);
      s.style.cssText = `left:${x}px;top:${y}px;--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d}px;--c:${cols[i % cols.length]}`;
      body.appendChild(s); setTimeout(() => s.remove(), 700);
    }
  }
  function pointer() {
    if (fine.matches) {
      const glow = add(body, el("div", "nv-glow")), ring = add(body, el("div", "nv-ring-cur"));
      let gx = -999, gy = -999, rx = -999, ry = -999, tx = -999, ty = -999, raf = 0;
      const move = () => {
        gx += (tx - gx) * .14; gy += (ty - gy) * .14; rx += (tx - rx) * .32; ry += (ty - ry) * .32;
        glow.style.transform = `translate(${gx}px, ${gy}px)`; ring.style.transform = `translate(${rx}px, ${ry}px)`;
        raf = Math.abs(tx - gx) + Math.abs(ty - gy) > .4 ? requestAnimationFrame(move) : 0;
      };
      listen(window, "pointermove", e => {
        if (e.pointerType !== "mouse") return;
        tx = e.clientX; ty = e.clientY; glow.classList.add("on"); ring.classList.toggle("on", fx());
        if (gx < -900) { gx = rx = tx; gy = ry = ty; }
        const t = e.target;
        ring.classList.toggle("big", !!(t.closest && t.closest("a, button, [role=tab], .chip, label, select, summary")));
        if (!raf) raf = requestAnimationFrame(move);
      }, { passive: true });
      listen(document, "pointerleave", () => { glow.classList.remove("on"); ring.classList.remove("on"); });
      listen(window, "pointerdown", () => ring.classList.add("down"), { passive: true });
      listen(window, "pointerup", () => ring.classList.remove("down"), { passive: true });
      undo.push(() => cancelAnimationFrame(raf));

      // Cards: a light under the pointer, and a little tilt towards it
      let lit = null;
      const unlit = () => { if (lit) { lit.classList.remove("nv-tilt"); ["--nv-rx", "--nv-ry", "--mx", "--my"].forEach(p => lit.style.removeProperty(p)); lit = null; } };
      listen(document, "pointermove", e => {
        const card = e.target.closest && e.target.closest("main .glass, main .tc, .nv-card");
        if (card !== lit) unlit();
        if (!card) return;
        lit = card;
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left).toFixed(0) + "px");
        card.style.setProperty("--my", (e.clientY - r.top).toFixed(0) + "px");
        if (!fx() || r.width > 700 || r.height > 520 || !card.matches("a.glass, button.glass, .tc, .nv-card")) return;
        card.classList.add("nv-tilt");
        card.style.setProperty("--nv-ry", (((e.clientX - r.left) / r.width - .5) * 8).toFixed(2) + "deg");
        card.style.setProperty("--nv-rx", ((.5 - (e.clientY - r.top) / r.height) * 8).toFixed(2) + "deg");
      }, { passive: true });
      undo.push(unlit);

      // The dock: icons swell as the pointer passes, like a magnifying glass
      const dock = document.querySelector(".o-dock");
      if (dock) {
        const reset = () => dock.querySelectorAll(".o-dock-item").forEach(i => i.style.removeProperty("--nv-mag"));
        listen(dock, "pointermove", e => {
          if (!fx()) return reset();
          const vertical = getComputedStyle(dock).flexDirection === "column";
          dock.querySelectorAll(":scope > .o-dock-item").forEach(i => {
            const r = i.getBoundingClientRect(), d = vertical ? Math.abs(e.clientY - (r.top + r.height / 2)) : Math.abs(e.clientX - (r.left + r.width / 2));
            i.style.setProperty("--nv-mag", (1 + .32 * Math.max(0, 1 - d / 120)).toFixed(3));
          });
        }, { passive: true });
        listen(dock, "pointerleave", reset);
        undo.push(reset);
      }
    }
    // Sparks from buttons and links you press
    listen(document, "pointerdown", e => {
      if (!fx() || e.button > 0) return;
      const hit = e.target.closest && e.target.closest("button, a, .chip, [role=tab]");
      if (!hit || hit.closest("input, textarea, select, canvas, iframe, .solar")) return;
      const shock = el("i", "nv-shock"); shock.style.left = e.clientX + "px"; shock.style.top = e.clientY + "px"; body.appendChild(shock);
      setTimeout(() => shock.remove(), 560);
      burst(e.clientX, e.clientY, 10, 40);
    }, { passive: true });
  }

  /* ---------- how far down the page you are ---------- */
  function progress() {
    const bar = add(body, el("div", "nv-progress"));
    const set = () => { const s = document.scrollingElement || root, max = s.scrollHeight - innerHeight; bar.style.transform = `scaleX(${max > 4 ? Math.min(1, scrollY / max) : 0})`; };
    listen(window, "scroll", set, { passive: true });
    listen(window, "hashchange", () => setTimeout(set, 60));
    set();
  }

  /* ---------- changing page: a warp jump, the page arrives, its title decodes ---------- */
  const GLYPHS = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&*+=<>";
  function decode(h) {
    if (!h || h.childNodes.length !== 1 || h.firstChild.nodeType !== 3 || h.dataset.nvDecoding) return;
    const final = h.textContent, start = performance.now(), dur = 520;
    h.dataset.nvDecoding = "1";
    const step = now => {
      if (!h.isConnected) { delete h.dataset.nvDecoding; return; }
      const k = Math.min(1, (now - start) / dur), fixed = Math.floor(k * final.length);
      h.textContent = k >= 1 ? final : final.slice(0, fixed) + [...final.slice(fixed)].map(ch => ch === " " ? " " : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]).join("");
      if (k < 1) requestAnimationFrame(step); else delete h.dataset.nvDecoding;
    };
    requestAnimationFrame(step);
  }
  function transitions() {
    let lastId = "";
    const play = () => {
      const v = document.querySelector("main > .view:not([hidden]), main > .subject-view:not([hidden])");
      if (!v || v.id === lastId) return;
      const first = !lastId; lastId = v.id;
      if (still()) return;
      if (fx() && !first) { warp = 1; warpAt = performance.now(); }
      v.classList.remove("nv-enter"); void v.offsetWidth; v.classList.add("nv-enter");
      setTimeout(() => v.classList.remove("nv-enter"), 700);
      if (fx()) setTimeout(() => decode(v.querySelector("h1.page-title, h1")), 60);
    };
    listen(window, "hashchange", () => requestAnimationFrame(play));
    play();
    undo.push(() => document.querySelectorAll(".nv-enter").forEach(v => v.classList.remove("nv-enter")));
  }

  /* ---------- the Nova button in the top bar ---------- */
  function switcher() {
    const bar = document.querySelector(".topbar"), tools = bar && bar.querySelector(".dock");
    if (!bar) return;
    const b = el("button", "nv-switch", `<i aria-hidden="true"></i>Nova`);
    b.type = "button"; b.title = "Nova: colours, effects, or back to Original"; b.setAttribute("aria-haspopup", "dialog"); b.setAttribute("aria-expanded", "false"); b.setAttribute("aria-label", "Nova: colours, effects, or back to Original");
    const crumbs = bar.querySelector(".o-crumbs");
    add(bar, b, crumbs ? crumbs.nextSibling : tools);
    const themes = window.ORBIT_NOVA_THEMES || { aurora: "Aurora" };
    const menu = add(body, el("div", "nv-menu", `<b>Nova</b><p>Orbit's new look. Pick your colours, or go back to Original: none of your work changes.</p>
      <h4>Colours</h4><div class="nv-swatches">${Object.entries(themes).map(([k, n]) => `<button type="button" class="nv-sw" data-t="${k}" aria-pressed="false"><i aria-hidden="true"></i>${esc(n)}</button>`).join("")}</div>
      <h4>Effects</h4><div class="nv-row"><button type="button" data-fx="full" aria-pressed="false">Full</button><button type="button" data-fx="calm" aria-pressed="false">Calm</button></div>
      <button type="button" class="nv-go-orig">Switch to Original</button>`));
    menu.hidden = true; menu.setAttribute("role", "dialog"); menu.setAttribute("aria-label", "Nova");
    const sync = () => {
      menu.querySelectorAll("[data-t]").forEach(s => s.setAttribute("aria-pressed", String(s.dataset.t === root.dataset.nvtheme)));
      menu.querySelectorAll("[data-fx]").forEach(s => s.setAttribute("aria-pressed", String(s.dataset.fx === (root.dataset.nvfx || "full"))));
    };
    const open = show => {
      menu.hidden = !show; b.setAttribute("aria-expanded", String(show));
      if (show) { sync(); const r = b.getBoundingClientRect(); menu.style.top = (r.bottom + 10) + "px"; menu.style.left = Math.max(10, Math.min(innerWidth - 330, r.left)) + "px"; }
    };
    listen(b, "click", e => { e.stopPropagation(); open(menu.hidden); });
    // only a real click outside closes it: saving a colour clicks the matching Settings card in code
    listen(document, "click", e => { if (e.isTrusted && !menu.hidden && !menu.contains(e.target)) open(false); });
    // first in line (capture on window): the dock also listens for Escape, and in Nova it is always open as the rail
    listen(window, "keydown", e => { if (e.key === "Escape" && !menu.hidden) { e.stopPropagation(); open(false); b.focus(); } }, true);
    const mo = new MutationObserver(sync); mo.observe(root, { attributes: true, attributeFilter: ["data-nvtheme", "data-nvfx"] });
    undo.push(() => mo.disconnect());
    listen(menu, "click", e => {
      const t = e.target.closest("[data-t]"), f = e.target.closest("[data-fx]");
      if (t) setPref("novatheme", t.dataset.t, e);
      else if (f) setPref("novafx", f.dataset.fx, e);
      else if (e.target.closest(".nv-go-orig")) {
        open(false); setPref("ui", "original", e);
        if (typeof toast === "function") toast("Back to Original. Switch to Nova again in Settings → Look.");
      }
    });
  }

  /* ---------- Home's dashboard ---------- */
  const TIPS = [
    "Blurt it: write everything you remember on a topic, then check the notes and fill the gaps in another colour.",
    "Spaced repetition beats cramming: come back to a topic after 1 day, then 3, then a week.",
    "Past papers under timed conditions are the closest thing to the real exam. Mark them strictly.",
    "Read the command word: 'describe' asks what happens, 'explain' asks why it happens.",
    "Stuck on a question? Move on and come back. Marks are marks, wherever you pick them up.",
    "Teach it back: if you can explain a topic to someone else in plain words, you know it.",
    "25 minutes of focus, then a 5 minute break. Phone in another room.",
    "Sleep is when memories are saved. A late night of cramming costs more than it gains.",
    "For 6-mark questions, plan for a minute first: a few linked points beat a list of facts.",
    "Show your working in maths and science: method marks are there even if the answer is wrong.",
    "Mix subjects and topics in a session. Switching feels harder but sticks better.",
    "Read the examiner reports: they list the mistakes students make every year.",
    "Check units and significant figures before you move on from a calculation.",
    "Rate your topics honestly. Red is useful: it tells you exactly where your next marks are."
  ];
  const LINES = ["Every session counts.", "Small steps, every day.", "Future you says thanks.", "Aim for progress, not perfect.", "One topic at a time.", "You’ve got this.", "Reach for the stars."];
  const ICON = {
    focus: '<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.5 1.5M9.5 3h5"/>',
    log: '<path d="M5 4h11l3 3v13H5z"/><path d="M9 11h6M9 15h4"/>',
    now: '<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    dice: '<rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1.2"/><circle cx="15" cy="15" r="1.2"/><circle cx="15" cy="9" r="1.2"/><circle cx="9" cy="15" r="1.2"/>',
    vault: '<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><circle cx="12" cy="12" r="3"/><path d="M12 9v-1M15 12h1"/>'
  };
  const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const dayKey = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const fmt = m => (typeof fmtTime === "function" ? fmtTime(m) : m + "m");

  function numbers() {
    const sess = (typeof store !== "undefined" && store.sessions) || [];
    const now = new Date(), today = dayKey(now), byDay = {};
    sess.forEach(s => { byDay[s.date] = (byDay[s.date] || 0) + (+s.minutes || 0); });
    const mins = byDay[today] || 0;
    const total = sess.reduce((a, s) => a + (+s.minutes || 0), 0);
    const d = new Date();
    if (!byDay[dayKey(d)]) d.setDate(d.getDate() - 1);
    let streak = 0; while (byDay[dayKey(d)]) { streak++; d.setDate(d.getDate() - 1); }
    const week = Array.from({ length: 7 }, (_, i) => { const x = new Date(now); x.setDate(x.getDate() - 6 + i); return { m: byDay[dayKey(x)] || 0, l: x.toLocaleDateString("en-GB", { weekday: "narrow" }), today: i === 6 }; });
    const weekly = (typeof settings !== "undefined" && settings.goalMins) || 600;
    const daily = Math.max(15, Math.round(weekly / 7));
    // Levels: each one takes a little longer than the last (level 2 at 30 minutes, 3 at 2 hours, 4 at 4½ hours…)
    const level = Math.floor(Math.sqrt(total / 30)) + 1, from = 30 * (level - 1) ** 2, to = 30 * level ** 2;
    let exam = null;
    try { exam = typeof nextExam === "function" ? nextExam() : null; } catch (e) {}
    let subjects = [];
    try { subjects = typeof window.orbitPlanetData === "function" ? window.orbitPlanetData() : []; } catch (e) {}
    return { mins, total, streak, week, daily, level, lvlPct: Math.round((total - from) / (to - from) * 100), toNext: to - total, exam, subjects };
  }

  function levelUp(n) {
    const box = el("div", "nv-lvlup", `<div><small>Level up</small><b>Level ${n}</b></div>`);
    body.appendChild(box); setTimeout(() => box.remove(), 3100);
    if (fx()) [0, 250, 500].forEach(ms => setTimeout(() => burst(innerWidth / 2, innerHeight / 2, 28, 220), ms));
  }

  function hud() {
    const home = document.getElementById("view-home"), today = document.getElementById("today");
    const hero = home && home.querySelector(".hero");
    if (!today || !hero) return;

    // Under the greeting: a live clock and a line that types itself
    const sub = add(hero, el("div", "nv-sub", `<span class="nv-clock" aria-label="Time now"></span><span class="nv-line" aria-live="off"></span>`));
    const clock = sub.querySelector(".nv-clock"), line = sub.querySelector(".nv-line");
    let li = Math.floor(Math.random() * LINES.length), lc = 0, ldir = 1, lwait = 0;
    const tickLine = () => {
      if (still()) { line.textContent = LINES[li]; return; }
      if (lwait > 0) { lwait--; return; }
      const s = LINES[li]; lc += ldir;
      if (lc >= s.length) { ldir = -1; lwait = 30; } else if (lc <= 0) { ldir = 1; li = (li + 1) % LINES.length; lwait = 4; }
      line.textContent = s.slice(0, Math.max(0, lc));
    };

    const wrap = add(today, el("div", "nv-hud"));
    wrap.innerHTML = `
      <svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="nv-ring-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" class="st1"/><stop offset=".55" class="st2"/><stop offset="1" class="st3"/></linearGradient></defs></svg>
      <div class="nv-col left">
        <a class="nv-card nv-exam" href="#exams" style="--d:0"><p class="nv-k">Next exam <span>Open</span></p>
          <div class="nv-cd"><span><b data-u="d">–</b><small>Days</small></span><span><b data-u="h">–</b><small>Hours</small></span><span><b data-u="m">–</b><small>Mins</small></span><span><b data-u="s">–</b><small>Secs</small></span></div>
          <p class="nv-exam-name"></p></a>
        <div class="nv-card" style="--d:1"><p class="nv-k">Today <a href="#study-log">Log study</a></p>
          <div class="nv-today">
            <div class="nv-ring"><svg viewBox="0 0 100 100"><circle class="bg" cx="50" cy="50" r="42" pathLength="100"/><circle class="fg" cx="50" cy="50" r="42" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/></svg><span><b class="nv-mins">0m</b><small class="nv-goal"></small></span></div>
            <div><p class="nv-stat"><span class="nv-flame" aria-hidden="true">🔥</span><span class="nv-streak"></span></p><p class="nv-stat nv-total"></p></div>
          </div>
          <div class="nv-week" role="img" aria-label="Study time over the last 7 days"></div><div class="nv-days" aria-hidden="true"></div>
          <div class="nv-level"><div class="nv-level-top"><span>Level <b class="nv-lv">1</b></span><span class="nv-lv-next"></span></div><span class="nv-bar"><i class="nv-lv-bar"></i></span></div>
        </div>
      </div>
      <div class="nv-col right">
        <div class="nv-card nv-subj" style="--d:1"><p class="nv-k">Confidence <a href="#grades">Grades</a></p><div class="nv-slist"></div></div>
        <div class="nv-card" style="--d:2"><p class="nv-k">Quick start</p>
          <div class="nv-quick">
            <button type="button" class="nv-q" data-q="focus">${svg(ICON.focus)}Focus timer</button>
            <a class="nv-q" href="#study-log">${svg(ICON.log)}Log study</a>
            <button type="button" class="nv-q" data-q="now">${svg(ICON.now)}What now?</button>
            <button type="button" class="nv-q" data-q="random">${svg(ICON.dice)}Surprise me</button>
            <a class="nv-q" href="#vault">${svg(ICON.vault)}Past papers</a>
            <button type="button" class="nv-q" data-q="search">${svg(ICON.search)}Search</button>
          </div>
        </div>
      </div>`;
    const tipsHTML = TIPS.map(t => `<span>${esc(t)}</span>`).join("");
    const ticker = add(today, el("div", "nv-ticker", `<b>Tip</b><div class="nv-tape"><div style="--t:${TIPS.length * 9}s">${tipsHTML}${tipsHTML}</div></div>`));
    ticker.querySelectorAll(".nv-tape > div > span").forEach((s, i) => { if (i >= TIPS.length) s.setAttribute("aria-hidden", "true"); });

    listen(wrap, "click", e => {
      const q = e.target.closest("[data-q]"); if (!q) return;
      const k = q.dataset.q;
      if (k === "focus") document.getElementById("focus-btn")?.click();
      else if (k === "now") document.getElementById("now-btn")?.click();
      else if (k === "search") document.querySelector(".o-search")?.click();
      else if (k === "random") {
        const s = numbers().subjects; if (!s.length) return;
        // Lean towards the subjects you're least confident in
        const w = s.map(x => 101 - (x.score || 0)), sum = w.reduce((a, b) => a + b, 0);
        let r = Math.random() * sum, i = 0; while (r > w[i] && i < w.length - 1) { r -= w[i]; i++; }
        location.hash = s[i].href;
      }
    });

    const $ = s => wrap.querySelector(s);
    let examAt = 0;
    const seen = {};
    function draw() {
      const n = numbers();
      const nm = $(".nv-exam-name");
      if (n.exam) {
        examAt = new Date(n.exam.start || (n.exam.date + "T09:00")).getTime();
        nm.innerHTML = `<b>${esc(n.exam.subject)} ${esc(n.exam.paper)}</b>${n.exam.title ? ` · ${esc(n.exam.title)}` : ""}<br>${esc(new Date(examAt).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "long" }))}`;
      } else { examAt = 0; nm.textContent = "No exams coming up."; }
      const pct = Math.min(100, Math.round(n.mins / n.daily * 100));
      $(".nv-ring .fg").style.strokeDashoffset = String(100 - pct);
      $(".nv-mins").textContent = n.mins ? fmt(n.mins) : "0m";
      $(".nv-goal").textContent = `of ${fmt(n.daily)}`;
      $(".nv-flame").classList.toggle("on", n.streak > 0);
      $(".nv-streak").innerHTML = n.streak ? `<b>${n.streak}-day</b> streak` : "No streak yet";
      $(".nv-total").innerHTML = `<span aria-hidden="true">⏱</span><span><b>${fmt(n.total)}</b> in total</span>`;
      const top = Math.max(n.daily, ...n.week.map(x => x.m));
      const wk = $(".nv-week"), sig = n.week.map(x => x.m).join();
      if (wk.dataset.sig !== sig) {
        wk.dataset.sig = sig;
        wk.setAttribute("aria-label", "Study time over the last 7 days: " + n.week.map(x => fmt(x.m)).join(", "));
        wk.innerHTML = n.week.map((x, i) => `<span class="${x.today ? "today" : ""}" title="${fmt(x.m)}"><i class="${x.m ? "" : "zero"}" style="--v:${Math.max(6, Math.round(x.m / top * 100))}%;--i:${i}"></i></span>`).join("");
        $(".nv-days").innerHTML = n.week.map(x => `<span class="${x.today ? "today" : ""}">${esc(x.l)}</span>`).join("");
      }
      $(".nv-lv").textContent = n.level;
      $(".nv-lv-next").textContent = `${fmt(n.toNext)} to level ${n.level + 1}`;
      $(".nv-lv-bar").style.width = Math.max(3, n.lvlPct) + "%";
      // Level up: celebrate once, the first time Nova sees the new level
      try {
        const was = +localStorage.getItem("orbit-nova-level") || 0;
        if (n.total > 0 && was && n.level > was) levelUp(n.level);
        if (n.total > 0 && n.level !== was) localStorage.setItem("orbit-nova-level", String(n.level));
      } catch (e) {}
      const list = $(".nv-slist"), ssig = n.subjects.map(s => s.id + s.score).join();
      if (list.dataset.sig !== ssig) {
        list.dataset.sig = ssig;
        list.innerHTML = n.subjects.slice().sort((a, b) => a.score - b.score).map(s =>
          `<a class="nv-s" href="${esc(s.href)}" style="--c:${esc(s.colour || "#2de2c6")}"><i aria-hidden="true"></i>${esc(s.title)}<span>${s.score}%</span><span class="nv-bar"><i style="width:${s.score}%"></i></span></a>`).join("");
      }
      countdown();
    }
    function countdown() {
      const left = Math.max(0, examAt - Date.now()), set = { d: Math.floor(left / 864e5), h: Math.floor(left / 36e5) % 24, m: Math.floor(left / 6e4) % 60, s: Math.floor(left / 1e3) % 60 };
      Object.entries(set).forEach(([k, v]) => {
        const b = $(`[data-u="${k}"]`); const txt = examAt ? (k === "d" ? String(v) : String(v).padStart(2, "0")) : "–";
        if (b.textContent !== txt) { b.textContent = txt; if (seen[k] && !still()) { b.classList.remove("tick"); void b.offsetWidth; b.classList.add("tick"); } seen[k] = 1; }
      });
      clock.textContent = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    }
    const visible = () => !home.hidden && !document.hidden;
    draw();
    every(() => { if (visible()) countdown(); }, 1000);
    every(() => { if (visible()) tickLine(); }, 70);
    every(() => { if (visible()) draw(); }, 20000);
    listen(window, "hashchange", () => { if (!home.hidden) setTimeout(draw, 50); });
    listen(document, "orbit-planets", () => setTimeout(draw, 50));
    // Data arrives from the account a moment after the page opens
    [800, 2500, 6000].forEach(ms => later(draw, ms));
    tickLine();
  }

  /* ---------- a hello, the first time ---------- */
  function hello() {
    let seen = false;
    try { seen = !!localStorage.getItem("orbit-nova-hello2"); localStorage.setItem("orbit-nova-hello2", "1"); } catch (e) { return; }
    if (seen) return;
    later(() => { if (on() && typeof toast === "function") toast("Nova has been rebuilt: press Nova at the top to pick from six colour palettes, or to go back to Original."); }, 1600);
  }

  function build() {
    if (built || !on()) return;
    built = true;
    readPalette();
    [sky, pointer, progress, transitions, switcher, hud, hello].forEach(f => { try { f(); } catch (e) { console.error("Nova:", e); } });
    document.dispatchEvent(new Event("orbit-planets"));
  }
  function teardown() {
    if (!built) return;
    built = false;
    undo.splice(0).reverse().forEach(f => { try { f(); } catch (e) {} });
    document.querySelectorAll(".nv-spark, .nv-shock, .nv-lvlup").forEach(x => x.remove());
    document.dispatchEvent(new Event("orbit-planets"));
  }

  /* ---------- changing palette, effects or interface: the new look wipes in from where you pressed ---------- */
  function setPref(key, val, ev) {
    const run = () => {
      const btn = document.querySelector(`#prefs [data-pref="${key}"][data-val="${val}"]`);
      if (btn) { btn.click(); return; }
      // Settings not built yet: save it straight away
      try { const p = JSON.parse(localStorage.getItem("orbit-prefs") || "{}") || {}; p[key] = val; localStorage.setItem("orbit-prefs", JSON.stringify(p)); } catch (e) {}
      if (typeof prefs !== "undefined") prefs[key] = val;
      if (window.orbitApplyExtras) window.orbitApplyExtras(typeof prefs !== "undefined" ? prefs : undefined);
    };
    if (!document.startViewTransition || still()) { run(); return; }
    const x = ev && ev.clientX ? ev.clientX : innerWidth / 2, y = ev && ev.clientY ? ev.clientY : innerHeight / 2;
    root.style.setProperty("--nv-x", x + "px"); root.style.setProperty("--nv-y", y + "px");
    root.classList.add("nv-wiping");
    try {
      const vt = document.startViewTransition(run);
      const done = () => { root.classList.remove("nv-wiping"); root.style.removeProperty("--nv-x"); root.style.removeProperty("--nv-y"); };
      vt.finished.finally(done); setTimeout(done, 2500); // in case the browser never settles the transition
    } catch (e) { root.classList.remove("nv-wiping"); run(); }
  }
  window.orbitInterface = ui => setPref("ui", ui);
  // Settings' own buttons for these get the wipe too (in Original as well, for the way into Nova)
  document.addEventListener("click", e => {
    const b = e.isTrusted && e.target.closest && e.target.closest('#prefs [data-pref="novatheme"], #prefs [data-pref="novafx"], #prefs [data-pref="ui"]');
    if (!b || !document.startViewTransition || still()) return;
    const cur = { ui: root.dataset.ui === "nova" ? "nova" : "original", novatheme: root.dataset.nvtheme, novafx: root.dataset.nvfx }[b.dataset.pref];
    if (cur === b.dataset.val) return;
    e.stopPropagation(); e.preventDefault();
    setPref(b.dataset.pref, b.dataset.val, e);
  }, true);

  new MutationObserver(() => (on() ? build() : teardown())).observe(root, { attributes: true, attributeFilter: ["data-ui"] });
  build();
})();
