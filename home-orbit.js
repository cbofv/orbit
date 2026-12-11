/* Orbit: the solar system on Home.
   Every subject is a planet going round a central sun, in the site's subject order
   (English Literature closest, Spanish furthest out). A planet's form follows how
   confident you are across that subject's subtopics (the same % as the subject page):
     0%      Star           a small point of light
     1–24%   Dwarf planet
     25–49%  Rocky planet
     50–74%  Ice giant
     75–89%  Gas giant      with faint bands
     90%+    Ringed giant   with rings
   Planets grow smoothly from one size to the next, and colour in as they grow.
   Periods follow Kepler's third law (T ∝ a^1.5), so the inner planets move faster.
   Hover or focus a planet to see its name and stage; click to open the subject.
   It only runs while Home is on screen, and stays still if motion is turned down. */
(function () {
  const view = document.getElementById("view-home");
  if (!view) return;

  const STAGES = [
    { name: "Star", min: 0 },
    { name: "Dwarf planet", min: 1 },
    { name: "Rocky planet", min: 25 },
    { name: "Ice giant", min: 50 },
    { name: "Gas giant", min: 75 },
    { name: "Ringed giant", min: 90 }
  ];
  const stageOf = score => { let i = 0; STAGES.forEach((s, k) => { if (score >= s.min) i = k; }); return i; };
  // Planet radius (before scaling to the screen) for a score: grows steadily, with a step up at each stage
  const radiusFor = score => score <= 0 ? 1.6 : [0, 2.4, 3.8, 5.8, 8.2, 9.8][stageOf(score)] + (score - STAGES[stageOf(score)].min) * .05;
  // How much of the subject's colour shows: planets colour in as they grow
  const tintFor = score => score <= 0 ? .55 : [0, .35, .6, .8, .92, 1][stageOf(score)];

  const T_OUTER = 240; // seconds for the outermost planet to go round once
  const GOLDEN = 2.39996; // starting angles spread by the golden angle so planets never line up

  let root = null, cv = null, ctx = null, list = null, tip = null;
  let W = 0, H = 0, dpr = 1, A = 0, tilt = .35, u = 1, cx = 0, cy = 0;
  let ink = [20, 20, 20], bg = [240, 240, 240], dark = false, font = "system-ui";
  let planets = [], run = false, raf = 0, last = 0, clock = 0, speed = 1, hover = -1, focus = -1, picked = -1, fetched = 0;

  const isLit = i => i === hover || i === focus || i === picked;
  const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("reduce-motion");

  /* ---------- colours: read from the theme so it suits every look ---------- */
  const probe = document.createElement("i");
  function rgbOf(css, fallback) {
    if (!css) return fallback;
    probe.style.color = ""; probe.style.color = css;
    if (!probe.style.color) return fallback;
    document.body.appendChild(probe);
    const c = getComputedStyle(probe).color; probe.remove();
    let m = c.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/);
    if (m) return [+m[1], +m[2], +m[3]];
    m = c.match(/color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/);
    if (m) return [m[1] * 255, m[2] * 255, m[3] * 255];
    return fallback;
  }
  const mix = (a, b, t) => [0, 1, 2].map(i => a[i] + (b[i] - a[i]) * t);
  const rgba = (c, a) => `rgba(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])},${a})`;

  function readTheme() {
    const cs = getComputedStyle(document.getElementById("o") || document.body);
    ink = rgbOf(cs.getPropertyValue("--ink").trim(), [20, 20, 20]);
    bg = rgbOf(cs.getPropertyValue("--bg").trim(), [240, 240, 240]);
    dark = (ink[0] + ink[1] + ink[2]) > (bg[0] + bg[1] + bg[2]);
    font = getComputedStyle(document.body).fontFamily || "system-ui";
    planets.forEach(p => (p.rgb = rgbOf(p.colour, ink)));
  }

  /* ---------- the planets' data, from the subjects' confidence ---------- */
  function refresh() {
    fetched = performance.now();
    if (typeof window.orbitPlanetData !== "function") return;
    let data;
    try { data = window.orbitPlanetData(); } catch (e) { return; }
    const n = data.length;
    planets = data.map((d, i) => {
      const old = planets.find(p => p.id === d.id);
      const a = n > 1 ? .24 + .76 * (i / (n - 1)) : 1;
      return Object.assign(old || { r: 0, tint: 0, born: i * .07, phase: i * GOLDEN }, d, {
        a, T: T_OUTER * Math.pow(a, 1.5), stage: stageOf(d.score), R: radiusFor(d.score), K: tintFor(d.score),
        rgb: old && old.colour === d.colour ? old.rgb : rgbOf(d.colour, ink)
      });
    });
    drawList();
  }

  /* A list of links for keyboards and screen readers; focusing one lights up its planet */
  function drawList() {
    if (!list) return;
    const sig = planets.map(p => p.id + p.score).join("|");
    if (list.dataset.sig === sig) return;
    list.dataset.sig = sig;
    list.innerHTML = planets.map((p, i) => `<li><a href="${p.href}" data-i="${i}">${esc(p.title)}: ${STAGES[p.stage].name}, ${p.score}% confident</a></li>`).join("");
  }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- layout ---------- */
  function size() {
    if (!cv) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = root.clientWidth; H = root.clientHeight; // not the bounding box, which the intro animation scales
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    cv.style.width = W + "px"; cv.style.height = H + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const narrow = W < 600;
    const room = H / 2 - (narrow ? 26 : 34);
    A = Math.min(W / 2 - (narrow ? 22 : 70), 600);
    tilt = Math.max(.24, Math.min(narrow ? .8 : .44, room / A));
    if (A * tilt > room) A = room / tilt;
    A = Math.max(A, 60);
    u = Math.max(.62, Math.min(1.3, A / 430));
    cx = W / 2; cy = H / 2;
  }

  /* ---------- drawing ---------- */
  function place(p, t) {
    const th = p.phase + (2 * Math.PI * t) / p.T, a = p.a * A;
    const z = Math.sin(th); // 1: nearest to you, -1: furthest away
    return { x: cx + Math.cos(th) * a, y: cy + z * a * tilt, z, th };
  }

  function drawOrbit(p, i) {
    const lit = isLit(i);
    ctx.beginPath();
    ctx.ellipse(cx, cy, p.a * A, p.a * A * tilt, 0, 0, Math.PI * 2);
    ctx.lineWidth = lit ? 1.2 : 1;
    ctx.strokeStyle = rgba(ink, lit ? (dark ? .34 : .28) : (dark ? .1 : .085));
    ctx.stroke();
  }

  function drawSun(t) {
    const pulse = 1 + Math.sin(t * .9) * .05, R = 46 * u * pulse;
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R);
    g.addColorStop(0, rgba(ink, dark ? .3 : .22));
    g.addColorStop(.25, rgba(ink, dark ? .1 : .07));
    g.addColorStop(1, rgba(ink, 0));
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = rgba(ink, 1);
    ctx.beginPath(); ctx.arc(cx, cy, 6.5 * u, 0, Math.PI * 2); ctx.fill();
  }

  function ring(P, r, col, half) {
    // half 0: the back half (behind the planet), 1: the front half
    ctx.save();
    ctx.translate(P.x, P.y); ctx.rotate(-.32);
    ctx.lineCap = "round";
    [[2.25, .55, 1.4], [1.75, .32, 2.6]].forEach(([k, al, lw]) => {
      ctx.beginPath();
      ctx.ellipse(0, 0, r * k, r * k * .3, 0, half ? 0 : Math.PI, half ? Math.PI : Math.PI * 2);
      ctx.lineWidth = lw * u; ctx.strokeStyle = rgba(col, al);
      ctx.stroke();
    });
    ctx.restore();
  }

  function drawBody(p, P, i, t) {
    const depth = 1 + P.z * .14, r = p.r * u * depth;
    if (r <= .05) return;
    const lit = isLit(i);
    const col = mix(ink, p.rgb, p.tint);

    // Still a star: a soft point of light that twinkles
    if (p.score <= 0) {
      const tw = still() ? 1 : .75 + .25 * Math.sin(t * 2.2 + i * 1.7);
      const g = ctx.createRadialGradient(P.x, P.y, 0, P.x, P.y, r * 5);
      g.addColorStop(0, rgba(col, .5 * tw)); g.addColorStop(1, rgba(col, 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(P.x, P.y, r * 5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = rgba(col, .55 * tw); ctx.lineWidth = .8; ctx.lineCap = "round";
      const L = r * (2.6 + tw * 1.2);
      ctx.beginPath(); ctx.moveTo(P.x - L, P.y); ctx.lineTo(P.x + L, P.y); ctx.moveTo(P.x, P.y - L); ctx.lineTo(P.x, P.y + L); ctx.stroke();
      ctx.fillStyle = rgba(mix(col, [255, 255, 255], dark ? .5 : .1), 1);
      ctx.beginPath(); ctx.arc(P.x, P.y, r, 0, Math.PI * 2); ctx.fill();
      if (lit) focusRing(P, r * 3.2);
      return;
    }

    if (p.stage >= 5) ring(P, r, col, 0);
    // A sphere lit from the sun's side
    const dx = cx - P.x, dy = cy - P.y, d = Math.hypot(dx, dy) || 1;
    const lx = P.x + (dx / d) * r * .45, ly = P.y + (dy / d) * r * .45;
    const g = ctx.createRadialGradient(lx, ly, r * .1, P.x, P.y, r * 1.05);
    g.addColorStop(0, rgba(mix(col, [255, 255, 255], .28), 1));
    g.addColorStop(.55, rgba(col, 1));
    g.addColorStop(1, rgba(mix(col, bg, dark ? .55 : .35), 1));
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(P.x, P.y, r, 0, Math.PI * 2); ctx.fill();
    // Gas giants: two faint bands
    if (p.stage >= 4) {
      ctx.save();
      ctx.beginPath(); ctx.arc(P.x, P.y, r, 0, Math.PI * 2); ctx.clip();
      ctx.fillStyle = rgba(mix(col, bg, .5), .28);
      ctx.fillRect(P.x - r, P.y - r * .32, r * 2, r * .2);
      ctx.fillRect(P.x - r, P.y + r * .22, r * 2, r * .14);
      ctx.restore();
    }
    if (p.stage >= 5) ring(P, r, col, 1);
    if (lit) focusRing(P, r + 5);
  }

  function focusRing(P, r) {
    ctx.beginPath(); ctx.arc(P.x, P.y, r, 0, Math.PI * 2);
    ctx.lineWidth = 1; ctx.strokeStyle = rgba(ink, .45); ctx.stroke();
  }

  function drawLabel(p, P, i) {
    const lit = isLit(i);
    const narrow = W < 600;
    if (narrow && !lit) return;
    const r = p.r * u * (1 + P.z * .14);
    const y = P.y + Math.max(r, 3) + (p.stage >= 5 ? r * .45 : 0) + 13;
    ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
    ctx.font = `${lit ? 600 : 500} ${narrow ? 11 : 11.5}px ${font}`;
    ctx.fillStyle = rgba(ink, lit ? .95 : (P.z < 0 ? .32 : .5));
    ctx.fillText(p.title, P.x, y);
    if (lit) {
      ctx.font = `400 11px ${font}`;
      ctx.fillStyle = rgba(ink, .55);
      ctx.fillText(`${STAGES[p.stage].name} · ${p.score}%`, P.x, y + 14);
    }
  }

  function frame(now) {
    const dt = Math.min(.05, (now - (last || now)) / 1000);
    last = now;
    const calm = still();
    if (now - fetched > 1500) refresh();
    // Time slows to a stop while you hover a planet, so it's easy to click
    const want = hover >= 0 || focus >= 0 || picked >= 0 ? 0 : 1;
    speed += (want - speed) * (1 - Math.exp(-dt * 4));
    if (!calm) clock += dt * speed;
    const t = calm ? 30 : clock;
    // Grow (or shrink) towards each planet's size, after a short staggered start
    const k = 1 - Math.exp(-dt * 2.6);
    planets.forEach(p => {
      if (calm) { p.r = p.R; p.tint = p.K; return; }
      if (p.born > 0) { p.born -= dt; return; }
      p.r += (p.R - p.r) * k; p.tint += (p.K - p.tint) * k;
    });

    ctx.clearRect(0, 0, W, H);
    planets.forEach(drawOrbit);
    const pos = planets.map(p => place(p, t));
    planets.forEach((p, i) => (p.P = pos[i]));
    // far side first, then the sun, then the near side
    const order = planets.map((p, i) => i).sort((a, b) => pos[a].z - pos[b].z);
    order.forEach(i => pos[i].z < 0 && drawBody(planets[i], pos[i], i, t));
    drawSun(calm ? 0 : t);
    order.forEach(i => pos[i].z >= 0 && drawBody(planets[i], pos[i], i, t));
    order.forEach(i => drawLabel(planets[i], pos[i], i));

    if (run && !calm) raf = requestAnimationFrame(frame);
  }
  const redraw = () => { if (!run) return; cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); };

  /* ---------- pointer: hover to see, click to open ---------- */
  function hit(e) {
    const b = cv.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top;
    let best = -1, bd = Infinity;
    planets.forEach((p, i) => {
      if (!p.P) return;
      const d = Math.hypot(p.P.x - x, p.P.y - y), reach = Math.max(p.r * u + 10, 18) + (i === hover ? 10 : 0); // a little extra for the planet you're on
      if (d < reach && d < bd) { bd = d; best = i; }
    });
    return best;
  }
  function setHover(i) {
    if (i === hover) return;
    hover = i; cv.style.cursor = i >= 0 ? "pointer" : "";
    if (still()) redraw();
  }
  function attach() {
    cv.addEventListener("pointermove", e => { if (e.pointerType !== "touch") setHover(hit(e)); });
    cv.addEventListener("pointerleave", () => setHover(-1));
    cv.addEventListener("click", e => {
      let i = hit(e);
      if (i < 0 && e.pointerType === "mouse") i = hover;
      // On a touch screen the first tap shows a planet's name, the second opens it
      if (e.pointerType === "touch" || (e.pointerType === undefined && matchMedia("(hover: none)").matches)) {
        if (i >= 0 && picked !== i) { picked = i; if (still()) redraw(); return; }
        if (i < 0) { picked = -1; if (still()) redraw(); return; }
      }
      if (i >= 0) location.hash = planets[i].href;
    });
    list.addEventListener("focusin", e => { const a = e.target.closest("[data-i]"); focus = a ? +a.dataset.i : -1; if (still()) redraw(); });
    list.addEventListener("focusout", () => { focus = -1; if (still()) redraw(); });
  }

  /* ---------- start and stop with Home ---------- */
  function mount() {
    const box = document.getElementById("solar");
    if (!box || box === root) return;
    root = box;
    root.innerHTML = `<canvas class="solar-cv" aria-hidden="true"></canvas>
      <ul class="solar-list" aria-label="Your subjects"></ul>
      <p class="solar-cap">Each subject starts as a star and grows into a giant as your confidence rises.${matchMedia("(hover: none)").matches ? " Tap a planet to see which it is." : ""}</p>`;
    cv = root.querySelector("canvas"); ctx = cv.getContext("2d");
    list = root.querySelector(".solar-list");
    new ResizeObserver(() => { if (run) { size(); redraw(); } }).observe(root);
    attach();
    refresh(); readTheme();
    if (run) { size(); redraw(); }
  }

  function update() {
    mount();
    const want = !!root && !view.hidden && !document.hidden;
    if (want && !run) { run = true; last = 0; refresh(); readTheme(); size(); redraw(); }
    else if (!want && run) { run = false; cancelAnimationFrame(raf); picked = -1; }
  }
  document.addEventListener("orbit-planets", () => { update(); refresh(); redraw(); });
  new MutationObserver(update).observe(view, { attributes: true, attributeFilter: ["hidden"] });
  new MutationObserver(() => { if (run) { readTheme(); redraw(); } }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-palette", "data-tone", "class"] });
  document.addEventListener("visibilitychange", update);
  matchMedia("(prefers-reduced-motion: reduce)").addEventListener?.("change", redraw);
  update();
})();
