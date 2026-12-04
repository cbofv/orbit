/* The Orchard: diagrams and summary tables for the Chemistry notes (AQA GCSE Chemistry 8462).
   Each entry in window.NOTE_FIGS is an SVG drawing or an HTML table. A subtopic shows one with
   figs: [[where, key, caption]] in notes/chemistry.js (see figHTML() in app.js).
   Drawings use currentColor and the colour classes in app.css (.nfig …), so they suit every theme.
   The drawing helpers are the same as in notes/figs-biology.js. */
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

  /* ---------- chemistry helpers ---------- */
  /* one electron: '.' a dot (blue), 'x' a cross (red) */
  const EL = (x, y, m) => m === 'x'
    ? `<path class="sr" style="stroke-width:1.8" d="M${r1(x - 3.4)} ${r1(y - 3.4)}L${r1(x + 3.4)} ${r1(y + 3.4)}M${r1(x + 3.4)} ${r1(y - 3.4)}L${r1(x - 3.4)} ${r1(y + 3.4)}"/>`
    : `<circle class="db" cx="${r1(x)}" cy="${r1(y)}" r="3.6"/>`;
  /* an atom or ion with its shells: shells is a list of strings, one character per electron */
  const SH = (cx, cy, shells, sym, R0 = 20, dR = 14) => {
    let out = `<circle class="fy" cx="${cx}" cy="${cy}" r="${R0 - 8}"/>` + T(cx, cy + 4, sym, 'middle', 'sm b');
    shells.forEach((s, i) => {
      const R = R0 + i * dR, k = s.length;
      out += `<circle class="kt" cx="${cx}" cy="${cy}" r="${R}"/>`;
      [...s].forEach((m, j) => { const a = -Math.PI / 2 + (2 * Math.PI * j) / k + (k === 1 ? 0 : 0.0); out += EL(cx + R * Math.cos(a), cy + R * Math.sin(a), m); });
    });
    return out;
  };
  /* square brackets round an ion, with its charge */
  const BR = (cx, cy, r, q) => `<path class="k" d="M${cx - r + 6} ${cy - r}H${cx - r}V${cy + r}H${cx - r + 6}M${cx + r - 6} ${cy - r}H${cx + r}V${cy + r}H${cx + r - 6}"/>` + T(cx + r + 4, cy - r + 6, q, 'start', 'b');
  /* formula triangle: top, bottom left, bottom right, then lines of text beside it */
  const TRI = (label, top, bl, br, lines) => S(190, label,
    `<path class="fn" d="M30 170L170 170L100 36Z"/><path class="k" d="M58 116H142M100 116V170"/>` +
    T(100, 100, top, 'middle', 'b') + T(76, 152, bl, 'middle', 'b') + T(124, 152, br, 'middle', 'b') +
    lines.map(([t, c], i) => T(196, 46 + i * 23, t, 'start', c || '')).join(''));
  const HEX = (cx, cy, s = 12) => 'M' + [-90, -30, 30, 90, 150, 210].map(d => `${r1(cx + s * Math.cos(d * Math.PI / 180))} ${r1(cy + s * Math.sin(d * Math.PI / 180))}`).join('L') + 'Z';

  /* ================= 4.1 Atomic structure and the periodic table ================= */
  F['atom-structure'] = S(220, 'Structure of a lithium atom',
    `<circle class="kt" cx="150" cy="110" r="48"/><circle class="kt" cx="150" cy="110" r="82"/>` +
    [[-7, -6, 'fr'], [6, -7, 'fn'], [0, 4, 'fr'], [-10, 7, 'fn'], [10, 6, 'fr'], [-1, -16, 'fn'], [2, 17, 'fn']].map(([x, y, c]) => `<circle class="${c}" cx="${150 + x}" cy="${110 + y}" r="7"/>`).join('') +
    EL(102, 110) + EL(198, 110) + EL(191, 39) +
    L(162, 98, 262, 70, 'Nucleus: protons\nand neutrons') + L(198, 110, 262, 124, 'Electron') + L(213, 163, 262, 182, 'Shell (energy\nlevel)') +
    `<circle class="fr" cx="22" cy="200" r="6"/>` + T(34, 205, 'proton', 'start', 'sm') + `<circle class="fn" cx="92" cy="200" r="6"/>` + T(104, 205, 'neutron', 'start', 'sm'));

  F['subatomic'] = TB(['Particle', 'Relative charge', 'Relative mass', 'Where'], [
    ['Proton', '+1', '1', 'Nucleus'], ['Neutron', '0', '1', 'Nucleus'], ['Electron', '−1', 'Very small (about 1/2000)', 'Shells around the nucleus']]);

  F['notation'] = S(170, 'Atomic notation for sodium',
    `<text x="96" y="62" text-anchor="end" style="font-size:22px">23</text><text x="96" y="122" text-anchor="end" style="font-size:22px">11</text>` +
    `<text x="102" y="110" class="b" style="font-size:52px">Na</text>` +
    L(98, 54, 200, 34, 'Mass number:\nprotons + neutrons') + L(98, 114, 200, 92, 'Atomic number:\nprotons') +
    T(200, 136, 'Protons = 11, electrons = 11', 'start', 'sm') + T(200, 154, 'Neutrons = 23 − 11 = 12', 'start', 'sm'));

  F['atom-models'] = S(190, 'How the model of the atom developed',
    `<circle class="fn" cx="52" cy="66" r="30"/>` +
    `<circle class="fr" cx="157" cy="66" r="30"/>` + [[-14, -12], [8, -18], [16, 2], [-4, 6], [-18, 10], [6, 20], [-2, -24]].map(([x, y]) => `<circle class="db" cx="${157 + x}" cy="${66 + y}" r="3.4"/>`).join('') +
    `<circle class="k dash" cx="262" cy="66" r="30"/><circle class="dr" cx="262" cy="66" r="4"/>` + [[-20, -12], [18, 14], [6, -24]].map(([x, y]) => `<circle class="db" cx="${262 + x}" cy="${66 + y}" r="3.4"/>`).join('') +
    `<circle class="kt" cx="367" cy="66" r="16"/><circle class="kt" cx="367" cy="66" r="29"/><circle class="dr" cx="367" cy="66" r="4"/>` + EL(351, 66) + EL(383, 66) + EL(367, 37) + EL(367, 95) +
    A(86, 66, 124, 66) + A(191, 66, 229, 66) + A(296, 66, 335, 66) +
    T(52, 120, 'Solid sphere\n(Dalton)', 'middle', 'sm') + T(157, 120, 'Plum pudding\n(Thomson)', 'middle', 'sm') + T(262, 120, 'Nuclear model\n(Rutherford)', 'middle', 'sm') + T(367, 120, 'Electron shells\n(Bohr)', 'middle', 'sm') +
    T(210, 176, 'Then Chadwick found neutrons in the nucleus.', 'middle', 'sm'));

  F['alpha-scattering'] = S(200, 'Alpha particle scattering experiment',
    A(20, 30, 400, 30, 'y') + A(20, 172, 400, 172, 'y') +
    AQ(20, 84, 215, 82, 400, 18, 'y') + AQ(20, 118, 215, 120, 400, 184, 'y') +
    `<path class="sy" d="M20 100H216"/>` + A(216, 104, 30, 142, 'y') +
    `<circle class="fr" cx="228" cy="101" r="7"/>` + L(222, 95, 168, 58, 'tiny positive nucleus', 'end', 'sm')
    );

  F['shells-examples'] = S(176, 'Electronic structures',
    SH(52, 64, ['.'], 'H') + SH(157, 64, ['..', '....'], 'C') + SH(262, 64, ['..', '........', '.'], 'Na') + SH(367, 64, ['..', '........', '.......'], 'Cl') +
    T(52, 134, 'Hydrogen\n1', 'middle', 'sm') + T(157, 134, 'Carbon\n2,4', 'middle', 'sm') + T(262, 134, 'Sodium\n2,8,1', 'middle', 'sm') + T(367, 134, 'Chlorine\n2,8,7', 'middle', 'sm'));

  F['separation'] = TB(['Method', 'Separates', 'Example'], [
    ['Filtration', 'An insoluble solid from a liquid', 'Sand from water'],
    ['Crystallisation', 'A soluble solid from its solution', 'Copper sulfate crystals from solution'],
    ['Simple distillation', 'A solvent from a solution', 'Pure water from salty water'],
    ['Fractional distillation', 'Liquids with different boiling points', 'Ethanol from water; crude oil'],
    ['Chromatography', 'Dissolved substances (e.g. dyes)', 'The dyes in an ink']]);

  F['distillation'] = S(256, 'Simple distillation apparatus',
    `<rect class="fn" x="62" y="94" width="16" height="40"/><circle class="fn" cx="70" cy="160" r="36"/><path class="fb" d="M35 168A36 36 0 0 0 105 168Z"/>` +
    `<path class="k" d="M70 56V96"/><circle class="dr" cx="70" cy="99" r="4"/>` +
    `<path class="fb" d="M133.4 104.5L283.4 149.5L276.6 172.5L126.6 127.5Z"/><path class="k" d="M78 100L312 170"/>` +
    A(240, 192, 240, 163, 'b') + A(150, 107, 150, 82, 'b') +
    `<path class="k" d="M296 176V228H360V176"/><rect class="fb" x="297" y="210" width="62" height="17"/>` +
    A(70, 238, 70, 202, 'r') +
    L(70, 62, 108, 44, 'thermometer', 'start', 'sm') + T(208, 112, 'condenser', 'middle', 'sm') + T(150, 74, 'water out', 'middle', 'sm') + T(236, 208, 'cold water in', 'middle', 'sm') +
    L(88, 172, 130, 214, 'salty water', 'start', 'sm') + T(328, 246, 'pure water', 'middle', 'sm') + T(70, 252, 'heat', 'middle', 'sm'));

  {
    let cells = '';
    const x0 = 12, cw = 22, y0 = 34, ch = 20, nm = { 1: 0, 2: 13, 3: 14, 4: 15, 5: 16, 6: 17, 7: 18 };
    for (let p = 1; p <= 7; p++) for (let c = 1; c <= 18; c++) {
      if (p === 1 && c > 1 && c < 18) continue;
      if ((p === 2 || p === 3) && c > 2 && c < 13) continue;
      const non = p === 1 || c >= nm[p];
      cells += `<rect class="${non ? 'fy' : 'fb'}" x="${x0 + (c - 1) * cw}" y="${y0 + (p - 1) * ch}" width="${cw - 2}" height="${ch - 2}" rx="3"/>`;
    }
    const gl = [[1, '1'], [2, '2'], [13, '3'], [14, '4'], [15, '5'], [16, '6'], [17, '7'], [18, '0']].map(([c, t]) => T(x0 + (c - 1) * cw + 10, 26, t, 'middle', 'sm b')).join('');
    F['periodic-table'] = S(230, 'Outline of the periodic table',
      T(4, 12, 'Group', 'start', 'sm') + gl + cells + T(166, 88, 'Transition metals', 'middle', 'sm b') +
      `<rect class="fb" x="12" y="186" width="16" height="14" rx="3"/>` + T(34, 198, 'metals', 'start', 'sm') +
      `<rect class="fy" x="100" y="186" width="16" height="14" rx="3"/>` + T(122, 198, 'non-metals', 'start', 'sm') +
      T(12, 222, 'Rows are periods; columns are groups.', 'start', 'sm'));
  }

  F['group1'] = TB(['Metal', 'With water', 'Reactivity'], [
    ['Lithium', 'Fizzes steadily; floats', 'Least reactive'],
    ['Sodium', 'Melts into a ball; fizzes and whizzes around', '↓'],
    ['Potassium', 'Melts; catches fire with a lilac flame', 'Most reactive']]);
  F['group7'] = TB(['Halogen', 'At room temperature', 'Reactivity'], [
    ['Fluorine, F₂', 'Pale yellow gas', 'Most reactive'], ['Chlorine, Cl₂', 'Green gas', '↓'],
    ['Bromine, Br₂', 'Red-brown liquid', '↓'], ['Iodine, I₂', 'Grey-black solid (purple vapour)', 'Least reactive']]);
  F['displacement'] = TB(['Add …', 'to KCl solution', 'to KBr solution', 'to KI solution'], [
    ['Chlorine', '—', 'Orange: bromine made', 'Brown: iodine made'],
    ['Bromine', 'No reaction', '—', 'Brown: iodine made'],
    ['Iodine', 'No reaction', 'No reaction', '—']]);
  F['transition'] = TB(['Property', 'Group 1 metals', 'Transition metals'], [
    ['Melting point', 'Low', 'High (except mercury)'], ['Density', 'Low (Li, Na, K float)', 'High'],
    ['Strength and hardness', 'Soft (cut with a knife)', 'Strong and hard'], ['Reactivity', 'Very reactive', 'Much less reactive'],
    ['Ions', 'Always +1', 'Different charges, e.g. Fe²⁺, Fe³⁺'], ['Compounds', 'White', 'Often coloured'], ['Catalysts', 'No', 'Often, e.g. iron, nickel']]);

  /* ================= 4.2 Bonding, structure and properties ================= */
  F['ionic-nacl'] = S(272, 'Dot and cross diagram for sodium chloride',
    SH(70, 64, ['..', '........', '.'], 'Na', 20, 11) + T(146, 70, '+', 'middle', 'b') + SH(220, 64, ['xx', 'xxxxxxxx', 'xxxxxxx'], 'Cl', 20, 11) +
    AQ(70, 22, 150, -8, 210, 24, 'b', 8) + T(340, 58, 'Sodium gives its\nouter electron\nto chlorine', 'middle', 'sm') +
    A(210, 118, 210, 140) +
    SH(90, 194, ['..', '........'], 'Na', 20, 11) + BR(90, 194, 40, '+') +
    SH(260, 194, ['xx', 'xxxxxxxx', 'xxxxxxx.'], 'Cl', 20, 11) + BR(260, 194, 50, '−') +
    T(90, 254, 'Na⁺ (2,8)', 'middle', 'sm') + T(260, 264, 'Cl⁻ (2,8,8)', 'middle', 'sm'));

  F['ion-charges'] = TB(['Group', 'Electrons', 'Ion charge', 'Example'], [
    ['1', 'Lose 1', '+1', 'Na⁺'], ['2', 'Lose 2', '+2', 'Mg²⁺'], ['3', 'Lose 3', '+3', 'Al³⁺'],
    ['6', 'Gain 2', '−2', 'O²⁻'], ['7', 'Gain 1', '−1', 'Cl⁻']]);

  {
    let g = '';
    for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) {
      const x = 70 + c * 40, y = 34 + r * 36, na = (r + c) % 2 === 0;
      g += na ? `<circle class="fb" cx="${x}" cy="${y}" r="9"/>` : `<circle class="fg" cx="${x}" cy="${y}" r="14"/>`;
    }
    F['nacl-lattice'] = S(196, 'Giant ionic lattice of sodium chloride',
      `<path class="kt" d="${[0, 1, 2, 3].map(r => `M70 ${34 + r * 36}H270`).join('')}${[0, 1, 2, 3, 4, 5].map(c => `M${70 + c * 40} 34V142`).join('')}"/>` + g +
      `<circle class="fb" cx="306" cy="50" r="9"/>` + T(322, 55, 'Na⁺ ion', 'start', 'sm') + `<circle class="fg" cx="306" cy="84" r="14"/>` + T(326, 89, 'Cl⁻ ion', 'start', 'sm') +
      T(210, 178, 'Strong electrostatic forces act in all directions', 'middle', 'sm'));
  }

  F['covalent'] = S(196, 'Dot and cross diagrams for covalent molecules',
    `<circle class="kt" cx="40" cy="70" r="26"/><circle class="kt" cx="80" cy="70" r="26"/>` + T(34, 75, 'H') + T(86, 75, 'H') + EL(60, 64) + EL(60, 76, 'x') +
    `<circle class="kt" cx="150" cy="70" r="22"/><circle class="kt" cx="190" cy="70" r="26"/><circle class="kt" cx="230" cy="70" r="22"/>` + T(146, 75, 'H') + T(190, 75, 'O') + T(234, 75, 'H') +
    EL(170, 64) + EL(170, 76, 'x') + EL(210, 64) + EL(210, 76, 'x') + EL(184, 48, 'x') + EL(196, 48, 'x') + EL(184, 92, 'x') + EL(196, 92, 'x') +
    `<circle class="kt" cx="340" cy="70" r="24"/><circle class="kt" cx="300" cy="70" r="20"/><circle class="kt" cx="380" cy="70" r="20"/><circle class="kt" cx="340" cy="30" r="20"/><circle class="kt" cx="340" cy="110" r="20"/>` +
    T(340, 75, 'C') + T(296, 75, 'H') + T(384, 75, 'H') + T(340, 30, 'H') + T(340, 120, 'H') +
    EL(320, 64) + EL(320, 76, 'x') + EL(360, 64) + EL(360, 76, 'x') + EL(334, 50) + EL(346, 50, 'x') + EL(334, 90) + EL(346, 90, 'x') +
    T(60, 160, 'Hydrogen, H₂\nH–H', 'middle', 'sm') + T(190, 160, 'Water, H₂O\nH–O–H', 'middle', 'sm') + T(340, 160, 'Methane, CH₄\n4 single bonds', 'middle', 'sm'));

  {
    let ions = '';
    for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) { const x = 60 + c * 46, y = 40 + r * 44; ions += `<circle class="fr" cx="${x}" cy="${y}" r="15"/>` + T(x, y + 5, '+', 'middle', 'b'); }
    F['metallic'] = S(196, 'Metallic bonding',
      ions + [[83, 26], [129, 54], [175, 30], [221, 58], [267, 24], [60, 62], [83, 88], [152, 106], [221, 92], [244, 108], [290, 64], [83, 120], [129, 150], [175, 126], [221, 152], [267, 128], [290, 104], [60, 108]].map(([x, y]) => `<circle class="db" cx="${x}" cy="${y}" r="3.6"/>`).join('') +
      `<circle class="fr" cx="340" cy="52" r="11"/>` + T(356, 57, 'metal ion', 'start', 'sm') + `<circle class="db" cx="340" cy="86" r="3.6"/>` + T(356, 91, 'delocalised\nelectron', 'start', 'sm') +
      T(210, 184, 'Strong attraction between positive ions and the sea of electrons', 'middle', 'sm'));
  }

  {
    let solid = '';
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) solid += `<circle class="fb" cx="${37 + c * 22}" cy="${42 + r * 22}" r="9"/>`;
    const liq = [[175, 110], [195, 108], [216, 110], [237, 108], [258, 110], [183, 91], [205, 89], [227, 92], [249, 90], [194, 71], [217, 72], [240, 73]].map(([x, y]) => `<circle class="fb" cx="${x}" cy="${y}" r="9"/>`).join('');
    const gas = [[318, 44], [372, 52], [340, 86], [392, 100], [314, 106]].map(([x, y]) => `<circle class="fb" cx="${x}" cy="${y}" r="9"/>`).join('') +
      A(318, 44, 300, 30, '', 6) + A(372, 52, 392, 36, '', 6) + A(340, 86, 352, 70, '', 6) + A(392, 100, 404, 112, '', 6) + A(314, 106, 300, 116, '', 6);
    F['states'] = S(210, 'Particles in solids, liquids and gases',
      `<rect class="k" x="15" y="20" width="110" height="100" rx="6"/><rect class="k" x="155" y="20" width="110" height="100" rx="6"/><rect class="k" x="295" y="20" width="110" height="100" rx="6"/>` +
      solid + liq + gas + A(128, 58, 152, 58, '', 7) + A(152, 82, 128, 82, '', 7) + A(268, 58, 292, 58, '', 7) + A(292, 82, 268, 82, '', 7) +
      T(70, 142, 'Solid', 'middle', 'b') + T(210, 142, 'Liquid', 'middle', 'b') + T(350, 142, 'Gas', 'middle', 'b') +
      T(70, 160, 'regular; vibrate', 'middle', 'sm') + T(210, 160, 'close; move past\neach other', 'middle', 'sm') + T(350, 160, 'far apart; fast', 'middle', 'sm') +
      T(140, 200, 'melting ⇄ freezing', 'middle', 'sm') + T(290, 200, 'boiling ⇄ condensing', 'middle', 'sm'));
  }

  F['structures'] = TB(['Structure', 'Bonding', 'Melting point', 'Conducts electricity?', 'Examples'], [
    ['Giant ionic', 'Ionic: attraction between + and − ions', 'High', 'Only when molten or dissolved', 'NaCl, MgO'],
    ['Simple molecular', 'Covalent bonds; weak forces between molecules', 'Low', 'No', 'H₂O, CO₂, CH₄'],
    ['Giant covalent', 'Many strong covalent bonds', 'Very high', 'No (except graphite)', 'Diamond, SiO₂'],
    ['Metallic', 'Positive ions and delocalised electrons', 'Usually high', 'Yes, solid or liquid', 'Copper, iron'],
    ['Polymer', 'Covalent bonds in long chains', 'Fairly high; solids', 'No', 'Poly(ethene)']]);

  {
    let pure = '', alloy = '';
    for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) {
      pure += `<circle class="fb" cx="${45 + c * 28}" cy="${48 + r * 28}" r="13"/>`;
      if (!(r === 1 && c === 2)) alloy += `<circle class="fb" cx="${255 + c * 28 + (r === 1 && c > 2 ? 6 : r === 1 && c < 2 ? -6 : 0)}" cy="${48 + r * 28 + (r !== 1 && (c === 2) ? (r === 0 ? -5 : 5) : 0)}" r="13"/>`;
    }
    alloy += `<circle class="fo" cx="311" cy="76" r="19"/>`;
    F['alloy'] = S(186, 'Layers in a pure metal and an alloy',
      pure + alloy + A(30, 134, 170, 134, 'g') +
      T(101, 160, 'Pure metal: layers\nslide easily (soft)', 'middle', 'sm') + T(311, 160, 'Alloy: different-sized atoms\ndistort the layers (harder)', 'middle', 'sm'));
  }

  {
    const dc = [[110, 92], [64, 62], [156, 62], [72, 140], [148, 140]];
    const outer = [[64, 62, 30, 40], [64, 62, 40, 70], [64, 62, 70, 26], [156, 62, 190, 40], [156, 62, 180, 82], [156, 62, 150, 22], [72, 140, 36, 152], [72, 140, 72, 178], [148, 140, 186, 152], [148, 140, 148, 178]];
    let dia = `<path class="k" d="${dc.slice(1).map(([x, y]) => `M110 92L${x} ${y}`).join('')}${outer.map(([a, b, c, d]) => `M${a} ${b}L${c} ${d}`).join('')}"/>` + dc.map(([x, y]) => `<circle class="fn" cx="${x}" cy="${y}" r="7"/>`).join('');
    let gra = '';
    [52, 100, 148].forEach((y, i) => { for (let k = 0; k < 5; k++) gra += `<path class="k" d="${HEX(252 + (i % 2) * 10 + k * 20.8, y)}"/>`; });
    gra += `<path class="k dash" d="M262 66V86M302 66V86M342 66V86M262 114V134M302 114V134M342 114V134"/>`;
    F['diamond-graphite'] = S(222, 'Structures of diamond and graphite',
      dia + gra + T(110, 200, 'Diamond: each carbon\nbonded to 4 others', 'middle', 'sm') + T(300, 186, 'Graphite: layers of hexagons;\n3 bonds each; weak forces\nbetween layers (dashed)', 'middle', 'sm'));
  }

  F['carbon-forms'] = TB(['Form', 'Structure', 'Key properties', 'Uses'], [
    ['Diamond', 'Each C bonded to 4 others; giant covalent', 'Very hard; very high melting point; doesn’t conduct', 'Cutting tools'],
    ['Graphite', 'Layers of hexagons; each C bonded to 3; one delocalised electron per C', 'Soft and slippery; conducts; very high melting point', 'Electrodes, lubricants, pencils'],
    ['Graphene', 'A single layer of graphite', 'Very strong; conducts; very light', 'Electronics, composites'],
    ['Fullerenes', 'Hollow molecules of carbon, e.g. C₆₀ (a sphere)', 'Hollow cage; large surface area', 'Drug delivery, lubricants, catalysts'],
    ['Nanotubes', 'Cylindrical fullerenes; very long and thin', 'Very strong; conduct', 'Reinforcing materials, electronics']]);

  F['particle-size'] = TB(['Particles', 'Diameter', 'In other units'], [
    ['Coarse (PM10, “dust”)', '2500–10 000 nm', '2.5–10 µm'], ['Fine (PM2.5)', '100–2500 nm', '0.1–2.5 µm'],
    ['Nanoparticles', '1–100 nm', 'A few hundred atoms'], ['An atom', 'about 0.1 nm', '1 × 10⁻¹⁰ m']]);

  /* ================= 4.3 Quantitative chemistry ================= */
  F['moles-triangle'] = TRI('Moles formula triangle', 'm', 'n', 'Mr', [
    ['m = mass (g)'], ['n = number of moles (mol)'], ['Mr = relative formula mass'], ['n = m ÷ Mr', 'b'], ['m = n × Mr', 'b'], ['Mr = m ÷ n', 'b']]);
  F['conc-triangle'] = TRI('Concentration formula triangle', 'm', 'c', 'V', [
    ['m = mass of solute (g)'], ['c = concentration (g/dm³)'], ['V = volume (dm³)'], ['c = m ÷ V', 'b'], ['m = c × V', 'b'], ['cm³ → dm³: ÷ 1000', 'b']]);
  F['reacting-mass'] = FV('Steps for a reacting mass calculation', [
    'Mass of the substance you know', ['Moles = mass ÷ Mr', 'fb'], ['Use the ratio of the big numbers\nin the balanced equation', 'fy'], ['Moles of the substance you want', 'fb'], ['Mass = moles × Mr', 'fg']]);
  F['mass-change'] = TB(['Reaction', 'Open container', 'Why'], [
    ['Metal + oxygen → metal oxide', 'Mass goes up', 'Oxygen from the air is added'],
    ['Carbonate → oxide + carbon dioxide', 'Mass goes down', 'Carbon dioxide gas escapes'],
    ['Acid + metal → salt + hydrogen', 'Mass goes down', 'Hydrogen gas escapes'],
    ['Any reaction, sealed container', 'No change', 'Nothing gets in or out']]);
  F['yield-economy'] = TB(['', 'Percentage yield', 'Atom economy'], [
    ['Formula', 'actual mass ÷ theoretical mass × 100', 'Mr of useful product ÷ total Mr of reactants × 100'],
    ['Tells you', 'How much product you actually got', 'How much of the reactants end up in the useful product'],
    ['Why below 100%', 'Reversible reactions; product lost when separating; side reactions', 'Other products are made (waste or by-products)']]);
  F['titration-calc'] = FV('Steps for a titration calculation', [
    'Moles of the solution you know\n= concentration × volume (dm³)', ['Use the ratio in the\nbalanced equation', 'fy'], ['Moles of the other solution', 'fb'], ['Concentration = moles ÷ volume (dm³)', 'fg']]);
  F['gas-volume'] = TRI('Gas volume formula triangle', 'V', 'n', '24', [
    ['V = volume of gas (dm³)'], ['n = number of moles'], ['24 dm³ = volume of 1 mole'], ['at room temperature and pressure'], ['V = n × 24', 'b'], ['n = V ÷ 24', 'b']]);

  /* ================= 4.4 Chemical changes ================= */
  {
    const names = ['Potassium  K', 'Sodium  Na', 'Lithium  Li', 'Calcium  Ca', 'Magnesium  Mg', '(Carbon  C)', 'Zinc  Zn', 'Iron  Fe', '(Hydrogen  H)', 'Copper  Cu', 'Silver  Ag', 'Gold  Au'];
    const rows = names.map((t, i) => {
      const y = 8 + i * 20, c = i === 5 || i === 8 ? 'fy' : 'fn';
      return `<rect class="${c}" x="120" y="${y}" width="124" height="17" rx="5"/>` + T(182, y + 13, t, 'middle', 'sm');
    }).join('');
    const brk = (y1, y2, t) => `<path class="k" d="M252 ${y1}h8V${y2}h-8"/>` + T(268, (y1 + y2) / 2 - 2, t, 'start', 'sm');
    F['reactivity-series'] = S(256, 'The reactivity series and how metals are extracted',
      rows + A(92, 244, 92, 10) + `<text transform="rotate(-90 78 126)" x="78" y="126" text-anchor="middle" class="sm">more reactive</text>` +
      brk(8, 105, 'Extracted by\nelectrolysis') + brk(128, 205, 'Extracted by\nreduction\nwith carbon') + brk(208, 245, 'Found as\nthe metal'));
  }

  F['oilrig'] = S(110, 'OIL RIG',
    B(10, 14, 195, 84, 'OIL\nOxidation Is Loss\nof electrons', 'fr') + B(215, 14, 195, 84, 'RIG\nReduction Is Gain\nof electrons', 'fb'));

  F['acid-reactions'] = TB(['Acid reacts with …', 'Products', 'Example'], [
    ['A metal', 'salt + hydrogen', 'Mg + 2HCl → MgCl₂ + H₂'],
    ['A metal oxide (base)', 'salt + water', 'CuO + H₂SO₄ → CuSO₄ + H₂O'],
    ['A metal hydroxide (alkali)', 'salt + water', 'NaOH + HCl → NaCl + H₂O'],
    ['A metal carbonate', 'salt + water + carbon dioxide', 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂']]);
  F['salt-names'] = TB(['Acid', 'Formula', 'Salts are called', 'Example'], [
    ['Hydrochloric acid', 'HCl', 'chlorides', 'Sodium chloride, NaCl'],
    ['Sulfuric acid', 'H₂SO₄', 'sulfates', 'Copper sulfate, CuSO₄'],
    ['Nitric acid', 'HNO₃', 'nitrates', 'Potassium nitrate, KNO₃']]);
  F['soluble-salt'] = FV('Making a pure, dry soluble salt', [
    'Warm the dilute acid in a beaker', ['Stir in the insoluble oxide or carbonate\nuntil no more reacts (it is in excess)', 'fb'],
    ['Filter to remove the excess solid', 'fy'], ['Heat the filtrate to evaporate some water,\nthen leave it to crystallise', 'fo'], ['Pat the crystals dry with filter paper', 'fg']]);

  {
    const col = ['#e53935', '#ef5350', '#f4511e', '#fb8c00', '#ffb300', '#fdd835', '#c0ca33', '#43a047', '#26a69a', '#00acc1', '#1e88e5', '#3949ab', '#5e35b1', '#7b1fa2', '#6a1b9a'];
    F['ph-scale'] = S(150, 'The pH scale',
      col.map((c, i) => `<rect x="${15 + i * 26}" y="30" width="25" height="40" rx="4" style="fill:${c};opacity:.8"/>` + T(27.5 + i * 26, 88, String(i), 'middle', 'sm')).join('') +
      T(15, 20, 'acid', 'start', 'b tr') + T(210, 20, 'neutral', 'middle', 'b tg') + T(405, 20, 'alkali', 'end', 'b tp') +
      A(190, 112, 20, 112, 'r', 8) + A(230, 112, 400, 112, 'p', 8) +
      T(105, 132, 'more H⁺ ions: more acidic', 'middle', 'sm') + T(315, 132, 'more OH⁻ ions: more alkaline', 'middle', 'sm'));
  }

  {
    const tok = (x, y, t, c) => T(x, y, t, 'middle', 'b ' + c);
    let strong = '', weak = '';
    [[45, 50], [105, 44], [160, 56], [60, 92], [125, 98], [170, 104], [50, 128]].forEach(([x, y]) => { strong += tok(x, y, 'H⁺', 'tr') + tok(x + 18, y + 16, 'Cl⁻', 'tg'); });
    [[250, 52], [320, 48], [370, 66], [260, 100], [335, 96], [290, 132]].forEach(([x, y]) => { weak += tok(x, y, 'HA', 'tb'); });
    weak += tok(370, 116, 'H⁺', 'tr') + tok(388, 132, 'A⁻', 'tg');
    F['strong-weak'] = S(200, 'Strong and weak acids',
      `<rect class="k" x="18" y="22" width="184" height="128" rx="8"/><rect class="k" x="218" y="22" width="184" height="128" rx="8"/>` + strong + weak +
      T(110, 172, 'Strong acid, e.g. HCl:\nfully ionised', 'middle', 'sm') + T(310, 172, 'Weak acid, e.g. ethanoic acid:\nonly partly ionised (HA = molecule)', 'middle', 'sm'));
  }

  F['titration'] = S(276, 'Titration apparatus',
    `<rect class="k" x="90" y="252" width="200" height="8" rx="2"/><path class="k" d="M120 252V20M120 60H196"/>` +
    `<rect class="fn" x="196" y="14" width="16" height="128" rx="3"/><rect class="fr" x="197" y="40" width="14" height="101"/>` +
    `<path class="k" d="M196 142H212L206 152V166H202V152Z"/><rect class="k" x="190" y="144" width="28" height="5"/>` +
    `<path class="fn" d="M196 172V190L160 244H248L212 190V172Z"/><path class="fp" d="M171 228H237L246 241H162Z"/>` +
    `<rect class="fn" x="146" y="244" width="116" height="7"/>` +
    L(212, 50, 270, 40, 'burette (acid)', 'start', 'sm') + L(218, 146, 270, 128, 'tap', 'start', 'sm') +
    L(232, 220, 270, 204, 'conical flask: alkali\n+ indicator', 'start', 'sm') + L(262, 248, 300, 238, 'white tile', 'start', 'sm') +
    L(120, 120, 60, 120, 'clamp\nstand', 'end', 'sm'));

  F['electrolysis-cell'] = S(276, 'Electrolysis cell',
    `<path class="k" d="M80 70V210H340V70"/><rect class="fb" x="81" y="100" width="258" height="109"/>` +
    `<rect class="fn" x="140" y="40" width="20" height="140"/><rect class="fn" x="260" y="40" width="20" height="140"/>` +
    `<path class="k" d="M150 40V20H200M220 20H270V40"/><path class="k" style="stroke-width:3" d="M203 12V28"/><path class="k" d="M215 6V34"/>` +
    T(188, 16, '−', 'middle', 'b') + T(230, 16, '+', 'middle', 'b') +
    `<circle class="fr" cx="226" cy="126" r="10"/>` + T(226, 131, '+', 'middle', 'b') + A(214, 126, 168, 126, 'r') +
    `<circle class="fg" cx="194" cy="166" r="10"/>` + T(194, 171, '−', 'middle', 'b') + A(206, 166, 252, 166, 'g') +
    L(330, 190, 352, 190, 'electrolyte', 'start', 'sm') +
    T(150, 232, 'Cathode (−)\npositive ions gain\nelectrons: reduction', 'middle', 'sm') + T(270, 232, 'Anode (+)\nnegative ions lose\nelectrons: oxidation', 'middle', 'sm'));

  F['aluminium-cell'] = S(262, 'Extracting aluminium by electrolysis',
    `<rect class="fn" x="20" y="80" width="280" height="140" rx="6"/><rect class="fo" x="32" y="92" width="256" height="98"/><rect class="fb" x="32" y="190" width="256" height="18"/>` +
    [60, 140, 220].map(x => `<rect class="fn" x="${x}" y="40" width="40" height="100" rx="3"/>`).join('') +
    `<path class="k" d="M80 40V28H240V40M160 40V28M160 28V14"/>` + T(172, 18, '+', 'start', 'b') +
    [[66, 150], [94, 156], [150, 152], [176, 148], [226, 154], [252, 150]].map(([x, y]) => `<circle class="k" cx="${x}" cy="${y}" r="4"/>`).join('') +
    L(258, 56, 308, 46, 'carbon\nanodes (+)', 'start', 'sm') + L(276, 120, 308, 110, 'Al₂O₃ dissolved\nin molten\ncryolite', 'start', 'sm') +
    L(276, 199, 308, 194, 'molten\naluminium', 'start', 'sm') +
    T(160, 240, 'Carbon lining = cathode (−). Bubbles: oxygen, which\nreacts with the anodes to form carbon dioxide.', 'middle', 'sm'));

  F['electrolysis-rules'] = TB(['Electrode', 'Product in a solution', 'Rule'], [
    ['Cathode (−)', 'Hydrogen, or the metal', 'Hydrogen forms if the metal is more reactive than hydrogen; otherwise the metal forms (e.g. copper)'],
    ['Anode (+)', 'Oxygen, or a halogen', 'The halogen forms if there are halide ions (Cl⁻, Br⁻, I⁻); otherwise oxygen forms']]);
  F['electrolysis-products'] = TB(['Electrolyte', 'At the cathode (−)', 'At the anode (+)'], [
    ['Molten lead bromide', 'Lead', 'Bromine'], ['Molten aluminium oxide', 'Aluminium', 'Oxygen'],
    ['Sodium chloride solution', 'Hydrogen', 'Chlorine (sodium hydroxide is left)'], ['Copper chloride solution', 'Copper', 'Chlorine'],
    ['Copper sulfate solution', 'Copper', 'Oxygen'], ['Sodium sulfate solution', 'Hydrogen', 'Oxygen'], ['Potassium bromide solution', 'Hydrogen', 'Bromine']]);
  F['half-equations'] = TB(['Where', 'Half equation', 'Type'], [
    ['Cathode', '2H⁺ + 2e⁻ → H₂', 'Reduction (gain)'], ['Cathode', 'Cu²⁺ + 2e⁻ → Cu', 'Reduction'], ['Cathode', 'Al³⁺ + 3e⁻ → Al', 'Reduction'],
    ['Anode', '2Cl⁻ → Cl₂ + 2e⁻', 'Oxidation (loss)'], ['Anode', '2Br⁻ → Br₂ + 2e⁻', 'Oxidation'], ['Anode', '4OH⁻ → O₂ + 2H₂O + 4e⁻', 'Oxidation'], ['Anode', '2O²⁻ → O₂ + 4e⁻', 'Oxidation']]);

  /* ================= 4.5 Energy changes ================= */
  const PROF = (x0, exo, title) => {
    const r = 150, p = exo ? 188 : 108, pk = 66;
    return AX(x0, 210, 172, 176, 'Progress', 'Energy') +
      `<path class="sr" d="M${x0 + 8} ${r}H${x0 + 36}C${x0 + 60} ${r} ${x0 + 64} ${pk} ${x0 + 82} ${pk}C${x0 + 100} ${pk} ${x0 + 104} ${p} ${x0 + 128} ${p}H${x0 + 160}"/>` +
      `<path class="k dash" d="M${x0 + 8} ${r}H${x0 + 182}"/><path class="k dash" d="M${x0 + 140} ${p}H${x0 + 182}"/>` +
      A(x0 + 52, r, x0 + 52, pk + 6, 'b', 7) + A(x0 + 180, r, x0 + 180, p, 'g', 7) +
      T(x0 + 85, pk - 12, 'activation energy', 'middle', 'sm tb') +
      T(x0 + 10, r - 8, 'reactants', 'start', 'sm') + T(x0 + 128, exo ? p + 16 : p - 8, 'products', 'middle', 'sm') +
      T(x0 + 95, 20, title, 'middle', 'b');
  };
  F['profiles'] = S(262, 'Reaction profiles for exothermic and endothermic reactions',
    PROF(24, true, 'Exothermic') + PROF(228, false, 'Endothermic') +
    T(210, 256, 'Green arrow: overall energy change (given out ↓, taken in ↑)', 'middle', 'sm'));
  F['catalyst-profile'] = S(220, 'Reaction profile with and without a catalyst',
    AX(40, 190, 340, 160, 'Progress of reaction', 'Energy') +
    `<path class="sr" d="M50 120H110C150 120 160 48 200 48C240 48 250 150 290 150H370"/>` +
    `<path class="sb dash" d="M50 120H110C150 120 160 92 200 92C240 92 250 150 290 150H370"/>` +
    T(250, 52, 'without a catalyst', 'start', 'sm tr') + T(200, 176, 'dashed: with a catalyst (lower activation energy)', 'middle', 'sm tb') +
    T(56, 112, 'reactants', 'start', 'sm') + T(370, 142, 'products', 'end', 'sm'));
  F['exo-endo'] = TB(['', 'Exothermic', 'Endothermic'], [
    ['Energy', 'Transferred to the surroundings', 'Taken in from the surroundings'], ['Temperature of surroundings', 'Rises', 'Falls'],
    ['Bonds (HT)', 'More energy released making bonds than used breaking them', 'More energy used breaking bonds than released making them'],
    ['Energy change (HT)', 'Negative', 'Positive'],
    ['Examples', 'Combustion, neutralisation, most oxidation reactions, respiration', 'Thermal decomposition, citric acid + sodium hydrogencarbonate, photosynthesis'],
    ['Uses', 'Hand warmers, self-heating cans', 'Sports injury cold packs']]);
  F['bond-steps'] = FV('Calculating an energy change from bond energies', [
    ['Energy in: add up the energy needed to\nbreak every bond in the reactants', 'fr'], ['Energy out: add up the energy released\nmaking every bond in the products', 'fg'],
    ['Energy change = energy in − energy out', 'fy'], 'Negative answer: exothermic\nPositive answer: endothermic']);
  F['simple-cell'] = S(214, 'A simple chemical cell',
    `<path class="k" d="M90 80V196H330V80"/><rect class="fb" x="91" y="110" width="238" height="85"/>` +
    `<rect class="fn" x="140" y="54" width="18" height="120"/><rect class="fo" x="262" y="54" width="18" height="120"/>` +
    `<path class="k" d="M149 54V26H190M230 26H271V54"/><circle class="fn" cx="210" cy="26" r="20"/>` + T(210, 31, 'V', 'middle', 'b') +
    L(140, 80, 60, 70, 'zinc', 'end', 'sm') + L(280, 80, 350, 70, 'copper', 'start', 'sm') + L(320, 170, 350, 170, 'electrolyte', 'start', 'sm') +
    T(210, 210, 'The bigger the difference in reactivity, the bigger the voltage', 'middle', 'sm'));
  F['fuel-cell'] = S(230, 'Hydrogen fuel cell',
    `<rect class="fn" x="110" y="70" width="60" height="110"/><rect class="fy" x="170" y="70" width="80" height="110"/><rect class="fn" x="250" y="70" width="60" height="110"/>` +
    `<path class="k" d="M140 70V30H195M225 30H280V70"/><circle class="fy" cx="210" cy="30" r="14"/>` + A(160, 22, 186, 22, 'b', 7) + T(210, 14, 'electrons', 'middle', 'sm') +
    A(40, 110, 108, 110, 'b') + T(40, 100, 'hydrogen in', 'start', 'sm') + A(380, 110, 312, 110, 'r') + T(380, 100, 'oxygen in', 'end', 'sm') +
    A(312, 160, 380, 160, 'g') + T(380, 178, 'water out', 'end', 'sm') +
    T(140, 200, 'negative\nelectrode', 'middle', 'sm') + T(210, 200, 'electrolyte', 'middle', 'sm') + T(280, 200, 'positive\nelectrode', 'middle', 'sm'));

  /* ================= 4.6 Rate and extent of chemical change ================= */
  F['rate-graph'] = S(240, 'Volume of gas against time',
    AX(50, 200, 340, 180, 'Time (s)', 'Volume of gas (cm³)') +
    `<path class="sr" d="${SM([[50, 200], [80, 120], [120, 72], [170, 54], [240, 48], [370, 48]])}"/>` +
    `<path class="sb" d="${SM([[50, 200], [110, 136], [180, 92], [260, 64], [330, 52], [370, 49]])}"/>` +
    `<path class="k dash" d="M106 160L214 52"/><circle class="dn" cx="160" cy="106" r="3"/>` +
    T(126, 64, 'faster', 'end', 'sm tr') + T(230, 104, 'slower', 'start', 'sm tb') + T(214, 46, 'tangent', 'start', 'sm') +
    T(370, 40, 'reaction finished', 'end', 'sm'));
  F['rate-methods'] = S(200, 'Three ways to measure the rate of a reaction',
    `<path class="fn" d="M28 142L48 104V82H62V104L82 142Z"/><path class="k" d="M55 82V60H86"/><rect class="fn" x="86" y="50" width="44" height="20" rx="3"/><path class="k" d="M108 60H136M136 52V68"/>` +
    `<rect class="fn" x="158" y="130" width="104" height="22" rx="4"/>` + T(210, 146, '98.5 g', 'middle', 'sm b') + `<path class="fn" d="M182 128L196 96V78H224V96L238 128Z"/><circle class="fn" cx="210" cy="72" r="8"/>` +
    `<rect class="fn" x="296" y="136" width="108" height="14" rx="2"/><path class="sr" d="M342 140L358 148M358 140L342 148"/><path class="fy" d="M322 134L338 100V82H362V100L378 134Z"/>` +
    `<ellipse class="k" cx="350" cy="46" rx="14" ry="7"/><circle class="dn" cx="350" cy="46" r="3"/>` + A(350, 56, 350, 74, '', 6) +
    T(82, 172, 'Collect the gas in\na gas syringe', 'middle', 'sm') + T(210, 172, 'Mass lost as gas\nescapes', 'middle', 'sm') + T(350, 172, 'Time until the cross\ndisappears', 'middle', 'sm'));
  F['collisions'] = S(196, 'Collisions at low and high concentration',
    `<rect class="k" x="20" y="20" width="170" height="120" rx="8"/><rect class="k" x="230" y="20" width="170" height="120" rx="8"/>` +
    DOTS(5, 34, 176, 34, 126, 3, 'dr', 6) + DOTS(5, 34, 176, 34, 126, 11, 'db', 6) +
    DOTS(13, 244, 386, 34, 126, 5, 'dr', 6) + DOTS(13, 244, 386, 34, 126, 17, 'db', 6) +
    T(105, 162, 'Low concentration:\nfewer collisions per second', 'middle', 'sm') + T(315, 162, 'High concentration:\nmore frequent collisions', 'middle', 'sm'));
  F['rate-factors'] = TB(['Increase …', 'Effect on particles', 'Rate'], [
    ['Concentration (solutions)', 'More particles in the same volume: more frequent collisions', 'Faster'],
    ['Pressure (gases)', 'Particles closer together: more frequent collisions', 'Faster'],
    ['Surface area (solids)', 'More particles exposed: more frequent collisions', 'Faster'],
    ['Temperature', 'Particles move faster: more frequent collisions AND more have enough energy', 'Faster'],
    ['Add a catalyst', 'Different pathway with lower activation energy', 'Faster (catalyst not used up)']]);
  F['copper-sulfate'] = S(150, 'Hydrated and anhydrous copper sulfate',
    B(6, 44, 140, 62, 'Hydrated copper\nsulfate (blue)', 'fb') + B(274, 44, 140, 62, 'Anhydrous copper\nsulfate (white)\n+ water', 'fn') +
    A(152, 62, 268, 62, 'r') + A(268, 90, 152, 90, 'b') + T(210, 40, 'heat: endothermic', 'middle', 'sm tr') + T(210, 114, 'add water: exothermic', 'middle', 'sm tb') +
    T(210, 142, 'The same amount of energy is transferred each way', 'middle', 'sm'));
  F['equilibrium-graph'] = S(236, 'Concentrations reaching equilibrium',
    AX(50, 200, 340, 180, 'Time', 'Concentration') +
    `<path class="sr" d="${SM([[52, 40], [100, 86], [160, 112], [220, 122], [380, 124]])}"/>` +
    `<path class="sb" d="${SM([[52, 198], [100, 150], [160, 126], [220, 116], [380, 114]])}"/>` +
    `<path class="k dash" d="M226 30V198"/>` + T(232, 40, 'equilibrium reached:\nconcentrations stay\nconstant', 'start', 'sm') +
    T(96, 72, 'reactants', 'start', 'sm tr') + T(110, 180, 'products', 'start', 'sm tb'));
  F['le-chatelier'] = TB(['Change', 'Equilibrium shifts …', 'Example: N₂ + 3H₂ ⇌ 2NH₃ (forward exothermic)'], [
    ['Increase a reactant’s concentration', 'Towards the products', 'More NH₃'],
    ['Remove a product', 'Towards the products', 'More NH₃ made'],
    ['Increase temperature', 'In the endothermic direction', 'Less NH₃'],
    ['Decrease temperature', 'In the exothermic direction', 'More NH₃ (but slower)'],
    ['Increase pressure (gases)', 'To the side with fewer molecules', '4 → 2 molecules: more NH₃'],
    ['Add a catalyst', 'No shift: equilibrium reached faster', 'Same yield, sooner']]);

  /* ================= 4.7 Organic chemistry ================= */
  /* displayed formula: cs is a list of carbons, each a string of H directions (u, d, l, r); dbl = index of a C=C bond */
  const DISP = (x, y, cs, dbl = -1, gap = 40) => {
    let out = '';
    cs.forEach((hs, i) => {
      const cx = x + i * gap;
      out += T(cx, y + 5, 'C', 'middle', 'b');
      [...hs].forEach(h => {
        const [dx, dy] = { u: [0, -1], d: [0, 1], l: [-1, 0], r: [1, 0] }[h];
        out += `<path class="k" d="M${cx + dx * 9} ${y + dy * 9}L${cx + dx * 21} ${y + dy * 21}"/>` + T(cx + dx * 29, y + dy * 29 + 5, 'H');
      });
      if (i < cs.length - 1) out += i === dbl
        ? `<path class="k" d="M${cx + 9} ${y - 3}H${cx + gap - 9}M${cx + 9} ${y + 3}H${cx + gap - 9}"/>`
        : `<path class="k" d="M${cx + 9} ${y}H${cx + gap - 9}"/>`;
    });
    return out;
  };
  {
    const rows = [['Refinery gases', 'bottled gas (LPG)'], ['Petrol', 'car fuel'], ['Kerosene', 'aircraft fuel'], ['Diesel oil', 'lorries, trains'], ['Heavy fuel oil', 'ships, power stations'], ['Bitumen', 'roads, roofs']];
    F['fractionating-column'] = S(276, 'Fractional distillation of crude oil',
      `<rect class="fn" x="160" y="20" width="80" height="234" rx="8"/>` +
      `<path class="kt" d="${[59, 97, 135, 173, 211].map(y => `M160 ${y}H240`).join('')}"/>` +
      rows.map(([n, u], i) => { const y = 40 + i * 38; return A(242, y, 270, y) + T(276, y - 2, n, 'start', 'sm b') + T(276, y + 13, u, 'start', 'sm'); }).join('') +
      A(70, 244, 158, 244, 'r') + T(110, 226, 'heated crude\noil vapour', 'middle', 'sm') +
      A(30, 210, 30, 30) + `<text transform="rotate(-90 46 120)" x="46" y="120" text-anchor="middle" class="sm">cooler at the top</text>` +
      T(104, 40, 'small molecules,\nlow boiling points', 'middle', 'sm') + T(104, 160, 'large molecules,\nhigh boiling points', 'middle', 'sm'));
  }
  F['alkanes'] = S(222, 'Displayed formulae of the first four alkanes',
    DISP(60, 50, ['udlr']) + DISP(200, 50, ['udl', 'udr']) + DISP(60, 150, ['udl', 'ud', 'udr']) + DISP(230, 150, ['udl', 'ud', 'ud', 'udr']) +
    T(60, 100, 'Methane, CH₄', 'middle', 'sm') + T(220, 100, 'Ethane, C₂H₆', 'middle', 'sm') + T(100, 200, 'Propane, C₃H₈', 'middle', 'sm') + T(290, 200, 'Butane, C₄H₁₀', 'middle', 'sm'));
  F['alkenes'] = S(124, 'Displayed formulae of ethene and propene',
    DISP(70, 52, ['ud', 'ud'], 0) + DISP(230, 52, ['ud', 'u', 'udr'], 0) +
    T(90, 112, 'Ethene, C₂H₄', 'middle', 'sm') + T(270, 112, 'Propene, C₃H₆', 'middle', 'sm'));
  F['alkane-alkene'] = TB(['', 'Alkanes', 'Alkenes'], [
    ['General formula', 'CₙH₂ₙ₊₂', 'CₙH₂ₙ'], ['Bonds', 'Only single C–C bonds (saturated)', 'One C=C double bond (unsaturated)'],
    ['First four', 'Methane, ethane, propane, butane', 'Ethene, propene, butene, pentene'],
    ['Bromine water', 'Stays orange', 'Turns orange → colourless'], ['Reactivity', 'Fairly unreactive (burn)', 'More reactive: addition reactions'],
    ['Burning', 'Clean flame (complete combustion)', 'Smoky flame (incomplete combustion)']]);
  F['hydrocarbon-trend'] = TB(['As the chain gets longer …', 'Change', 'Why it matters'], [
    ['Boiling point', 'Increases', 'Long chains are thick liquids or solids'], ['Viscosity (thickness)', 'Increases', 'Long chains flow less easily'],
    ['Flammability', 'Decreases', 'Short chains ignite easily, so make better fuels']]);
  F['cracking'] = S(150, 'Cracking decane',
    B(4, 30, 120, 60, 'C₁₀H₂₂\ndecane (long)', 'fn') + A(128, 60, 156, 60) + B(160, 30, 118, 60, 'C₈H₁₈ octane\n(petrol)', 'fb') +
    T(290, 66, '+', 'middle', 'b') + B(302, 30, 114, 60, 'C₂H₄ ethene\n(for polymers)', 'fg') +
    T(210, 120, 'Catalytic cracking: hot vapour over a hot catalyst.\nSteam cracking: vapour mixed with steam at a very high temperature.', 'middle', 'sm'));
  F['alkene-reactions'] = TB(['Alkene reacts with …', 'Conditions', 'Product', 'Example'], [
    ['Hydrogen', 'Nickel catalyst, about 150 °C', 'Alkane', 'Ethene + H₂ → ethane'],
    ['Steam (water)', 'Catalyst, high temperature and pressure', 'Alcohol', 'Ethene + H₂O → ethanol'],
    ['Halogen (e.g. bromine)', 'Room temperature', 'Dihaloalkane', 'Ethene + Br₂ → dibromoethane'],
    ['Oxygen', 'Burning', 'CO₂ + water (smoky flame)', 'Often incomplete combustion']]);
  F['functional-groups'] = TB(['Series', 'Functional group', 'First member', 'Name ends'], [
    ['Alkanes', 'C–C (single bonds only)', 'Methane, CH₄', '-ane'], ['Alkenes', 'C=C', 'Ethene, C₂H₄', '-ene'],
    ['Alcohols', '–OH', 'Methanol, CH₃OH', '-ol'], ['Carboxylic acids', '–COOH', 'Methanoic acid, HCOOH', '-oic acid'], ['Esters', '–COO–', 'Ethyl ethanoate, CH₃COOC₂H₅', '-yl …-oate']]);
  F['alcohol-reactions'] = TB(['Alcohol + …', 'What happens'], [
    ['Sodium', 'Fizzes, giving hydrogen gas (slower than with water)'], ['Air (burning)', 'Burns with a clean flame: CO₂ + water; used as fuels'],
    ['Water', 'Dissolves, giving a neutral solution'], ['Oxidising agent', 'Oxidised to a carboxylic acid (ethanol → ethanoic acid)']]);
  F['ester'] = S(110, 'Making an ester',
    B(4, 20, 110, 52, 'ethanoic\nacid', 'fr') + T(124, 51, '+', 'middle', 'b') + B(134, 20, 80, 52, 'ethanol', 'fb') + T(228, 51, '⇌', 'middle', 'b') +
    B(242, 20, 100, 52, 'ethyl\nethanoate', 'fp') + T(352, 51, '+', 'middle', 'b') + B(362, 20, 54, 52, 'water', 'fn') +
    T(210, 98, 'Heat with an acid catalyst (concentrated sulfuric acid)', 'middle', 'sm'));
  F['addition-polymer'] = S(124, 'Addition polymerisation of ethene',
    T(30, 58, 'n', 'middle', 'b') + DISP(60, 52, ['ud', 'ud'], 0) + A(140, 52, 196, 52) + T(168, 40, 'many monomers', 'middle', 'sm') +
    `<path class="k" d="M232 24H226V80H232M330 24H336V80H330"/>` + `<path class="k" d="M212 52H246M314 52H350"/>` + DISP(260, 52, ['ud', 'ud'], -1, 40) + T(344, 92, 'n', 'start', 'b') +
    T(90, 112, 'ethene (monomer)', 'middle', 'sm') + T(280, 112, 'poly(ethene): repeating unit', 'middle', 'sm'));
  F['condensation-polymer'] = S(176, 'Condensation polymerisation making a polyester',
    T(10, 40, 'HO–', 'start', 'b') + `<rect class="fb" x="44" y="26" width="40" height="20" rx="4"/>` + T(86, 40, '–OH', 'start', 'b') + T(140, 40, '+', 'middle', 'b') +
    T(158, 40, 'HOOC–', 'start', 'b') + `<rect class="fr" x="210" y="26" width="40" height="20" rx="4"/>` + T(252, 40, '–COOH', 'start', 'b') +
    T(64, 66, 'a diol', 'middle', 'sm') + T(230, 66, 'a dicarboxylic acid', 'middle', 'sm') + A(210, 76, 210, 100) +
    `<rect class="fb" x="20" y="110" width="40" height="20" rx="4"/>` + T(80, 125, '–OOC–', 'middle', 'b') + `<rect class="fr" x="102" y="110" width="40" height="20" rx="4"/>` +
    T(162, 125, '–COO–', 'middle', 'b') + `<rect class="fb" x="184" y="110" width="40" height="20" rx="4"/>` + T(244, 125, '–OOC–', 'middle', 'b') + `<rect class="fr" x="266" y="110" width="40" height="20" rx="4"/>` + T(318, 125, '…', 'middle', 'b') +
    T(350, 125, '+ water', 'start', 'b tb') + T(210, 160, 'Each link (an ester link) releases a small molecule: water', 'middle', 'sm'));
  F['polymer-compare'] = TB(['', 'Addition polymerisation', 'Condensation polymerisation (HT)'], [
    ['Monomers', 'Alkenes (have a C=C)', 'Two functional groups each, e.g. a diol and a dicarboxylic acid'],
    ['Number of products', 'One: just the polymer', 'Two: the polymer and a small molecule (usually water)'],
    ['Repeating unit', 'Same atoms as the monomer', 'Fewer atoms than the monomers added together'], ['Example', 'Poly(ethene), poly(propene)', 'Polyesters, polypeptides (proteins)']]);
  F['amino-acid'] = S(130, 'Structure of an amino acid',
    `<text x="210" y="62" text-anchor="middle" class="b" style="font-size:24px">H₂N – CH(R) – COOH</text>` +
    `<path class="sb" d="M106 74H160"/><path class="sr" d="M262 74H322"/>` + T(133, 94, 'amine group', 'middle', 'sm tb') + T(292, 94, 'carboxylic acid group', 'middle', 'sm tr') +
    T(210, 120, 'R is different in each amino acid (in glycine, R = H)', 'middle', 'sm'));
  F['natural-polymers'] = TB(['Polymer', 'Monomer', 'Job'], [
    ['Protein', 'Amino acids', 'Enzymes, muscle, hair'], ['Starch', 'Glucose', 'Energy store in plants'],
    ['Cellulose', 'Glucose', 'Plant cell walls'], ['DNA', 'Nucleotides (four kinds)', 'Genetic instructions; two chains in a double helix']]);

  /* ================= 4.8 Chemical analysis ================= */
  F['chromatogram'] = S(276, 'A paper chromatogram and how to work out Rf',
    `<rect class="fn" x="40" y="20" width="130" height="234" rx="3"/><rect class="fb" x="30" y="232" width="150" height="26"/>` +
    `<path class="k" d="M40 214H170"/><path class="k dash" d="M40 54H170"/>` +
    [[70, 214], [105, 214], [140, 214]].map(([x, y]) => `<circle class="dn" cx="${x}" cy="${y}" r="2.5"/>`).join('') +
    `<circle class="dr" cx="70" cy="110" r="7"/><circle class="dy" cx="70" cy="170" r="7"/><circle class="dr" cx="105" cy="110" r="7"/><circle class="dg" cx="140" cy="86" r="7"/>` +
    T(70, 236, 'A', 'middle', 'sm b') + T(105, 236, 'B', 'middle', 'sm b') + T(140, 236, 'C', 'middle', 'sm b') +
    A(190, 214, 190, 112, 'r', 7) + A(214, 214, 214, 56, 'b', 7) + T(186, 160, 'a', 'end', 'sm tr') + T(220, 140, 'b', 'start', 'sm tb') +
    T(240, 58, 'solvent front', 'start', 'sm') + T(240, 112, 'spot', 'start', 'sm') + T(240, 218, 'pencil start line', 'start', 'sm') + T(240, 250, 'solvent', 'start', 'sm') +
    T(240, 154, 'Rf = a ÷ b', 'start', 'b') + T(240, 176, 'B and A share a red dye;\nA is a mixture of two', 'start', 'sm'));
  F['gas-tests'] = TB(['Gas', 'Test', 'Positive result'], [
    ['Hydrogen', 'Lit splint at the mouth of the tube', 'Squeaky pop'], ['Oxygen', 'Glowing splint', 'Relights'],
    ['Carbon dioxide', 'Bubble through limewater', 'Limewater turns milky (cloudy)'], ['Chlorine', 'Damp litmus paper', 'Bleached white']]);
  {
    const fl = [['Lithium', '#e0245e', 'crimson'], ['Sodium', '#ffc400', 'yellow'], ['Potassium', '#c39be6', 'lilac'], ['Calcium', '#ff5a1f', 'orange-red'], ['Copper', '#22b573', 'green']];
    F['flame-colours'] = S(150, 'Flame test colours',
      fl.map(([n, c, t], i) => { const x = 44 + i * 83; return `<path d="M${x} 24C${x + 22} 52 ${x + 26} 72 ${x + 16} 88C${x + 8} 100 ${x - 8} 100 ${x - 16} 88C${x - 26} 72 ${x - 18} 52 ${x} 24Z" style="fill:${c};opacity:.85"/>` + T(x, 120, n, 'middle', 'sm b') + T(x, 138, t, 'middle', 'sm'); }).join(''));
  }
  F['hydroxide-ppt'] = TB(['Metal ion', 'Add sodium hydroxide', 'In excess NaOH'], [
    ['Aluminium, Al³⁺', 'White precipitate', 'Dissolves'], ['Calcium, Ca²⁺', 'White precipitate', 'Stays'], ['Magnesium, Mg²⁺', 'White precipitate', 'Stays'],
    ['Copper(II), Cu²⁺', 'Blue precipitate', 'Stays'], ['Iron(II), Fe²⁺', 'Green precipitate', 'Stays'], ['Iron(III), Fe³⁺', 'Brown precipitate', 'Stays']]);
  F['anion-tests'] = TB(['Ion', 'Test', 'Positive result'], [
    ['Carbonate, CO₃²⁻', 'Add dilute acid; bubble gas through limewater', 'Fizzes; limewater turns milky'],
    ['Chloride, Cl⁻', 'Add dilute nitric acid, then silver nitrate', 'White precipitate'], ['Bromide, Br⁻', 'Add dilute nitric acid, then silver nitrate', 'Cream precipitate'],
    ['Iodide, I⁻', 'Add dilute nitric acid, then silver nitrate', 'Yellow precipitate'], ['Sulfate, SO₄²⁻', 'Add dilute hydrochloric acid, then barium chloride', 'White precipitate']]);
  {
    const spec = (y, lines, lab) => `<rect x="110" y="${y}" width="290" height="26" rx="3" style="fill:#0d0e14"/>` + lines.map(([x, c]) => `<rect x="${110 + x}" y="${y}" width="3" height="26" style="fill:${c}"/>`).join('') + T(100, y + 18, lab, 'end', 'sm b');
    F['flame-emission'] = S(150, 'Flame emission spectra',
      spec(14, [[52, '#5096ff'], [150, '#ffc400'], [232, '#e0245e']], 'Sample') + spec(54, [[150, '#ffc400']], 'Sodium') + spec(94, [[52, '#5096ff'], [232, '#e0245e']], 'Lithium') +
      T(255, 140, 'The sample’s lines match both: it contains Na⁺ and Li⁺ ions', 'middle', 'sm'));
  }

  /* ================= 4.9 Chemistry of the atmosphere ================= */
  {
    const arc = (a0, a1, c) => { const p = a => [r1(130 + 90 * Math.cos(a)), r1(110 + 90 * Math.sin(a))]; const [x0, y0] = p(a0), [x1, y1] = p(a1); return `<path class="${c}" d="M130 110L${x0} ${y0}A90 90 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1} ${y1}Z"/>`; };
    const t = f => -Math.PI / 2 + f * 2 * Math.PI;
    F['atmosphere-pie'] = S(220, 'Gases in today’s atmosphere',
      arc(t(0), t(0.78), 'fb') + arc(t(0.78), t(0.99), 'fg') + arc(t(0.99), t(1), 'fy') +
      `<rect class="fb" x="250" y="60" width="16" height="16" rx="3"/>` + T(274, 73, 'Nitrogen: about 78%', 'start', 'sm') +
      `<rect class="fg" x="250" y="96" width="16" height="16" rx="3"/>` + T(274, 109, 'Oxygen: about 21%', 'start', 'sm') +
      `<rect class="fy" x="250" y="132" width="16" height="16" rx="3"/>` + T(274, 145, 'Others: about 1%', 'start', 'sm') +
      T(274, 162, '(argon 0.9%, CO₂ 0.04%,\nwater vapour)', 'start', 'sm'));
  }
  F['atmo-history'] = FV('How the atmosphere changed', [
    ['First billion years: volcanoes release CO₂, water vapour\nand nitrogen (and some methane and ammonia)', 'fo'],
    ['Water vapour condenses to form the oceans;\nCO₂ dissolves and forms carbonate sediments', 'fb'],
    ['About 2.7 billion years ago: algae photosynthesise,\nusing CO₂ and releasing oxygen', 'fg'],
    ['CO₂ is locked up in sedimentary rocks (limestone)\nand fossil fuels (coal, oil, gas)', 'fn'],
    ['Last 200 million years: about 80% nitrogen,\n20% oxygen, small amounts of other gases', 'fy']], { w: 404 });
  F['greenhouse'] = S(230, 'The greenhouse effect',
    `<circle class="fy" cx="40" cy="36" r="24"/>` + `<rect x="0" y="80" width="420" height="50" style="fill:rgba(80,150,255,.12)"/>` + T(410, 100, 'atmosphere with', 'end', 'sm') + T(410, 116, 'greenhouse gases', 'end', 'sm') +
    `<path class="fg" d="M0 200Q210 170 420 200V230H0Z"/>` + T(210, 220, 'Earth’s surface', 'middle', 'sm b') +
    A(64, 50, 150, 184, 'y') + T(100, 30, 'short-wavelength radiation\nfrom the Sun passes through', 'start', 'sm') +
    A(170, 184, 200, 64, 'r') + A(200, 184, 250, 108, 'r') + A(250, 108, 300, 184, 'r') +
    T(208, 66, 'some infrared escapes', 'start', 'sm') + T(300, 150, 'infrared absorbed and\nre-emitted: warming', 'start', 'sm'));
  F['greenhouse-sources'] = TB(['Greenhouse gas', 'Human activities that add it'], [
    ['Carbon dioxide', 'Burning fossil fuels; deforestation (fewer trees to absorb CO₂; burning)'],
    ['Methane', 'Cattle farming; rice fields; landfill (decaying rubbish)'], ['Water vapour', 'Mostly natural; rises as the air warms']]);
  F['pollutants'] = TB(['Pollutant', 'Where it comes from', 'Problem'], [
    ['Carbon monoxide', 'Incomplete combustion', 'Toxic: stops blood carrying oxygen; colourless, no smell'],
    ['Soot (carbon particles)', 'Incomplete combustion', 'Global dimming; lung problems'],
    ['Sulfur dioxide', 'Sulfur impurities in fuels', 'Acid rain; breathing problems'],
    ['Oxides of nitrogen', 'Nitrogen and oxygen from air react at high temperatures in engines', 'Acid rain; breathing problems']]);
  F['footprint'] = TB(['Way to reduce emissions', 'Problem'], [
    ['Renewable energy (wind, solar)', 'Cost; not always available'], ['Energy conservation (insulation)', 'People must change habits'],
    ['Carbon capture and storage', 'Expensive; still being developed'], ['Carbon taxes and licences', 'Unpopular; hard to agree internationally'],
    ['Carbon offsetting (e.g. tree planting)', 'Slow; trees take years to grow']]);

  /* ================= 4.10 Using resources ================= */
  F['potable-water'] = FV('Making potable water in the UK', [
    ['Choose a source of fresh water\n(lakes, rivers, reservoirs, groundwater)', 'fb'], ['Pass it through filter beds\nto remove solids', 'fy'],
    ['Sterilise it to kill microbes:\nchlorine, ozone or ultraviolet light', 'fg']]);
  F['sewage'] = S(318, 'Treating sewage',
    B(90, 6, 240, 44, 'Screening and grit removal') + A(210, 52, 210, 74) + B(90, 76, 240, 44, 'Sedimentation') +
    A(160, 122, 100, 150) + A(260, 122, 320, 150) +
    B(10, 152, 180, 44, 'Sludge (solids)', 'fo') + B(230, 152, 180, 44, 'Effluent (liquid)', 'fb') +
    A(100, 198, 100, 222) + A(320, 198, 320, 222) +
    B(10, 224, 180, 76, 'Anaerobic digestion\n→ biogas fuel and\nfertiliser', 'fo', 'sm') + B(230, 224, 180, 76, 'Aerobic biological\ntreatment → safe to\nrelease into rivers', 'fb', 'sm'));
  F['water-sources'] = TB(['Source', 'How it is treated', 'Cost and energy'], [
    ['Fresh (rain, rivers, groundwater)', 'Filter, then sterilise', 'Lowest'], ['Waste water (sewage)', 'Sewage treatment, then more steps', 'Higher: more stages'],
    ['Salty or sea water', 'Desalination: distillation or reverse osmosis (membranes)', 'Highest: lots of energy']]);
  F['phyto-bio'] = TB(['', 'Phytomining', 'Bioleaching'], [
    ['Uses', 'Plants', 'Bacteria'], ['How', 'Plants absorb metal compounds; harvested and burned; the ash contains the metal compounds', 'Bacteria produce leachate solutions containing metal compounds'],
    ['Then', 'Copper got by displacement with scrap iron, or by electrolysis', 'Copper got by displacement with scrap iron, or by electrolysis'],
    ['Good', 'Uses low-grade ores; less mining and waste rock', 'Uses low-grade ores; less mining'], ['Bad', 'Slow', 'Slow; leachate can be toxic']]);
  F['lca'] = FV('Stages of a life cycle assessment', [
    ['1. Getting and processing the raw materials', 'fo'], ['2. Making the product and its packaging', 'fy'], ['3. Using the product', 'fb'], ['4. Disposal at the end of its life', 'fn']],
    { loop: 'transport\nat every\nstage', w: 300, x: 10 });
  F['lca-bags'] = TB(['Stage', 'Plastic (polythene) bag', 'Paper bag'], [
    ['Raw materials', 'Crude oil (finite)', 'Trees (renewable)'], ['Making it', 'Less energy and water', 'More energy and water'],
    ['Using it', 'Strong; can be reused many times', 'Weaker; usually used once'], ['Disposal', 'Not biodegradable; litter harms wildlife; can be recycled', 'Biodegradable; can be recycled']]);
  {
    const tube = (x, lab) => `<path class="k" d="M${x} 30V160A20 20 0 0 0 ${x + 40} 160V30"/>` + T(x + 20, 210, lab, 'middle', 'sm');
    const nail = x => `<path class="k" style="stroke-width:3" d="M${x + 20} 70V160"/><path class="k" d="M${x + 12} 70H${x + 28}"/>`;
    F['rusting'] = S(250, 'Which conditions make iron rust?',
      `<rect class="fb" x="51" y="110" width="38" height="68"/>` + tube(50, 'Air and water:\nRUSTS') + nail(50) + `<circle class="do" cx="66" cy="130" r="4"/><circle class="do" cx="74" cy="150" r="4"/><circle class="do" cx="70" cy="96" r="3"/>` +
      `<rect class="fb" x="191" y="94" width="38" height="84"/><rect class="fy" x="191" y="86" width="38" height="8"/>` + tube(190, 'Boiled water + oil\n(no air): no rust') + nail(190) +
      `<rect class="fn" x="331" y="146" width="38" height="32"/>` + tube(330, 'Dry air (drying agent,\nno water): no rust') + nail(330) +
      T(210, 246, 'Rusting needs both oxygen (air) and water.', 'middle', 'sm b'));
  }
  F['corrosion-prevent'] = TB(['Method', 'How it works', 'Example'], [
    ['Barrier: paint, grease, plastic', 'Keeps out air and water', 'Car bodies, bike chains'], ['Electroplating', 'A thin layer of another metal is a barrier', 'Tin cans'],
    ['Sacrificial protection', 'A more reactive metal corrodes instead of the iron', 'Magnesium blocks on ships'], ['Galvanising', 'Zinc coating: barrier AND sacrificial, even if scratched', 'Steel buckets, fences']]);
  F['alloys-table'] = TB(['Alloy', 'Made of', 'Properties and uses'], [
    ['Bronze', 'Copper + tin', 'Hard, resists corrosion: statues, medals'], ['Brass', 'Copper + zinc', 'Hard, gold-coloured: instruments, door handles'],
    ['Gold alloys', 'Gold + silver, copper, zinc', 'Harder than pure gold: jewellery; 24 carat = 100% gold, 18 carat = 75%'],
    ['High carbon steel', 'Iron + more carbon', 'Strong but brittle: tools'], ['Low carbon steel', 'Iron + less carbon', 'Softer, easily shaped: car bodies'],
    ['Stainless steel', 'Iron + chromium + nickel', 'Hard, resists corrosion: cutlery'], ['Aluminium alloys', 'Aluminium + other metals', 'Low density, strong: aircraft']]);
  {
    const chains = (x0, links) => [0, 1, 2, 3].map(i => `<path class="sb" d="M${x0} ${40 + i * 26}q15 -10 30 0t30 0t30 0t30 0t30 0"/>`).join('') +
      (links ? `<path class="sr" d="M${x0 + 30} 42V64M${x0 + 90} 68V90M${x0 + 60} 94V116M${x0 + 120} 42V64M${x0 + 30} 94V116M${x0 + 120} 94V116"/>` : '');
    F['thermo-polymers'] = S(184, 'Thermosoftening and thermosetting polymers',
      chains(30, false) + chains(250, true) +
      T(105, 152, 'Thermosoftening: no cross-links;\nweak forces; melts when heated', 'middle', 'sm') + T(325, 152, 'Thermosetting: cross-links (red)\nhold chains; doesn’t melt', 'middle', 'sm'));
  }
  F['materials'] = TB(['Material', 'How it is made', 'Properties'], [
    ['Soda-lime glass', 'Heat sand, sodium carbonate and limestone', 'Transparent; most everyday glass'], ['Borosilicate glass', 'Sand and boron trioxide', 'Melts at a higher temperature: ovenware'],
    ['Clay ceramics', 'Shape wet clay, then heat in a furnace', 'Hard, brittle: pottery, bricks'],
    ['Composites', 'Reinforcement (fibres) in a matrix (binder)', 'Stronger or lighter, e.g. fibreglass, carbon fibre, concrete'],
    ['LD and HD poly(ethene)', 'Ethene with different catalysts and conditions', 'LD: flexible bags; HD: stiffer bottles']]);
  F['haber'] = FV('The Haber process', [
    ['Nitrogen (from the air) + hydrogen\n(from natural gas)', 'fb'], ['Compressed to about 200 atmospheres', 'fn'],
    ['Reactor: about 450 °C, iron catalyst\nN₂ + 3H₂ ⇌ 2NH₃', 'fo'], ['Cooled: ammonia liquefies and is removed', 'fg']],
    { loop: 'unreacted\ngases\nrecycled', w: 300, x: 10 });
  F['haber-conditions'] = TB(['Condition', 'Effect on yield', 'Effect on rate', 'So …'], [
    ['Temperature: 450 °C', 'Lower would give more NH₃ (forward is exothermic)', 'Lower would be too slow', 'A compromise'],
    ['Pressure: 200 atm', 'Higher gives more NH₃ (4 → 2 molecules)', 'Higher is faster', 'Higher would cost too much and be dangerous'],
    ['Iron catalyst', 'No effect', 'Faster', 'Equilibrium reached sooner']]);
  F['npk'] = TB(['Element', 'Needed for', 'Comes from'], [
    ['Nitrogen, N', 'Growth (proteins)', 'Ammonia (Haber process) → ammonium salts and nitrates, e.g. ammonium nitrate'],
    ['Phosphorus, P', 'Roots', 'Phosphate rock (mined), treated with nitric, sulfuric or phosphoric acid'],
    ['Potassium, K', 'Flowers and fruit', 'Potassium chloride and potassium sulfate (mined)']]);

  /* ================= Practicals and exam skills ================= */
  F['calorimeter'] = S(240, 'Measuring a temperature change',
    `<path class="k" d="M110 70V200H290V70"/><path class="fn" d="M140 80L150 190H250L260 80Z"/><path class="fb" d="M146 130L150 188H250L254 130Z"/>` +
    `<rect class="fn" x="132" y="68" width="136" height="12" rx="3"/><path class="k" d="M200 20V170"/><circle class="dr" cx="200" cy="172" r="5"/>` +
    L(200, 40, 250, 30, 'thermometer', 'start', 'sm') + L(262, 74, 310, 60, 'lid', 'start', 'sm') + L(256, 100, 310, 100, 'polystyrene cup', 'start', 'sm') +
    L(240, 160, 310, 150, 'reacting solutions', 'start', 'sm') + L(290, 186, 310, 182, 'outer beaker', 'start', 'sm') +
    T(200, 232, 'Record the starting and highest (or lowest) temperature', 'middle', 'sm'));
  F['common-ions'] = TB(['Positive ions', 'Negative ions'], [
    ['Hydrogen H⁺', 'Hydroxide OH⁻'], ['Sodium Na⁺, potassium K⁺', 'Chloride Cl⁻, bromide Br⁻, iodide I⁻'], ['Magnesium Mg²⁺, calcium Ca²⁺', 'Oxide O²⁻'],
    ['Copper(II) Cu²⁺, zinc Zn²⁺', 'Sulfate SO₄²⁻'], ['Iron(II) Fe²⁺, iron(III) Fe³⁺', 'Nitrate NO₃⁻'], ['Aluminium Al³⁺', 'Carbonate CO₃²⁻'], ['Ammonium NH₄⁺', '']]);
})();
