/* Orbit: the 3D solar system on Home.
   Every subject is a glowing white planet going round a central sun, in the site's
   subject order (English Literature closest, Spanish furthest out). A planet's form
   follows how confident you are across that subject's subtopics (the same % as the
   subject page):
     0%      Star           a small twinkling point of light
     1–24%   Dwarf planet
     25–49%  Rocky planet
     50–74%  Ice giant
     75–89%  Gas giant      with faint bands
     90%+    Ringed giant   with rings
   Planets grow smoothly from one size to the next, and glow brighter as they grow.
   It's drawn in true perspective: a camera looks down on the orbital plane and turns
   slowly round it, nearer things are bigger, and distant stars shift as it turns.
   Drag to turn and tilt the view. Periods follow Kepler's third law (T ∝ a^1.5).
   Hover or focus a planet to see its name and stage; click to open the subject.
   It only runs while Home is on screen; with motion turned down nothing moves by itself.
   A look can set --solar-look: night on the box for a deep blue night sky: blue-white
   stars, an icy sun, planets with blue atmospheres, the odd shooting star, and a warp
   when you click a planet (and a short one when Home first appears). */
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
  // Planet radius in px (before perspective and screen scaling): grows steadily, with a step up at each stage
  const radiusFor = score => score <= 0 ? 1.7 : [0, 2.6, 4, 6, 8.4, 10][stageOf(score)] + (score - STAGES[stageOf(score)].min) * .05;
  // How strongly a planet glows: brighter as it grows
  const glowFor = score => score <= 0 ? .9 : [0, .45, .6, .75, .9, 1][stageOf(score)];

  const T_OUTER = 240;    // seconds for the outermost planet to go round once
  const YAW_SPEED = .022; // radians a second the camera drifts round the system
  const GOLDEN = 2.39996; // starting angles spread by the golden angle so planets never line up
  const D = 2.7;          // the camera's distance from the sun (the outer orbit is 1)
  const WHITE = [255, 255, 255];
  const WARP_MS = 1150, ARRIVE_MS = 950;
  // Colours: plain white (the default), or the night sky's blues
  const MONO = { star: WHITE, orbit: WHITE, sun: WHITE, corona: WHITE, halo: WHITE, hi: WHITE, mid: [236, 236, 236], lo: [150, 150, 150], band: [120, 120, 120], ring: WHITE, atmo: null };
  const NIGHT = { star: [214, 228, 255], orbit: [150, 184, 255], sun: [238, 245, 255], corona: [112, 160, 255], halo: [96, 148, 255],
    hi: [246, 250, 255], mid: [176, 202, 246], lo: [28, 52, 112], band: [58, 92, 168], ring: [176, 204, 255], atmo: [104, 168, 255] };
  let C = MONO, night = false;

  let root = null, cv = null, ctx = null, list = null;
  let W = 0, H = 0, dpr = 1, F = 300, u = 1, cx = 0, cy = 0, narrow = false;
  let ink = [230, 230, 230], font = "system-ui";
  let yaw = .6, pitch = .4, basePitch = .4, yawV = 0, pitchV = 0;
  let planets = [], run = false, raf = 0, last = 0, clock = 0, speed = 1, hover = -1, focus = -1, picked = -1, fetched = 0;
  let drag = null;
  let warp = null, arrive = 0, arrived = false, streaks = [], dust = [], meteor = null, nextMeteor = 6;

  const isLit = i => i === hover || i === focus || i === picked;
  const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("reduce-motion");
  const rgba = (c, a) => `rgba(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])},${Math.max(0, Math.min(1, a))})`;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // Distant stars on a big sphere round the system: they shift as the camera turns
  const STARS = Array.from({ length: 110 }, (_, i) => {
    const y = 1 - (2 * (i + .5)) / 110, r = Math.sqrt(1 - y * y), th = i * GOLDEN;
    return { x: Math.cos(th) * r * 7, y: y * 7, z: Math.sin(th) * r * 7, b: .18 + ((i * 37) % 10) / 22, tw: (i * 1.7) % 6.28 };
  });

  function readTheme() {
    const cs = getComputedStyle(root && root.isConnected ? root : document.getElementById("o") || document.body); // the solar box, so a look can give it its own ink
    const probe = document.createElement("i");
    probe.style.color = cs.getPropertyValue("--ink").trim() || "#e6e6e6";
    document.body.appendChild(probe);
    const m = getComputedStyle(probe).color.match(/([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/);
    probe.remove();
    if (m) ink = [+m[1], +m[2], +m[3]];
    night = cs.getPropertyValue("--solar-look").trim() === "night";
    C = night ? NIGHT : MONO;
    font = getComputedStyle(document.body).fontFamily || "system-ui";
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
      const a = n > 1 ? .25 + .75 * (i / (n - 1)) : 1;
      return Object.assign(old || { r: 0, glow: 0, born: .3 + i * .07, phase: i * GOLDEN }, d, {
        a, T: T_OUTER * Math.pow(a, 1.5), stage: stageOf(d.score), R: radiusFor(d.score), G: glowFor(d.score)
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

  /* ---------- camera and layout ---------- */
  function size() {
    if (!cv) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = root.clientWidth; H = root.clientHeight; // not the bounding box, which the intro animation scales
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    cv.style.width = W + "px"; cv.style.height = H + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    narrow = W < 600;
    dust = Array.from({ length: Math.round(W * H / 3200) }, (_, i) => ({ x: ((i * 7919) % 1000) / 1000 * W, y: ((i * 104729) % 997) / 997 * H, b: .08 + ((i * 31) % 9) / 40, tw: i * 2.1 }));
    basePitch = narrow ? .72 : .4;
    if (!drag && !pitchV) pitch = pitch || basePitch;
    fit();
  }
  // Scale so the outer orbit fits the space, whatever the tilt. Perspective makes the far
  // side smaller than the near side, so the sun sits a little above the middle.
  function fit() {
    const top = narrow ? 14 : 10, bottom = narrow ? 34 : 50, half = W / 2 - (narrow ? 18 : 50);
    const sp = Math.max(Math.sin(pitch), .1), c = Math.cos(pitch);
    const up = sp / (D + c), down = sp / (D - c); // how far the far and near edges reach, per unit of F
    F = Math.min(half * (D - c * .35), (H - top - bottom) / (up + down), 760 * D);
    F = Math.max(F, 80);
    u = Math.max(.62, Math.min(1.3, F / D / 430));
    const spare = Math.max(0, H - top - bottom - (up + down) * F); // when it's flatter than the space allows, centre it
    cx = W / 2; cy = top + spare / 2 + up * F;
  }
  // World (x, y, z) to screen: turn by yaw, tilt by pitch, then perspective
  function project(x, y, z) {
    const cyw = Math.cos(yaw), syw = Math.sin(yaw);
    const x1 = x * cyw - z * syw, z1 = x * syw + z * cyw;
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const y2 = y * cp + z1 * sp, depth = D + z1 * cp - y * sp;
    const k = F / Math.max(depth, .05);
    return { x: cx + x1 * k, y: cy - y2 * k, depth, k: D / Math.max(depth, .05) };
  }

  /* ---------- drawing ---------- */
  function drawStars(t, calm) {
    if (night) dust.forEach(d => {
      const tw = calm ? 1 : .6 + .4 * Math.sin(t * .8 + d.tw);
      ctx.fillStyle = rgba(C.star, d.b * tw);
      ctx.fillRect(d.x, d.y, .9, .9);
    });
    STARS.forEach(s => {
      const P = project(s.x, s.y, s.z);
      if (P.depth < .3 || P.x < -2 || P.x > W + 2 || P.y < -2 || P.y > H + 2) return;
      const tw = calm ? 1 : .7 + .3 * Math.sin(t * 1.3 + s.tw);
      ctx.fillStyle = rgba(C.star, s.b * tw);
      ctx.beginPath(); ctx.arc(P.x, P.y, .75 + s.b, 0, Math.PI * 2); ctx.fill();
      if (night && s.b > .5) { ctx.fillStyle = rgba(C.halo, .12 * tw); ctx.beginPath(); ctx.arc(P.x, P.y, 3.2 + s.b * 2, 0, Math.PI * 2); ctx.fill(); }
    });
  }

  // Now and then, a shooting star crosses the night sky
  function drawMeteor(dt, calm) {
    if (!night || calm) return;
    nextMeteor -= dt;
    if (!meteor && nextMeteor <= 0) {
      const a = .5 + Math.random() * .35, left = Math.random() < .5;
      meteor = { x: left ? Math.random() * W * .5 : W * .5 + Math.random() * W * .5, y: Math.random() * H * .35, vx: (left ? 1 : -1) * Math.cos(a) * 620, vy: Math.sin(a) * 620, life: 0 };
      nextMeteor = 7 + Math.random() * 9;
    }
    if (!meteor) return;
    meteor.life += dt; meteor.x += meteor.vx * dt; meteor.y += meteor.vy * dt;
    const al = Math.sin(Math.min(1, meteor.life / .9) * Math.PI), L = .16;
    const g = ctx.createLinearGradient(meteor.x, meteor.y, meteor.x - meteor.vx * L, meteor.y - meteor.vy * L);
    g.addColorStop(0, rgba(C.hi, .85 * al)); g.addColorStop(1, rgba(C.corona, 0));
    ctx.strokeStyle = g; ctx.lineWidth = 1.3; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(meteor.x, meteor.y); ctx.lineTo(meteor.x - meteor.vx * L, meteor.y - meteor.vy * L); ctx.stroke();
    if (meteor.life > .9) meteor = null;
  }

  function drawOrbit(p, i) {
    const lit = isLit(i), N = 72, pts = [];
    for (let k = 0; k <= N; k++) { const th = (k / N) * Math.PI * 2; pts.push(project(Math.cos(th) * p.a, 0, Math.sin(th) * p.a)); }
    ctx.lineWidth = lit ? 1.2 : 1;
    for (let k = 0; k < N; k++) {
      const a = pts[k], b = pts[k + 1], near = Math.max(0, Math.min(1, (D + 1 - (a.depth + b.depth) / 2) / 2));
      ctx.strokeStyle = rgba(C.orbit, lit ? .32 + near * .25 : (night ? .06 : .045) + near * (night ? .13 : .11));
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }
  }

  function drawSun(t, calm) {
    const P = project(0, 0, 0), s = P.k * u, pulse = calm ? 1 : 1 + Math.sin(t * .9) * .05;
    const R = 70 * s * pulse;
    const g = ctx.createRadialGradient(P.x, P.y, 0, P.x, P.y, R);
    g.addColorStop(0, rgba(C.sun, .55));
    g.addColorStop(.12, rgba(C.corona, night ? .3 : .22));
    g.addColorStop(.4, rgba(C.corona, night ? .08 : .05));
    g.addColorStop(1, rgba(C.corona, 0));
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(P.x, P.y, R, 0, Math.PI * 2); ctx.fill();
    if (night) { // a wide, faint blue haze round the sun
      const h = ctx.createRadialGradient(P.x, P.y, 0, P.x, P.y, R * 3.2);
      h.addColorStop(0, rgba(C.corona, .1)); h.addColorStop(1, rgba(C.corona, 0));
      ctx.fillStyle = h; ctx.beginPath(); ctx.arc(P.x, P.y, R * 3.2, 0, Math.PI * 2); ctx.fill();
    }
    const core = ctx.createRadialGradient(P.x, P.y, 0, P.x, P.y, 8 * s);
    core.addColorStop(0, rgba(WHITE, 1)); core.addColorStop(.7, rgba(C.sun, .95)); core.addColorStop(1, rgba(C.sun, 0));
    ctx.fillStyle = core;
    ctx.beginPath(); ctx.arc(P.x, P.y, 8 * s, 0, Math.PI * 2); ctx.fill();
  }

  function halo(P, r, a) {
    const g = ctx.createRadialGradient(P.x, P.y, r * .5, P.x, P.y, r * 3.4);
    g.addColorStop(0, rgba(C.halo, a)); g.addColorStop(.35, rgba(C.halo, a * .3)); g.addColorStop(1, rgba(C.halo, 0));
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(P.x, P.y, r * 3.4, 0, Math.PI * 2); ctx.fill();
  }

  // Rings lie flat in the orbital plane, so they look as tilted as the orbits do
  function ring(p, P, r, front) {
    const ry = Math.max(.08, Math.sin(pitch)), from = front ? 0 : Math.PI, to = front ? Math.PI : Math.PI * 2;
    [[2.3, .5, 1.4], [1.8, .28, 2.4]].forEach(([k, al, lw]) => {
      ctx.beginPath(); ctx.ellipse(P.x, P.y, r * k, r * k * ry, 0, from, to);
      ctx.lineWidth = lw * u * P.k; ctx.strokeStyle = rgba(C.ring, al * p.glow); ctx.stroke();
    });
  }

  function drawBody(p, i, t, calm) {
    const P = p.P, r = p.r * u * P.k;
    if (r <= .05) return;
    const lit = isLit(i);

    // Still a star: a bright point with a soft halo and a twinkle
    if (p.score <= 0) {
      const tw = calm ? 1 : .7 + .3 * Math.sin(t * 2.2 + i * 1.7);
      halo(P, r * 1.4, .45 * tw * (p.r / p.R || 0));
      ctx.strokeStyle = rgba(C.star, .6 * tw); ctx.lineWidth = .8; ctx.lineCap = "round";
      const L = r * (2.8 + tw * 1.4);
      ctx.beginPath(); ctx.moveTo(P.x - L, P.y); ctx.lineTo(P.x + L, P.y); ctx.moveTo(P.x, P.y - L); ctx.lineTo(P.x, P.y + L); ctx.stroke();
      ctx.fillStyle = rgba(WHITE, 1);
      ctx.beginPath(); ctx.arc(P.x, P.y, r, 0, Math.PI * 2); ctx.fill();
      if (lit) focusRing(P, r * 3.4);
      return;
    }

    halo(P, r, .32 * p.glow + (lit ? .12 : 0));
    if (p.stage >= 5) ring(p, P, r, false);
    // A white sphere, brightest on the side facing the sun
    const S = project(0, 0, 0), dx = S.x - P.x, dy = S.y - P.y, d = Math.hypot(dx, dy) || 1;
    const lx = P.x + (dx / d) * r * .4, ly = P.y + (dy / d) * r * .4;
    if (night) { // the far side sinks into a deep blue night
      const nx = P.x + (dx / d) * r * .55, ny = P.y + (dy / d) * r * .55;
      const g = ctx.createRadialGradient(nx, ny, r * .05, nx, ny, r * 1.9);
      g.addColorStop(0, rgba(C.hi, 1)); g.addColorStop(.38, rgba(C.mid, 1)); g.addColorStop(.78, rgba(C.lo, 1)); g.addColorStop(1, rgba([10, 20, 48], 1));
      ctx.fillStyle = g;
    } else {
      const g = ctx.createRadialGradient(lx, ly, r * .05, P.x, P.y, r);
      g.addColorStop(0, rgba(WHITE, 1));
      g.addColorStop(.6, rgba([236, 236, 236], 1));
      g.addColorStop(1, rgba([150, 150, 150], 1));
      ctx.fillStyle = g;
    }
    ctx.beginPath(); ctx.arc(P.x, P.y, r, 0, Math.PI * 2); ctx.fill();
    // Gas giants: faint bands
    if (p.stage >= 4) {
      ctx.save();
      ctx.beginPath(); ctx.arc(P.x, P.y, r, 0, Math.PI * 2); ctx.clip();
      ctx.fillStyle = rgba(C.band, night ? .22 : .16);
      ctx.fillRect(P.x - r, P.y - r * .34, r * 2, r * .18);
      ctx.fillRect(P.x - r, P.y + r * .2, r * 2, r * .13);
      ctx.restore();
    }
    if (C.atmo) { // a thin blue atmosphere, brightest on the lit edge
      const a = ctx.createRadialGradient(P.x, P.y, r * .86, P.x, P.y, r * 1.42);
      a.addColorStop(0, rgba(C.atmo, 0)); a.addColorStop(.22, rgba(C.atmo, .5 * p.glow + .1)); a.addColorStop(1, rgba(C.atmo, 0));
      ctx.fillStyle = a; ctx.beginPath(); ctx.arc(P.x, P.y, r * 1.42, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(P.x, P.y, r * .97, Math.atan2(dy, dx) - 1.1, Math.atan2(dy, dx) + 1.1);
      ctx.lineWidth = Math.max(.8, r * .1); ctx.strokeStyle = rgba(C.hi, .55); ctx.stroke();
    }
    if (p.stage >= 5) ring(p, P, r, true);
    if (lit) focusRing(P, r + 6);
  }

  function focusRing(P, r) {
    ctx.beginPath(); ctx.arc(P.x, P.y, r, 0, Math.PI * 2);
    ctx.lineWidth = 1; ctx.strokeStyle = rgba(C.orbit, .5); ctx.stroke();
  }

  function drawLabel(p, i) {
    const lit = isLit(i);
    if (narrow && !lit) return;
    if (warp) return;
    const P = p.P, r = p.r * u * P.k;
    const y = P.y + Math.max(r, 3) + (p.stage >= 5 ? r * .5 : 0) + 15;
    const near = Math.max(0, Math.min(1, (D + 1 - P.depth) / 2));
    ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
    ctx.font = `${lit ? 600 : 500} ${narrow ? 11 : 11.5}px ${font}`;
    ctx.fillStyle = rgba(ink, lit ? .96 : .22 + near * .35);
    ctx.fillText(p.title, P.x, y);
    if (lit) {
      ctx.font = `400 11px ${font}`;
      ctx.fillStyle = rgba(ink, .55);
      ctx.fillText(`${STAGES[p.stage].name} · ${p.score}%`, P.x, y + 14);
    }
  }

  /* ---------- warp: rush into a planet, or drop in when Home appears ---------- */
  function makeStreaks() {
    streaks = Array.from({ length: narrow ? 140 : 240 }, () => ({ a: Math.random() * Math.PI * 2, d: .04 + Math.random() * .5, s: .55 + Math.random() * .9, w: .5 + Math.random() * 1.3, b: Math.random() < .3 }));
  }
  function startWarp(i) {
    if (warp || i < 0 || !planets[i]) return;
    if (window.orbitStudio) return window.orbitStudio("Readiness", planets[i].id);
    if (!night || still()) { location.hash = planets[i].href; return; }
    warp = { i, t0: performance.now(), href: planets[i].href, gone: false };
    picked = i; hover = -1; makeStreaks(); root.classList.add("solar-warp"); redraw();
  }
  const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  // Star streaks flying out from (ox, oy): k is how fast we're going (0 to 1), al how bright
  function drawStreaks(ox, oy, k, al) {
    const maxR = Math.hypot(W, H) * .62;
    ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.lineCap = "round";
    streaks.forEach(st => {
      const dist = (st.d + Math.pow(k, 1.7) * st.s * 1.6) * maxR;
      if (dist > maxR * 1.25) return;
      const len = dist * (.02 + k * .55 * st.s), c = Math.cos(st.a), s = Math.sin(st.a);
      const x1 = ox + c * dist, y1 = oy + s * dist, x0 = ox + c * Math.max(0, dist - len), y0 = oy + s * Math.max(0, dist - len);
      const g = ctx.createLinearGradient(x0, y0, x1, y1);
      g.addColorStop(0, rgba(C.corona, 0)); g.addColorStop(1, rgba(st.b ? C.hi : C.star, al * (.35 + .65 * Math.min(1, dist / maxR * 2))));
      ctx.strokeStyle = g; ctx.lineWidth = st.w * (.6 + k * 1.2);
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    });
    ctx.restore();
  }

  function frame(now) {
    const dt = Math.min(.05, (now - (last || now)) / 1000);
    last = now;
    const calm = still();
    if (now - fetched > 1500) refresh();
    // Everything slows to a stop while you point at a planet, so it's easy to click
    const want = hover >= 0 || focus >= 0 || picked >= 0 || drag ? 0 : 1;
    speed += (want - speed) * (1 - Math.exp(-dt * 4));
    if (!calm) clock += dt * speed;
    const t = calm ? 30 : clock;
    // The camera: drifts round on its own, carries on after a drag, and eases back to its tilt
    if (!drag) {
      yaw += yawV * dt + (calm ? 0 : YAW_SPEED * speed * dt);
      pitch += pitchV * dt;
      const fade = Math.exp(-dt * 3);
      yawV *= fade; pitchV *= fade;
      if (Math.abs(yawV) < .002) yawV = 0;
      if (Math.abs(pitchV) < .002) pitchV = 0;
      if (!pitchV) pitch += (basePitch - pitch) * (1 - Math.exp(-dt * .6));
      pitch = Math.max(.12, Math.min(1.25, pitch));
      fit();
    }
    // Grow (or shrink) towards each planet's size, after a short staggered start
    const k = 1 - Math.exp(-dt * 2.6);
    planets.forEach(p => {
      if (calm) { p.r = p.R; p.glow = p.G; return; }
      if (p.born > 0) { p.born -= dt; return; }
      p.r += (p.R - p.r) * k; p.glow += (p.G - p.glow) * k;
    });
    planets.forEach(p => { const th = p.phase + (2 * Math.PI * t) / p.T; p.P = project(Math.cos(th) * p.a, 0, Math.sin(th) * p.a); });

    ctx.clearRect(0, 0, W, H);
    // Warp into a planet: zoom on it and pull it to the middle, faster and faster
    let w = 0, zoom = 1, ox = cx, oy = cy;
    if (warp) {
      w = Math.min(1, (now - warp.t0) / WARP_MS);
      const tp = planets[warp.i] && planets[warp.i].P || { x: cx, y: cy }, e = ease(Math.min(1, w * 1.25));
      ox = tp.x + (W / 2 - tp.x) * e; oy = tp.y + (H / 2 - tp.y) * e;
      zoom = 1 + Math.pow(w, 2.4) * 22;
      const shake = Math.pow(w, 2) * 2.4;
      ctx.save(); ctx.translate(ox + (Math.random() - .5) * shake, oy + (Math.random() - .5) * shake); ctx.scale(zoom, zoom); ctx.translate(-tp.x, -tp.y);
    } else if (arrive) {
      const a = Math.min(1, (now - arrive) / ARRIVE_MS), e = 1 - Math.pow(1 - a, 3);
      zoom = 1 + (1 - e) * 5; ox = cx; oy = cy;
      ctx.save(); ctx.globalAlpha = Math.min(1, a * 1.6); ctx.translate(cx, cy); ctx.scale(zoom, zoom); ctx.translate(-cx, -cy);
    }
    drawStars(t, calm);
    if (!warp && !arrive) drawMeteor(dt, calm);
    planets.forEach(drawOrbit);
    // Back to front: everything further away than the sun, the sun, then everything nearer
    const order = planets.map((p, i) => i).sort((a, b) => planets[b].P.depth - planets[a].P.depth);
    order.forEach(i => planets[i].P.depth >= D && drawBody(planets[i], i, t, calm));
    drawSun(t, calm);
    order.forEach(i => planets[i].P.depth < D && drawBody(planets[i], i, t, calm));
    order.forEach(i => drawLabel(planets[i], i));
    if (warp) {
      ctx.restore();
      drawStreaks(ox, oy, w, Math.min(1, w * 2.5));
      if (w > .72) { ctx.fillStyle = rgba([226, 236, 255], Math.pow((w - .72) / .28, 2)); ctx.fillRect(0, 0, W, H); }
      if (w >= 1 && !warp.gone) { warp.gone = true; location.hash = warp.href; }
    } else if (arrive) {
      ctx.restore();
      const a = Math.min(1, (now - arrive) / ARRIVE_MS);
      drawStreaks(cx, cy, 1 - a, 1 - a);
      if (a >= 1) arrive = 0;
    }

    const moving = !calm || drag || yawV || pitchV || warp || arrive || Math.abs(pitch - basePitch) > .002;
    if (run && moving) raf = requestAnimationFrame(frame);
  }
  const redraw = () => { if (!run) return; cancelAnimationFrame(raf); last = 0; raf = requestAnimationFrame(frame); };

  /* ---------- pointer: drag to turn, hover to see, click to open ---------- */
  function hit(e) {
    const b = cv.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top;
    let best = -1, bd = Infinity;
    planets.forEach((p, i) => {
      if (!p.P) return;
      const d = Math.hypot(p.P.x - x, p.P.y - y), reach = Math.max(p.r * u * p.P.k + 10, 18) + (i === hover ? 10 : 0);
      if (d < reach && d < bd) { bd = d; best = i; }
    });
    return best;
  }
  function setHover(i) {
    if (i === hover) return;
    hover = i;
    redraw();
  }
  const cursor = () => { cv.style.cursor = drag && drag.moved ? "grabbing" : hover >= 0 ? "pointer" : "grab"; };
  function attach() {
    cv.addEventListener("pointerdown", e => {
      if (warp) return;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: performance.now(), moved: false };
      yawV = pitchV = 0;
      cv.setPointerCapture(e.pointerId);
      redraw();
    });
    cv.addEventListener("pointermove", e => {
      if (drag && drag.id === e.pointerId) {
        const dx = e.clientX - drag.x, dy = e.clientY - drag.y, now = performance.now(), dts = Math.max(.008, (now - drag.t) / 1000);
        if (!drag.moved && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 6) { drag.moved = true; hover = -1; picked = -1; }
        if (drag.moved) {
          const dyaw = dx * .006, dpitch = dy * .004;
          yaw += dyaw; pitch = Math.max(.12, Math.min(1.25, pitch + dpitch)); fit();
          yawV = yawV * .5 + (dyaw / dts) * .5; pitchV = pitchV * .5 + (dpitch / dts) * .5;
        }
        drag.x = e.clientX; drag.y = e.clientY; drag.t = now;
        cursor();
        return;
      }
      if (e.pointerType !== "touch") { setHover(hit(e)); cursor(); }
    });
    const end = e => {
      if (!drag || drag.id !== e.pointerId) return;
      const was = drag; drag = null;
      if (performance.now() - was.t > 80) yawV = pitchV = 0; // held still before letting go: no spin
      cursor();
      if (was.moved) { redraw(); return; }
      // A tap or click, not a drag
      let i = hit(e);
      if (i < 0 && e.pointerType === "mouse") i = hover;
      if (e.pointerType === "touch" || e.pointerType === "pen") {
        if (i >= 0 && picked !== i) { picked = i; redraw(); return; }
        if (i < 0) { picked = -1; redraw(); return; }
      }
      if (i >= 0) startWarp(i);
      else redraw();
    };
    cv.addEventListener("pointerup", end);
    cv.addEventListener("pointercancel", e => { if (drag && drag.id === e.pointerId) { drag = null; cursor(); redraw(); } });
    cv.addEventListener("pointerleave", () => { if (!drag) { setHover(-1); cursor(); } });
    list.addEventListener("focusin", e => { const a = e.target.closest("[data-i]"); focus = a ? +a.dataset.i : -1; redraw(); });
    list.addEventListener("focusout", () => { focus = -1; redraw(); });
    list.addEventListener("click", e => { const a = e.target.closest("[data-i]"); if (a && (window.orbitStudio || night && !still())) { e.preventDefault(); startWarp(+a.dataset.i); } });
  }

  /* ---------- start and stop with Home ---------- */
  function mount() {
    const box = document.getElementById("solar");
    if (!box || box === root) return;
    root = box;
    root.innerHTML = `<canvas class="solar-cv" aria-hidden="true"></canvas>
      <ul class="solar-list" aria-label="Your subjects"></ul>`;
    cv = root.querySelector("canvas"); ctx = cv.getContext("2d");
    list = root.querySelector(".solar-list");
    new ResizeObserver(() => { if (run) { size(); redraw(); } }).observe(root);
    attach(); cursor();
    refresh(); readTheme();
    if (run) { size(); redraw(); }
  }

  function update() {
    mount();
    // Paused while out of sight: a hidden page, a hidden tab, or a Home page swiped away (marked inert)
    const want = !!root && !view.hidden && !document.hidden && !root.closest("[inert]");
    if (want && !run) {
      run = true; refresh(); readTheme(); size();
      if (night && !arrived && !still()) { arrive = performance.now(); makeStreaks(); }
      arrived = true; redraw();
    }
    else if (!want && run) { run = false; cancelAnimationFrame(raf); picked = -1; drag = null; warp = null; arrive = 0; if (root) root.classList.remove("solar-warp"); if (view.hidden) arrived = false; }
  }
  document.addEventListener("orbit-planets", () => { update(); refresh(); redraw(); });
  new MutationObserver(update).observe(view, { attributes: true, attributeFilter: ["hidden"] });
  new MutationObserver(() => { if (run) { readTheme(); redraw(); } }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-palette", "data-tone", "class"] });
  document.addEventListener("visibilitychange", update);
  new MutationObserver(update).observe(document.body, { attributes: true, subtree: true, attributeFilter: ["inert"] });
  matchMedia("(prefers-reduced-motion: reduce)").addEventListener?.("change", redraw);
  update();
})();
