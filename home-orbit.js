/* The Orchard: the orbit animation behind the home greeting.
   A small planetary system drawn on a canvas, using real orbital maths:
   - each planet moves on an ellipse with the star at one focus (Kepler's 1st law)
   - it speeds up near the star and slows down far away, found by solving
     Kepler's equation M = E − e·sin E each frame (Kepler's 2nd law); the outer
     planet sweeps a shaded sector to show the "equal areas in equal times"
   - periods follow T ∝ a^1.5, so outer planets take longer (Kepler's 3rd law)
   The orbits are tilted and seen at an angle, so planets pass behind the star.
   It only runs while Home is on screen, and stays still if the device asks for reduced motion. */
(function () {
  const hero = document.querySelector("#view-home .hero");
  const view = document.getElementById("view-home");
  if (!hero || !view) return;
  const cv = document.createElement("canvas");
  cv.className = "hero-orbit";
  cv.setAttribute("aria-hidden", "true");
  hero.prepend(cv);
  const ctx = cv.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion: reduce)");

  // a: semi-major axis (fraction of the largest), e: eccentricity, w: angle of the
  // closest point, p: starting phase, r: planet radius (px), k: strength of its colour.
  // Every colour is the theme's own ink colour, so it suits each tone and palette.
  const PLANETS = [
    { a: .30, e: .20, w: 0.6, p: 0.0, r: 3.0, k: .75 },
    { a: .50, e: .08, w: 2.4, p: 2.1, r: 4.2, k: .9, moon: true },
    { a: .78, e: .32, w: 4.1, p: 4.0, r: 3.4, k: .7 },
    { a: 1.0, e: .45, w: 5.3, p: 1.3, r: 4.6, k: 1, sweep: true }
  ];
  const T_OUTER = 46; // seconds for the outer planet to go round once
  const TRAIL = 70;

  let W = 0, H = 0, dpr = 1, A = 0, tilt = .3, ink = "#000", dark = false, run = false, raf = 0, t0 = performance.now();
  PLANETS.forEach(pl => { pl.T = T_OUTER * Math.pow(pl.a, 1.5); pl.trail = []; });
  // An asteroid belt between the 2nd and 3rd planets: inner rocks overtake outer ones (T ∝ a^1.5)
  const BELT = Array.from({ length: 90 }, (_, i) => { const a = .6 + Math.random() * .1; return { a, T: T_OUTER * Math.pow(a, 1.5), p: Math.random() * Math.PI * 2, r: .6 + Math.random() * .8 }; });

  function size() {
    const r = cv.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    A = Math.min(W * .4, 480);
    tilt = Math.min(.36, (H * .46) / (A * 1.1));
    const cs = getComputedStyle(document.getElementById("o") || document.body);
    ink = cs.getPropertyValue("--ink").trim() || "#111";
    dark = /navy|obsidian/.test(document.documentElement.dataset.palette || "");
    PLANETS.forEach(pl => (pl.c = alpha(ink, pl.k)));
    PLANETS.forEach(pl => (pl.trail = []));
  }

  // Solve Kepler's equation for the eccentric anomaly E (Newton's method)
  function kepler(M, e) {
    let E = e < .8 ? M : Math.PI;
    for (let i = 0; i < 8; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
    return E;
  }
  // Position at time t: in the orbit's plane, then turned and squashed for the viewing angle
  function place(pl, t, scale) {
    const a = pl.a * scale, e = pl.e, b = a * Math.sqrt(1 - e * e);
    const M = (2 * Math.PI * t) / pl.T + pl.p;
    const E = kepler(((M % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI), e);
    const x = a * (Math.cos(E) - e), y = b * Math.sin(E);
    const cw = Math.cos(pl.w), sw = Math.sin(pl.w);
    const X = x * cw - y * sw, Y = x * sw + y * cw;
    return { x: X, y: Y * tilt, z: Y }; // z < 0: the far side, behind the star
  }

  function alpha(col, a) { return `color-mix(in srgb, ${col} ${Math.round(a * 100)}%, transparent)`; }

  function drawOrbit(pl) {
    const a = pl.a * A, e = pl.e, b = a * Math.sqrt(1 - e * e);
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.scale(1, tilt);
    ctx.rotate(pl.w);
    ctx.beginPath();
    ctx.ellipse(-a * e, 0, a, b, 0, 0, Math.PI * 2);
    ctx.restore();
    ctx.lineWidth = 1;
    ctx.strokeStyle = alpha(ink, dark ? .3 : .24);
    ctx.stroke();
  }

  function drawStar(cx, cy) {
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 40);
    g.addColorStop(0, alpha(ink, .28));
    g.addColorStop(.3, alpha(ink, .08));
    g.addColorStop(1, alpha(ink, 0));
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(cx, cy, 40, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = alpha(ink, .35); ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(cx, cy, 9, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = ink;
    ctx.beginPath(); ctx.arc(cx, cy, 4.5, 0, Math.PI * 2); ctx.fill();
  }

  function drawPlanet(pl, P, cx, cy, t) {
    // trail
    for (let i = 1; i < pl.trail.length; i++) {
      const p0 = pl.trail[i - 1], p1 = pl.trail[i];
      ctx.strokeStyle = alpha(ink, (i / pl.trail.length) * .5 * pl.k);
      ctx.lineWidth = pl.r * .7 * (i / pl.trail.length);
      ctx.beginPath(); ctx.moveTo(cx + p0.x, cy + p0.y); ctx.lineTo(cx + p1.x, cy + p1.y); ctx.stroke();
    }
    const behind = P.z < 0 && Math.hypot(P.x, P.y) < 30;
    ctx.globalAlpha = behind ? .35 : 1;
    const s = 1 + (P.z / (pl.a * A)) * .18; // a little bigger when nearer
    ctx.fillStyle = pl.c;
    ctx.beginPath(); ctx.arc(cx + P.x, cy + P.y, pl.r * s, 0, Math.PI * 2); ctx.fill();
    if (pl.moon) {
      const ang = (t / 3.2) * Math.PI * 2, mr = 13;
      ctx.strokeStyle = alpha(ink, .12); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.ellipse(cx + P.x, cy + P.y, mr, mr * tilt * 1.4, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = alpha(ink, .55);
      ctx.beginPath(); ctx.arc(cx + P.x + Math.cos(ang) * mr, cy + P.y + Math.sin(ang) * mr * tilt * 1.4, 1.6, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  // Kepler's 2nd law: the line to the star sweeps a shaded sector over the last few seconds
  function drawSweep(pl, t, cx, cy) {
    const span = pl.T / 12, n = 24;
    ctx.beginPath(); ctx.moveTo(cx, cy);
    for (let i = 0; i <= n; i++) { const P = place(pl, t - span + (span * i) / n, A); ctx.lineTo(cx + P.x, cy + P.y); }
    ctx.closePath();
    ctx.fillStyle = alpha(ink, dark ? .08 : .06);
    ctx.fill();
    const P = place(pl, t, A);
    ctx.strokeStyle = alpha(ink, .4); ctx.lineWidth = 1;
    ctx.setLineDash([3, 4]);
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + P.x, cy + P.y); ctx.stroke();
    ctx.setLineDash([]);
  }

  function frame(now) {
    const t = still.matches ? 12 : (now - t0) / 1000;
    ctx.clearRect(0, 0, W, H);
    const cx = W / 2, cy = H / 2;
    PLANETS.forEach(drawOrbit);
    const pos = PLANETS.map(pl => {
      const P = place(pl, t, A);
      if (!still.matches) { pl.trail.push(P); if (pl.trail.length > TRAIL) pl.trail.shift(); }
      return P;
    });
    PLANETS.forEach(pl => pl.sweep && drawSweep(pl, t, cx, cy));
    ctx.fillStyle = alpha(ink, dark ? .45 : .35);
    BELT.forEach(r => { const ang = (2 * Math.PI * t) / r.T + r.p, x = Math.cos(ang) * r.a * A, y = Math.sin(ang) * r.a * A; ctx.fillRect(cx + x, cy + y * tilt, r.r, r.r); });
    // far side first, then the star, then the near side
    PLANETS.forEach((pl, i) => pos[i].z < 0 && drawPlanet(pl, pos[i], cx, cy, t));
    drawStar(cx, cy);
    PLANETS.forEach((pl, i) => pos[i].z >= 0 && drawPlanet(pl, pos[i], cx, cy, t));
    if (run && !still.matches) raf = requestAnimationFrame(frame);
  }

  function update() {
    const want = !view.hidden && !document.hidden;
    if (want && !run) { run = true; size(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); }
    else if (!want && run) { run = false; cancelAnimationFrame(raf); }
  }
  new MutationObserver(update).observe(view, { attributes: true, attributeFilter: ["hidden"] });
  new MutationObserver(() => run && size()).observe(document.documentElement, { attributes: true, attributeFilter: ["data-palette", "data-tone"] });
  document.addEventListener("visibilitychange", update);
  window.addEventListener("resize", () => { if (run) { size(); if (still.matches) frame(performance.now()); } });
  still.addEventListener?.("change", () => { if (run) { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); } });
  update();
})();
