/* The Orchard: diagrams and summary tables for the Geography notes (AQA GCSE Geography 8035).
   Each entry in window.NOTE_FIGS is an SVG drawing or an HTML table. A subtopic shows one with
   figs: [[where, key, caption]] in notes/geography.js (see figHTML() in app.js).
   Drawings use currentColor and the colour classes in app.css (.nfig …), so they suit every theme.
   The drawing helpers are the same as in the science figure files. */
(function () {
  const F = window.NOTE_FIGS = window.NOTE_FIGS || {};
  const r1 = v => Math.round(v * 10) / 10;

  /* ---------- drawing helpers ---------- */
  const S = (h, label, body, w = 420) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg>`;
  /* text: \n makes a new line */
  const T = (x, y, t, a = 'middle', c = '') => {
    const ls = String(t).split('\n'), dy = /\bsm\b/.test(c) ? 14 : 16;
    return `<text x="${x}" y="${y}" text-anchor="${a}"${c ? ` class="${c}"` : ''}>${ls.map((l, i) => `<tspan x="${x}"${i ? ` dy="${dy}"` : ''}>${l}</tspan>`).join('')}</text>`;
  };
  /* a label with a leader line from the feature (x1, y1) to the text at (x2, y2) */
  const L = (x1, y1, x2, y2, t, a, c = '') => {
    a = a || (x2 >= x1 ? 'start' : 'end');
    const dx = a === 'start' ? 4 : a === 'end' ? -4 : 0;
    return `<path class="ld" d="M${x1} ${y1}L${x2} ${y2}"/><circle class="dn" cx="${x1}" cy="${y1}" r="2"/>${T(x2 + dx, y2 + 5, t, a, c)}`;
  };
  /* straight arrow; c is a colour letter (r, b, g, y, p, o) or '' for the ink colour */
  const A = (x1, y1, x2, y2, c = '', h = 9) => {
    const a = Math.atan2(y2 - y1, x2 - x1), bx = x2 - h * Math.cos(a), by = y2 - h * Math.sin(a);
    const s = Math.sin(a) * h * 0.5, k = Math.cos(a) * h * 0.5;
    return `<path class="${c ? 's' + c : 'k'}" d="M${r1(x1)} ${r1(y1)}L${r1(bx)} ${r1(by)}"/><path class="${c ? 'd' + c : 'ah'}" d="M${r1(x2)} ${r1(y2)}L${r1(bx + s)} ${r1(by - k)}L${r1(bx - s)} ${r1(by + k)}Z"/>`;
  };
  /* curved arrow through control point (cx, cy) */
  const AQ = (x1, y1, cx, cy, x2, y2, c = '', h = 9) => {
    const a = Math.atan2(y2 - cy, x2 - cx), bx = x2 - h * Math.cos(a), by = y2 - h * Math.sin(a);
    const s = Math.sin(a) * h * 0.5, k = Math.cos(a) * h * 0.5;
    return `<path class="${c ? 's' + c : 'k'}" d="M${r1(x1)} ${r1(y1)}Q${r1(cx)} ${r1(cy)} ${r1(bx)} ${r1(by)}"/><path class="${c ? 'd' + c : 'ah'}" d="M${r1(x2)} ${r1(y2)}L${r1(bx + s)} ${r1(by - k)}L${r1(bx - s)} ${r1(by + k)}Z"/>`;
  };
  /* box with centred text */
  const B = (x, y, w, h, t, c = 'fn', tc = '') => {
    const n = String(t).split('\n').length, dy = /\bsm\b/.test(tc) ? 14 : 16;
    return `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/>${T(x + w / 2, r1(y + h / 2 + 5 - (n - 1) * dy / 2), t, 'middle', tc)}`;
  };
  /* ring (for tubes in cross-section): evenodd leaves the middle see-through */
  const RING = (cx, cy, R, r, c, ry = 1) => `<path class="${c}" fill-rule="evenodd" d="M${cx - R} ${cy}a${R} ${R * ry} 0 1 0 ${2 * R} 0a${R} ${R * ry} 0 1 0 ${-2 * R} 0ZM${cx - r} ${cy}a${r} ${r * ry} 0 1 0 ${2 * r} 0a${r} ${r * ry} 0 1 0 ${-2 * r} 0Z"/>`;
  /* axes with arrowheads; origin (x0, y0) */
  const AX = (x0, y0, w, h, xl, yl) => A(x0, y0, x0 + w, y0, '', 8) + A(x0, y0, x0, y0 - h, '', 8) +
    T(x0 + w / 2, y0 + 24, xl) + `<text transform="rotate(-90 ${x0 - 14} ${y0 - h / 2})" x="${x0 - 14}" y="${y0 - h / 2}" text-anchor="middle">${yl}</text>`;
  /* smooth curve through points (Catmull–Rom turned into cubic Béziers) */
  const SM = pts => {
    let d = `M${pts[0][0]} ${pts[0][1]}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      d += `C${r1(p1[0] + (p2[0] - p0[0]) / 6)} ${r1(p1[1] + (p2[1] - p0[1]) / 6)} ${r1(p2[0] - (p3[0] - p1[0]) / 6)} ${r1(p2[1] - (p3[1] - p1[1]) / 6)} ${p2[0]} ${p2[1]}`;
    }
    return d;
  };
  /* scattered dots (seeded, so the drawing is the same every time) */
  const DOTS = (n, x0, x1, y0, y1, seed, c = 'dn', r = 3.2) => {
    let s = seed, out = '';
    const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    for (let i = 0; i < n; i++) out += `<circle class="${c}" cx="${r1(x0 + rnd() * (x1 - x0))}" cy="${r1(y0 + rnd() * (y1 - y0))}" r="${r}"/>`;
    return out;
  };
  /* vertical flow chart: items are 'text' or ['text', colour class] */
  const FV = (label, items, o = {}) => {
    const w = o.w || 340, x = o.x == null ? (420 - w) / 2 : o.x;
    let y = 6, out = '';
    const tops = [];
    items.forEach((it, i) => {
      const [t, c] = Array.isArray(it) ? it : [it, 'fn'];
      const n = String(t).split('\n').length, h = 20 + n * 16;
      tops.push([y, h]);
      out += B(x, y, w, h, t, c);
      y += h;
      if (i < items.length - 1) { out += A(x + w / 2, y + 2, x + w / 2, y + 24); y += 26; }
    });
    if (o.loop) {
      const [ty, th] = tops[0], [by, bh] = tops[tops.length - 1];
      out += `<path class="k dash" d="M${x + w} ${by + bh / 2}H${x + w + 22}V${ty + th / 2}H${x + w + 10}"/>` + A(x + w + 12, ty + th / 2, x + w + 1, ty + th / 2) + T(x + w + 28, (ty + by + bh) / 2, o.loop, 'start', 'sm');
    }
    return S(y + 8, label, out);
  };
  /* horizontal flow (short labels) */
  const FH = (items, y, h, gap = 34) => {
    const n = items.length, w = (420 - 10 - gap * (n - 1)) / n;
    return items.map(([t, c], i) => {
      const x = 5 + i * (w + gap);
      return B(r1(x), y, r1(w), h, t, c || 'fn') + (i < n - 1 ? A(r1(x + w + 4), y + h / 2, r1(x + w + gap - 4), y + h / 2) : '');
    }).join('');
  };
  /* negative feedback loop: a level too high (top row) or too low (bottom row) is brought back to normal */
  const LOOP = (label, mid, up, down) => {
    const bw = 92, xs = [118, 222, 326], row = (items, y, c) => items.map((t, i) => B(xs[i], y, bw, 74, t, c, 'sm') + (i < 2 ? A(xs[i] + bw + 2, y + 37, xs[i + 1] - 2, y + 37) : '')).join('');
    return S(306, label,
      B(6, 118, 96, 70, mid, 'fg', 'sm') +
      row(up, 14, 'fr') + row(down, 218, 'fb') +
      `<path class="k" d="M54 118V51H${xs[0] - 10}"/>` + A(xs[0] - 12, 51, xs[0] - 2, 51) +
      `<path class="k" d="M54 188V255H${xs[0] - 10}"/>` + A(xs[0] - 12, 255, xs[0] - 2, 255) +
      A(xs[2] + 30, 92, 106, 140) + A(xs[2] + 30, 214, 106, 168) +
      T(250, 132, 'back to normal', 'middle', 'sm') + T(250, 182, 'back to normal', 'middle', 'sm'));
  };
  /* HTML table: first column is shown as row headings */
  const TB = (head, rows) => `<div class="ntab-wrap"><table class="ntab"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  /* angle arc at (cx, cy) from angle a1 to a2 (degrees, measured anticlockwise from east) */
  const ARC = (cx, cy, r, a1, a2, c = 'k') => {
    const p = a => [r1(cx + r * Math.cos(a * Math.PI / 180)), r1(cy - r * Math.sin(a * Math.PI / 180))];
    const [x1, y1] = p(a1), [x2, y2] = p(a2);
    return `<path class="${c}" d="M${x1} ${y1}A${r} ${r} 0 ${Math.abs(a2 - a1) > 180 ? 1 : 0} 0 ${x2} ${y2}"/>`;
  };
  /* right-angle box at corner (x, y), with the two arms going towards (ux, uy) and (vx, vy) */
  const RA = (x, y, ux, uy, vx, vy, s = 11) => {
    const n = (a, b) => { const d = Math.hypot(a - x, b - y); return [(a - x) / d * s, (b - y) / d * s]; };
    const [ax, ay] = n(ux, uy), [bx, by] = n(vx, vy);
    return `<path class="kt" d="M${r1(x + ax)} ${r1(y + ay)}L${r1(x + ax + bx)} ${r1(y + ay + by)}L${r1(x + bx)} ${r1(y + by)}"/>`;
  };
  const DOT = (x, y, c = 'dn', r = 3.5) => `<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/>`;
  const PL = (pts, c = 'k') => `<path class="${c}" d="M${pts.map(p => p.join(' ')).join('L')}"/>`;
  const CIR = (cx, cy, r, c = 'k') => `<circle class="${c}" cx="${cx}" cy="${cy}" r="${r}"/>`;
  /* plot y = f(x) in a panel: maps maths coords to screen; returns path d */
  const PLOT = (f, x0, x1, X, Y, n = 80) => { let d = '', pen = false; for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, y = f(x); if (!isFinite(y)) { pen = false; continue; } d += (pen ? 'L' : 'M') + r1(X(x)) + ' ' + r1(Y(y)); pen = true; } return d; };
  /* small graph panel: box at (px, py) size w × h; maths range xr = [x0, x1], yr = [y0, y1]; curves = [[f, colour], …] */
  const GP = (px, py, w, h, xr, yr, curves, title) => {
    const X = x => px + (x - xr[0]) / (xr[1] - xr[0]) * w, Y = y => py + h - (y - yr[0]) / (yr[1] - yr[0]) * h;
    const clip = f => x => { const y = f(x); return y < yr[0] - 0.01 * (yr[1] - yr[0]) || y > yr[1] + 0.01 * (yr[1] - yr[0]) ? NaN : y; };
    return `<path class="kt" d="M${px} ${r1(Y(0))}H${px + w}M${r1(X(0))} ${py}V${py + h}"/>` +
      curves.map(([f, c]) => `<path class="${c || 'sb'}" d="${PLOT(clip(f), xr[0], xr[1], X, Y, 120)}"/>`).join('') +
      (title ? T(px + w / 2, py + h + 18, title, 'middle', 'sm') : '');
  };


  /* ================= Paper 1, Section A: natural hazards ================= */
  F['g-earth'] = S(300, 'The structure of the Earth',
    `<circle class="fn" cx="125" cy="145" r="128"/><circle class="fo" cx="125" cy="145" r="121"/><circle class="fy" cx="125" cy="145" r="70"/><circle class="fr" cx="125" cy="145" r="34"/>` +
    AQ(72, 190, 22, 145, 70, 100, 'r') + AQ(88, 104, 110, 72, 150, 80, 'r') +
    L(245, 102, 268, 62, 'Crust\nthin, solid rock (5–70 km)', 'start', 'sm') +
    L(222, 145, 268, 122, 'Mantle\nhot, semi-molten rock', 'start', 'sm') +
    L(178, 170, 268, 186, 'Outer core\nliquid iron and nickel', 'start', 'sm') +
    L(140, 152, 268, 244, 'Inner core\nsolid iron and nickel,\nabout 5,500 °C', 'start', 'sm') +
    T(10, 292, 'Red arrows: convection currents in the mantle move the plates', 'start', 'sm'));

  F['g-margins'] = (() => {
    const title = (x, y, t) => T(x + 102, y + 18, t, 'middle', 'b');
    const des = (x, y) => title(x, y, 'Destructive') +
      `<path class="fb" d="M${x + 8} ${y + 62}H${x + 112}L${x + 160} ${y + 116}L${x + 148} ${y + 124}L${x + 104} ${y + 74}H${x + 8}Z"/>` +
      `<path class="fn" d="M${x + 106} ${y + 52}H${x + 200}V${y + 84}H${x + 140}Z"/>` +
      `<path class="fo" d="M${x + 146} ${y + 52}L${x + 162} ${y + 30}L${x + 178} ${y + 52}Z"/>` +
      A(x + 150, y + 108, x + 160, y + 58, 'o') + A(x + 18, y + 46, x + 66, y + 46) + A(x + 204, y + 44, x + 184, y + 44) +
      T(x + 52, y + 88, 'oceanic', 'middle', 'sm') + T(x + 142, y + 44, 'continental', 'end', 'sm') +
      T(x + 102, y + 138, 'oceanic plate sinks (subducts):\nvolcanoes and earthquakes', 'middle', 'sm');
    const con = (x, y) => title(x, y, 'Constructive') +
      `<rect class="fn" x="${x + 8}" y="${y + 60}" width="88" height="22"/><rect class="fn" x="${x + 110}" y="${y + 60}" width="88" height="22"/>` +
      `<rect class="fo" x="${x + 96}" y="${y + 58}" width="14" height="68"/><path class="fo" d="M${x + 90} ${y + 60}L${x + 103} ${y + 42}L${x + 116} ${y + 60}Z"/>` +
      A(x + 80, y + 46, x + 30, y + 46) + A(x + 126, y + 46, x + 176, y + 46) + A(x + 103, y + 122, x + 103, y + 88, 'r') +
      T(x + 102, y + 138, 'plates move apart: new crust,\ngentle eruptions', 'middle', 'sm');
    const cons = (x, y) => title(x, y, 'Conservative (from above)') +
      `<rect class="fn" x="${x + 8}" y="${y + 32}" width="92" height="88"/><rect class="fn" x="${x + 104}" y="${y + 32}" width="92" height="88"/>` +
      A(x + 54, y + 104, x + 54, y + 48) + A(x + 150, y + 48, x + 150, y + 104) + DOT(x + 102, y + 76, 'dr', 6) +
      T(x + 102, y + 138, 'plates slide past each other:\nearthquakes, no volcanoes', 'middle', 'sm');
    const col = (x, y) => title(x, y, 'Collision') +
      `<rect class="fn" x="${x + 8}" y="${y + 84}" width="92" height="24"/><rect class="fn" x="${x + 106}" y="${y + 84}" width="92" height="24"/>` +
      `<path class="fg" d="M${x + 56} ${y + 84}L${x + 76} ${y + 54}L${x + 90} ${y + 68}L${x + 103} ${y + 34}L${x + 116} ${y + 64}L${x + 130} ${y + 50}L${x + 150} ${y + 84}Z"/>` +
      A(x + 14, y + 96, x + 52, y + 96) + A(x + 192, y + 96, x + 154, y + 96) +
      T(x + 102, y + 138, 'two continental plates push\ntogether: fold mountains', 'middle', 'sm');
    return S(330, 'The four types of plate margin', des(0, 0) + con(212, 0) + cons(0, 160) + col(212, 160));
  })();

  F['g-quake-compare'] = TB(['', 'Christchurch, New Zealand (HIC)', 'Nepal (LIC)'], [
    ['Date and size', '22 February 2011, magnitude 6.3', '25 April 2015, magnitude 7.8'],
    ['Plate margin', 'Pacific and Indo-Australian plates (conservative)', 'Indian plate colliding with the Eurasian plate'],
    ['Deaths', '185', 'about 9,000'],
    ['Damage', 'about 100,000 buildings damaged; liquefaction', 'about 600,000 homes destroyed; 3 million homeless'],
    ['Cost', 'about NZ$40 billion, much of it insured', 'about US$5 billion, a quarter of Nepal’s GDP'],
    ['Responses', 'own rescue teams, temporary toilets, “red zone” rebuilding', 'relied on international aid; helicopters to remote villages'],
    ['Why different?', 'strict building codes, trained emergency services, money to rebuild', 'poor-quality buildings, mountainous terrain, little money']
  ]);

  F['g-circulation'] = (() => {
    const X = l => 40 + l * 4, top = 78, bot = 176;
    const cell = (a, b, riseAtA) => {
      const r = riseAtA ? X(a) + 12 : X(b) - 12, s = riseAtA ? X(b) - 12 : X(a) + 12;
      return A(r, bot, r, top, 'r') + A(r + (s > r ? 6 : -6), top - 8, s - (s > r ? 6 : -6), top - 8) + A(s, top, s, bot, 'b') + A(s - (s > r ? 6 : -6), bot + 8, r + (s > r ? 6 : -6), bot + 8);
    };
    let o = PL([[24, 190], [412, 190]]) + cell(0, 30, true) + cell(30, 60, false) + cell(60, 90, true);
    o += T(X(15), 132, 'Hadley\ncell', 'middle', 'b') + T(X(45), 132, 'Ferrel\ncell', 'middle', 'b') + T(X(75), 132, 'Polar\ncell', 'middle', 'b');
    [[0, 'L', 'tb'], [30, 'H', 'tr'], [60, 'L', 'tb'], [90, 'H', 'tr']].forEach(([l, p, c]) => { o += T(X(l), 208, l + '°', 'middle', 'sm') + T(X(l), 228, p, 'middle', 'b ' + c); });
    o += T(24, 248, 'equator: rain, rainforest', 'start', 'sm') + T(X(30), 264, '30°: dry, hot deserts', 'middle', 'sm') + T(X(60) - 6, 248, '60°: wet, windy (UK)', 'middle', 'sm') + T(412, 264, 'pole: cold, dry', 'end', 'sm');
    o += T(210, 30, 'Rising air (red): low pressure (L), clouds and rain', 'middle', 'sm') + T(210, 48, 'Sinking air (blue): high pressure (H), dry and clear', 'middle', 'sm');
    return S(276, 'Global atmospheric circulation from the equator to the North Pole', o);
  })();

  F['g-storm'] = S(250, 'Cross-section through a tropical storm',
    `<rect class="fb" x="10" y="200" width="400" height="40" rx="6"/>` +
    `<rect class="fn" x="40" y="64" width="128" height="124" rx="40"/><rect class="fn" x="252" y="64" width="128" height="124" rx="40"/>` +
    A(178, 186, 178, 74, 'r') + A(242, 186, 242, 74, 'r') + A(210, 76, 210, 176, 'b') +
    A(16, 194, 150, 194) + A(404, 194, 270, 194) + A(160, 56, 50, 40) + A(260, 56, 370, 40) +
    T(210, 30, 'air flows out at the top', 'middle', 'sm') + T(210, 66, 'eye', 'middle', 'b') +
    T(104, 116, 'eyewall:\nstrongest\nwinds, heaviest\nrain', 'middle', 'sm') + T(316, 116, 'warm, moist\nair rises and\ncondenses,\nreleasing heat', 'middle', 'sm') +
    T(210, 218, 'warm sea: at least 27 °C', 'middle', 'sm') + T(16, 234, 'air spirals in', 'start', 'sm') + T(404, 234, 'very low pressure', 'end', 'sm'));

  F['g-storm-steps'] = FV('How a tropical storm forms', [
    ['Sea at least 27 °C heats the air above it\n(between 5° and 30° of the equator)', 'fy'],
    ['Warm, moist air rises quickly,\nleaving very low pressure below', 'fo'],
    ['Water vapour condenses into huge clouds,\nreleasing heat that powers the storm', 'fr'],
    ['The Coriolis effect makes the storm spin;\nmore air is drawn in and it grows', 'fp'],
    ['It moves with the trade winds and dies over\nland or cooler sea, where its energy is cut off', 'fb']
  ], { w: 408 });

  F['g-haiyan'] = TB(['', 'Typhoon Haiyan, Philippines, 8 November 2013'], [
    ['Primary effects', 'winds of about 315 km/h; a 5 m storm surge flooded Tacloban; about 1 million homes damaged or destroyed; airport and power lost'],
    ['Secondary effects', 'about 6,300 deaths; 4 million displaced; food, water and fuel shortages; looting; disease; jobs lost as crops and fishing boats were destroyed'],
    ['Immediate responses', 'about 800,000 evacuated before landfall; international aid (UK, US and others) flew in food, water and field hospitals'],
    ['Long-term responses', 'rebuilding with storm-resistant homes and shelters; a “no-build zone” on the coast; mangroves replanted as a natural barrier']
  ]);

  F['g-4ps'] = TB(['', 'Earthquakes and volcanoes', 'Tropical storms'], [
    ['Monitoring', 'seismometers, tiltmeters, gas sampling, satellites', 'satellites and aircraft track the storm'],
    ['Prediction', 'volcanoes: often days or weeks ahead; earthquakes: cannot be predicted', 'computer models forecast the path and strength days ahead'],
    ['Protection', 'earthquake-resistant buildings: cross-bracing, base isolation, steel frames', 'storm shelters, sea walls, homes on stilts, mangroves'],
    ['Planning', 'hazard maps, land-use zoning, evacuation routes, drills (Japan, 1 September)', 'evacuation routes, warnings, education and drills']
  ]);

  F['g-heatwave'] = TB(['', 'UK heatwave, July 2022'], [
    ['Cause', 'hot air drawn up from Africa and Europe, held over the UK by high pressure'],
    ['Record', '40.3 °C at Coningsby, Lincolnshire, on 19 July: the UK’s first reading above 40 °C'],
    ['Social', 'extra deaths, mainly among older people; heat illness'],
    ['Economic', 'rail lines buckled and trains were cancelled; lost working time'],
    ['Environmental', 'grass and wildfires (homes destroyed at Wennington, east London); drought and hosepipe bans'],
    ['Management', 'the Met Office’s first red extreme-heat warning; health advice; hosepipe bans']
  ]);

  F['g-greenhouse'] = S(248, 'The greenhouse effect',
    `<circle class="fy" cx="46" cy="38" r="22"/><rect class="fb" x="10" y="74" width="400" height="34" rx="8"/><rect class="fg" x="10" y="200" width="400" height="34" rx="6"/>` +
    A(66, 56, 140, 196, 'y') + A(170, 198, 208, 112, 'r') + A(216, 114, 250, 196, 'r') + A(272, 198, 288, 24, 'r') +
    T(300, 96, 'greenhouse gases: CO₂, methane', 'middle', 'sm') + T(104, 160, 'sunlight\npasses in', 'end', 'sm') +
    T(356, 146, 'heat (infrared) is\ntrapped and sent\nback down, so the\nsurface warms', 'middle', 'sm') + T(296, 30, 'some escapes', 'start', 'sm') +
    T(210, 222, 'More greenhouse gases trap more heat', 'middle', 'sm'));

  F['g-temp-rise'] = (() => {
    const X = y => 80 + (y - 1850) / 180 * 316, Y = v => 200 - (v + 0.3) * 88;
    const pts = [[1850, 0], [1880, -0.05], [1910, -0.2], [1940, 0.2], [1960, 0.15], [1980, 0.35], [2000, 0.65], [2010, 0.85], [2016, 1.15], [2020, 1.25], [2023, 1.45], [2024, 1.55]];
    let o = AX(80, 200, 326, 186, '', '') + T(86, 18, '°C above the 1850–1900 average', 'start', 'sm');
    [1850, 1900, 1950, 2000].forEach(y => { o += T(X(y), 216, y, 'middle', 'sm'); });
    [0, 0.5, 1, 1.5].forEach(v => { o += T(74, Y(v) + 4, v, 'end', 'sm') + `<path class="kt" d="M78 ${Y(v)}H82"/>`; });
    o += `<path class="k dash" d="M82 ${Y(1.5)}H404"/>` + T(240, Y(1.5) - 8, '1.5 °C: the Paris Agreement aim', 'middle', 'sm');
    o += `<path class="sr" d="${SM(pts.map(([y, v]) => [X(y), Y(v)]))}"/>` + T(X(2010), Y(1.2), '2024: about 1.55 °C', 'end', 'sm');
    return S(248, 'Approximate global temperature rise since 1850', o);
  })();

  F['g-mit-adapt'] = TB(['', 'What it does', 'Examples'], [
    ['Mitigation', 'reduces the <b>causes</b>: cuts greenhouse gases or takes them out of the air', 'renewable energy and nuclear; carbon capture and storage; planting trees; the Paris Agreement'],
    ['Adaptation', 'copes with the <b>effects</b> that are already happening', 'drought-resistant crops; water transfers and desalination; sea walls, raised homes and managed retreat']
  ]);

  /* ================= Paper 1, Section B: the living world ================= */
  F['g-foodweb'] = (() => {
    const b = (x, y, w, t, c) => B(x, y, w, 40, t, c, 'sm');
    return S(268, 'A freshwater food web',
      b(30, 8, 120, 'Grey heron', 'fr') + b(170, 8, 120, 'Otter', 'fr') +
      b(30, 80, 120, 'Pike and perch', 'fo') + b(170, 80, 120, 'Frog', 'fo') +
      b(10, 152, 88, 'Water snail', 'fy') + b(106, 152, 88, 'Mayfly larva', 'fy') + b(202, 152, 88, 'Duck', 'fy') +
      b(10, 224, 88, 'Algae', 'fg') + b(106, 224, 88, 'Pondweed', 'fg') + b(202, 224, 88, 'Reeds', 'fg') +
      A(54, 222, 54, 194) + A(150, 222, 150, 194) + A(246, 222, 246, 194) + A(120, 222, 70, 194) +
      A(54, 150, 80, 122) + A(150, 150, 100, 122) + A(160, 150, 220, 122) + A(246, 150, 246, 50) +
      A(90, 78, 90, 50) + A(140, 78, 190, 50) + A(230, 78, 230, 50) +
      B(312, 60, 100, 190, 'Decomposers\nfungi and\nbacteria break\ndown dead\nmatter and\nreturn nutrients\nto the soil', 'fn', 'sm') +
      T(362, 32, 'Arrows show the\ndirection energy flows', 'middle', 'sm'));
  })();

  F['g-biomes'] = TB(['Biome', 'Where', 'Climate', 'Vegetation'], [
    ['Tropical rainforest', 'near the equator (Amazon, Congo, South-East Asia)', 'hot (about 27 °C) and wet all year', 'tall, dense evergreen trees in layers'],
    ['Hot desert', 'about 15–30° N and S (Sahara)', 'very dry (under 250 mm a year); very hot days, cold nights', 'sparse cacti and shrubs'],
    ['Tropical grassland (savanna)', 'between rainforests and deserts', 'hot, with a wet and a dry season', 'grasses with scattered trees'],
    ['Temperate deciduous forest', 'mid-latitudes, e.g. the UK', 'mild, rain all year, four seasons', 'trees that lose their leaves in winter'],
    ['Tundra', 'high latitudes, e.g. northern Canada, Svalbard', 'very cold, long winters, little rain', 'mosses, lichens, low shrubs'],
    ['Polar', 'Antarctica, the Arctic', 'extremely cold and dry', 'almost none: ice sheets']
  ]);

  F['g-rf-layers'] = S(276, 'The layers of a tropical rainforest',
    `<path class="k" d="M44 268V30M86 268V84M24 268V136M66 268V190"/>` +
    `<ellipse class="fg" cx="44" cy="28" rx="30" ry="14"/><ellipse class="fg" cx="86" cy="82" rx="32" ry="16"/><ellipse class="fg" cx="24" cy="134" rx="22" ry="12"/><ellipse class="fg" cx="66" cy="188" rx="18" ry="10"/>` +
    `<path class="k" d="M10 268H124"/>` +
    B(134, 6, 278, 46, 'Emergent layer: the tallest trees, up to 50 m;\nfull sun and strong winds', 'fg', 'sm') +
    B(134, 58, 278, 46, 'Canopy: a dense roof of tree tops that\nabsorbs most light; most animals live here', 'fg', 'sm') +
    B(134, 110, 278, 46, 'Under-canopy: younger trees and lianas\ngrowing up towards the light', 'fg', 'sm') +
    B(134, 162, 278, 46, 'Shrub layer: shrubs and ferns with\nbroad leaves to catch the little light', 'fn', 'sm') +
    B(134, 214, 278, 52, 'Forest floor: dark and damp; leaf litter\nrots within weeks, so soils are thin and poor', 'fy', 'sm'));

  F['g-nutrient'] = S(290, 'Nutrient cycle in a tropical rainforest',
    `<circle class="fg" cx="120" cy="100" r="64"/><circle class="fy" cx="320" cy="72" r="24"/><circle class="fo" cx="300" cy="210" r="28"/>` +
    T(120, 104, 'Biomass', 'middle', 'b') + T(320, 76, 'Litter', 'middle', 'b') + T(300, 214, 'Soil', 'middle', 'b') +
    A(186, 92, 292, 76) + T(240, 70, 'leaves fall', 'middle', 'sm') +
    A(318, 98, 306, 178) + T(326, 140, 'rots\nquickly', 'start', 'sm') +
    A(272, 204, 176, 146) + T(212, 196, 'taken up\nby roots', 'middle', 'sm') +
    A(250, 260, 278, 232, 'b') + T(246, 276, 'rain and rock weathering', 'end', 'sm') +
    A(326, 236, 360, 268, 'b') + T(362, 282, 'leaching', 'start', 'sm') +
    T(10, 20, 'Circle size = nutrients stored. Most are in the trees,', 'start', 'sm') + T(10, 36, 'so clearing the forest removes them.', 'start', 'sm'));

  F['g-malaysia'] = TB(['Cause of deforestation', 'What happens in Malaysia'], [
    ['Commercial farming', 'palm oil plantations: Malaysia is one of the world’s largest producers'],
    ['Logging', 'valuable hardwoods felled for export; roads opened up for more clearance'],
    ['Energy', 'hydro-electric dams: the Bakun Dam in Sarawak flooded about 700 km² of forest'],
    ['Mineral extraction', 'mining for tin, copper and other minerals'],
    ['Road building', 'roads for logging and settlement open up remote forest'],
    ['Settlement and population growth', 'land cleared for new homes and farms']
  ]);

  F['g-rf-manage'] = TB(['Strategy', 'How it helps', 'Limitation'], [
    ['Selective logging', 'only mature trees felled; the forest regrows', 'machines still damage nearby trees'],
    ['Replanting', 'replaces trees that are cut', 'new trees take decades; plantations hold less wildlife'],
    ['Conservation and national parks', 'protects areas by law', 'hard to police large, remote areas'],
    ['Ecotourism', 'income for local people, so the forest is worth more standing', 'only small numbers of visitors'],
    ['International agreements', 'FSC-certified timber and CITES limit illegal trade', 'relies on countries enforcing them'],
    ['Debt reduction', 'debt cancelled in return for protecting forest (debt-for-nature swaps)', 'small scale']
  ]);

  F['g-cold-adapt'] = TB(['', 'Adaptation', 'Why it helps'], [
    ['Plants', 'low-growing and cushion-shaped', 'out of the wind; insulated by snow'],
    ['Plants', 'shallow roots', 'only the active layer above the permafrost thaws'],
    ['Plants', 'short life cycle', 'grow, flower and seed in the short summer'],
    ['Plants', 'small, dark or waxy leaves', 'cut water loss; absorb more heat'],
    ['Animals', 'thick fur and fat (polar bear, Arctic fox)', 'insulation against the cold'],
    ['Animals', 'white fur in winter', 'camouflage in snow'],
    ['Animals', 'migration (caribou) and hibernation', 'avoid the harshest months']
  ]);

  F['g-permafrost'] = S(236, 'Building on permafrost',
    `<rect class="fy" x="10" y="120" width="400" height="32"/><rect class="fb" x="10" y="152" width="400" height="68"/>` +
    `<rect class="fn" x="34" y="46" width="134" height="48" rx="4"/><path class="k" d="M48 94V188M101 94V188M154 94V188"/>` +
    `<rect class="fo" x="226" y="78" width="184" height="12" rx="6"/><path class="k" d="M256 90V188M318 90V188M380 90V188"/>` +
    T(101, 74, 'building', 'middle', 'sm') + T(76, 112, 'air gap', 'middle', 'sm') + T(318, 44, 'raised oil pipeline: animals\ncan pass underneath', 'middle', 'sm') +
    T(205, 133, 'active layer:\nthaws in summer', 'middle', 'sm') + T(205, 182, 'permafrost:\nfrozen all year', 'middle', 'sm') +
    T(10, 232, 'Stilts and supports keep heat away, so the ground does not melt and sink', 'start', 'sm'));

  F['g-svalbard'] = TB(['Opportunities', 'Challenges'], [
    ['Tourism: cruises, glaciers, polar bears, the Northern Lights', 'Extreme cold: winter temperatures often below −15 °C'],
    ['Scientific research and the Global Seed Vault', 'About four months of polar night'],
    ['Coal mining (now mostly closed)', 'Inaccessible: no roads between settlements; plane or ship only'],
    ['Fishing in rich Arctic waters', 'Permafrost: buildings and pipes on stilts'],
    ['', 'Polar bears: people must carry protection outside town']
  ]);

  /* ================= Paper 1, Section C: coasts ================= */
  F['g-waves'] = (() => {
    const wave = (x, amp, len) => { const pts = []; for (let i = 0; i <= 40; i++) { const px = x + 5 + i * 113 / 40; pts.push([r1(px), r1(112 - amp * Math.max(0, Math.sin((px - x) / len * Math.PI * 2)))]); } return PL(pts, 'sb'); };
    const panel = (x, title, amp, len, swash, back, note) =>
      T(x + 104, 20, title, 'middle', 'b') + `<path class="fy" d="M${x + 60} 150L${x + 206} 78V150Z"/>` + wave(x, amp, len) +
      swash + back + T(x + 104, 172, note, 'middle', 'sm');
    return S(222, 'Constructive and destructive waves',
      panel(0, 'Constructive', 7, 56, A(122, 106, 170, 82, 'g'), `<path class="sr dash" d="M160 106L138 117"/>`, 'low and long; strong swash,\nweak backwash: builds beaches') +
      panel(214, 'Destructive', 26, 30, A(214 + 122, 106, 214 + 140, 97, 'g'), A(214 + 188, 94, 214 + 136, 120, 'r'), 'tall and steep; weak swash,\nstrong backwash: erodes beaches') +
      T(10, 214, 'Green: swash up the beach. Red: backwash down it.', 'start', 'sm'));
  })();

  F['g-lsd'] = S(220, 'Longshore drift',
    `<rect class="fn" x="10" y="10" width="400" height="30"/><rect class="fy" x="10" y="40" width="400" height="70"/><rect class="fb" x="10" y="110" width="400" height="100"/>` +
    [90, 150, 210, 270].map(x => A(x, 102, x + 52, 52, 'g') + A(x + 58, 52, x + 58, 100, 'r')).join('') +
    A(30, 204, 76, 156, 'o') + T(84, 176, 'prevailing\nwind', 'start', 'sm') +
    A(130, 132, 380, 132) + T(255, 152, 'sediment moves along the coast', 'middle', 'sm') +
    T(210, 30, 'land', 'middle', 'sm') + T(16, 60, 'beach', 'start', 'sm') +
    T(406, 172, 'swash (green): at the angle of the wind', 'end', 'sm') + T(406, 190, 'backwash (red): straight down the beach', 'end', 'sm'));

  F['g-cave-stack'] = (() => {
    const x0 = i => 8 + i * 104;
    const p = [
      `<path class="fn" d="M${x0(0)} 150V60H${x0(0) + 92}V150H${x0(0) + 58}V130Q${x0(0) + 47} 116 ${x0(0) + 36} 130V150Z"/>`,
      `<path class="fn" d="M${x0(1)} 150V60H${x0(1) + 92}V150H${x0(1) + 68}V116Q${x0(1) + 46} 84 ${x0(1) + 24} 116V150Z"/>`,
      `<path class="fn" d="M${x0(2)} 150V60H${x0(2) + 40}V150Z"/><path class="fn" d="M${x0(2) + 60} 150V74H${x0(2) + 86}V150Z"/>` + DOTS(5, x0(2) + 44, x0(2) + 58, 142, 148, 7, 'dn', 2.5),
      `<path class="fn" d="M${x0(3)} 150V60H${x0(3) + 40}V150Z"/><path class="fn" d="M${x0(3) + 60} 150V132H${x0(3) + 84}V150Z"/>` + `<path class="sb dash" d="M${x0(3) + 44} 124H${x0(3) + 98}"/>`
    ];
    const lab = ['1 A crack is\neroded into\na cave', '2 Caves meet\nthrough the\nheadland: arch', '3 The roof\nfalls, leaving\na stack', '4 The stack is\nworn down to\na stump'];
    return S(222, 'How a headland is eroded into a cave, arch, stack and stump',
      p.join('') + `<path class="sb" d="M4 150H416"/>` + lab.map((t, i) => T(x0(i) + 46, 172, t, 'middle', 'sm')).join('') +
      T(210, 40, 'Seen from the sea. Hydraulic action and abrasion widen weak points.', 'middle', 'sm') +
      T(x0(3) + 98, 120, 'high tide', 'end', 'sm'));
  })();

  F['g-wavecut'] = S(236, 'A wave-cut notch and platform',
    `<path class="fb" d="M10 116H250L238 160L10 178Z"/>` +
    `<path class="fn" d="M10 182L232 160L244 130Q258 122 246 106L262 40H410V224H10Z"/>` +
    `<path class="k dash" d="M170 40L170 166M210 40L210 163"/>` + `<path class="sb dash" d="M10 116H252M10 160H236"/>` +
    A(250, 26, 180, 26) + T(214, 18, 'the cliff retreats inland', 'middle', 'sm') +
    L(250, 118, 300, 140, 'wave-cut notch\n(between high and\nlow tide)', 'start', 'sm') +
    L(120, 172, 30, 210, 'wave-cut platform: exposed at low tide', 'start', 'sm') +
    T(14, 110, 'high tide', 'start', 'sm') + T(14, 154, 'low tide', 'start', 'sm') + T(166, 54, 'old cliff\npositions', 'end', 'sm'));

  F['g-spit'] = S(250, 'How a spit forms',
    `<rect class="fb" x="10" y="10" width="400" height="230"/>` +
    `<path class="fg" d="M10 10H410V100H330L312 54H226L200 100H10Z"/>` +
    `<path class="sb" d="M268 10V54"/>` +
    `<path class="fy" d="M196 96L302 102Q324 104 318 84L310 86Q312 100 298 108L196 104Z"/>` +
    `<path class="fg" d="M222 92Q250 70 290 92Z"/>` +
    A(30, 130, 180, 118) + T(105, 148, 'longshore drift', 'middle', 'sm') + A(70, 228, 130, 170, 'o') + T(136, 222, 'prevailing wind', 'start', 'sm') +
    A(392, 200, 334, 120, 'p') + T(398, 222, 'second wind curves\nthe end (recurved)', 'end', 'sm') +
    L(250, 104, 250, 140, 'spit: sand and shingle built out\nwhere the coast changes direction', 'middle', 'sm') +
    T(256, 86, 'salt marsh', 'middle', 'sm') + T(278, 30, 'river', 'start', 'sm') + T(60, 50, 'land', 'middle', 'sm'));

  F['g-coast-mgmt'] = TB(['Strategy', 'How it works', 'For', 'Against'], [
    ['Sea wall', 'concrete wall reflects waves back', 'very effective; promenade', 'about £10,000 per metre; can scour the beach'],
    ['Groynes', 'fences trap sand moved by longshore drift', 'wider beach absorbs waves; tourism', 'starves beaches further along'],
    ['Rock armour', 'large boulders absorb wave energy', 'cheaper; lasts', 'looks unnatural; can be dangerous to climb'],
    ['Gabions', 'wire cages of rocks absorb energy', 'cheap', 'ugly; rust and break'],
    ['Beach nourishment', 'adds sand or shingle to the beach', 'looks natural; better beach', 'must be repeated; costly over time'],
    ['Dune regeneration', 'marram grass and fences trap sand', 'cheap; habitats', 'takes time; areas fenced off'],
    ['Managed retreat', 'lets low-value land flood (e.g. Medmerry)', 'cheap; creates salt marsh', 'farmland lost; compensation disputes']
  ]);

  F['g-dorset'] = S(286, 'Simplified map of the Isle of Purbeck coast, Dorset',
    `<rect class="fb" x="10" y="10" width="400" height="266"/>` +
    `<path class="fy" d="M10 10H240V72H10Z"/><path class="fn" d="M10 72H318V136H10Z"/><path class="fy" d="M10 136H226V206H10Z"/><path class="fp" d="M10 206H306V276H10Z"/>` +
    `<path class="fg" d="M226 14H240V70H226Z"/>` + `<rect class="fn" x="336" y="96" width="14" height="16" rx="3"/>` +
    T(16, 38, 'Sands and clays', 'start', 'sm') + T(16, 104, 'Chalk (hard)', 'start', 'sm') + T(16, 172, 'Clays and sands (soft)', 'start', 'sm') + T(16, 244, 'Limestone (hard)', 'start', 'sm') +
    T(404, 40, 'Studland Bay\n(sand dunes)', 'end', 'sm') + T(404, 76, 'Handfast Point', 'end', 'sm') + L(343, 112, 404, 140, 'Old Harry Rocks\n(stack)', 'end', 'sm') +
    T(404, 172, 'Swanage Bay', 'end', 'sm') + T(404, 238, 'Durlston Head', 'end', 'sm') + T(210, 20, 'north ↑', 'middle', 'sm'));

  /* ================= rivers ================= */
  F['g-long-profile'] = S(300, 'Long profile and cross profiles of a river',
    `<path class="sb" d="${SM([[30, 30], [90, 92], [170, 132], [280, 156], [400, 164]])}"/>` +
    `<path class="k dash" d="M140 20V180M270 20V180"/>` +
    T(30, 22, 'source', 'start', 'sm') + T(400, 156, 'mouth', 'end', 'sm') +
    T(85, 182, 'Upper course', 'middle', 'b') + T(205, 182, 'Middle course', 'middle', 'b') + T(338, 182, 'Lower course', 'middle', 'b') +
    PL([[50, 200], [85, 250], [120, 200]]) + `<path class="fb" d="M80 243L85 250L90 243Z"/>` +
    PL([[150, 204], [182, 242], [228, 242], [260, 204]]) + `<path class="fb" d="M196 236H214V242H196Z"/>` +
    PL([[282, 216], [298, 240], [378, 240], [394, 216]]) + `<path class="fb" d="M326 234H346V240H326Z"/>` +
    T(85, 270, 'steep V-shaped valley;\nvertical erosion', 'middle', 'sm') + T(205, 270, 'wider valley;\nlateral erosion', 'middle', 'sm') + T(338, 270, 'wide, flat floodplain;\ndeposition', 'middle', 'sm'));

  F['g-waterfall'] = S(252, 'How a waterfall and gorge form',
    `<path class="fy" d="M10 100H226Q242 140 236 180H250Q290 222 330 180H410V244H10Z"/>` +
    `<path class="fn" d="M10 60H264V100H10Z"/><path class="fb" d="M250 180Q290 222 330 180Z"/>` +
    `<path class="sb" d="M10 56H262Q282 70 286 182M330 178H410"/>` +
    T(60, 86, 'hard rock (resistant)', 'start', 'sm') + T(60, 150, 'soft rock: erodes faster', 'start', 'sm') +
    L(258, 96, 296, 74, 'overhang collapses', 'start', 'sm') + L(232, 140, 300, 130, 'undercutting: hydraulic\naction and abrasion', 'start', 'sm') +
    L(290, 200, 232, 228, 'plunge pool', 'end', 'sm') + A(200, 30, 120, 30) + T(160, 22, 'the waterfall retreats upstream, leaving a gorge', 'middle', 'sm'));

  F['g-meander'] = S(316, 'A meander in plan view and cross-section',
    `<path class="pb" d="${SM([[20, 40], [180, 40], [250, 90], [180, 140], [20, 140]])}"/>` +
    `<path class="sr dash" d="${SM([[20, 33], [184, 33], [259, 90], [184, 147], [20, 147]])}"/>` +
    L(258, 90, 300, 66, 'river cliff: the\nfastest flow erodes\nthe outside bend', 'start', 'sm') +
    T(150, 88, 'slip-off slope: slow flow\ndeposits on the inside', 'middle', 'sm') + T(20, 22, 'red dashes: line of fastest flow', 'start', 'sm') +
    `<path class="fb" d="M150 228Q230 242 282 270H298L302 228Z"/><path class="k" d="M20 222L150 226Q230 242 282 270H298L304 214H400"/>` +
    T(20, 210, 'Cross-section', 'start', 'b') + T(80, 246, 'slip-off slope:\ngentle, deposition', 'middle', 'sm') + T(398, 236, 'river cliff:\nsteep, erosion', 'end', 'sm') + T(270, 294, 'deepest, fastest water', 'middle', 'sm'));

  F['g-oxbow'] = (() => {
    const x0 = i => 6 + i * 138;
    const loop = (x, y = 40) => `M${x + 46} ${y}C${x + 46} ${y + 10} ${x + 16} ${y + 80} ${x + 66} ${y + 80}C${x + 116} ${y + 80} ${x + 86} ${y + 10} ${x + 86} ${y}`;
    return S(200, 'How an ox-bow lake forms',
      `<path class="pb" d="M${x0(0)} 40H${x0(0) + 46}${loop(x0(0)).replace(/^M[^C]+/, '')}H${x0(0) + 130}"/>` +
      `<path class="pb" d="M${x0(1)} 40H${x0(1) + 46}${loop(x0(1)).replace(/^M[^C]+/, '')}H${x0(1) + 130}"/><path class="pb" d="M${x0(1) + 46} 40H${x0(1) + 86}"/>` +
      `<path class="pb" d="M${x0(2)} 40H${x0(2) + 130}"/><path class="pb" d="${loop(x0(2), 54)}"/>` + `<path class="fy" d="M${x0(2) + 40} 48H${x0(2) + 92}V58H${x0(2) + 40}Z"/>` +
      T(x0(0) + 66, 150, '1 Erosion on the outside\nbends narrows the neck', 'middle', 'sm') +
      T(x0(1) + 66, 150, '2 In a flood the river\ncuts through the neck', 'middle', 'sm') +
      T(x0(2) + 66, 150, '3 Deposition seals off\nthe loop: an ox-bow lake', 'middle', 'sm'));
  })();

  F['g-levee'] = S(214, 'How levées and a floodplain form',
    `<path class="sb dash" d="M10 108H410"/>` +
    `<path class="fy" d="M10 150H136Q160 128 176 140L186 176H234L244 140Q260 128 284 150H410V206H10Z"/><path class="fb" d="M186 176L190 152H230L234 176Z"/>` +
    T(406, 100, 'flood water level', 'end', 'sm') + L(160, 134, 150, 70, 'levée: coarse sediment\ndropped first, near the river', 'middle', 'sm') +
    T(352, 172, 'fine silt carried\nfurther: floodplain', 'middle', 'sm') + T(210, 196, 'channel', 'middle', 'sm'));

  F['g-hydrograph'] = (() => {
    const X = h => 60 + h * 7, Y = d => 244 - d * 15;
    let o = AX(60, 244, 346, 214, '', '') + T(66, 16, 'discharge (cumecs) and rainfall (bars)', 'start', 'sm') + T(404, 264, 'hours from the start of the storm', 'end', 'sm');
    [[5, 4], [7, 10], [9, 8], [11, 3]].forEach(([h, mm]) => { o += `<rect class="fb" x="${X(h) - 6}" y="${244 - mm * 9}" width="12" height="${mm * 9}"/>`; });
    o += `<path class="sb" d="${SM([[0, 2], [8, 2.2], [14, 4], [20, 8.6], [23, 10], [28, 7.4], [36, 4], [47, 2.4]].map(([h, d]) => [X(h), Y(d)]))}"/>`;
    o += `<path class="so dash" d="${SM([[0, 2], [8, 2.6], [12, 7], [15, 11], [18, 8.6], [24, 4.2], [32, 2.6], [47, 2.2]].map(([h, d]) => [X(h), Y(d)]))}"/>`;
    o += `<path class="k dash" d="M${X(7)} 152V40M${X(23)} ${Y(10)}V40"/>` + A(X(7) + 2, 40, X(23) - 1, 40) + A(X(23) - 2, 40, X(7) + 1, 40) + T((X(7) + X(23)) / 2, 56, 'lag time', 'middle', 'sm');
    o += T(X(7), 36, 'peak rainfall', 'middle', 'sm') + T(X(23) + 4, 36, 'peak discharge', 'start', 'sm');
    o += L(X(19), Y(7.6), X(25), Y(1.1), 'rising limb', 'start', 'sm') + L(X(32), Y(5.4), X(36), Y(7.8), 'falling limb', 'start', 'sm') + T(X(44), Y(2.4) - 8, 'base flow', 'middle', 'sm');
    o += T(404, 70, 'orange dashes: an urban or “flashy”', 'end', 'sm') + T(404, 84, 'river: shorter lag, higher peak', 'end', 'sm');
    return S(272, 'A flood hydrograph', o);
  })();

  F['g-river-mgmt'] = TB(['Strategy', 'How it works', 'For', 'Against'], [
    ['Dams and reservoirs', 'store water and release it slowly', 'control floods; water supply and HEP', 'very expensive; flood land; trap sediment'],
    ['Channel straightening', 'water flows away faster', 'less flooding at that place', 'more flooding downstream'],
    ['Embankments', 'raise the banks', 'cheaper; hold more water', 'can fail; look unnatural'],
    ['Flood relief channels', 'divert water around a town', 'protect the town', 'expensive to build'],
    ['Flood warnings', 'Environment Agency alerts', 'time to move belongings; cheap', 'don’t stop the flood'],
    ['Floodplain zoning', 'no building on high-risk land', 'cuts future damage', 'limits development'],
    ['Planting trees', 'interception slows run-off', 'cheap; habitats', 'takes years to work'],
    ['River restoration', 'meanders and wetlands back', 'stores water naturally', 'floods farmland']
  ]);

  F['g-tees'] = FV('The River Tees from source to mouth', [
    ['Source: Cross Fell in the North Pennines (893 m)', 'fn'],
    ['Upper course: High Force waterfall (21 m)\nover hard whinstone; a gorge about 700 m long;\nV-shaped valley', 'fb'],
    ['Middle course: meanders and a wider valley', 'fg'],
    ['Lower course: large meanders near Yarm, floodplain,\nlevées and ox-bow lakes', 'fy'],
    ['Mouth: Teesmouth estuary with mudflats and salt marsh,\nreaching the North Sea near Middlesbrough', 'fo']
  ], { w: 408 });

  /* ================= glacial ================= */
  F['g-corrie'] = S(262, 'Cross-section of a corrie',
    `<path class="fn" d="M10 244V30H150L176 160Q216 204 290 176L320 156L350 166L410 186V244Z"/>` +
    `<path class="fb" d="M154 46Q226 60 316 150L290 176Q216 204 176 160Z"/>` +
    AQ(180, 96, 196, 196, 296, 164, 'r') +
    L(152, 34, 210, 18, 'freeze-thaw on the backwall', 'start', 'sm') +
    L(166, 110, 100, 100, 'plucking\nsteepens the\nbackwall', 'end', 'sm') +
    T(250, 108, 'ice', 'middle', 'b') + T(238, 132, 'rotational slip', 'middle', 'sm') +
    L(230, 190, 230, 226, 'abrasion deepens the hollow', 'middle', 'sm') + L(320, 156, 352, 132, 'rock lip', 'start', 'sm') +
    T(10, 258, 'When the ice melts, a lake (tarn) can fill the hollow.', 'start', 'sm'));

  F['g-uvalley'] = S(270, 'A V-shaped valley eroded into a U-shaped glacial trough',
    `<path class="fn" d="M10 250V30H64Q86 196 210 208Q334 196 356 30H410V250Z"/>` +
    `<path class="fb" d="M150 204Q210 214 270 204Z"/>` + PL([[90, 40], [210, 168], [330, 40]], 'k dash') +
    PL([[368, 30], [382, 50], [396, 30]], 'k') +
    T(210, 24, 'before: V-shaped river valley (dashed)', 'middle', 'sm') + T(210, 236, 'after: U-shaped trough with steep sides and a wide, flat floor', 'middle', 'sm') +
    L(240, 207, 290, 186, 'ribbon lake', 'start', 'sm') +
    L(382, 46, 352, 70, 'hanging\nvalley', 'end', 'sm'));

  F['g-moraine'] = S(350, 'Moraine and other features of glacial deposition',
    `<path class="fb" d="M60 10H160L200 90L240 10H340L280 120V210Q200 252 120 210V120Z"/>` +
    `<path class="so" d="M60 10L120 120V210M340 10L280 120V210M200 90V236"/>` +
    `<path class="so" d="M96 228Q200 292 304 228" style="stroke-width:6"/>` +
    `<ellipse class="fn" cx="150" cy="306" rx="12" ry="20"/><ellipse class="fn" cx="200" cy="316" rx="12" ry="20"/><ellipse class="fn" cx="250" cy="306" rx="12" ry="20"/>` + DOT(330, 290, 'dn', 7) +
    T(200, 160, 'glacier', 'middle', 'b') + L(120, 160, 40, 150, 'lateral\nmoraine', 'end', 'sm') + L(200, 110, 300, 100, 'medial moraine', 'start', 'sm') +
    L(300, 244, 360, 236, 'terminal\nmoraine', 'start', 'sm') + L(150, 300, 70, 300, 'drumlins', 'end', 'sm') + L(330, 290, 360, 314, 'erratic', 'start', 'sm') +
    T(10, 344, 'Ice flows from the top. Moraine is unsorted rock dropped by the ice.', 'start', 'sm'));

  F['g-glacial-erosion'] = TB(['Landform', 'How it forms', 'Lake District example'], [
    ['Corrie', 'snow collects in a hollow; plucking, abrasion and rotational slip deepen it', 'Red Tarn on Helvellyn'],
    ['Arête', 'two corries erode back to back, leaving a knife-edge ridge', 'Striding Edge'],
    ['Pyramidal peak', 'three or more corries erode back around one summit', 'Pike of Stickle'],
    ['Glacial trough', 'a glacier erodes a V-shaped valley into a wide U shape', 'Great Langdale'],
    ['Truncated spur', 'the glacier cuts off the ends of interlocking spurs', 'Great Langdale'],
    ['Hanging valley', 'a small tributary glacier eroded less deeply, so its valley is left high above the trough', 'Aira Force (waterfall)'],
    ['Ribbon lake', 'a long lake in a deeper section of the trough or behind moraine', 'Windermere, Wast Water']
  ]);

  /* ================= Paper 2, Section A: urban issues ================= */
  F['g-urban-growth'] = (() => {
    const X = y => 70 + (y - 1950) / 100 * 320, Y = p => 210 - p * 1.7;
    const yrs = [1950, 1970, 1990, 2018, 2030, 2050];
    const line = (vals, c) => `<path class="${c}" d="${SM(vals.map((v, i) => [X(yrs[i]), Y(v)]))}"/>`;
    let o = AX(70, 210, 334, 190, '', '') + T(76, 16, '% of people living in towns and cities', 'start', 'sm');
    [1950, 2000, 2050].forEach(y => { o += T(X(y), 228, y, 'middle', 'sm'); });
    [0, 25, 50, 75, 100].forEach(p => { o += T(64, Y(p) + 4, p, 'end', 'sm'); });
    o += `<path class="k dash" d="M${X(2018)} ${Y(100)}V210"/>` + T(X(2018) + 4, Y(96), 'projected →', 'start', 'sm');
    o += line([55, 65, 72, 79, 81, 87], 'sb') + line([30, 37, 43, 55, 60, 68], 'sg') + line([18, 25, 35, 51, 56, 66], 'sr');
    o += T(X(1975), Y(68) - 10, 'HICs', 'middle', 'b tb') + T(X(1960), Y(40), 'world', 'middle', 'b tg') + T(X(1985), Y(26), 'LICs and NEEs', 'start', 'b tr');
    return S(244, 'Urban population, 1950 to 2050 (UN figures, rounded)', o);
  })();

  F['g-push-pull'] = S(212, 'Push and pull factors for rural–urban migration',
    `<rect class="fr" x="4" y="8" width="184" height="196" rx="10"/><rect class="fg" x="232" y="8" width="184" height="196" rx="10"/>` +
    T(96, 32, 'Push (countryside)', 'middle', 'b') + T(324, 32, 'Pull (city)', 'middle', 'b') +
    T(14, 60, '• poverty, low farm wages\n• drought or crop failure\n• few schools, doctors\n• no electricity, clean water\n• conflict, natural hazards\n• mechanised farming', 'start', 'sm') +
    T(242, 60, '• jobs, higher wages\n• schools and universities\n• hospitals and clinics\n• water and electricity\n• family already there\n• safety, “bright lights”', 'start', 'sm') +
    A(192, 106, 228, 106) + T(210, 96, 'move', 'middle', 'sm'));

  F['g-rio'] = TB(['Challenge in Rio', 'Detail', 'Response'], [
    ['Squatter settlements', 'over a million people live in favelas such as Rocinha', 'Favela Bairro: roads, sanitation, land rights'],
    ['Water and sanitation', 'many favelas lack piped water and sewers; Guanabara Bay is polluted', 'new treatment works and pipes'],
    ['Health and education', 'fewer clinics and schools in favelas; low attendance', 'health centres; adult classes; school places'],
    ['Crime', 'drug gangs; high murder rate in some areas', 'Pacifying Police Units (UPPs) from 2008'],
    ['Traffic and air pollution', 'congestion on narrow roads', 'Bus Rapid Transit, metro extension, toll roads'],
    ['Unemployment', 'many work in the informal economy without contracts or tax', 'training schemes and microfinance']
  ]);

  F['g-sust-city'] = (() => {
    const box = (x, y, t, c) => B(x, y, 132, 50, t, c, 'sm');
    const pos = [[6, 8], [144, 8], [282, 8], [6, 222], [144, 222], [282, 222]];
    const items = [['Water: rainwater\nharvesting, meters', 'fb'], ['Energy: solar\npanels, insulation', 'fy'], ['Green space: parks\ncool the city', 'fg'],
      ['Waste: recycling,\nless landfill', 'fo'], ['Transport: buses,\ntrams, cycle lanes', 'fp'], ['Homes: brownfield\nsites, BedZED', 'fn']];
    return S(280, 'Features of a sustainable city',
      pos.map(([x, y]) => PL([[210, 140], [x + 66, y < 100 ? y + 50 : y]], 'kt')).join('') +
      `<circle class="fg" cx="210" cy="140" r="48"/>` + T(210, 136, 'Sustainable\ncity', 'middle', 'b') +
      pos.map(([x, y], i) => box(x, y, items[i][0], items[i][1])).join(''));
  })();

  /* ================= Paper 2, Section B: the changing economic world ================= */
  F['g-dtm'] = (() => {
    const xs = [60, 128, 196, 264, 332, 400];
    let o = AX(60, 210, 350, 200, '', '') + T(66, 16, 'rate per 1,000 people per year', 'start', 'sm');
    o += xs.slice(1, 5).map(x => `<path class="k dash" d="M${x} 30V210"/>`).join('');
    o += [1, 2, 3, 4, 5].map(i => T((xs[i - 1] + xs[i]) / 2, 230, 'Stage ' + i, 'middle', 'b')).join('');
    o += `<path class="sr" d="${SM([[60, 58], [128, 58], [160, 62], [196, 96], [264, 156], [300, 166], [332, 168], [400, 182]])}"/>`;
    o += `<path class="sb" d="${SM([[60, 64], [94, 54], [128, 66], [160, 116], [196, 150], [264, 170], [332, 172], [370, 166], [400, 160]])}"/>`;
    o += `<path class="sg dash" d="${SM([[60, 198], [128, 194], [196, 160], [264, 104], [332, 78], [400, 84]])}"/>`;
    o += T(66, 48, 'birth rate', 'start', 'tr sm') + T(112, 150, 'death rate', 'middle', 'tb sm') + T(330, 104, 'total population', 'middle', 'tg sm');
    o += ['none today', 'e.g. Niger', 'e.g. India', 'e.g. UK', 'e.g. Japan'].map((t, i) => T((xs[i] + xs[i + 1]) / 2, 246, t, 'middle', 'sm')).join('');
    return S(256, 'The Demographic Transition Model', o);
  })();

  F['g-pyramids'] = (() => {
    const pyr = (cx, ws, title, note) => {
      let o = T(cx, 18, title, 'middle', 'b');
      ws.forEach((w, i) => { const y = 160 - i * 17; o += `<rect class="fb" x="${cx - w * 9}" y="${y}" width="${w * 9}" height="15"/><rect class="fr" x="${cx}" y="${y}" width="${w * 9}" height="15"/>`; });
      return o + `<path class="k" d="M${cx} 28V176"/>` + T(cx, 196, note, 'middle', 'sm');
    };
    return S(230, 'Population pyramids for a low-income and a high-income country',
      pyr(105, [9, 8, 6.6, 5.4, 4.2, 3, 2, 1.1, 0.5], 'LIC', 'wide base: high birth rate;\nfew old people') +
      pyr(315, [5.2, 5.4, 5.8, 6.2, 6.4, 6.2, 5.6, 4.6, 3.4], 'HIC (e.g. UK)', 'narrow base: low birth rate;\nmany older people') +
      T(210, 172, 'age 0–9', 'middle', 'sm') + T(210, 36, '80+', 'middle', 'sm') + T(210, 226, 'blue: males   red: females', 'middle', 'sm'));
  })();

  F['g-sectors'] = (() => {
    let o = AX(60, 200, 350, 186, '', '') + T(66, 16, '% of jobs', 'start', 'sm');
    o += `<path class="sg" d="${SM([[60, 44], [150, 70], [230, 150], [310, 182], [400, 190]])}"/>` +
      `<path class="so" d="${SM([[60, 180], [150, 124], [230, 96], [310, 142], [400, 166]])}"/>` +
      `<path class="sb" d="${SM([[60, 178], [150, 160], [230, 124], [310, 70], [400, 50]])}"/>` +
      `<path class="sp" d="${SM([[60, 198], [230, 190], [310, 172], [400, 150]])}"/>`;
    o += T(96, 50, 'primary', 'start', 'tg sm') + T(214, 88, 'secondary', 'middle', 'to sm') + T(396, 44, 'tertiary', 'end', 'tb sm') + T(396, 140, 'quaternary', 'end', 'tp sm');
    o += T(100, 218, 'pre-industrial', 'middle', 'sm') + T(230, 218, 'industrial', 'middle', 'sm') + T(355, 218, 'post-industrial (UK now)', 'middle', 'sm');
    return S(230, 'How employment changes as a country develops', o);
  })();

  F['g-dev-indicators'] = TB(['Indicator', 'What it measures', 'Typical LIC', 'Typical HIC'], [
    ['GNI per head', 'income per person (US$)', 'under about $1,150', 'over about $14,000'],
    ['Birth rate', 'births per 1,000 people a year', '30–45', 'about 10'],
    ['Death rate', 'deaths per 1,000 people a year', 'about 8–12', 'about 9–10 (older people)'],
    ['Infant mortality', 'deaths under age 1 per 1,000 live births', 'over 40', 'under 5'],
    ['Life expectancy', 'average years a baby can expect to live', 'about 60–65', 'over 80'],
    ['Literacy rate', '% of adults who can read and write', 'often under 60%', 'about 99%'],
    ['HDI', 'income, education and life expectancy (0 to 1)', 'under 0.55', 'over 0.8']
  ]);

  F['g-gap'] = TB(['Strategy', 'How it helps', 'Limitation'], [
    ['Investment by TNCs', 'jobs, skills, tax, infrastructure', 'profits leave the country; low wages'],
    ['Industrial development', 'higher-value jobs; exports', 'pollution; needs money and power supply'],
    ['Tourism (e.g. Jamaica)', 'jobs, foreign currency, multiplier effect', 'seasonal; profits leak to foreign firms'],
    ['Aid', 'pays for health, schools, water', 'can be wasted or create dependence'],
    ['Intermediate technology', 'cheap tools locals can mend (e.g. water pumps)', 'small scale'],
    ['Fair trade', 'fair price and a premium for communities', 'only a small share of trade'],
    ['Debt relief', 'money freed for development', 'may come with conditions'],
    ['Microfinance', 'small loans to start businesses', 'loans must be repaid; high interest']
  ]);

  F['g-nigeria'] = TB(['', 'Benefits', 'Problems'], [
    ['Shell (TNC, Niger Delta)', 'thousands of jobs; tax and export income; roads and schools', 'oil spills and gas flaring; profits go abroad; conflict in the Delta'],
    ['Unilever (TNC, Lagos)', 'factory jobs; local suppliers; training', 'low wages; competition for local firms'],
    ['Chinese investment', 'new railways (Lagos–Ibadan) and roads', 'debt; Chinese workers used on some projects'],
    ['International aid', 'polio eradicated (2020); malaria nets; schools', 'corruption can divert money; dependence']
  ]);

  F['g-north-south'] = TB(['', 'South-east England', 'Parts of the north'], [
    ['Average pay', 'higher', 'lower'],
    ['House prices', 'much higher', 'lower'],
    ['Life expectancy', 'higher', 'lower'],
    ['Jobs', 'finance, tech, research, government', 'more former industrial areas'],
    ['Strategies', '', 'Northern Powerhouse, freeports and enterprise zones, transport upgrades, moving civil service jobs north']
  ]);

  /* ================= Paper 2, Section C: resources ================= */
  F['g-water-uk'] = S(232, 'Water surplus and deficit in the UK',
    B(10, 10, 190, 104, 'North and west\nhigh rainfall,\nfewer people:\nWATER SURPLUS', 'fb', 'sm') +
    B(220, 118, 190, 104, 'South and east\nlow rainfall,\nmore people:\nWATER DEFICIT', 'fr', 'sm') +
    AQ(150, 116, 160, 170, 216, 170) + T(110, 190, 'water transfer\n(pipes, rivers, canals)', 'middle', 'sm') +
    T(410, 40, 'Problems with transfers:', 'end', 'b') + T(410, 62, 'expensive to build and run;\naffect river wildlife;\nsome people object to\nsending “their” water away', 'end', 'sm'));

  F['g-energy-mix'] = (() => {
    const cols = { gas: 'fo', coal: 'fn', nuclear: 'fp', renewables: 'fg', other: 'fy' };
    const bar = (y, label, parts) => {
      let x = 70, o = T(62, y + 22, label, 'end', 'b');
      parts.forEach(([k, p]) => { const w = p * 3.36; o += `<rect class="${cols[k]}" x="${r1(x)}" y="${y}" width="${r1(w)}" height="34"/>`; if (p >= 7) o += T(r1(x + w / 2), y + 22, p + '%', 'middle', 'sm'); x += w; });
      return o;
    };
    return S(200, 'UK electricity generation by source, 2010 and 2024',
      bar(16, '2010', [['gas', 46], ['coal', 28], ['nuclear', 16], ['renewables', 7], ['other', 3]]) +
      bar(70, '2024', [['gas', 30], ['coal', 1], ['nuclear', 14], ['renewables', 50], ['other', 5]]) +
      Object.entries(cols).map(([k, c], i) => { const x = [12, 84, 152, 240, 346][i]; return `<rect class="${c}" x="${x}" y="128" width="14" height="14"/>` + T(x + 18, 140, k, 'start', 'sm'); }).join('') +
      T(10, 176, 'Figures rounded (UK government energy statistics). Coal’s last', 'start', 'sm') + T(10, 192, 'power station, Ratcliffe-on-Soar, closed in September 2024.', 'start', 'sm'));
  })();

  F['g-food-security'] = TB(['Factor', 'How it affects food supply'], [
    ['Climate', 'drought, floods and extreme heat cut yields; climate change shifts growing areas'],
    ['Technology', 'machinery, fertilisers, irrigation and better seeds raise yields'],
    ['Pests and disease', 'locusts, crop diseases and livestock disease destroy food'],
    ['Water stress', 'not enough water for irrigation and animals'],
    ['Conflict', 'farms abandoned, trade cut off, food used as a weapon'],
    ['Poverty', 'people cannot afford food or inputs such as seed and fertiliser']
  ]);

  F['g-rice-fish'] = S(232, 'How rice-fish farming works',
    B(10, 10, 180, 62, 'Fish eat insects,\nweeds and pests', 'fb', 'sm') + B(230, 10, 180, 62, 'Fewer pesticides and\nherbicides needed', 'fg', 'sm') +
    B(230, 160, 180, 62, 'Fish droppings\nfertilise the rice', 'fy', 'sm') + B(10, 160, 180, 62, 'Farmer sells rice and fish:\nmore protein and income', 'fo', 'sm') +
    A(194, 41, 226, 41) + A(320, 76, 320, 156) + A(226, 191, 194, 191) + A(100, 156, 100, 76) +
    T(210, 112, 'Rice plants give the\nfish shade and shelter', 'middle', 'sm'));

  F['g-indus'] = TB(['Advantages', 'Disadvantages'], [
    ['irrigates about 80% of Pakistan’s farmland', 'waterlogging and salinisation ruin some soils'],
    ['higher, more reliable yields of wheat, rice and cotton', 'sediment fills the reservoirs, cutting storage'],
    ['Tarbela and Mangla dams generate hydro-electric power', 'tens of thousands of people displaced by the dams'],
    ['stores water for the dry season', 'water shared unequally; tension with India']
  ]);

  /* ================= Paper 3: skills, fieldwork and the exam ================= */
  F['g-gridref'] = (() => {
    const X = e => 90 + (e - 34) * 120, Y = n => 260 - (n - 21) * 120;
    let o = '';
    [34, 35, 36].forEach(e => { o += `<path class="k" d="M${X(e)} 20V260"/>` + T(X(e), 278, e, 'middle', 'b'); });
    [21, 22, 23].forEach(n => { o += `<path class="k" d="M90 ${Y(n)}H330"/>` + T(80, Y(n) + 5, n, 'end', 'b'); });
    for (let i = 1; i < 10; i++) o += `<path class="kt" d="M${X(34) + i * 12} 260V252M90 ${Y(21) - i * 12}H98"/>`;
    o += `<path class="k dash" d="M${X(34.6)} ${Y(21.3)}V260M${X(34.6)} ${Y(21.3)}H90"/>` + DOT(X(34.6), Y(21.3), 'dr', 6) +
      `<rect class="fy" x="${X(35)}" y="${Y(23)}" width="120" height="120" style="opacity:.6"/>` + T(X(35.5), Y(22.5) + 4, 'square 3522', 'middle', 'sm');
    o += T(346, 196, 'red dot: 346213', 'start', 'b tr') + T(346, 216, 'easting 34, 6 tenths', 'start', 'sm') + T(346, 232, 'across = 346', 'start', 'sm') +
      T(346, 252, 'northing 21, 3 tenths', 'start', 'sm') + T(346, 268, 'up = 213', 'start', 'sm') +
      T(346, 40, 'Along the corridor,', 'start', 'sm') + T(346, 56, 'then up the stairs:', 'start', 'sm') + T(346, 72, 'eastings first,', 'start', 'sm') + T(346, 88, 'then northings.', 'start', 'sm');
    return S(290, 'Four- and six-figure grid references', o, 470);
  })();

  F['g-contours'] = S(280, 'Contour lines and the shape of the land',
    `<ellipse class="k" cx="230" cy="80" rx="190" ry="62"/><ellipse class="k" cx="256" cy="80" rx="140" ry="46"/><ellipse class="k" cx="282" cy="80" rx="90" ry="30"/><ellipse class="k" cx="300" cy="80" rx="44" ry="15"/>` +
    T(46, 84, '50 m', 'start', 'sm') + T(122, 84, '100', 'start', 'sm') + T(198, 84, '150', 'start', 'sm') + T(262, 84, '200', 'start', 'sm') +
    T(110, 20, 'lines far apart: gentle slope', 'middle', 'sm') + T(400, 20, 'close together: steep', 'end', 'sm') +
    `<path class="kt dash" d="M40 80V250M412 80V250"/>` +
    `<path class="fn" d="M40 250L116 214L192 182L254 150L300 134L344 150L372 182L396 214L420 250Z"/>` +
    T(230, 274, 'cross-section from west to east', 'middle', 'sm'));

  F['g-climate-graph'] = (() => {
    const rain = [264, 293, 315, 300, 257, 115, 88, 58, 83, 126, 183, 217], temp = [26.5, 26.4, 26.6, 26.7, 26.8, 26.8, 27, 27.6, 28, 28, 27.8, 27.1];
    const X = i => 76 + i * 25, Yr = mm => 220 - mm * 0.55, Yt = t => 220 - t * 4.5;
    let o = AX(62, 220, 322, 200, '', '') + `<path class="k" d="M384 220V22"/>`;
    rain.forEach((mm, i) => { o += `<rect class="fb" x="${X(i) - 9}" y="${r1(Yr(mm))}" width="18" height="${r1(mm * 0.55)}"/>` + T(X(i), 236, 'JFMAMJJASOND'[i], 'middle', 'sm'); });
    o += `<path class="sr" d="${SM(temp.map((t, i) => [X(i), Yt(t)]))}"/>`;
    [0, 100, 200, 300].forEach(mm => { o += T(56, Yr(mm) + 4, mm, 'end', 'sm'); });
    [0, 10, 20, 30, 40].forEach(t => { o += T(390, Yt(t) + 4, t, 'start', 'sm'); });
    o += T(62, 14, 'rainfall (mm)', 'start', 'tb sm') + T(410, 14, 'temperature (°C)', 'end', 'tr sm') + T(210, 258, 'Manaus, Brazil (rainforest): about 2,300 mm a year, 26–28 °C all year', 'middle', 'sm');
    return S(266, 'Climate graph for Manaus, Brazil', o);
  })();

  F['g-enquiry'] = FV('The six stages of a fieldwork enquiry', [
    ['1 Question or hypothesis,\nlinked to theory', 'fp'],
    ['2 Collect data: primary and\nsecondary; sampling; risks', 'fb'],
    ['3 Present data: graphs, maps,\nannotated photos', 'fg'],
    ['4 Analyse: describe patterns\nwith figures; spot anomalies', 'fy'],
    ['5 Conclude: answer the question\nusing the evidence', 'fo'],
    ['6 Evaluate: how reliable were\nthe results? What to improve?', 'fr']
  ], { w: 320, x: 10, loop: 'leads to\na new\nquestion' });

  F['g-9mark'] = FV('Planning a 9-mark answer', [
    ['Decide your judgement first (about 1 minute)', 'fp'],
    ['Point 1: an idea + named case-study evidence\n+ explain why it matters', 'fb'],
    ['Point 2: a different idea, developed in the same way', 'fb'],
    ['The other side: what limits or\nchallenges your view?', 'fy'],
    ['Conclusion: answer the question directly and say why', 'fg']
  ], { w: 408 });

  F['g-command'] = TB(['Command word', 'What to do'], [
    ['Describe', 'say what you see or what happens; use figures; no reasons needed'],
    ['Explain', 'give reasons: use “because”, “so”, “this leads to”'],
    ['Suggest', 'apply what you know to a new place or figure'],
    ['Compare', 'similarities and differences; use “whereas” and “both”'],
    ['Assess', 'weigh up how important or successful something is'],
    ['Evaluate', 'strengths and weaknesses, then a judgement'],
    ['To what extent', 'argue both sides; give a clear, justified conclusion'],
    ['Justify', 'give evidence for your choice and why it beats the others']
  ]);

  F['g-papers'] = TB(['Paper', 'Time', 'Marks', 'What is on it'], [
    ['1 Living with the physical environment', '1 h 30', '88 (3 SPaG), 35%', 'hazards; the living world; two of coasts, rivers and glacial'],
    ['2 Challenges in the human environment', '1 h 30', '88 (3 SPaG), 35%', 'urban issues; the changing economic world; resource management'],
    ['3 Geographical applications', '1 h 15', '76 (6 SPaG), 30%', 'issue evaluation (pre-release); fieldwork; skills']
  ]);
})();
