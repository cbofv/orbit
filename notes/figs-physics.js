/* The Orchard: diagrams and summary tables for the Physics notes (AQA GCSE Physics 8463).
   Each entry in window.NOTE_FIGS is an SVG drawing or an HTML table. A subtopic shows one with
   figs: [[where, key, caption]] in notes/physics.js (see figHTML() in app.js).
   Drawings use currentColor and the colour classes in app.css (.nfig …), so they suit every theme.
   The drawing helpers are the same as in notes/figs-biology.js and notes/figs-chemistry.js. */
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

  /* formula triangle: cover the quantity you want */
  const TRI = (label, top, bl, br, lines) => S(190, label,
    `<path class="fn" d="M30 170L170 170L100 36Z"/><path class="k" d="M58 116H142M100 116V170"/>` +
    T(100, 100, top, 'middle', 'b') + T(76, 152, bl, 'middle', 'b') + T(124, 152, br, 'middle', 'b') +
    lines.map(([t, c], i) => T(196, 46 + i * 23, t, 'start', c || '')).join(''));

  /* ---------- circuit components: drawn across (x, y); rot rotates the shape for vertical wires ---------- */
  const HWID = { cell: 4, battery: 12, res: 18, lamp: 11, A: 12, V: 12, diode: 10, led: 12, sw: 14, swc: 14, varres: 18, therm: 18, ldr: 18, fuse: 18, motor: 12, ac: 12 };
  const COMP = (key, x, y, rot = 0) => {
    let s = '', lab = '';
    switch (key) {
      case 'cell': s = `<path class="k" d="M${x - 4} ${y - 14}V${y + 14}"/><path class="k" style="stroke-width:3" d="M${x + 4} ${y - 7}V${y + 7}"/>`; break;
      case 'battery': s = `<path class="k" d="M${x - 12} ${y - 14}V${y + 14}M${x + 4} ${y - 14}V${y + 14}"/><path class="k" style="stroke-width:3" d="M${x - 4} ${y - 7}V${y + 7}M${x + 12} ${y - 7}V${y + 7}"/><path class="k dash" d="M${x - 4} ${y}H${x + 4}"/>`; break;
      case 'res': s = `<rect class="k" x="${x - 18}" y="${y - 7}" width="36" height="14"/>`; break;
      case 'fuse': s = `<rect class="k" x="${x - 18}" y="${y - 6}" width="36" height="12"/><path class="k" d="M${x - 18} ${y}H${x + 18}"/>`; break;
      case 'lamp': s = `<circle class="k" cx="${x}" cy="${y}" r="11"/><path class="k" d="M${x - 7.8} ${y - 7.8}L${x + 7.8} ${y + 7.8}M${x - 7.8} ${y + 7.8}L${x + 7.8} ${y - 7.8}"/>`; break;
      case 'A': case 'V': case 'motor': s = `<circle class="k" cx="${x}" cy="${y}" r="12"/>`; lab = T(x, y + 5, key === 'motor' ? 'M' : key, 'middle', 'b'); break;
      case 'ac': s = `<circle class="k" cx="${x}" cy="${y}" r="12"/><path class="k" d="M${x - 7} ${y}q3.5 -7 7 0t7 0"/>`; break;
      case 'diode': s = `<path class="k" d="M${x - 10} ${y}H${x + 10}M${x - 7} ${y - 9}L${x + 7} ${y}L${x - 7} ${y + 9}ZM${x + 7} ${y - 9}V${y + 9}"/>`; break;
      case 'led': s = `<path class="k" d="M${x - 12} ${y}H${x + 12}M${x - 7} ${y - 9}L${x + 7} ${y}L${x - 7} ${y + 9}ZM${x + 7} ${y - 9}V${y + 9}"/>` + A(x - 2, y - 12, x + 6, y - 22, '', 6) + A(x + 5, y - 12, x + 13, y - 22, '', 6); break;
      case 'sw': s = `<circle class="dn" cx="${x - 14}" cy="${y}" r="2.5"/><circle class="dn" cx="${x + 14}" cy="${y}" r="2.5"/><path class="k" d="M${x - 14} ${y}L${x + 12} ${y - 12}"/>`; break;
      case 'swc': s = `<circle class="dn" cx="${x - 14}" cy="${y}" r="2.5"/><circle class="dn" cx="${x + 14}" cy="${y}" r="2.5"/><path class="k" d="M${x - 14} ${y}L${x + 14} ${y}"/>`; break;
      case 'varres': s = `<rect class="k" x="${x - 18}" y="${y - 7}" width="36" height="14"/>` + A(x - 16, y + 14, x + 18, y - 15, '', 7); break;
      case 'therm': s = `<rect class="k" x="${x - 18}" y="${y - 7}" width="36" height="14"/><path class="k" d="M${x - 26} ${y + 13}H${x - 16}L${x + 16} ${y - 13}"/>`; break;
      case 'ldr': s = `<circle class="k" cx="${x}" cy="${y}" r="20"/><rect class="k" x="${x - 13}" y="${y - 6}" width="26" height="12"/>` + A(x - 26, y - 30, x - 12, y - 16, '', 6) + A(x - 14, y - 34, x, y - 20, '', 6); break;
    }
    return (rot ? `<g transform="rotate(${rot} ${x} ${y})">${s}</g>` : s) + lab;
  };
  /* a horizontal wire from x1 to x2 with components [[x, key], …] on it; VW is the same for a vertical wire */
  const HW = (y, x1, x2, comps = []) => {
    let out = '', cur = x1;
    comps.forEach(([x, k]) => { const h = HWID[k]; if (x - h > cur) out += `<path class="k" d="M${cur} ${y}H${x - h}"/>`; out += COMP(k, x, y); cur = x + h; });
    return out + (x2 > cur ? `<path class="k" d="M${cur} ${y}H${x2}"/>` : '');
  };
  const VW = (x, y1, y2, comps = []) => {
    let out = '', cur = y1;
    comps.forEach(([y, k]) => { const h = HWID[k]; if (y - h > cur) out += `<path class="k" d="M${x} ${cur}V${y - h}"/>`; out += COMP(k, x, y, 90); cur = y + h; });
    return out + (y2 > cur ? `<path class="k" d="M${x} ${cur}V${y2}"/>` : '');
  };
  const J = (x, y) => `<circle class="dn" cx="${x}" cy="${y}" r="3"/>`;

  /* ================= 4.1 Energy ================= */
  F['energy-stores'] = TB(['Energy store', 'Example'], [
    ['Kinetic', 'Anything moving: a car, a falling ball'], ['Gravitational potential', 'Anything raised above the ground'],
    ['Elastic potential', 'A stretched spring or elastic band'], ['Thermal (internal)', 'Hot objects: a cup of tea'],
    ['Chemical', 'Fuels, food, batteries'], ['Magnetic', 'Two magnets attracting or repelling'],
    ['Electrostatic', 'Two charges attracting or repelling'], ['Nuclear', 'The nucleus of an atom (released in fission or fusion)']]);
  F['energy-changes'] = TB(['Situation', 'Store emptied', 'Store filled'], [
    ['Ball thrown upwards', 'Kinetic', 'Gravitational potential'], ['Ball falling', 'Gravitational potential', 'Kinetic'],
    ['Car braking', 'Kinetic', 'Thermal (brakes get hot)'], ['Kettle boiling water', 'Chemical (power station) via electrical work', 'Thermal (water)'],
    ['Bungee jumper slowing at the bottom', 'Kinetic and gravitational potential', 'Elastic potential'],
    ['Car hitting a wall', 'Kinetic', 'Thermal, sound, and work done changing the car’s shape']]);
  F['energy-transfers'] = TB(['Way energy is transferred', 'Example'], [
    ['Mechanically (a force does work)', 'Pushing a box; a ball being kicked'], ['Electrically (current does work)', 'A battery running a motor'],
    ['By heating', 'A hot plate heating a pan'], ['By radiation (light, sound, infrared)', 'The Sun warming the Earth']]);
  F['ke-tri'] = S(130, 'Kinetic and gravitational potential energy',
    B(10, 10, 190, 52, 'Eₖ = ½ m v²', 'fb') + T(105, 82, 'Eₖ in J, m in kg, v in m/s', 'middle', 'sm') +
    B(220, 10, 190, 52, 'Eₚ = m g h', 'fg') + T(315, 82, 'Eₚ in J, g = 9.8 N/kg, h in m', 'middle', 'sm') +
    T(210, 116, 'Elastic potential energy: Eₑ = ½ k e² (given on the equation sheet)', 'middle', 'sm'));
  {
    const bar = (x, h1, h2, lab) => `<rect class="fg" x="${x}" y="${170 - h1}" width="22" height="${h1}"/><rect class="fb" x="${x + 26}" y="${170 - h2}" width="22" height="${h2}"/>` + T(x + 24, 190, lab, 'middle', 'sm');
    F['falling-ball'] = S(230, 'Energy of a falling ball',
      `<path class="kt" d="M30 170H130"/>` + `<circle class="fy" cx="60" cy="30" r="10"/><circle class="fy" cx="60" cy="100" r="10"/><circle class="fy" cx="60" cy="158" r="10"/>` +
      A(80, 34, 80, 150) + T(90, 96, 'falls', 'start', 'sm') +
      bar(170, 120, 0, 'top') + bar(240, 60, 60, 'halfway') + bar(310, 0, 120, 'bottom') +
      `<rect class="fg" x="170" y="208" width="12" height="12"/>` + T(188, 219, 'gravitational potential', 'start', 'sm') +
      `<rect class="fb" x="330" y="208" width="12" height="12"/>` + T(348, 219, 'kinetic', 'start', 'sm'));
  }
  F['shc-values'] = TB(['Material', 'Specific heat capacity (J/kg °C)', 'Meaning'], [
    ['Water', '4200', 'Needs a lot of energy to warm up; good for storing energy'], ['Concrete', 'about 880', ''],
    ['Aluminium', '900', ''], ['Copper', '385', 'Warms up quickly; little energy needed']]);
  F['sankey'] = S(258, 'Sankey diagram for a filament lamp',
    `<rect class="fn" x="20" y="40" width="120" height="100"/>` + T(80, 86, 'Electrical', 'middle', 'b') + T(80, 104, '100 J', 'middle') +
    `<path class="fg" d="M140 40H360V30L392 50L360 70V60H140Z"/>` + T(250, 24, 'Light (useful): 20 J', 'middle', 'b tg') +
    `<path class="fr" d="M140 60H200A100 100 0 0 1 300 160V208H310L260 246L210 208H220V160A20 20 0 0 0 200 140H140Z"/>` +
    T(200, 222, 'Thermal (wasted): 80 J', 'end', 'b tr') + T(200, 240, 'heats the surroundings', 'end', 'sm') +
    T(80, 172, 'Efficiency = 20 ÷ 100', 'middle', 'sm') + T(80, 188, '= 0.2 (20%)', 'middle', 'sm'));
  F['reduce-waste'] = TB(['Way to reduce wasted energy', 'How it works'], [
    ['Lubrication (oil, grease)', 'Reduces friction between moving parts, so less energy is transferred to thermal stores'],
    ['Thermal insulation (loft, cavity wall, double glazing)', 'Reduces the rate of energy transfer by heating out of a building'],
    ['Thicker walls', 'Energy has further to travel, so the rate of transfer is lower'],
    ['Walls with lower thermal conductivity', 'Materials such as brick, foam or trapped air conduct energy slowly'],
    ['Streamlining', 'Reduces air resistance on moving vehicles']]);
  F['resources'] = TB(['Resource', 'Renewable?', 'Reliable?', 'Main problem'], [
    ['Coal, oil, gas (fossil fuels)', 'No', 'Yes', 'Release CO₂ (climate change); coal and oil release SO₂ (acid rain)'],
    ['Nuclear', 'No', 'Yes', 'Radioactive waste; risk of accidents; expensive to build and decommission'],
    ['Biofuel', 'Yes', 'Yes', 'Land for crops; releases CO₂ (but plants absorbed it)'], ['Wind', 'Yes', 'No (needs wind)', 'Noisy; spoils views; many turbines needed'],
    ['Solar', 'Yes', 'No (daytime only)', 'Expensive to set up; low output when cloudy'], ['Hydroelectric', 'Yes', 'Yes', 'Floods valleys; destroys habitats'],
    ['Geothermal', 'Yes', 'Yes', 'Only in a few places'], ['Tidal', 'Yes', 'Yes (predictable)', 'Affects estuary habitats; few suitable sites'],
    ['Water waves', 'Yes', 'No', 'Affects marine habitats; can be damaged by storms']]);
  F['energy-uses'] = TB(['Use', 'Main resources'], [
    ['Transport', 'Petrol and diesel (from oil); some biofuels; electricity for electric cars and trains'],
    ['Electricity generation', 'Gas, nuclear, wind, solar, biofuels; less coal than before'], ['Heating', 'Natural gas boilers; electric heaters; some solar water heaters']]);

  /* ================= 4.2 Electricity ================= */
  {
    const items = [['cell', 'Cell'], ['battery', 'Battery'], ['swc', 'Switch (closed)'], ['sw', 'Switch (open)'], ['lamp', 'Lamp'], ['fuse', 'Fuse'],
      ['res', 'Resistor'], ['varres', 'Variable resistor'], ['A', 'Ammeter'], ['V', 'Voltmeter'], ['diode', 'Diode'], ['led', 'LED'],
      ['therm', 'Thermistor'], ['ldr', 'LDR'], ['motor', 'Motor'], ['ac', 'a.c. supply']];
    F['circuit-symbols'] = S(4 * 84, 'Circuit symbols', items.map(([k, n], i) => {
      const x = 56 + (i % 4) * 103, y = 40 + Math.floor(i / 4) * 84, h = HWID[k];
      return `<path class="k" d="M${x - 34} ${y}H${x - h}M${x + h} ${y}H${x + 34}"/>` + COMP(k, x, y) + T(x, y + 40, n, 'middle', 'sm');
    }).join(''));
  }
  F['basic-circuit'] = S(230, 'A series circuit with an ammeter and voltmeter',
    HW(40, 80, 340, [[210, 'battery']]) + VW(340, 40, 150, [[95, 'A']]) + HW(150, 80, 340, [[210, 'lamp']]) + VW(80, 40, 150, [[95, 'sw']]) +
    `<path class="k" d="M170 150V200M250 150V200"/>` + HW(200, 170, 250, [[210, 'V']]) + J(170, 150) + J(250, 150) +
    T(326, 92, 'ammeter\nin series', 'end', 'sm') + T(262, 222, 'voltmeter in parallel', 'start', 'sm') + T(210, 20, 'battery', 'middle', 'sm'));
  F['resistance-circuit'] = S(230, 'Circuit for measuring resistance',
    HW(40, 80, 340, [[210, 'battery']]) + VW(340, 40, 150, [[95, 'A']]) + HW(150, 80, 340, [[210, 'res']]) + VW(80, 40, 150, [[95, 'varres']]) +
    `<path class="k" d="M170 150V200M250 150V200"/>` + HW(200, 170, 250, [[210, 'V']]) + J(170, 150) + J(250, 150) +
    T(210, 134, 'component tested', 'middle', 'sm') + T(60, 98, 'variable\nresistor', 'end', 'sm') + T(326, 100, 'measures I', 'end', 'sm') + T(262, 222, 'measures V', 'start', 'sm'));
  {
    const g = (x0, d, title) => { const cx = x0 + 60, cy = 80; return `<path class="k" d="M${x0} ${cy}H${x0 + 120}M${cx} 20V140"/>` + T(x0 + 122, cy + 16, 'V', 'end', 'sm') + T(cx + 6, 26, 'I', 'start', 'sm') + `<path class="sr" d="${d(cx, cy)}"/>` + T(cx, 166, title, 'middle', 'sm'); };
    F['iv-graphs'] = S(200, 'Current–potential difference graphs',
      g(10, (cx, cy) => `M${cx - 50} ${cy + 40}L${cx + 50} ${cy - 40}`, 'Resistor (fixed\ntemperature)') +
      g(150, (cx, cy) => SM([[-52, 45], [-30, 38], [-12, 20], [0, 0], [12, -20], [30, -38], [52, -45]].map(([a, b]) => [cx + a, cy + b])), 'Filament lamp') +
      g(290, (cx, cy) => `M${cx - 55} ${cy}H${cx + 12}C${cx + 24} ${cy} ${cx + 28} ${cy - 22} ${cx + 32} ${cy - 52}`, 'Diode'));
  }
  F['thermistor-ldr'] = S(190, 'Resistance of a thermistor and an LDR',
    AX(60, 140, 140, 115, 'Temperature', 'Resistance') + `<path class="sr" d="${SM([[66, 40], [84, 82], [110, 110], [150, 126], [195, 132]])}"/>` +
    AX(270, 140, 140, 115, 'Light intensity', 'Resistance') + `<path class="sy" d="${SM([[276, 40], [294, 82], [320, 110], [360, 126], [405, 132]])}"/>` +
    T(130, 14, 'Thermistor', 'middle', 'b') + T(340, 14, 'LDR', 'middle', 'b'));
  F['series-parallel'] = S(220, 'Series and parallel circuits',
    HW(40, 20, 190, [[105, 'cell']]) + `<path class="k" d="M20 40V150M190 40V150"/>` + HW(150, 20, 190, [[65, 'lamp'], [145, 'lamp']]) +
    HW(40, 230, 400, [[315, 'cell']]) + `<path class="k" d="M230 40V150M400 40V150"/>` + HW(100, 230, 400, [[315, 'lamp']]) + HW(150, 230, 400, [[315, 'lamp']]) +
    J(230, 100) + J(400, 100) +
    T(105, 186, 'Series: one loop;\nsame current everywhere', 'middle', 'sm') + T(315, 186, 'Parallel: separate branches;\nsame p.d. across each', 'middle', 'sm'));
  F['series-parallel-rules'] = TB(['', 'Series', 'Parallel'], [
    ['Current', 'The same through every component', 'Shared between branches; branch currents add up to the total'],
    ['Potential difference', 'Shared between components; adds up to the supply p.d.', 'The same across every branch'],
    ['Total resistance', 'Add them: R = R₁ + R₂', 'Less than the smallest single resistor'],
    ['If one lamp breaks', 'All go out', 'The others stay on']]);
  F['ac-dc'] = S(200, 'Direct and alternating potential difference',
    AX(40, 150, 160, 120, 'Time', 'p.d.') + `<path class="sb" d="M40 90H195"/>` + T(120, 12, 'Direct (d.c.):\none direction', 'middle', 'sm b') +
    `<path class="k" d="M250 95H410"/>` + A(250, 150, 250, 30, '', 8) + T(330, 175, 'Time', 'middle') +
    `<path class="sr" d="M250 95C265 40 280 40 290 95S315 150 330 95S355 40 370 95S395 150 410 95"/>` + T(330, 12, 'Alternating (a.c.):\nchanges direction', 'middle', 'sm b'));
  F['plug'] = S(250, 'Inside a three-pin plug',
    `<rect class="fn" x="70" y="20" width="230" height="190" rx="22"/>` +
    `<rect class="fn" x="170" y="40" width="30" height="34" rx="3"/><rect class="fn" x="96" y="130" width="34" height="26" rx="3"/><rect class="fn" x="240" y="130" width="34" height="26" rx="3"/>` +
    `<rect class="fy" x="232" y="76" width="54" height="18" rx="9"/>` + `<rect class="fn" x="150" y="186" width="70" height="16" rx="4"/>` +
    `<path class="sy" d="M185 186V74"/><path class="sg dash" d="M185 186V74"/><path class="sb" d="M175 186Q140 180 120 156"/><path class="so" d="M195 186Q250 176 256 156M258 130V94"/>` +
    L(200, 56, 320, 40, 'Earth (green\nand yellow)', 'start', 'sm') + L(286, 85, 320, 82, 'Fuse, on the\nlive wire', 'start', 'sm') +
    L(270, 150, 320, 128, 'Live (brown)', 'start', 'sm') + L(112, 150, 56, 120, 'Neutral\n(blue)', 'end', 'sm') + L(150, 194, 56, 200, 'Cable grip', 'end', 'sm'));
  F['wire-colours'] = TB(['Wire', 'Colour', 'Potential', 'Job'], [
    ['Live', 'Brown', 'About 230 V', 'Carries the alternating p.d. from the supply'], ['Neutral', 'Blue', 'At or close to 0 V', 'Completes the circuit'],
    ['Earth', 'Green and yellow stripes', '0 V', 'Safety wire: only carries current if there is a fault']]);
  F['power-equations'] = TB(['Equation', 'Units'], [
    ['P = V I', 'power (W) = potential difference (V) × current (A)'], ['P = I² R', 'power (W) = current² (A²) × resistance (Ω)'],
    ['E = P t', 'energy (J) = power (W) × time (s)'], ['E = Q V', 'energy (J) = charge (C) × potential difference (V)'], ['Q = I t', 'charge (C) = current (A) × time (s)']]);
  F['national-grid'] = FV('The National Grid', [
    ['Power station generates electricity', 'fo'], ['Step-up transformer: p.d. increased\n(to about 400 000 V); current decreased', 'fr'],
    ['Transmission cables: low current means\nless energy wasted heating the cables', 'fn'], ['Step-down transformer: p.d. decreased\nto 230 V for safe use', 'fb'], ['Homes, schools and factories', 'fg']]);
  {
    const rod = (x, y, sign, c) => `<rect class="${c}" x="${x}" y="${y}" width="140" height="24" rx="12"/>` + [0, 1, 2, 3, 4].map(i => T(x + 22 + i * 24, y + 18, sign, 'middle', 'b')).join('');
    F['static-charge'] = S(200, 'Charging by friction',
      rod(20, 40, '−', 'fb') + `<path class="fy" d="M40 100h100v40h-100z"/>` + [0, 1, 2, 3].map(i => T(56 + i * 24, 126, '+', 'middle', 'b')).join('') +
      A(90, 98, 90, 68, 'b') + T(150, 88, 'electrons move\nto the rod', 'start', 'sm') +
      T(90, 168, 'Polythene gains electrons:\nrod −, cloth +', 'middle', 'sm') +
      rod(260, 40, '+', 'fr') + `<path class="fy" d="M280 100h100v40h-100z"/>` + [0, 1, 2, 3].map(i => T(296 + i * 24, 126, '−', 'middle', 'b')).join('') +
      A(330, 70, 330, 98, 'b') + T(330, 168, 'Acetate loses electrons:\nrod +, cloth −', 'middle', 'sm'));
  }
  {
    const field = (cx, cy, sign, out) => `<circle class="${sign === '+' ? 'fr' : 'fb'}" cx="${cx}" cy="${cy}" r="18"/>` + T(cx, cy + 6, sign, 'middle', 'b') +
      [0, 45, 90, 135, 180, 225, 270, 315].map(d => { const a = d * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return out ? A(cx + 24 * c, cy + 24 * s, cx + 70 * c, cy + 70 * s, '', 7) : A(cx + 70 * c, cy + 70 * s, cx + 24 * c, cy + 24 * s, '', 7); }).join('');
    F['electric-field'] = S(200, 'Electric fields around charged spheres',
      field(105, 90, '+', true) + field(315, 90, '−', false) + T(105, 188, 'Positive: field lines point outwards', 'middle', 'sm') + T(315, 188, 'Negative: field lines point inwards', 'middle', 'sm'));
  }

  /* ================= 4.3 Particle model of matter ================= */
  F['density-tri'] = TRI('Density', 'm', 'ρ', 'V', [['ρ = density (kg/m³)'], ['m = mass (kg)'], ['V = volume (m³)'], ['ρ = m ÷ V', 'b'], ['m = ρ × V', 'b'], ['V = m ÷ ρ', 'b']]);
  F['heating-curve'] = S(250, 'Heating curve for water',
    AX(50, 210, 350, 185, 'Time (heating at a steady rate)', 'Temperature (°C)') +
    `<path class="sr" d="M50 196L110 150H180L230 90H320L380 30"/>` + `<path class="kt dash" d="M50 150H110M50 90H180"/>` + T(60, 145, 'melting point (0 °C)', 'start', 'sm') + T(60, 85, 'boiling point (100 °C)', 'start', 'sm') +
    T(70, 196, 'solid', 'start', 'sm') + T(145, 166, 'melting', 'middle', 'sm b') + T(212, 128, 'liquid', 'start', 'sm') + T(275, 106, 'boiling', 'middle', 'sm b') + T(384, 44, 'gas', 'start', 'sm') +
    T(256, 186, 'Flat parts: energy breaks bonds between particles;\ntemperature stays the same (latent heat)', 'middle', 'sm'));
  F['latent-heat'] = TB(['', 'Specific latent heat of fusion', 'Specific latent heat of vaporisation'], [
    ['Change of state', 'Solid ↔ liquid (melting, freezing)', 'Liquid ↔ gas (boiling, condensing)'], ['Equation', 'E = m L', 'E = m L'],
    ['Water', '334 000 J/kg', '2 260 000 J/kg'], ['Why the difference', 'Particles only need to move apart slightly', 'Particles must be separated completely, so much more energy']]);
  F['internal-energy'] = S(160, 'Internal energy',
    B(10, 20, 120, 60, 'Kinetic energy\nof particles', 'fb') + T(145, 56, '+', 'middle', 'b') + B(160, 20, 120, 60, 'Potential energy\nof particles', 'fg') + T(295, 56, '=', 'middle', 'b') + B(310, 20, 100, 60, 'Internal\nenergy', 'fo') +
    T(70, 106, 'vibrating or moving:\nlinked to temperature', 'middle', 'sm') + T(220, 106, 'from the bonds or\nforces between them', 'middle', 'sm') + T(360, 106, 'raised by\nheating', 'middle', 'sm'));
  {
    const arr = [[60, 50, -1, 0], [190, 70, 1, 0], [110, 168, 0, 1], [150, 32, 0, -1], [70, 130, -1, 0]];
    F['gas-pressure'] = S(200, 'Gas particles colliding with the walls',
      `<rect class="fn" x="40" y="20" width="160" height="160" rx="4"/>` + DOTS(14, 56, 184, 36, 164, 7, 'db', 5) +
      arr.map(([x, y, dx, dy]) => A(x - dx * 14, y - dy * 14, x + dx * 4, y + dy * 4, 'r', 7)).join('') +
      T(220, 50, 'Particles move randomly\nand collide with the walls.', 'start', 'sm') + T(220, 96, 'Each collision exerts a force:\ntogether they make pressure,\nat right angles to the walls.', 'start', 'sm') +
      T(220, 156, 'Hotter: faster particles hit\nharder and more often.', 'start', 'sm'));
  }
  F['pv-graph'] = S(210, 'Pressure and volume of a gas',
    AX(60, 170, 330, 150, 'Volume', 'Pressure') + `<path class="sb" d="${SM([[74, 30], [104, 88], [150, 120], [220, 142], [320, 155], [385, 159]])}"/>` +
    T(240, 60, 'pV = constant', 'middle', 'b') + T(240, 82, '(fixed mass of gas at a constant temperature)', 'middle', 'sm') + T(240, 104, 'Halve the volume → double the pressure', 'middle', 'sm'));

  /* ================= 4.4 Atomic structure ================= */
  F['energy-levels'] = S(200, 'Electrons moving between energy levels',
    `<circle class="fr" cx="100" cy="100" r="12"/><circle class="kt" cx="100" cy="100" r="44"/><circle class="kt" cx="100" cy="100" r="80"/>` +
    `<circle class="db" cx="144" cy="100" r="6"/><circle class="db" cx="180" cy="100" r="6" style="opacity:.45"/>` + A(150, 92, 174, 92, 'g', 7) +
    `<path class="sy" d="M230 40q6 -8 12 0t12 0t12 0t12 0"/>` + A(226, 44, 160, 92, 'y', 7) +
    `<path class="sp" d="M200 124q6 -8 12 0t12 0t12 0t12 0"/>` + A(186, 108, 196, 120, 'p', 6) +
    T(290, 30, 'Absorbs EM radiation:', 'start', 'sm') + T(290, 46, 'electron jumps to a', 'start', 'sm') + T(290, 62, 'higher (outer) level', 'start', 'sm') +
    T(270, 124, 'Falls back: emits', 'start', 'sm') + T(270, 140, 'EM radiation.', 'start', 'sm') + T(270, 166, 'Outer electron lost:', 'start', 'sm') + T(270, 182, 'atom → positive ion', 'start', 'sm'));
  {
    const ray = (y, x2, c, lab, fade) => A(60, y, x2, y, c, 8) + T(36, y + 5, lab, 'middle', 'b t' + c) + (fade ? `<path class="s${c} dash" d="M${x2 + 14} ${y}H400" style="opacity:.6"/>` : '');
    F['penetration'] = S(210, 'How far alpha, beta and gamma radiation penetrate',
      `<rect class="fn" x="8" y="40" width="20" height="120" rx="4"/>` +
      `<rect class="fy" x="140" y="30" width="8" height="140"/><rect class="fn" x="240" y="30" width="16" height="140"/><rect class="fp" x="330" y="30" width="34" height="140"/>` +
      ray(60, 136, 'r', 'α') + ray(100, 236, 'b', 'β') + ray(140, 324, 'p', 'γ', true) +
      T(144, 22, 'paper', 'middle', 'sm') + T(248, 22, 'aluminium (a few mm)', 'middle', 'sm') + T(347, 192, 'thick lead or\nconcrete', 'middle', 'sm') +
      T(144, 192, 'stops alpha', 'middle', 'sm') + T(248, 192, 'stops beta', 'middle', 'sm'));
  }
  F['radiation-types'] = TB(['', 'Alpha (α)', 'Beta (β)', 'Gamma (γ)'], [
    ['What it is', 'Helium nucleus: 2 protons + 2 neutrons', 'High-speed electron, made when a neutron turns into a proton', 'Electromagnetic wave from the nucleus'],
    ['Charge', '+2', '−1', '0'], ['Ionising power', 'Strongly ionising', 'Moderately ionising', 'Weakly ionising'],
    ['Range in air', 'A few cm', 'About a metre', 'A very long way'], ['Stopped by', 'A sheet of paper or skin', 'A few mm of aluminium', 'Several cm of lead or metres of concrete (only reduced)']]);
  F['nuclear-equations'] = TB(['Decay', 'Change to the nucleus', 'Example'], [
    ['Alpha', 'Mass number −4, atomic number −2', '²¹⁹₈₆Rn → ²¹⁵₈₄Po + ⁴₂He'],
    ['Beta', 'Mass number unchanged, atomic number +1 (a neutron becomes a proton)', '¹⁴₆C → ¹⁴₇N + ⁰₋₁e'],
    ['Gamma', 'No change to mass or atomic number (energy given out)', '—'], ['Neutron emission', 'Mass number −1; same element (a different isotope)', '—']]);
  {
    const pts = [[60, 40], [120, 120], [180, 160], [240, 180], [300, 190], [360, 195], [396, 197]];
    F['half-life'] = S(250, 'A radioactive decay curve',
      AX(60, 200, 345, 175, '', '') + T(66, 24, 'Activity (Bq)', 'start', 'sm b') + T(404, 236, 'Time (hours)', 'end', 'sm b') + `<path class="sr" d="${SM(pts)}"/>` +
      `<path class="kt dash" d="M60 120H120V200M60 160H180V200"/>` +
      T(54, 44, '800', 'end', 'sm') + T(54, 124, '400', 'end', 'sm') + T(54, 164, '200', 'end', 'sm') +
      T(120, 216, '2', 'middle', 'sm') + T(180, 216, '4', 'middle', 'sm') + T(240, 216, '6', 'middle', 'sm') + T(300, 216, '8', 'middle', 'sm') +
      T(250, 80, 'Activity halves every 2 hours:', 'middle', 'sm b') + T(250, 98, 'the half-life is 2 hours', 'middle', 'sm'));
  }
  F['contamination'] = TB(['', 'Irradiation', 'Contamination'], [
    ['What it is', 'Exposure to radiation from a source outside the body', 'Radioactive atoms get onto or into an object or person'],
    ['After the source is removed', 'The object does not become radioactive', 'It stays radioactive until the material is removed or decays'],
    ['Most dangerous inside the body', '—', 'Alpha, because it is so strongly ionising'], ['Most dangerous outside the body', 'Beta and gamma, which can reach organs', '—'],
    ['Protection', 'Shielding, distance, short exposure times', 'Gloves, tongs, masks, sealed sources']]);
  F['background'] = TB(['Source of background radiation', 'Natural or man-made'], [
    ['Radon gas from rocks (the biggest source in the UK)', 'Natural'], ['Rocks and buildings', 'Natural'], ['Cosmic rays from space', 'Natural'],
    ['Food and drink', 'Natural'], ['Medical X-rays and treatments', 'Man-made'], ['Nuclear weapons testing and nuclear accidents', 'Man-made']]);
  F['radiation-uses'] = TB(['Use', 'Radiation', 'Why'], [
    ['Tracers in the body', 'Gamma (short half-life)', 'Passes out of the body to a detector; weakly ionising; decays quickly'],
    ['Radiotherapy (treating cancer)', 'Gamma beams, or implanted beta sources', 'Kills cancer cells; beams aimed from different angles'],
    ['Sterilising medical equipment and food', 'Gamma', 'Kills microbes; passes through packaging'],
    ['Smoke alarms', 'Alpha', 'Ionises air; smoke absorbs alpha, so current drops'], ['Thickness control (paper, foil)', 'Beta', 'Partly absorbed: reading changes with thickness']]);
  {
    const nuc = (cx, cy, r, c, t) => `<circle class="${c}" cx="${cx}" cy="${cy}" r="${r}"/>` + (t ? T(cx, cy + 5, t, 'middle', 'sm b') : '');
    const n = (x, y) => `<circle class="dn" cx="${x}" cy="${y}" r="5"/>`;
    F['fission'] = S(230, 'Nuclear fission and a chain reaction',
      n(20, 110) + A(28, 110, 70, 110, '', 7) + T(30, 96, 'neutron', 'start', 'sm') + nuc(110, 110, 34, 'fo', 'U-235') +
      A(150, 110, 196, 110, '', 9) + nuc(240, 60, 24, 'fb', 'Kr') + nuc(240, 162, 26, 'fb', 'Ba') +
      n(280, 100) + n(296, 122) + n(282, 140) + A(288, 98, 330, 76, '', 7) + A(304, 122, 350, 122, '', 7) + A(290, 142, 330, 168, '', 7) +
      T(340, 64, 'more fission', 'start', 'sm') + T(356, 126, '2 or 3', 'start', 'sm') + T(356, 140, 'neutrons', 'start', 'sm') + T(340, 182, '…chain reaction', 'start', 'sm') +
      T(240, 216, 'Two smaller nuclei + neutrons + energy (gamma and kinetic)', 'middle', 'sm'));
    F['fusion'] = S(170, 'Nuclear fusion',
      nuc(60, 60, 18, 'fr', 'H') + nuc(60, 110, 18, 'fr', 'H') + A(96, 85, 150, 85, '', 9) + nuc(200, 85, 28, 'fy', 'He') +
      `<path class="sy" d="M240 60l14 -10l-4 14l14 -6l-4 14"/>` + T(250, 110, 'energy', 'start', 'b ty') +
      T(310, 40, 'Two light nuclei join', 'start', 'sm') + T(310, 56, 'to make a heavier one.', 'start', 'sm') +
      T(310, 80, 'Some mass becomes', 'start', 'sm') + T(310, 96, 'energy. Powers stars.', 'start', 'sm') + T(210, 140, 'Needs a very high temperature and pressure to overcome\nthe repulsion between the positive nuclei', 'middle', 'sm'));
  }

  /* ================= 4.5 Forces ================= */
  F['scalars-vectors'] = TB(['', 'Scalar', 'Vector'], [
    ['Has', 'Size (magnitude) only', 'Size and direction'], ['Examples', 'Distance, speed, mass, energy, time, temperature', 'Displacement, velocity, force, weight, acceleration, momentum'],
    ['Shown as', 'A number with a unit', 'An arrow: length = size, pointing in the direction']]);
  F['contact-forces'] = TB(['Contact forces (objects touching)', 'Non-contact forces (objects apart)'], [
    ['Friction', 'Gravitational force (weight)'], ['Air resistance and water resistance (drag)', 'Magnetic force'], ['Tension', 'Electrostatic force'], ['Normal contact force (reaction)', '']]);
  F['free-body'] = S(230, 'A free body diagram for a car moving at a steady speed',
    `<rect class="fb" x="170" y="85" width="80" height="50" rx="8"/>` +
    A(210, 85, 210, 20, 'g') + A(210, 135, 210, 205, 'r') + A(250, 110, 340, 110, 'o') + A(170, 110, 80, 110, 'p') +
    T(222, 30, 'normal contact force', 'start', 'sm') + T(222, 202, 'weight', 'start', 'sm') + T(296, 100, 'driving force', 'middle', 'sm') + T(124, 80, 'friction + air\nresistance', 'middle', 'sm') +
    T(210, 226, 'Balanced forces: resultant = 0, so the speed is steady', 'middle', 'sm'));
  F['vector-diagram'] = S(220, 'Finding a resultant force by scale drawing',
    A(40, 180, 200, 180, 'b') + A(200, 180, 200, 60, 'g') + A(40, 180, 196, 63, 'r') +
    T(120, 200, '4 N', 'middle', 'sm b tb') + T(210, 124, '3 N', 'start', 'sm b tg') + T(108, 110, '5 N resultant', 'end', 'sm b tr') +
    `<path class="kt" d="M78 180A38 38 0 0 0 70 157"/>` + T(86, 172, '37°', 'start', 'sm') +
    T(250, 70, 'Scale: 1 cm = 1 N', 'start', 'sm') + T(250, 96, 'Draw the forces tip to tail;', 'start', 'sm') + T(250, 112, 'the resultant joins the start', 'start', 'sm') + T(250, 128, 'to the end. Measure its', 'start', 'sm') + T(250, 144, 'length and angle.', 'start', 'sm') +
    T(250, 176, '(HT) Resolving reverses this:', 'start', 'sm') + T(250, 192, 'one force → two at right angles', 'start', 'sm'));
  F['force-extension'] = S(230, 'Force–extension graph for a spring',
    AX(60, 190, 340, 170, 'Extension (m)', 'Force (N)') + `<path class="fg" d="M60 190L240 70V190Z" style="opacity:.6"/>` +
    `<path class="sr" d="M60 190L240 70C280 44 320 36 380 32"/>` + `<circle class="dn" cx="240" cy="70" r="4"/>` +
    L(240, 70, 200, 40, 'limit of proportionality', 'end', 'sm') + T(170, 166, 'area = elastic', 'middle', 'sm') + T(170, 180, 'potential energy', 'middle', 'sm') +
    T(320, 120, 'Straight part:', 'start', 'sm b') + T(320, 136, 'F = k e', 'start', 'sm') + T(320, 152, '(gradient = k)', 'start', 'sm'));
  F['moments'] = S(210, 'Balanced moments on a see-saw',
    `<rect class="fn" x="30" y="110" width="360" height="10" rx="3"/><path class="fy" d="M210 120L190 160H230Z"/>` +
    A(80, 40, 80, 108, 'r') + A(330, 60, 330, 108, 'b') + T(80, 32, '300 N', 'middle', 'sm b tr') + T(330, 52, '600 N', 'middle', 'sm b tb') +
    `<path class="kt" d="M80 136V144M210 136V144M330 136V144"/>` + A(146, 140, 82, 140, '', 6) + A(146, 140, 208, 140, '', 6) + A(270, 140, 212, 140, '', 6) + A(270, 140, 328, 140, '', 6) +
    T(146, 132, '2.0 m', 'middle', 'sm') + T(270, 132, '1.0 m', 'middle', 'sm') + T(210, 178, 'pivot', 'middle', 'sm') +
    T(210, 200, 'anticlockwise: 300 × 2.0 = 600 N m   clockwise: 600 × 1.0 = 600 N m ✓', 'middle', 'sm'));
  {
    const gear = (cx, cy, r, n, c) => `<circle class="${c}" cx="${cx}" cy="${cy}" r="${r}"/>` + Array.from({ length: n }, (_, i) => { const a = i * 2 * Math.PI / n; return `<path class="k" style="stroke-width:5" d="M${r1(cx + r * Math.cos(a))} ${r1(cy + r * Math.sin(a))}L${r1(cx + (r + 7) * Math.cos(a))} ${r1(cy + (r + 7) * Math.sin(a))}"/>`; }).join('') + `<circle class="dn" cx="${cx}" cy="${cy}" r="3"/>`;
    F['gears'] = S(200, 'Gears transmit the rotational effect of a force',
      gear(90, 100, 34, 10, 'fb') + gear(186, 100, 60, 18, 'fo') +
      `<path class="sb" d="M70 56A48 48 0 0 1 120 60"/>` + A(112, 56, 122, 62, 'b', 7) + `<path class="so" d="M230 30A84 84 0 0 0 150 26"/>` + A(158, 24, 148, 28, 'o', 7) +
      T(90, 160, 'small driving gear', 'middle', 'sm') + T(186, 186, 'big gear', 'middle', 'sm') +
      T(270, 70, 'Small gear drives big gear:', 'start', 'sm b') + T(270, 88, 'big gear turns slower,', 'start', 'sm') + T(270, 104, 'in the opposite direction,', 'start', 'sm') + T(270, 120, 'with a bigger moment', 'start', 'sm') + T(270, 136, '(force × bigger distance).', 'start', 'sm'));
  }
  F['fluid-pressure'] = S(220, 'Pressure increases with depth',
    `<path class="k" d="M60 20V200H180V20"/><rect class="fb" x="61" y="40" width="118" height="159"/>` +
    `<path class="sb" d="M180 80Q200 80 210 120"/><path class="sb" d="M180 130Q220 130 240 190"/><path class="sb" d="M180 180Q250 180 280 205"/>` +
    T(300, 60, 'Water spurts further', 'start', 'sm') + T(300, 76, 'from lower holes:', 'start', 'sm') + T(300, 92, 'more water above,', 'start', 'sm') + T(300, 108, 'so more pressure.', 'start', 'sm') +
    T(300, 142, '(HT) p = h ρ g', 'start', 'b') + T(300, 162, 'p: Pa, h: m, ρ: kg/m³,', 'start', 'sm') + T(300, 178, 'g: N/kg', 'start', 'sm'));
  F['upthrust'] = S(220, 'Upthrust on an object in water',
    `<rect class="fb" x="40" y="40" width="240" height="170"/><rect class="fy" x="120" y="90" width="80" height="60" rx="4"/>` +
    A(160, 66, 160, 88, 'r', 7) + A(160, 196, 160, 152, 'r', 9) + A(104, 120, 118, 120, 'r', 7) + A(216, 120, 202, 120, 'r', 7) +
    T(170, 66, 'small', 'start', 'sm') + T(170, 186, 'bigger (deeper)', 'start', 'sm') +
    T(296, 60, 'Pressure is greater on', 'start', 'sm') + T(296, 76, 'the bottom than the top,', 'start', 'sm') + T(296, 92, 'so there is a resultant', 'start', 'sm') + T(296, 108, 'upward force: upthrust.', 'start', 'sm') +
    T(296, 140, 'Floats if upthrust', 'start', 'sm') + T(296, 156, '= weight (less dense', 'start', 'sm') + T(296, 172, 'than the liquid).', 'start', 'sm'));
  F['distance-time'] = S(230, 'A distance–time graph',
    AX(50, 190, 350, 170, 'Time (s)', 'Distance (m)') + `<path class="sr" d="M50 190L150 110H230C290 110 330 80 380 30"/>` +
    T(112, 162, 'steady speed', 'start', 'sm') + T(190, 102, 'stationary', 'middle', 'sm') + T(340, 96, 'accelerating', 'start', 'sm') +
    T(200, 30, 'Gradient = speed. For a curve, draw a tangent', 'middle', 'sm') + T(200, 46, 'and find its gradient (speed at that moment).', 'middle', 'sm'));
  F['velocity-time'] = S(230, 'A velocity–time graph',
    `<path class="fb" d="M50 190L130 90H260L340 190Z" style="opacity:.5"/>` + AX(50, 190, 350, 170, 'Time (s)', 'Velocity (m/s)') + `<path class="sr" d="M50 190L130 90H260L340 190"/>` +
    T(100, 172, 'accelerating', 'start', 'sm') + T(195, 82, 'constant velocity', 'middle', 'sm') + T(290, 172, 'decelerating', 'end', 'sm') +
    T(230, 30, 'Gradient = acceleration', 'middle', 'sm b') + T(230, 48, 'Area under the line = distance travelled', 'middle', 'sm b'));
  F['terminal-velocity'] = S(250, 'Velocity of a skydiver',
    AX(50, 210, 350, 190, 'Time', 'Velocity') + `<path class="sr" d="M50 210C90 110 120 60 180 56H230C240 56 250 140 270 146C290 150 300 150 390 150"/>` +
    `<path class="kt dash" d="M50 56H180M50 150H270"/>` +
    T(124, 112, 'speeding up:\nweight > drag', 'start', 'sm') + T(205, 24, 'terminal velocity:\nweight = drag', 'middle', 'sm') + T(258, 84, 'parachute\nopens', 'start', 'sm') +
    T(330, 172, 'lower terminal\nvelocity', 'middle', 'sm'));
  F['newtons-laws'] = TB(['Law', 'What it says', 'Example'], [
    ['First', 'If the resultant force is zero, a stationary object stays still and a moving object keeps the same velocity', 'A car at a steady speed: driving force = friction + air resistance'],
    ['Second', 'Acceleration is proportional to the resultant force and inversely proportional to mass: F = m a', 'A bigger engine force gives a bigger acceleration; a heavier car accelerates less'],
    ['Third', 'When two objects interact, they exert equal and opposite forces on each other', 'You push on the wall; the wall pushes back on you equally']]);
  {
    const rows = [['20 mph', 6, 6], ['40 mph', 12, 24], ['60 mph', 18, 55], ['70 mph', 21, 75]];
    F['stopping-distance'] = S(210, 'Typical stopping distances',
      rows.map(([s, t, b], i) => { const y = 20 + i * 38, k = 3.3; return T(56, y + 17, s, 'end', 'sm b') + `<rect class="fb" x="64" y="${y}" width="${r1(t * k)}" height="24"/><rect class="fr" x="${r1(64 + t * k)}" y="${y}" width="${r1(b * k)}" height="24"/>` + T(r1(70 + (t + b) * k), y + 17, `${t + b} m`, 'start', 'sm'); }).join('') +
      `<rect class="fb" x="64" y="180" width="12" height="12"/>` + T(82, 191, 'thinking distance', 'start', 'sm') + `<rect class="fr" x="210" y="180" width="12" height="12"/>` + T(228, 191, 'braking distance', 'start', 'sm'));
  }
  F['stopping-factors'] = TB(['Thinking distance is increased by …', 'Braking distance is increased by …'], [
    ['Higher speed', 'Higher speed'], ['Tiredness', 'Wet or icy roads (less friction)'], ['Alcohol or drugs', 'Worn tyres or brakes'], ['Distractions (e.g. a phone)', 'A heavier vehicle (more mass)']]);
  F['momentum-collision'] = S(200, 'Momentum is conserved in a collision',
    T(20, 26, 'Before', 'start', 'b') + B(30, 40, 80, 40, '2 kg', 'fb') + A(116, 60, 166, 60, 'b') + T(140, 50, '3 m/s', 'middle', 'sm') + B(190, 40, 80, 40, '1 kg', 'fo') + T(230, 96, 'still', 'middle', 'sm') +
    T(20, 126, 'After (stick together)', 'start', 'b') + B(30, 140, 160, 40, '3 kg', 'fg') + A(196, 160, 246, 160, 'g') + T(222, 150, 'v = ?', 'middle', 'sm') +
    T(290, 40, 'Before: 2 × 3 = 6 kg m/s', 'start', 'sm') + T(290, 58, 'After: 3 × v', 'start', 'sm') + T(290, 76, 'Momentum conserved:', 'start', 'sm') + T(290, 94, '3v = 6, so v = 2 m/s', 'start', 'sm b'));
  F['safety-features'] = TB(['Safety feature', 'How it reduces the force'], [
    ['Crumple zones', 'The front of the car crumples, increasing the time the car takes to stop'], ['Seat belts', 'Stretch slightly, increasing the time the person takes to stop'],
    ['Air bags', 'Inflate and squash, increasing the stopping time of the head and chest'], ['Cycle helmets and crash mats', 'Squash, increasing the time of impact'],
    ['Why it works', 'Force = change in momentum ÷ time: a longer time means a smaller force for the same change in momentum']]);

  /* ================= 4.6 Waves ================= */
  F['wave-types'] = S(230, 'Transverse and longitudinal waves',
    T(10, 20, 'Transverse (e.g. ripples on water, light)', 'start', 'sm b') +
    `<path class="sb" d="M20 70C40 30 60 30 80 70S120 110 140 70S180 30 200 70S240 110 260 70S300 30 320 70"/>` + A(354, 70, 354, 36, 'r', 7) + A(354, 70, 354, 104, 'r', 7) +
    A(250, 120, 320, 120, '', 7) + T(250, 116, 'energy', 'end', 'sm') + T(368, 74, 'vibration', 'start', 'sm') +
    T(10, 150, 'Longitudinal (e.g. sound)', 'start', 'sm b') +
    [20, 26, 32, 38, 60, 82, 104, 110, 116, 122, 144, 166, 188, 194, 200, 206, 228, 250, 272, 278, 284, 290, 312].map(x => `<path class="so" style="stroke-width:1.6" d="M${x} 166V206"/>`).join('') +
    T(29, 222, 'compression', 'start', 'sm') + T(155, 222, 'rarefaction', 'middle', 'sm') + A(354, 186, 334, 186, 'r', 7) + A(354, 186, 374, 186, 'r', 7) + T(388, 190, '', 'start', 'sm'));
  F['wave-parts'] = S(200, 'Parts of a wave',
    `<path class="kt dash" d="M20 100H400"/>` + `<path class="sb" d="M20 100C45 40 75 40 100 100S155 160 180 100S235 40 260 100S315 160 340 100S395 40 400 70"/>` +
    A(60, 100, 60, 56, 'r', 7) + T(68, 84, 'amplitude', 'start', 'sm tr') +
    `<path class="kt" d="M60 34H220"/>` + A(140, 34, 60, 34, 'g', 7) + A(140, 34, 220, 34, 'g', 7) + T(140, 24, 'wavelength (λ)', 'middle', 'sm tg') +
    T(60, 52, 'crest', 'middle', 'sm') + T(140, 160, 'trough', 'middle', 'sm') + T(400, 120, 'rest position', 'end', 'sm') +
    T(210, 190, 'wave speed = frequency × wavelength   v = f λ', 'middle', 'sm b'));
  F['reflect-refract'] = S(230, 'Reflection and refraction at a boundary',
    `<rect class="fb" x="20" y="110" width="380" height="110" style="opacity:.7"/>` + `<path class="kt dash" d="M210 20V220"/>` +
    A(100, 30, 206, 106, 'y') + A(212, 110, 320, 30, 'y') + A(210, 110, 256, 212, 'r') +
    T(30, 100, 'air', 'start', 'sm') + T(30, 134, 'glass (denser)', 'start', 'sm') + T(216, 30, 'normal', 'start', 'sm') +
    T(110, 54, 'incident ray', 'end', 'sm') + T(300, 54, 'reflected ray', 'start', 'sm') + T(262, 196, 'refracted ray bends', 'start', 'sm') + T(262, 210, 'towards the normal', 'start', 'sm') +
    T(194, 84, 'i', 'middle', 'sm b') + T(226, 84, 'r', 'middle', 'sm b') + T(120, 170, 'angle of incidence', 'middle', 'sm') + T(120, 184, '= angle of reflection', 'middle', 'sm'));
  F['glass-block'] = S(220, 'A ray of light through a glass block',
    `<rect class="fb" x="110" y="60" width="200" height="100"/>` + `<path class="kt dash" d="M170 20V184M250 20V184"/>` +
    A(110, 20, 168, 58, 'r') + `<path class="sr" d="M170 60L250 160"/>` + A(250, 160, 308, 198, 'r') +
    T(176, 44, 'bends towards normal', 'start', 'sm') + T(256, 182, 'bends away from normal', 'start', 'sm') +
    T(20, 212, 'Trace the rays, draw normals, measure angles', 'start', 'sm'));
  F['seismic'] = S(240, 'P-waves and S-waves inside the Earth',
    `<circle class="fn" cx="150" cy="120" r="100"/><circle class="fo" cx="150" cy="120" r="44"/>` + `<circle class="dr" cx="150" cy="20" r="5"/>` +
    `<path class="sb" d="M150 20L80 196M150 20L220 196M150 20Q60 60 54 140M150 20Q240 60 246 140"/>` + `<path class="sr dash" d="M150 20Q90 40 62 110M150 20Q210 40 238 110"/>` +
    T(150, 116, 'liquid', 'middle', 'sm') + T(150, 130, 'outer core', 'middle', 'sm') + T(150, 236, 'only P-waves reach the far side', 'middle', 'sm') +
    `<path class="sb" d="M270 60H300"/>` + T(306, 64, 'P-waves: longitudinal;', 'start', 'sm') + T(306, 80, 'pass through solids', 'start', 'sm') + T(306, 96, 'and liquids', 'start', 'sm') +
    `<path class="sr dash" d="M270 130H300"/>` + T(306, 134, 'S-waves: transverse;', 'start', 'sm') + T(306, 150, 'solids only, so they', 'start', 'sm') + T(306, 166, 'can’t cross the core', 'start', 'sm'));
  {
    const b = [['Radio', '#a86ef0'], ['Micro-\nwaves', '#5096ff'], ['Infrared', '#ef5368'], ['Visible', '#3cbe6e'], ['Ultra-\nviolet', '#a86ef0'], ['X-rays', '#5096ff'], ['Gamma', '#ff8c3c']];
    F['em-spectrum'] = S(160, 'The electromagnetic spectrum',
      b.map(([n, c], i) => `<rect x="${10 + i * 58}" y="40" width="56" height="50" rx="6" style="fill:${c};opacity:.28"/>` + T(38 + i * 58, n.includes('\n') ? 60 : 70, n, 'middle', 'sm b')).join('') +
      A(400, 112, 20, 112, '', 8) + T(210, 130, 'longer wavelength, lower frequency', 'middle', 'sm') + A(20, 20, 400, 20, '', 8) + T(210, 14, '', 'middle', 'sm') +
      T(210, 152, 'All travel at 3 × 10⁸ m/s in a vacuum; all are transverse', 'middle', 'sm') + T(380, 34, 'higher frequency, more energy →', 'end', 'sm'));
  }
  F['em-uses'] = TB(['Wave', 'Use', 'Why it is suitable'], [
    ['Radio', 'TV and radio', 'Long wavelengths travel far and can diffract around hills'], ['Microwaves', 'Satellite communications, cooking', 'Pass through the atmosphere; absorbed by water in food'],
    ['Infrared', 'Heaters, cooking, thermal cameras', 'Absorbed by surfaces, transferring energy to thermal stores'], ['Visible light', 'Fibre optics', 'Reflects along glass fibres'],
    ['Ultraviolet', 'Energy-efficient lamps, sun tanning, security marks', 'Makes some substances glow (fluoresce)'], ['X-rays', 'Medical imaging', 'Pass through soft tissue; absorbed by bone'],
    ['Gamma', 'Sterilising, treating cancer', 'Very high energy: kills cells and microbes']]);
  F['em-dangers'] = TB(['Wave', 'Danger'], [
    ['Ultraviolet', 'Skin ages prematurely; increased risk of skin cancer; eye damage'],
    ['X-rays and gamma rays', 'Ionising: can cause mutation of genes and cancer'], ['Microwaves (high power)', 'Heat body tissue'],
    ['Dose (sieverts, Sv)', 'Measures the risk of harm from radiation; 1 Sv = 1000 mSv']]);
  F['converging-lens'] = S(230, 'A converging lens forming a real image',
    `<path class="kt" d="M20 110H400"/><path class="fb" d="M210 30Q230 110 210 190Q190 110 210 30Z"/>` +
    `<circle class="dn" cx="150" cy="110" r="3"/><circle class="dn" cx="270" cy="110" r="3"/>` + T(150, 128, 'F', 'middle', 'sm b') + T(270, 128, 'F', 'middle', 'sm b') +
    A(110, 110, 110, 70, 'g', 8) + T(110, 60, 'object', 'middle', 'sm') +
    `<path class="sr" d="M110 70H210L360 170"/><path class="sy" d="M110 70L360 170"/>` + A(360, 110, 360, 170, 'p', 8) + T(360, 190, 'image', 'middle', 'sm') +
    T(300, 46, 'Real, inverted,', 'start', 'sm') + T(300, 62, 'magnified here', 'start', 'sm') + T(210, 220, 'magnification = image height ÷ object height', 'middle', 'sm'));
  F['diverging-lens'] = S(190, 'A diverging lens',
    `<path class="kt" d="M20 100H400"/><path class="fb" d="M196 30H224Q212 100 224 170H196Q208 100 196 30Z"/>` + `<circle class="dn" cx="130" cy="100" r="3"/>` + T(130, 118, 'F', 'middle', 'sm b') +
    `<path class="sr" d="M40 60H210"/>` + A(210, 60, 380, 4, 'r') + `<path class="sr dash" d="M130 100L210 60"/>` +
    `<path class="sr" d="M40 140H210"/>` + A(210, 140, 380, 196, 'r') + `<path class="sr dash" d="M130 100L210 140"/>` +
    T(260, 100, 'Rays spread out as if they', 'start', 'sm') + T(260, 116, 'came from F: the image is', 'start', 'sm') + T(260, 132, 'virtual, upright, smaller', 'start', 'sm'));
  F['colour'] = TB(['Situation', 'What happens'], [
    ['White light', 'A mixture of all the colours (wavelengths) of the visible spectrum'], ['Red object in white light', 'Reflects red; absorbs the other colours'],
    ['White object', 'Reflects all colours equally'], ['Black object', 'Absorbs all colours'], ['Red filter', 'Transmits only red light; absorbs the rest'],
    ['Opaque', 'Does not transmit light'], ['Transparent / translucent', 'Transmits light: clearly / scattered']]);
  F['black-body'] = S(230, 'Radiation from objects at different temperatures',
    AX(50, 190, 350, 170, 'Wavelength', 'Intensity') + `<path class="sb" d="${SM([[54, 188], [90, 120], [120, 40], [150, 70], [220, 150], [390, 184]])}"/>` +
    `<path class="sr" d="${SM([[60, 188], [120, 160], [180, 120], [230, 132], [300, 166], [390, 182]])}"/>` +
    T(130, 32, 'hotter object', 'start', 'sm tb') + T(200, 112, 'cooler object', 'start', 'sm tr') +
    T(270, 60, 'Hotter: more radiation', 'start', 'sm') + T(270, 76, 'and a shorter peak', 'start', 'sm') + T(270, 92, 'wavelength', 'start', 'sm'));

  /* ================= 4.7 Magnetism and electromagnetism ================= */
  const LOOPS = (x1, x2, y, n = 3) => Array.from({ length: n }, (_, i) => { const k = i + 1, h = 26 + k * 26, sp = 30 + k * 28; return [-1, 1].map(s => `<path class="k" d="M${x1} ${y + s * k * 4}C${x1 - sp} ${y + s * h} ${x2 + sp} ${y + s * h} ${x2} ${y + s * k * 4}"/>` + A((x1 + x2) / 2 - 4, r1(y + s * h * 0.75), (x1 + x2) / 2 + 6, r1(y + s * h * 0.75), '', 7)).join(''); }).join('');
  F['bar-magnet'] = S(240, 'The magnetic field of a bar magnet',
    LOOPS(150, 270, 120) + A(140, 120, 70, 120, '', 7) + A(350, 120, 280, 120, '', 7) +
    `<rect class="fr" x="150" y="104" width="60" height="32"/><rect class="fb" x="210" y="104" width="60" height="32"/>` + T(180, 126, 'N', 'middle', 'b') + T(240, 126, 'S', 'middle', 'b') +
    T(210, 234, 'Field lines go from north to south; closer lines = stronger field', 'middle', 'sm'));
  F['solenoid'] = S(240, 'The magnetic field of a solenoid',
    LOOPS(150, 270, 120) + A(140, 120, 70, 120, '', 7) + A(350, 120, 280, 120, '', 7) +
    [0, 1, 2, 3, 4, 5].map(i => `<ellipse class="so" cx="${158 + i * 21}" cy="120" rx="8" ry="22" style="stroke-width:2"/>`).join('') + `<path class="kt" d="M150 120H270"/>` +
    T(140, 106, 'N', 'end', 'b') + T(282, 106, 'S', 'start', 'b') +
    T(210, 220, 'Strong, uniform field inside; outside it looks like a bar magnet’s.', 'middle', 'sm') + T(210, 236, 'An iron core makes it much stronger: an electromagnet.', 'middle', 'sm'));
  F['motor-effect'] = S(200, 'The motor effect',
    `<rect class="fr" x="20" y="60" width="80" height="80" rx="4"/><rect class="fb" x="300" y="60" width="80" height="80" rx="4"/>` + T(60, 106, 'N', 'middle', 'b') + T(340, 106, 'S', 'middle', 'b') +
    [76, 100, 124].map(y => A(104, y, 296, y, '', 6)).join('') + `<circle class="fy" cx="200" cy="100" r="12"/><circle class="dn" cx="200" cy="100" r="3"/>` +
    A(200, 86, 200, 24, 'g') + T(208, 30, 'force', 'start', 'sm b tg') + T(200, 136, 'wire: current coming', 'middle', 'sm') + T(200, 150, 'out of the page', 'middle', 'sm') +
    T(200, 186, 'F = B I l   (force in N, B in tesla, I in A, l in m)', 'middle', 'sm b'));
  F['flemings'] = TB(['Finger (left hand)', 'Points along', 'Memory aid'], [
    ['First finger', 'Magnetic field (N → S)', 'First = Field'], ['Second finger', 'Current (+ → −)', 'seCond = Current'], ['Thumb', 'Force (motion)', 'thuMb = Motion']]);
  F['motor'] = S(230, 'A simple d.c. electric motor',
    `<rect class="fr" x="20" y="40" width="60" height="110" rx="4"/><rect class="fb" x="340" y="40" width="60" height="110" rx="4"/>` + T(50, 100, 'N', 'middle', 'b') + T(370, 100, 'S', 'middle', 'b') +
    `<path class="so" d="M200 160V140H130V60H290V140H220V160"/>` + A(130, 120, 130, 80, 'o', 7) + A(290, 80, 290, 120, 'o', 7) +
    A(130, 60, 130, 18, 'g', 8) + A(290, 140, 290, 182, 'g', 8) + T(140, 24, 'force up', 'start', 'sm tg') + T(300, 186, 'force down', 'start', 'sm tg') +
    `<path class="fy" d="M190 160a20 20 0 0 0 0 36z"/><path class="fy" d="M230 160a20 20 0 0 1 0 36z"/>` +
    `<rect class="fn" x="162" y="170" width="12" height="16"/><rect class="fn" x="246" y="170" width="12" height="16"/>` + T(210, 216, 'split-ring commutator reverses the current every half turn', 'middle', 'sm') +
    T(352, 30, '', 'middle', 'sm'));
  F['loudspeaker'] = FV('How a loudspeaker works', [
    ['Alternating current flows through the coil', 'fo'], ['Coil sits in the field of a permanent magnet:\nthe motor effect gives a force on it', 'fn'],
    ['The current keeps changing direction, so the\nforce does too: the coil and cone vibrate', 'fb'], ['The cone makes the air vibrate: sound waves\nwith the same frequency as the current', 'fg']]);
  F['generator-output'] = S(200, 'Output of an alternator and a dynamo',
    AX(30, 100, 170, 70, '', 'p.d.') + `<path class="kt" d="M30 100V170"/><path class="sr" d="M30 100C45 40 60 40 72 100S99 160 114 100S141 40 156 100S183 160 195 100"/>` +
    T(115, 192, 'Alternator: a.c. (slip rings)', 'middle', 'sm') +
    AX(240, 140, 170, 110, '', 'p.d.') + `<path class="sb" d="M240 140C255 60 270 60 282 140C297 60 312 60 324 140C339 60 354 60 366 140C381 60 396 60 408 140"/>` +
    T(325, 192, 'Dynamo: d.c. (split-ring commutator)', 'middle', 'sm'));
  F['transformer'] = S(230, 'A step-up transformer',
    `<path class="fn" fill-rule="evenodd" d="M120 30H300V190H120ZM150 60H270V160H150Z"/>` +
    [0, 1, 2, 3].map(i => `<path class="so" d="M110 ${78 + i * 20}H160"/>`).join('') + [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path class="sb" d="M260 ${66 + i * 12}H310"/>`).join('') +
    `<path class="so" d="M110 78H70M110 138H70"/><path class="sb" d="M310 66H350M310 150H350"/>` +
    T(60, 112, 'primary\ncoil (a.c. in)', 'end', 'sm') + T(360, 104, 'secondary\ncoil (out)', 'start', 'sm') + T(210, 26, 'iron core', 'middle', 'sm') +
    T(210, 212, 'Vₚ ÷ Vₛ = nₚ ÷ nₛ   ·   Vₚ × Iₚ = Vₛ × Iₛ (if 100% efficient)', 'middle', 'sm b'));
  F['microphone'] = FV('How a microphone works', [
    ['Sound waves make the diaphragm vibrate', 'fg'], ['The coil attached to it moves in\nthe field of a permanent magnet', 'fn'],
    ['The generator effect induces a p.d. in the coil', 'fb'], ['The p.d. (and current) varies in the same pattern\nas the sound: an electrical signal', 'fo']]);

  /* ================= 4.8 Space physics ================= */
  F['star-life'] = S(318, 'The life cycle of a star',
    B(130, 6, 160, 36, 'Nebula (dust and gas)', 'fn', 'sm') + A(210, 44, 210, 58) + B(130, 60, 160, 36, 'Protostar', 'fo', 'sm') + A(210, 98, 210, 112) +
    B(110, 114, 200, 36, 'Main sequence star', 'fy', 'sm') + A(170, 152, 100, 172) + A(250, 152, 320, 172) +
    T(104, 128, 'about the size', 'end', 'sm') + T(104, 142, 'of the Sun', 'end', 'sm') + T(316, 128, 'much bigger', 'start', 'sm') + T(316, 142, 'than the Sun', 'start', 'sm') +
    B(20, 174, 160, 32, 'Red giant', 'fr', 'sm') + A(100, 208, 100, 220) + B(20, 222, 160, 32, 'White dwarf', 'fn', 'sm') + A(100, 256, 100, 268) + B(20, 270, 160, 32, 'Black dwarf', 'fn', 'sm') +
    B(240, 174, 160, 32, 'Red supergiant', 'fr', 'sm') + A(320, 208, 320, 220) + B(240, 222, 160, 32, 'Supernova', 'fy', 'sm') + A(290, 256, 270, 268) + A(350, 256, 370, 268) +
    B(206, 270, 100, 32, 'Neutron star', 'fb', 'sm') + B(316, 270, 98, 32, 'Black hole', 'fn', 'sm'));
  F['orbit'] = S(220, 'A satellite in a circular orbit',
    `<circle class="fb" cx="130" cy="110" r="34"/>` + T(130, 115, 'Earth', 'middle', 'sm b') + `<circle class="kt dash" cx="130" cy="110" r="90"/>` +
    `<circle class="dy" cx="130" cy="20" r="7"/>` + A(138, 20, 200, 20, 'g') + A(130, 28, 130, 70, 'r') + T(206, 24, 'velocity (tangent)', 'start', 'sm tg') + T(138, 56, 'gravity', 'start', 'sm tr') +
    T(250, 90, 'Gravity pulls towards the', 'start', 'sm') + T(250, 106, 'centre: the direction keeps', 'start', 'sm') + T(250, 122, 'changing, so velocity changes', 'start', 'sm') + T(250, 138, '(it accelerates) at constant', 'start', 'sm') + T(250, 154, 'speed. Closer orbit = faster.', 'start', 'sm'));
  {
    const sp = (y, lab, shift) => `<rect x="110" y="${y}" width="290" height="26" rx="3" style="fill:url(#rs)"/>` + [60, 130, 210].map(x => `<rect x="${110 + x + shift}" y="${y}" width="3" height="26" style="fill:#0d0e14"/>`).join('') + T(100, y + 18, lab, 'end', 'sm b');
    F['red-shift'] = S(140, 'Red-shift in the light from a distant galaxy',
      `<defs><linearGradient id="rs"><stop offset="0" stop-color="#7a4dff"/><stop offset=".3" stop-color="#3b8cff"/><stop offset=".5" stop-color="#3cbe6e"/><stop offset=".7" stop-color="#ffd23c"/><stop offset="1" stop-color="#ef3b3b"/></linearGradient></defs>` +
      sp(14, 'The Sun', 0) + sp(54, 'Distant galaxy', 40) + A(200, 96, 300, 96, 'r', 8) +
      T(250, 116, 'lines shifted towards the red end: the galaxy is moving away', 'middle', 'sm') + T(250, 132, 'Further galaxies show bigger red-shift: the universe is expanding', 'middle', 'sm'));
  }

  /* ================= Equations ================= */
  const EQ = rows => TB(['Equation', 'In words', 'Units'], rows);
  F['eq-energy'] = EQ([
    ['Eₖ = ½ m v²', 'kinetic energy = 0.5 × mass × speed²', 'J, kg, m/s'], ['Eₚ = m g h', 'gravitational PE = mass × gravitational field strength × height', 'J, kg, N/kg, m'],
    ['P = E ÷ t', 'power = energy transferred ÷ time', 'W, J, s'], ['P = W ÷ t', 'power = work done ÷ time', 'W, J, s'],
    ['efficiency = useful output energy ÷ total input energy', 'can also use power', 'no units (or %)']]);
  F['eq-elec'] = EQ([
    ['Q = I t', 'charge = current × time', 'C, A, s'], ['V = I R', 'potential difference = current × resistance', 'V, A, Ω'],
    ['P = V I', 'power = potential difference × current', 'W, V, A'], ['P = I² R', 'power = current² × resistance', 'W, A, Ω'],
    ['E = P t', 'energy transferred = power × time', 'J, W, s'], ['E = Q V', 'energy transferred = charge × potential difference', 'J, C, V'], ['ρ = m ÷ V', 'density = mass ÷ volume', 'kg/m³, kg, m³']]);
  F['eq-forces'] = EQ([
    ['W = m g', 'weight = mass × gravitational field strength', 'N, kg, N/kg'], ['W = F s', 'work done = force × distance (along the line of action)', 'J, N, m'],
    ['F = k e', 'force = spring constant × extension', 'N, N/m, m'], ['M = F d', 'moment = force × perpendicular distance from pivot', 'N m, N, m'],
    ['p = F ÷ A', 'pressure = force ÷ area', 'Pa, N, m²'], ['s = v t', 'distance = speed × time', 'm, m/s, s'],
    ['a = Δv ÷ t', 'acceleration = change in velocity ÷ time', 'm/s², m/s, s'], ['F = m a', 'resultant force = mass × acceleration', 'N, kg, m/s²'], ['p = m v (HT)', 'momentum = mass × velocity', 'kg m/s, kg, m/s']]);
  F['eq-waves'] = EQ([['v = f λ', 'wave speed = frequency × wavelength', 'm/s, Hz, m']]);
  F['eq-given'] = TB(['Equation (given on the sheet)', 'Quantities'], [
    ['ΔE = m c Δθ', 'specific heat capacity'], ['Eₑ = ½ k e²', 'elastic potential energy'], ['E = m L', 'specific latent heat'], ['p V = constant', 'gas at constant temperature'],
    ['v² − u² = 2 a s', 'uniform acceleration'], ['T = 1 ÷ f', 'period'], ['magnification = image height ÷ object height', 'lenses'],
    ['F = B I l', 'force on a current-carrying wire'], ['Vₚ ÷ Vₛ = nₚ ÷ nₛ; Vₚ Iₚ = Vₛ Iₛ', 'transformers'], ['p = h ρ g (HT)', 'pressure in a liquid'], ['F = m Δv ÷ Δt (HT)', 'force and change in momentum']]);

  /* ================= Required practicals ================= */
  F['shc-setup'] = S(220, 'Measuring specific heat capacity',
    `<rect class="fn dash" x="40" y="70" width="140" height="130" rx="6"/><rect class="fy" x="60" y="90" width="100" height="100" rx="4"/>` +
    `<rect class="fr" x="80" y="40" width="16" height="110" rx="3"/><path class="k" d="M128 30V140"/><circle class="dr" cx="128" cy="142" r="5"/>` +
    `<path class="k" d="M88 40V20H260V60M92 40V28H300V60"/>` + B(240, 62, 80, 40, 'power\nsupply', 'fn', 'sm') + B(330, 62, 80, 40, 'joule-\nmeter', 'fn', 'sm') +
    L(88, 120, 60, 30, 'heater', 'end', 'sm') + L(128, 60, 200, 120, 'thermometer', 'start', 'sm') + L(150, 170, 200, 150, '1 kg metal block', 'start', 'sm') + L(176, 190, 200, 180, 'insulation', 'start', 'sm') +
    T(300, 214, 'c = ΔE ÷ (m Δθ)', 'middle', 'sm b'));
  F['insulation-setup'] = S(200, 'Comparing thermal insulators',
    `<path class="k" d="M110 40V180H310V40"/><path class="fy dash" d="M112 60H308V178H112Z" style="opacity:.6"/><path class="k" d="M160 60V160H260V60"/><rect class="fr" x="161" y="80" width="98" height="79" style="opacity:.8"/>` +
    `<rect class="fn" x="150" y="52" width="120" height="10" rx="3"/><path class="k" d="M210 20V140"/><circle class="dr" cx="210" cy="142" r="5"/>` +
    L(210, 30, 330, 24, 'thermometer', 'start', 'sm') + L(260, 57, 330, 54, 'lid', 'start', 'sm') + L(290, 120, 330, 110, 'insulating material', 'start', 'sm') + L(240, 140, 330, 150, 'hot water', 'start', 'sm') +
    T(30, 196, 'Record the temperature every 3 minutes; repeat with other materials', 'start', 'sm'));
  F['wire-length'] = S(150, 'Resistance of a wire and its length',
    `<rect class="fy" x="30" y="70" width="360" height="22" rx="3"/>` + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => `<path class="kt" d="M${40 + i * 34} 70V${i % 5 ? 78 : 84}"/>`).join('') +
    `<path class="sr" d="M40 66H380"/><path class="k" d="M40 66V30M210 66V30"/><circle class="dn" cx="40" cy="66" r="4"/><circle class="dn" cx="210" cy="66" r="4"/>` +
    T(125, 50, 'length measured', 'middle', 'sm') + T(40, 24, 'fixed clip', 'middle', 'sm') + T(210, 24, 'moving clip', 'middle', 'sm') + T(210, 120, 'Resistance is directly proportional to length (R = V ÷ I each time)', 'middle', 'sm'));
  F['eureka'] = S(220, 'Measuring the volume of an irregular object',
    `<path class="k" d="M60 60V200H160V60"/><path class="k" d="M160 80L220 104"/><rect class="fb" x="61" y="80" width="98" height="119"/><path class="fn" d="M90 130L110 112L140 128L134 160L100 166Z"/>` +
    `<path class="k" d="M110 40V112"/>` + `<path class="sb" d="M222 108Q232 118 234 140"/>` + `<path class="k" d="M220 140V210H260V140"/><rect class="fb" x="221" y="180" width="38" height="29"/>` +
    L(60, 120, 30, 30, 'eureka can', 'middle', 'sm') + L(240, 194, 290, 180, 'measuring cylinder', 'start', 'sm') + L(126, 150, 290, 120, 'object (on thread)', 'start', 'sm') +
    T(290, 50, 'Volume of water', 'start', 'sm') + T(290, 66, 'displaced = volume', 'start', 'sm') + T(290, 82, 'of the object', 'start', 'sm'));
  F['spring-setup'] = S(240, 'Investigating force and extension',
    `<path class="k" d="M40 230H200M70 230V20H180"/><rect class="fn" x="170" y="14" width="20" height="14"/>` +
    `<path class="k" d="M180 28V40l12 6l-24 8l24 8l-24 8l24 8l-24 8l24 8l-12 6V128"/>` + `<path class="k" d="M168 130H192V140H168Z"/><rect class="fn" x="164" y="142" width="32" height="20"/><rect class="fn" x="164" y="164" width="32" height="20"/>` +
    `<rect class="fy" x="214" y="20" width="18" height="200"/>` + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<path class="kt" d="M214 ${30 + i * 20}H222"/>`).join('') +
    L(192, 60, 260, 60, 'spring', 'start', 'sm') + L(196, 160, 260, 150, 'masses (100 g = 1 N)', 'start', 'sm') + L(232, 120, 260, 116, 'ruler (vertical)', 'start', 'sm') +
    T(260, 196, 'extension = new length', 'start', 'sm') + T(260, 212, '− original length', 'start', 'sm'));
  F['trolley-setup'] = S(200, 'Investigating acceleration',
    `<path class="k" d="M20 130H330V180"/><circle class="k" cx="338" cy="130" r="9"/>` + `<rect class="fb" x="60" y="100" width="80" height="26" rx="4"/><circle class="dn" cx="78" cy="128" r="5"/><circle class="dn" cx="122" cy="128" r="5"/>` +
    `<path class="k" d="M140 112H336M347 132V170"/><rect class="fn" x="336" y="170" width="22" height="24"/>` +
    `<path class="kt" d="M180 80V130M260 80V130"/><rect class="fy" x="172" y="70" width="16" height="14"/><rect class="fy" x="252" y="70" width="16" height="14"/>` +
    T(220, 56, 'light gates measure speed', 'middle', 'sm') + L(100, 100, 100, 40, 'trolley', 'middle', 'sm') + T(370, 186, 'hanging\nmasses', 'start', 'sm') +
    T(20, 160, 'Force = weight of hanging masses.', 'start', 'sm') + T(20, 176, 'Move masses from the trolley to the hanger', 'start', 'sm') + T(20, 192, 'to keep the total mass constant.', 'start', 'sm'));
  F['ripple-tank'] = S(210, 'Measuring waves in a ripple tank',
    `<rect class="fb" x="40" y="20" width="240" height="150" rx="6"/><rect class="fn" x="50" y="30" width="16" height="130"/>` +
    [100, 140, 180, 220, 260].map(x => `<path class="sb" d="M${x} 32V158" style="stroke-width:3"/>`).join('') + `<path class="kt" d="M100 180H260"/>` + T(180, 198, '4 wavelengths', 'middle', 'sm') +
    L(58, 50, 20, 196, 'vibrating bar', 'start', 'sm') +
    T(300, 50, 'Lamp above makes', 'start', 'sm') + T(300, 66, 'shadows of the waves;', 'start', 'sm') + T(300, 82, 'measure across many', 'start', 'sm') + T(300, 98, 'waves, then divide.', 'start', 'sm') +
    T(300, 130, 'Count waves passing', 'start', 'sm') + T(300, 146, 'a point in 10 s for f.', 'start', 'sm') + T(300, 170, 'v = f λ', 'start', 'b'));
  F['leslie-cube'] = S(200, 'Investigating infrared radiation from different surfaces',
    `<path class="fn" d="M120 60L160 40H260L220 60Z"/><rect class="fn" x="120" y="60" width="100" height="100"/><path class="fn" d="M220 60L260 40V140L220 160Z"/>` +
    T(170, 116, 'matt black', 'middle', 'sm') + T(240, 104, 'shiny', 'middle', 'sm') + T(190, 30, 'hot water inside', 'middle', 'sm') +
    `<rect class="fy" x="20" y="96" width="40" height="30" rx="4"/><path class="k" d="M60 111H70"/>` + A(116, 111, 64, 111, 'r', 8) + T(40, 146, 'infrared\ndetector', 'middle', 'sm') +
    T(290, 70, 'Same distance from', 'start', 'sm') + T(290, 86, 'each face. Matt black', 'start', 'sm') + T(290, 102, 'emits most; shiny', 'start', 'sm') + T(290, 118, 'silver emits least.', 'start', 'sm'));

  /* ================= Exam skills ================= */
  F['calc-steps'] = FV('Answering a calculation', [
    ['1. Write the equation (from memory or the sheet)', 'fn'], ['2. Convert to standard units (kg, m, s, A, V)', 'fy'],
    ['3. Substitute the numbers', 'fn'], ['4. Rearrange if needed, then calculate', 'fn'], ['5. Give the unit and sensible significant figures', 'fg']]);
  F['prefixes'] = TB(['Prefix', 'Symbol', 'Multiply by'], [
    ['giga', 'G', '10⁹'], ['mega', 'M', '10⁶'], ['kilo', 'k', '10³'], ['centi', 'c', '10⁻²'], ['milli', 'm', '10⁻³'], ['micro', 'µ', '10⁻⁶'], ['nano', 'n', '10⁻⁹']]);
  F['graph-skills'] = TB(['Skill', 'How'], [
    ['Axes', 'Independent variable on x; label both with quantity and unit; use more than half the grid'],
    ['Plotting', 'Small, neat crosses; check each one'], ['Line of best fit', 'Straight line or smooth curve through the middle of the points; ignore anomalies'],
    ['Gradient', 'Use a large triangle: change in y ÷ change in x'], ['Directly proportional', 'Straight line through the origin'],
    ['Reading off', 'Draw guide lines on the graph to show where the value was read']]);
})();
