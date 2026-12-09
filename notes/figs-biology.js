/* The Orchard: diagrams and summary tables for the Biology notes (AQA GCSE Biology 8461).
   Each entry in window.NOTE_FIGS is an SVG drawing or an HTML table. A subtopic shows one with
   figs: [[where, key, caption]] in notes/biology.js (see figHTML() in app.js).
   Drawings use currentColor and the colour classes in app.css (.nfig …), so they suit every theme.
   The canvas is 420 units wide, so the 14px labels stay readable on a phone.
   Label the diagram (labels.js) tests the labels drawn with L(), and any text given the class "lq". */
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
      out += `<path class="k dash" d="M${x + w} ${by + bh / 2}H${x + w + 22}V${ty + th / 2}H${x + w + 10}"/>` + A(x + w + 12, ty + th / 2, x + w + 1, ty + th / 2) + T(x + w + 30, (ty + by + bh) / 2, o.loop, 'middle', 'sm');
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
  /* small pieces */
  const MITO = (x, y, rot = 0, s = 1) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><ellipse class="fo" rx="22" ry="10"/><path class="kt" d="M-15 2q3.5-8 7 0t7 0t7 0t7 0"/></g>`;
  const CHLORO = (x, y, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot})"><ellipse class="fg" rx="13" ry="7"/><path class="kt" d="M-7 -2h14M-8 2h16"/></g>`;
  const XCH = (x, y, c = 'sp', s = 9) => `<path class="${c}" d="M${x - s * 0.6} ${y - s}L${x + s * 0.6} ${y + s}M${x + s * 0.6} ${y - s}L${x - s * 0.6} ${y + s}"/>`;
  const CH = (x, y, c = 'sp', s = 9) => `<path class="${c}" d="M${x} ${y - s}L${x} ${y + s}"/>`;
  const Y = (x, y, rot = 0, c = 'sp') => `<path class="${c}" transform="translate(${x} ${y}) rotate(${rot})" d="M0 14V0M0 0L-8 -10M0 0L8 -10"/>`;

  /* ============ 4.1 Cell biology ============ */
  F['animal-cell'] = S(232, 'Labelled animal cell',
    `<path class="fn" d="M20 115C20 40 110 20 180 28C260 36 290 80 285 125C280 185 210 210 130 205C55 200 20 175 20 115Z"/>` +
    `<circle class="fp" cx="110" cy="110" r="34"/><circle class="fp" cx="116" cy="104" r="9"/>` +
    MITO(208, 78, -20) + MITO(196, 166, 15) + MITO(60, 70, 40, 0.8) +
    [[160, 60], [175, 125], [240, 118], [226, 148], [70, 150], [150, 176], [250, 96], [96, 164], [58, 112], [140, 44]].map(([x, y]) => `<circle class="dn" cx="${x}" cy="${y}" r="2.8"/>`).join('') +
    L(126, 88, 300, 26, 'Nucleus') + L(222, 74, 300, 70, 'Mitochondrion') + L(285, 125, 300, 116, 'Cell membrane') +
    L(214, 128, 300, 160, 'Cytoplasm') + L(150, 176, 300, 204, 'Ribosomes'));

  F['plant-cell'] = S(272, 'Labelled plant cell',
    `<rect class="fg" x="20" y="16" width="250" height="214" rx="14"/><rect class="fn" x="29" y="25" width="232" height="196" rx="9"/>` +
    `<rect class="fb" x="72" y="58" width="146" height="128" rx="40"/>` +
    `<circle class="fp" cx="236" cy="198" r="16"/>` +
    CHLORO(50, 48, -10) + CHLORO(48, 106, 80) + CHLORO(50, 165, 70) + CHLORO(120, 40) + CHLORO(196, 40, 10) + CHLORO(240, 62, 60) + CHLORO(242, 124, 85) + CHLORO(150, 206, -5) +
    MITO(96, 204, 0, 0.7) + MITO(248, 160, 80, 0.6) +
    L(270, 34, 292, 26, 'Cell wall') + L(261, 90, 292, 66, 'Cell membrane') + L(242, 124, 292, 108, 'Chloroplast') +
    L(190, 150, 292, 150, 'Permanent\nvacuole') + L(244, 206, 292, 200, 'Nucleus') + L(96, 210, 96, 252, 'Mitochondrion', 'middle'));

  F['bacterium'] = S(200, 'Labelled bacterial cell',
    `<rect class="fy" x="36" y="56" width="256" height="100" rx="50"/><rect class="fn" x="44" y="64" width="240" height="84" rx="42"/>` +
    `<path class="sp" d="M118 104c10-24 40-26 52-6s36 18 50 0s26 24 2 32s-42-12-58-2s-42 8-46-24z"/>` +
    `<circle class="sp" cx="92" cy="124" r="9"/><circle class="sp" cx="244" cy="86" r="7"/>` +
    [[78, 92], [150, 132], [204, 136], [258, 118], [130, 80], [186, 82], [232, 130]].map(([x, y]) => `<circle class="dn" cx="${x}" cy="${y}" r="2.6"/>`).join('') +
    `<path class="k" d="M292 106q14-14 28 0t28 0t28 0t28 0"/>` +
    L(120, 58, 96, 24, 'Cell wall') + L(205, 64, 232, 24, 'Cell membrane') + L(360, 104, 372, 140, 'Flagellum', 'middle') +
    L(92, 133, 70, 180, 'Plasmid', 'middle') + L(165, 110, 168, 180, 'Loop of DNA', 'middle') + L(258, 118, 270, 180, 'Ribosome', 'middle'));

  F['sperm'] = S(140, 'Labelled sperm cell',
    `<ellipse class="fb" cx="74" cy="72" rx="42" ry="27"/><path class="fy" d="M58 47A42 27 0 0 0 58 97A30 26 0 0 1 58 47Z"/>` +
    `<circle class="fp" cx="84" cy="72" r="14"/>` +
    `<rect class="fo" x="114" y="62" width="62" height="20" rx="9"/><path class="kt" d="M120 72q4-7 8 0t8 0t8 0t8 0t8 0t8 0"/>` +
    `<path class="k" d="M176 72q16-16 32 0t32 0t32 0t32 0t32 0t32 0"/>` +
    L(46, 66, 50, 122, 'Acrosome (enzymes)', 'middle') + L(86, 72, 140, 22, 'Nucleus (23 chromosomes)', 'start') +
    L(150, 80, 150, 122, 'Mitochondria', 'middle') + L(300, 80, 320, 122, 'Tail', 'middle'));

  F['neurone'] = S(150, 'Labelled nerve cell',
    `<path class="k" d="M44 70L18 48M44 70L14 78M48 92L28 120M60 52L56 22M76 56L96 30M40 56L20 30"/>` +
    `<circle class="fp" cx="60" cy="76" r="24"/><circle class="dp" cx="60" cy="76" r="7"/>` +
    `<path class="k" d="M84 76H360"/>` +
    [100, 150, 200, 250, 300].map(x => `<rect class="fy" x="${x}" y="68" width="38" height="16" rx="7"/>`).join('') +
    `<path class="k" d="M360 76L392 56M360 76L398 76M360 76L392 96"/>` +
    `<circle class="dn" cx="392" cy="56" r="3"/><circle class="dn" cx="398" cy="76" r="3"/><circle class="dn" cx="392" cy="96" r="3"/>` +
    A(190, 40, 300, 40, 'b') + T(245, 30, 'impulse', 'middle', 'sm') +
    L(28, 44, 20, 140, 'Dendrites', 'start') + L(70, 56, 104, 20, 'Cell body', 'start') + L(220, 84, 220, 130, 'Myelin sheath', 'middle') +
    L(346, 76, 350, 34, 'Axon', 'middle') + L(392, 98, 392, 130, 'Nerve endings', 'end'));

  F['root-hair'] = S(190, 'Labelled root hair cell',
    `<path class="fn" d="M20 56H160V74H372A14 14 0 0 1 372 102H160V124H20Z"/>` +
    `<circle class="fp" cx="52" cy="90" r="13"/><rect class="fb" x="78" y="68" width="68" height="44" rx="14"/>` +
    MITO(220, 88, 0, 0.45) + MITO(300, 88, 0, 0.45) +
    A(262, 160, 262, 110, 'b') + A(330, 160, 330, 110, 'g') +
    T(262, 178, 'water (osmosis)', 'end', 'sm') + T(330, 178, 'mineral ions', 'start', 'sm') + T(330, 192, '(active transport)', 'start', 'sm') +
    L(200, 76, 196, 34, 'Long hair: big surface area', 'middle') + L(52, 90, 40, 158, 'Nucleus', 'middle') + L(112, 104, 120, 158, 'Vacuole', 'middle') +
    L(300, 84, 408, 34, 'Mitochondria', 'end'), 420);

  F['xylem-phloem'] = S(268, 'Xylem and phloem',
    `<path class="k" d="M60 34V234M120 34V234"/>` + [44, 70, 96, 122, 148, 174, 200, 222].map(y => `<path class="sy" d="M62 ${y}L118 ${y + 8}"/>`).join('') +
    A(90, 214, 90, 52, 'b') + T(90, 22, 'Xylem', 'middle', 'b') +
    `<path class="k" d="M250 34V234M300 34V234"/><path class="k dash" d="M250 96H300M250 170H300"/>` +
    `<rect class="fp" x="302" y="108" width="20" height="52" rx="9"/><rect class="fp" x="302" y="182" width="20" height="44" rx="9"/>` +
    A(275, 88, 275, 44, 'o') + A(275, 178, 275, 224, 'o') + T(275, 22, 'Phloem', 'middle', 'b') +
    L(118, 60, 140, 60, 'Lignin rings', 'start', 'sm') + T(144, 100, 'Dead cells,\nno end walls:\na hollow tube', 'start', 'sm') + T(144, 176, 'Water and\nmineral ions,\nupwards only', 'start', 'sm') +
    L(300, 96, 336, 80, 'Sieve plate', 'start', 'sm') + L(322, 134, 336, 134, 'Companion\ncell', 'start', 'sm') + T(340, 196, 'Dissolved\nsugars, up\nand down', 'start', 'sm'));

  F['magnification'] = S(190, 'Magnification formula triangle',
    `<path class="fn" d="M40 170L180 170L110 36Z"/><path class="k" d="M68 116H152M110 116V170"/>` +
    T(110, 100, 'I', 'middle', 'b') + T(86, 152, 'A', 'middle', 'b') + T(134, 152, 'M', 'middle', 'b') +
    T(214, 46, 'I = image size', 'start') + T(214, 70, 'A = actual (real) size', 'start') + T(214, 94, 'M = magnification', 'start') +
    T(214, 128, 'M = I ÷ A', 'start', 'b') + T(214, 150, 'A = I ÷ M', 'start', 'b') + T(214, 172, 'I = A × M', 'start', 'b'));

  F['units'] = S(96, 'Converting units of length',
    FH([['m'], ['mm'], ['µm'], ['nm']], 30, 40, 46) + [0, 1, 2].map(i => T(r1(5 + (i + 1) * 81.5 + i * 46 - 23), 22, '× 1000', 'middle', 'sm')).join('') +
    T(210, 90, 'Going to a smaller unit: × 1000.  Going to a bigger unit: ÷ 1000.', 'middle', 'sm'));

  F['mitosis'] = S(170, 'Stages of the cell cycle',
    `<circle class="fn" cx="52" cy="70" r="38"/><circle class="fp" cx="52" cy="70" r="22"/>` + CH(44, 66, 'sp', 8) + CH(54, 72, 'so', 8) + CH(60, 64, 'sp', 5) + CH(48, 78, 'so', 5) +
    A(94, 70, 112, 70) +
    `<circle class="fn" cx="160" cy="70" r="42"/><circle class="fp" cx="160" cy="70" r="25"/>` + XCH(150, 64, 'sp', 8) + XCH(166, 74, 'so', 8) + XCH(170, 60, 'sp', 5) + XCH(152, 80, 'so', 5) +
    A(206, 70, 222, 70) +
    `<ellipse class="fn" cx="270" cy="70" rx="46" ry="36"/>` + [-1, 1].map(sg => CH(270 + sg * 24, 62, 'sp', 8) + CH(270 + sg * 30, 76, 'so', 8) + CH(270 + sg * 18, 80, 'sp', 5) + CH(270 + sg * 34, 58, 'so', 5)).join('') +
    A(258, 70, 240, 70, 'p', 7) + A(282, 70, 300, 70, 'p', 7) +
    A(320, 70, 336, 70) +
    [44, 98].map(y => `<circle class="fn" cx="374" cy="${y}" r="26"/><circle class="fp" cx="374" cy="${y}" r="14"/>` + CH(368, y, 'sp', 6) + CH(376, y + 2, 'so', 6) + CH(381, y - 3, 'sp', 4)).join('') +
    T(52, 142, 'Stage 1: cell\ngrows', 'middle', 'sm') + T(160, 142, 'DNA copied', 'middle', 'sm') + T(270, 142, 'Stage 2: mitosis,\ncopies pulled apart', 'middle', 'sm') + T(380, 150, 'Stage 3:\ncytokinesis', 'middle', 'sm'));

  F['diffusion'] = S(196, 'Diffusion from high to low concentration',
    `<rect class="fn" x="20" y="34" width="380" height="110" rx="12"/><path class="k dash" d="M210 40V138"/>` +
    DOTS(34, 32, 200, 44, 134, 7, 'db') + DOTS(7, 222, 390, 44, 134, 19, 'db') +
    T(115, 24, 'Higher concentration') + T(305, 24, 'Lower concentration') +
    A(110, 166, 310, 166, 'b') + T(210, 190, 'Net movement of particles, down the concentration gradient', 'middle', 'sm'));

  F['osmosis'] = S(232, 'Osmosis across a partially permeable membrane',
    `<rect class="fn" x="20" y="34" width="380" height="112" rx="12"/><path class="k dash" d="M210 38V142"/>` +
    DOTS(30, 32, 198, 44, 136, 3, 'db', 3) + DOTS(3, 40, 190, 50, 130, 101, 'dy', 7.5) +
    DOTS(14, 222, 390, 44, 136, 17, 'db', 3) + DOTS(9, 228, 388, 48, 132, 23, 'dy', 7.5) +
    T(115, 24, 'Dilute solution') + T(305, 24, 'Concentrated solution') +
    A(120, 168, 300, 168, 'b') + T(210, 190, 'Net movement of water', 'middle', 'sm') +
    `<circle class="db" cx="96" cy="216" r="3"/>` + T(104, 220, 'water', 'start', 'sm') + `<circle class="dy" cx="170" cy="216" r="7"/>` + T(182, 220, 'solute (too big to cross)', 'start', 'sm') +
    '');

  F['osmosis-graph'] = S(250, 'Percentage change in mass against concentration',
    `<path class="k" d="M60 210V24"/>` + A(60, 26, 60, 18, '', 8) + `<path class="k" d="M60 114H396"/>` + A(390, 114, 400, 114, '', 8) +
    `<path class="sb" d="${SM([[70, 46], [140, 76], [230, 114], [310, 152], [390, 176]])}"/>` +
    `<circle class="dr" cx="230" cy="114" r="5"/>` + L(230, 114, 250, 70, 'No change in mass: solution\nmatches the cell contents', 'start', 'sm') +
    T(70, 34, 'gains mass', 'start', 'sm') + T(70, 200, 'loses mass', 'start', 'sm') + T(50, 118, '0', 'end') +
    T(228, 240, 'Concentration of sugar solution (mol/dm³)') + `<text transform="rotate(-90 38 114)" x="38" y="114" text-anchor="middle">% change in mass</text>`);

  F['active-transport'] = S(214, 'Active transport through a carrier protein',
    `<rect class="fy" x="20" y="92" width="380" height="26" rx="6"/><rect class="fp" x="190" y="80" width="40" height="50" rx="12"/>` +
    DOTS(5, 30, 390, 34, 82, 5, 'dg', 4) + DOTS(22, 30, 390, 130, 176, 31, 'dg', 4) +
    A(210, 46, 210, 168, 'p') + MITO(320, 160, 0, 0.8) + A(298, 156, 236, 120, 'o') +
    T(24, 26, 'Outside (e.g. soil water): low concentration', 'start', 'sm') + T(24, 200, 'Inside the cell: high concentration', 'start', 'sm') +
    L(230, 88, 290, 66, 'Carrier protein', 'start', 'sm') + T(344, 196, 'energy from respiration', 'middle', 'sm'));

  const cube = (x, y, a, c) => { const d = a * 0.45; return `<path class="${c}" d="M${x} ${y}h${a}v${-a}h${-a}z"/><path class="${c}" d="M${x} ${y - a}l${d} ${-d}h${a}l${-d} ${d}z"/><path class="${c}" d="M${x + a} ${y}l${d} ${-d}v${-a}l${-d} ${d}z"/>`; };
  F['sav-cubes'] = S(206, 'Surface area to volume ratio of cubes',
    cube(48, 110, 22, 'fb') + cube(160, 110, 44, 'fb') + cube(290, 110, 66, 'fb') +
    T(64, 134, '1 cm cube\nSA = 6 cm²\nV = 1 cm³\nSA:V = 6 : 1', 'middle', 'sm') + T(192, 134, '2 cm cube\nSA = 24 cm²\nV = 8 cm³\nSA:V = 3 : 1', 'middle', 'sm') + T(338, 134, '3 cm cube\nSA = 54 cm²\nV = 27 cm³\nSA:V = 2 : 1', 'middle', 'sm'));

  F['agar-plate'] = S(234, 'Clear zones around antibiotic discs',
    `<path class="fy" fill-rule="evenodd" d="M30 115a100 100 0 1 0 200 0a100 100 0 1 0 -200 0Z M54 82a34 34 0 1 0 68 0a34 34 0 1 0 -68 0Z M156 82a20 20 0 1 0 40 0a20 20 0 1 0 -40 0Z M76 160a12 12 0 1 0 24 0a12 12 0 1 0 -24 0Z"/>` +
    `<circle class="k dash" cx="88" cy="82" r="34"/><circle class="k dash" cx="176" cy="82" r="20"/><circle class="k dash" cx="88" cy="160" r="12"/>` +
    [[88, 82, 'A'], [176, 82, 'B'], [88, 160, 'C'], [170, 158, '']].map(([x, y, t]) => `<circle class="fn" cx="${x}" cy="${y}" r="8"/>` + (t ? T(x, y - 1, t, 'middle', 'sm b') : '')).join('') +
    `<path class="sr" d="M54 100H122"/>` + T(88, 118, 'diameter', 'middle', 'sm') +
    L(176, 166, 196, 206, 'Control', 'start', 'sm') +
    T(250, 40, 'Clear zone: bacteria killed', 'start', 'sm') + T(250, 66, 'Bigger zone = more', 'start', 'sm') + T(250, 82, 'effective antibiotic', 'start', 'sm') +
    T(250, 112, 'A works best, C least', 'start', 'sm') + T(250, 140, 'Control: paper disc in', 'start', 'sm') + T(250, 156, 'sterile water', 'start', 'sm') +
    T(250, 188, 'r = diameter ÷ 2', 'start', 'sm b') + T(250, 206, 'area = πr²', 'start', 'sm b'));

  F['microscope'] = S(300, 'Labelled light microscope',
    `<rect class="fn" x="50" y="266" width="160" height="18" rx="6"/>` +
    `<path class="fn" d="M196 268V214Q198 140 150 104L140 118Q178 146 180 214V268Z"/>` +
    `<rect class="fn" x="120" y="34" width="22" height="34" rx="4"/><rect class="fn" x="116" y="66" width="30" height="80" rx="6"/>` +
    `<path class="fn" d="M118 146h12v18h-12zM134 146h12v12h-12z"/>` +
    `<rect class="fn" x="60" y="182" width="136" height="9" rx="3"/><path class="k" d="M80 178h26M150 178h26"/>` +
    `<circle class="fy" cx="131" cy="236" r="14"/><path class="kt" d="M131 216v-8M121 220l-5-5M141 220l5-5"/>` +
    `<circle class="fn" cx="198" cy="170" r="12"/><circle class="fn" cx="198" cy="206" r="7"/>` +
    L(142, 46, 250, 40, 'Eyepiece lens') + L(146, 156, 250, 104, 'Objective lenses') + L(176, 176, 250, 142, 'Clip') +
    L(196, 186, 250, 176, 'Stage') + L(210, 170, 250, 208, 'Coarse focus') + L(205, 207, 250, 240, 'Fine focus') + L(140, 240, 250, 272, 'Light source'));

  F['euk-pro'] = TB(['Feature', 'Animal and plant cells (eukaryotic)', 'Bacteria (prokaryotic)'], [
    ['Size', '10–100 µm', '1–10 µm (about 10× smaller)'],
    ['Genetic material', 'In a nucleus', 'Single loop of DNA in the cytoplasm, plus plasmids'],
    ['Cell membrane, cytoplasm, ribosomes', 'Yes', 'Yes'],
    ['Mitochondria, chloroplasts', 'Yes (chloroplasts in plants only)', 'No'],
    ['Cell wall', 'Plants only (cellulose)', 'Yes (not cellulose)']]);
  F['microscope-compare'] = TB(['', 'Light microscope', 'Electron microscope'], [
    ['Uses', 'Light', 'A beam of electrons'],
    ['Magnification', 'Up to about ×2000', 'Up to about ×2 000 000'],
    ['Resolution', 'About 200 nm', 'About 0.1 nm (much better)'],
    ['Can see', 'Cells, nuclei, chloroplasts', 'Mitochondria in detail, ribosomes, plasmids'],
    ['Specimens', 'Living or dead, in colour', 'Dead, in a vacuum, black and white'],
    ['Cost and size', 'Cheap and portable', 'Expensive and large']]);
  F['transport-compare'] = TB(['', 'Diffusion', 'Osmosis', 'Active transport'], [
    ['What moves', 'Particles of a gas or solute', 'Water only', 'Particles (e.g. mineral ions, glucose)'],
    ['Direction', 'High → low concentration', 'Dilute → concentrated solution', 'Low → high concentration (against the gradient)'],
    ['Energy from respiration?', 'No (passive)', 'No (passive)', 'Yes'],
    ['Needs a membrane?', 'No', 'Yes, partially permeable', 'Yes, with carrier proteins'],
    ['Example', 'O₂ into blood in the alveoli', 'Water into root hair cells', 'Mineral ions into root hair cells']]);
  F['stem-compare'] = TB(['', 'Embryonic stem cells', 'Adult stem cells (bone marrow)', 'Meristems (plants)'], [
    ['Can become', 'Almost any cell type', 'A limited range, e.g. blood cells', 'Any type of plant cell'],
    ['Where from', 'Early embryos (often spare IVF embryos)', 'Bone marrow of adults', 'Tips of roots and shoots'],
    ['Uses', 'Possibly treating diabetes and paralysis', 'Bone marrow transplants, e.g. for leukaemia', 'Cloning rare plants and crops quickly and cheaply'],
    ['Issues', 'Ethical and religious objections; risk of virus transfer and tumours', 'Fewer ethical issues; risk of infection and rejection if not matched', 'Clones have no genetic variation']]);

  /* ============ 4.2 Organisation ============ */
  F['levels'] = S(270, 'Levels of organisation',
    [['Cell', 'e.g. a muscle cell', 'fp'], ['Tissue', 'e.g. muscle tissue', 'fb'], ['Organ', 'e.g. the stomach', 'fg'], ['Organ system', 'e.g. the digestive system', 'fy'], ['Organism', 'e.g. a human', 'fo']].map(([t, e, c], i) => {
      const y = 6 + i * 54;
      return B(20, y, 150, 34, t, c) + T(192, y + 22, e, 'start') + (i < 4 ? A(95, y + 36, 95, y + 52) : '');
    }).join(''));

  F['digestive'] = S(330, 'The human digestive system', `<g transform="translate(40 0)">` +
    `<ellipse class="fy" cx="128" cy="24" rx="14" ry="9"/><ellipse class="fy" cx="192" cy="24" rx="14" ry="9"/>` +
    `<path class="pn" d="M160 14V96"/>` +
    `<path class="fr" d="M162 94C200 82 236 94 233 126C231 152 205 162 180 154C164 150 158 136 166 126C172 116 164 106 162 94Z"/>` +
    `<path class="fo" d="M66 94C88 78 150 80 176 98C166 114 140 128 94 130C76 130 62 114 66 94Z"/>` +
    `<ellipse class="fg" cx="132" cy="136" rx="10" ry="7"/>` +
    `<ellipse class="fy" cx="196" cy="172" rx="36" ry="8" transform="rotate(-10 196 172)"/>` +
    `<path class="py" d="M96 272V184H232V270Q232 294 166 294V318"/>` +
    `<path class="pi" d="M190 158C204 178 216 186 204 200C188 216 130 192 124 212C118 232 212 218 204 238C198 256 130 240 118 256L100 264"/>` +
    L(160, 50, 260, 48, 'Oesophagus') + L(214, 118, 260, 100, 'Stomach') + L(214, 168, 260, 152, 'Pancreas') + L(186, 230, 260, 206, 'Small intestine') +
    L(166, 306, 200, 318, 'Rectum') +
    L(114, 24, 60, 24, 'Salivary\nglands') + L(80, 110, 60, 76, 'Liver') + L(124, 138, 60, 146, 'Gall bladder') + L(96, 220, 60, 222, 'Large\nintestine') + `</g>`);

  const enz = ox => `M${ox} 160V100H${ox + 35}L${ox + 42} 118H${ox + 58}L${ox + 65} 100H${ox + 100}V160Z`;
  const sub = (ox, dy) => `M${ox + 42} ${118 + dy}H${ox + 58}L${ox + 65} ${100 + dy}V${80 + dy}H${ox + 35}V${100 + dy}Z`;
  F['lock-key'] = S(214, 'Lock and key model of enzyme action',
    `<path class="fb" d="${enz(12)}"/><path class="fy" d="${sub(12, -40)}"/>` + A(62, 66, 62, 84, '', 7) +
    L(62, 112, 40, 186, 'Active site', 'middle', 'sm') +
    A(118, 130, 146, 130) +
    `<path class="fb" d="${enz(158)}"/><path class="fy" d="${sub(158, 0)}"/>` +
    A(264, 130, 292, 130) +
    `<path class="fb" d="${enz(306)}"/><path class="fy" d="M334 42H350L346 66H334Z"/><path class="fy" d="M362 42H378V66H366Z"/>` + A(342, 72, 330, 86, '', 6) + A(370, 72, 382, 86, '', 6) +
    T(62, 20, 'Substrate fits\nthe active site', 'middle', 'sm') + T(208, 186, 'Enzyme–substrate\ncomplex', 'middle', 'sm') + T(356, 186, 'Products leave;\nenzyme unchanged', 'middle', 'sm') +
    '');

  F['enzyme-graphs'] = S(220, 'Effect of temperature and pH on enzyme activity',
    AX(36, 176, 166, 150, 'Temperature', 'Rate') +
    `<path class="sr" d="${SM([[40, 172], [80, 154], [112, 108], [134, 58], [146, 42], [156, 60], [166, 118], [174, 166]])}"/>` +
    `<path class="kt dash" d="M146 176V42"/>` + T(146, 32, 'optimum', 'middle', 'sm') + L(171, 150, 186, 150, 'denatured', 'start', 'sm') +
    AX(240, 176, 168, 150, 'pH', 'Rate') +
    `<path class="sp" d="${SM([[246, 172], [258, 150], [266, 60], [270, 50], [274, 60], [282, 150], [292, 172]])}"/>` +
    `<path class="sb" d="${SM([[300, 172], [314, 150], [322, 56], [327, 46], [332, 56], [340, 150], [354, 172]])}"/>` +
    T(270, 190, '2', 'middle', 'sm') + T(327, 190, '7', 'middle', 'sm') + T(262, 38, 'pepsin', 'middle', 'sm tp') + T(342, 34, 'amylase', 'middle', 'sm tb'));

  F['digestive-enzymes'] = TB(['Enzyme', 'Breaks down', 'Into', 'Made in', 'Works in'], [
    ['Amylase (a carbohydrase)', 'Starch', 'Sugars (maltose)', 'Salivary glands, pancreas', 'Mouth, small intestine'],
    ['Protease (e.g. pepsin)', 'Proteins', 'Amino acids', 'Stomach, pancreas', 'Stomach, small intestine'],
    ['Lipase', 'Lipids (fats and oils)', 'Fatty acids and glycerol', 'Pancreas', 'Small intestine'],
    ['Bile (not an enzyme)', 'Emulsifies fat into droplets; neutralises acid', '—', 'Liver (stored in gall bladder)', 'Small intestine']]);

  F['food-tests'] = TB(['Testing for', 'Reagent', 'Method', 'Positive result'], [
    ['Starch', 'Iodine solution', 'Add a few drops', 'Orange-brown → blue-black'],
    ['Reducing sugars (e.g. glucose)', 'Benedict’s', 'Heat in a water bath (about 75 °C) for 5 min', 'Blue → green → yellow → brick red'],
    ['Protein', 'Biuret', 'Add and shake; no heating', 'Blue → purple (lilac)'],
    ['Lipids', 'Sudan III (or ethanol)', 'Add Sudan III and shake (or ethanol, then water)', 'Red-stained oily layer on top (or cloudy white emulsion)']]);

  F['heart'] = S(370, 'Structure of the human heart', `<g transform="translate(0 14)">` +
    `<rect class="fb" x="105" y="110" width="100" height="62" rx="18"/><path class="fb" d="M105 180H205V300Q150 298 122 255Q105 225 105 180Z"/>` +
    `<rect class="fr" x="215" y="110" width="100" height="62" rx="18"/><path class="fr" style="stroke-width:6" d="M215 180H315Q318 235 298 265Q268 305 215 305Z"/>` +
    `<path class="pb" d="M24 140H104"/>` + `<path class="pb" d="M188 182V60Q188 40 168 40H86"/>` +
    `<path class="pr" d="M232 182V56Q232 26 262 26H330Q352 26 352 50V100"/>` + `<path class="pr" d="M410 140H316"/>` +
    A(60, 140, 96, 140, 'b') + A(120, 40, 92, 40, 'b') + A(352, 70, 352, 104, 'r') + A(400, 140, 322, 140, 'r') +
    `<path class="k" style="stroke-width:3" d="M140 172L152 186M172 172L160 186M250 172L262 186M282 172L270 186"/>` +
    T(146, 138, 'Right\natrium', 'middle', 'sm lq') + T(158, 222, 'Right\nventricle', 'middle', 'sm lq') + T(265, 138, 'Left\natrium', 'middle', 'sm lq') + T(262, 226, 'Left\nventricle', 'middle', 'sm lq') +
    T(20, 120, 'Vena cava (from body)', 'start', 'sm lq') + T(84, 22, 'Pulmonary artery (to lungs)', 'start', 'sm lq') + T(290, 12, 'Aorta (to body)', 'middle', 'sm lq') +
    T(410, 164, 'Pulmonary vein', 'end', 'sm lq') + T(410, 178, '(from lungs)', 'end', 'sm') +
    `<circle class="dy" cx="114" cy="120" r="5"/>` + L(112, 124, 70, 178, 'Pacemaker', 'end', 'sm') +
    L(152, 186, 70, 214, 'Valve', 'end', 'sm') + L(210, 262, 210, 326, 'Septum', 'middle', 'sm') + L(310, 246, 348, 262, 'Thick\nmuscle\nwall', 'start', 'sm') + `</g>` +
    T(20, 362, 'Blue = deoxygenated blood · red = oxygenated blood', 'start', 'sm'));

  F['vessels'] = S(240, 'Arteries, veins and capillaries in cross-section',
    RING(72, 74, 50, 16, 'fr') + RING(212, 74, 48, 38, 'fb', 0.8) + RING(346, 74, 16, 11, 'fr') +
    T(72, 152, 'Artery', 'middle', 'b') + T(72, 172, 'Thick muscle and\nelastic walls\nNarrow lumen\nHigh pressure', 'middle', 'sm') +
    T(212, 152, 'Vein', 'middle', 'b') + T(212, 172, 'Thin walls\nWide lumen\nValves stop backflow\nLow pressure', 'middle', 'sm') +
    T(346, 152, 'Capillary', 'middle', 'b') + T(346, 172, 'Wall one cell thick\nShort diffusion\ndistance\nLow pressure', 'middle', 'sm') +
    L(72, 74, 120, 16, 'lumen', 'start', 'sm'));

  F['lungs'] = S(262, 'The lungs and an alveolus',
    `<path class="pn" d="M110 10V92"/>` + [24, 38, 52, 66, 80].map(y => `<path class="kt" d="M102 ${y}h16"/>`).join('') +
    `<path class="pn" style="stroke-width:10" d="M110 90L62 138M110 90L158 138"/>` +
    `<path class="k" d="M62 138L36 178M62 138L74 184M158 138L146 184M158 138L186 178"/>` +
    [[36, 178], [74, 184], [146, 184], [186, 178]].map(([x, y]) => `<circle class="fr" cx="${x - 6}" cy="${y + 6}" r="7"/><circle class="fr" cx="${x + 6}" cy="${y + 6}" r="7"/><circle class="fr" cx="${x}" cy="${y + 15}" r="7"/>`).join('') +
    `<path class="kt dash" d="M193 186L252 150M193 196L262 214"/>` +
    `<circle class="fn" cx="316" cy="124" r="62"/>` + `<path class="pr" d="M246 182A74 74 0 0 0 386 182"/>` +
    A(300, 136, 300, 188, 'b') + A(334, 192, 334, 142, 'p') + T(292, 164, 'O₂', 'end', 'sm tb') + T(342, 164, 'CO₂', 'start', 'sm tp') +
    T(316, 102, 'Air in alveolus', 'middle', 'sm') + T(316, 248, 'Blood in capillary', 'middle', 'sm') +
    L(118, 40, 150, 30, 'Trachea', 'start', 'sm') + L(140, 120, 190, 96, 'Bronchus', 'start', 'sm') + L(44, 166, 8, 130, 'Bronchiole', 'start', 'sm') + L(66, 196, 40, 236, 'Alveoli', 'middle', 'sm'));

  F['blood-cells'] = S(214, 'Blood cells',
    `<circle class="fr" cx="62" cy="58" r="32"/><circle class="fr" cx="62" cy="58" r="13" style="opacity:.55"/>` +
    `<path class="fr" d="M30 112Q46 98 62 108Q78 98 94 112Q78 126 62 116Q46 126 30 112Z"/>` +
    `<circle class="fn" cx="206" cy="78" r="40"/><path class="fp" d="M184 70c4-16 22-14 24-2c6-12 24-8 22 6c-2 10-14 10-18 4c-4 10-22 10-26 0c-2-2-3-5-2-8z"/>` +
    [[318, 54], [348, 76], [326, 96], [362, 46]].map(([x, y]) => `<path class="fy" d="M${x} ${y}l7-4l6 3l-1 7l-8 2z"/>`).join('') +
    T(62, 150, 'Red blood cell', 'middle', 'b') + T(62, 170, 'No nucleus;\nbiconcave disc;\nhaemoglobin', 'middle', 'sm') +
    T(206, 150, 'White blood cell', 'middle', 'b') + T(206, 170, 'Has a nucleus;\nfights pathogens', 'middle', 'sm') +
    T(340, 150, 'Platelets', 'middle', 'b') + T(340, 170, 'Cell fragments;\nhelp blood clot', 'middle', 'sm') +
    '');

  const pal = Array.from({ length: 11 }, (_, i) => 12 + i * 26);
  F['leaf'] = S(306, 'Cross-section of a leaf',
    `<rect class="fy" x="10" y="12" width="290" height="6" rx="2"/>` +
    Array.from({ length: 10 }, (_, i) => `<rect class="fn" x="${10 + i * 29}" y="19" width="29" height="24"/>`).join('') +
    pal.map(x => `<rect class="fn" x="${x}" y="46" width="23" height="70" rx="8"/>` + [60, 78, 96].map((y, j) => `<circle class="dg" cx="${x + (j % 2 ? 15 : 8)}" cy="${y}" r="3.4"/>`).join('')).join('') +
    [[24, 136], [62, 146], [104, 132], [142, 150], [36, 180], [84, 176], [128, 188], [168, 132], [252, 138], [282, 150], [262, 186], [178, 186], [290, 190]].map(([x, y]) => `<ellipse class="fn" cx="${x}" cy="${y}" rx="17" ry="13"/><circle class="dg" cx="${x - 4}" cy="${y}" r="3"/>`).join('') +
    `<path class="fb" d="M188 164A26 26 0 0 1 240 164Z"/><path class="fo" d="M188 164A26 26 0 0 0 240 164Z"/>` +
    Array.from({ length: 10 }, (_, i) => (i === 4 ? '' : `<rect class="fn" x="${10 + i * 29}" y="206" width="29" height="24"/>`)).join('') +
    `<ellipse class="fg" cx="128" cy="218" rx="8" ry="12"/><ellipse class="fg" cx="146" cy="218" rx="8" ry="12"/>` +
    `<rect class="fy" x="10" y="231" width="290" height="5" rx="2"/>` +
    A(130, 290, 130, 244, 'g') + A(146, 242, 146, 288, 'b') + T(120, 296, 'CO₂ in', 'end', 'sm') + T(156, 296, 'O₂ and water vapour out', 'start', 'sm') +
    L(300, 15, 310, 12, 'Waxy cuticle', 'start', 'sm') + L(296, 31, 310, 36, 'Upper epidermis', 'start', 'sm') + L(294, 80, 310, 78, 'Palisade mesophyll', 'start', 'sm') +
    L(300, 150, 310, 118, 'Spongy mesophyll', 'start', 'sm') + L(204, 160, 310, 140, 'Xylem', 'start', 'sm') + L(214, 176, 310, 162, 'Phloem', 'start', 'sm') +
    L(232, 120, 310, 98, 'Air space', 'start', 'sm') + L(296, 218, 310, 204, 'Lower epidermis', 'start', 'sm') + L(150, 226, 310, 240, 'Stoma between\nguard cells', 'start', 'sm'));

  F['potometer'] = S(214, 'A potometer',
    `<path class="k" d="M60 116H372M60 124H372"/><path class="k" d="M60 116Q44 116 44 132V168M60 124Q52 124 52 132V168"/>` +
    `<path class="fb" d="M24 146H72V196H24Z"/>` +
    `<path class="k" d="M110 116V80M118 116V80"/><path class="fb" d="M96 44H132L118 80H110Z"/><rect class="fn" x="104" y="92" width="20" height="8" rx="3"/>` +
    `<ellipse class="fn" cx="232" cy="120" rx="7" ry="4"/>` + A(244, 104, 292, 104, 'b') +
    `<rect class="fn" x="150" y="132" width="200" height="12"/>` + Array.from({ length: 11 }, (_, i) => `<path class="kt" d="M${150 + i * 20} 132v6"/>`).join('') +
    `<path class="pg" style="stroke-width:6" d="M386 120V28"/><rect class="fn" x="372" y="110" width="20" height="22" rx="4"/>` +
    [[372, 46, -30], [400, 60, 30], [370, 80, -30], [400, 96, 30]].map(([x, y, r]) => `<ellipse class="fg" cx="${x}" cy="${y}" rx="16" ry="7" transform="rotate(${r} ${x} ${y})"/>`).join('') +
    L(232, 120, 214, 76, 'Air bubble', 'end', 'sm') + T(268, 96, 'moves this way', 'middle', 'sm') + L(250, 144, 250, 176, 'Scale', 'middle', 'sm') +
    L(130, 50, 160, 40, 'Reservoir (resets the bubble)', 'start', 'sm') + L(380, 30, 330, 20, 'Leafy shoot', 'end', 'sm') +
    L(48, 186, 90, 204, 'Beaker of water', 'start', 'sm') + L(340, 124, 350, 176, 'Capillary tube', 'middle', 'sm'));

  F['stent'] = S(214, 'A narrowed coronary artery and a stent',
    `<rect class="fr" x="20" y="16" width="380" height="12" rx="4"/><rect class="fr" x="20" y="78" width="380" height="12" rx="4"/>` +
    `<path class="fy" d="M140 78Q200 30 260 78Z"/>` + A(40, 50, 120, 50, 'r') + A(270, 64, 350, 64, 'r', 7) +
    T(200, 108, 'Fatty deposits narrow the artery: less oxygen reaches the heart', 'middle', 'sm') +
    `<rect class="fr" x="20" y="122" width="380" height="12" rx="4"/><rect class="fr" x="20" y="182" width="380" height="12" rx="4"/>` +
    `<path class="fy" d="M140 182Q200 172 260 182Z"/>` +
    `<path class="k" d="M128 136L144 178L160 136L176 178L192 136L208 178L224 136L240 178L256 136L272 178M128 178L144 136L160 178L176 136L192 178L208 136L224 178L240 136L256 178L272 136"/>` +
    A(40, 158, 110, 158, 'r') + A(290, 158, 360, 158, 'r') + T(200, 210, 'A stent (mesh tube) holds the artery open', 'middle', 'sm'));

  F['nervous-hormonal'] = TB(['', 'Nervous system', 'Hormonal (endocrine) system'], [
    ['Signal', 'Electrical impulses along neurones', 'Chemicals (hormones) in the blood'],
    ['Speed', 'Very fast', 'Slower'],
    ['How long it lasts', 'Short', 'Longer'],
    ['Where it acts', 'A precise place', 'Target organs, often over a wide area']]);

  F['chd-treatments'] = TB(['Treatment', 'How it helps', 'Drawbacks'], [
    ['Stent', 'Holds a narrowed coronary artery open; quick recovery', 'Artery can narrow again; risk of blood clots and infection'],
    ['Statins', 'Lower blood cholesterol, slowing fatty build-up', 'Taken every day for life; side effects (e.g. liver problems); slow to act'],
    ['Replacement valve', 'Fixes a valve that leaks or won’t open', 'Mechanical: lifelong anti-clotting drugs. Biological: wears out sooner'],
    ['Heart transplant', 'Replaces a failing heart', 'Shortage of donors; rejection, so immunosuppressants for life; major surgery'],
    ['Artificial heart', 'Keeps a patient alive while waiting for a transplant, or lets the heart rest', 'Blood can clot; needs a power supply; usually only temporary'],
    ['Artificial pacemaker', 'Corrects an irregular heart rate', 'Surgery to fit; battery must be replaced']]);

  /* ============ 4.3 Infection and response ============ */
  F['pathogens'] = TB(['Disease', 'Pathogen', 'Spread', 'Symptoms', 'Treatment or control'], [
    ['Measles', 'Virus', 'Droplets from coughs and sneezes', 'Fever, red skin rash; can be fatal', 'Vaccination; isolate patients'],
    ['HIV', 'Virus', 'Sexual contact; body fluids (e.g. shared needles)', 'Flu-like, then attacks immune cells → AIDS', 'Antiretroviral drugs; condoms; no needle sharing'],
    ['Tobacco mosaic virus', 'Virus (plants)', 'Contact between plants; insects', 'Mosaic pattern on leaves → less photosynthesis, poor growth', 'Remove infected plants; resistant varieties'],
    ['Salmonella', 'Bacterium', 'Undercooked food; unhygienic preparation', 'Fever, cramps, vomiting, diarrhoea (toxins)', 'Vaccinate poultry; cook food thoroughly; hygiene'],
    ['Gonorrhoea', 'Bacterium', 'Sexual contact', 'Thick yellow or green discharge; pain when urinating', 'Antibiotics (many strains resistant); condoms'],
    ['Rose black spot', 'Fungus', 'Water and wind', 'Purple-black spots; leaves yellow and drop → less photosynthesis', 'Fungicides; remove and destroy affected leaves'],
    ['Malaria', 'Protist', 'Mosquito (vector)', 'Recurring fever; can be fatal', 'Stop mosquitoes breeding; mosquito nets; anti-malarial drugs']]);

  F['phagocytosis'] = S(178, 'Phagocytosis',
    `<circle class="fn" cx="56" cy="74" r="34"/><path class="fp" d="M42 70c3-10 16-10 18-1c4-8 16-5 15 4c-1 7-10 7-13 3c-3 7-16 7-19 0z"/>` +
    `<rect class="fg" x="104" y="66" width="26" height="14" rx="7"/>` + A(94, 74, 102, 74, '', 6) +
    `<path class="fn" d="M210 38C164 38 152 108 206 112C230 112 246 100 250 88L232 82C226 94 214 96 206 94C182 92 180 58 206 58C216 58 226 62 232 68L250 60C242 46 226 38 210 38Z"/>` +
    `<rect class="fg" x="208" y="68" width="26" height="14" rx="7"/>` +
    `<circle class="fn" cx="350" cy="74" r="38"/><circle class="fn" cx="356" cy="70" r="16"/>` +
    `<path class="sg" d="M348 64l6 4M358 74l6-3M352 76l-3 4"/>` + DOTS(6, 344, 368, 58, 84, 5, 'dy', 2) +
    T(70, 140, '1 Phagocyte\nmeets a pathogen', 'middle', 'sm') + T(206, 140, '2 It engulfs\nthe pathogen', 'middle', 'sm') + T(350, 140, '3 Enzymes\ndigest it', 'middle', 'sm'));

  F['antibodies'] = S(196, 'Antibodies binding to antigens',
    `<circle class="fn" cx="56" cy="94" r="34"/><circle class="fp" cx="56" cy="94" r="20"/>` +
    Y(108, 70, 60) + Y(116, 112, 120) + Y(140, 92, 90) + A(150, 92, 196, 92, '', 8) +
    `<rect class="fg" x="236" y="54" width="140" height="80" rx="36"/>` +
    [[268, 54, 0], [306, 54, 0], [344, 54, 0], [268, 134, 180], [306, 134, 180], [344, 134, 180], [236, 94, -90], [376, 94, 90]].map(([x, y, r]) => `<path class="dy" transform="translate(${x} ${y}) rotate(${r})" d="M-6 0L0 -9L6 0Z"/>`).join('') +
    Y(268, 30, 180) + Y(344, 30, 180) + Y(306, 158, 0) + Y(212, 94, 90) +
    T(56, 150, 'Lymphocyte makes\nantibodies', 'middle', 'sm') + L(306, 45, 306, 16, 'Antigen', 'middle', 'sm') + T(306, 186, 'Antibodies fit the antigens and clump pathogens', 'middle', 'sm') +
    '');

  F['immune-graph'] = S(240, 'Primary and secondary immune response',
    AX(56, 200, 350, 176, 'Time', 'Antibody concentration') +
    `<path class="kt dash" d="M58 128H404"/>` + T(404, 120, 'enough for immunity', 'end', 'sm') +
    `<path class="sb" d="${SM([[58, 196], [90, 196], [120, 178], [140, 160], [160, 166], [190, 186], [236, 190], [256, 186], [270, 100], [288, 46], [320, 44], [360, 64], [400, 84]])}"/>` +
    A(90, 40, 90, 186, '', 7) + T(78, 32, '1st exposure (vaccine)', 'start', 'sm') + A(252, 40, 252, 178, '', 7) + T(252, 32, '2nd exposure', 'middle', 'sm') +
    T(150, 152, 'slow, small', 'middle', 'sm') + T(330, 30, 'fast, large', 'middle', 'sm'));

  F['monoclonal'] = FV('Making monoclonal antibodies', [
    ['A mouse is injected with an antigen', 'fn'],
    ['Its lymphocytes make antibodies against that antigen.\nThese lymphocytes are collected.', 'fb'],
    ['Lymphocytes are fused with tumour cells\n→ hybridoma cells', 'fp'],
    ['A hybridoma divides quickly (like a tumour cell)\nand makes the antibody (like a lymphocyte)', 'fp'],
    ['One hybridoma cell is cloned into many identical cells', 'fy'],
    ['They all make the same antibody,\nwhich is collected and purified', 'fg']], { w: 380 });

  F['pregnancy-test'] = S(220, 'How a pregnancy test stick works',
    `<rect class="fn" x="10" y="80" width="400" height="44" rx="10"/><rect class="fy" x="10" y="80" width="80" height="44" rx="10"/>` +
    Y(118, 100, 0) + Y(134, 108, 0) + Y(150, 100, 0) + `<circle class="db" cx="118" cy="114" r="3"/><circle class="db" cx="134" cy="122" r="3"/><circle class="db" cx="150" cy="114" r="3"/>` +
    `<rect class="db" x="236" y="80" width="12" height="44"/><rect class="db" x="320" y="80" width="12" height="44"/>` +
    T(50, 26, 'Urine on\nthe wick', 'middle', 'sm') + T(134, 26, 'Antibodies on\nblue beads bind\nto hCG', 'middle', 'sm') + T(242, 26, 'Test line:\nfixed antibodies\ntrap hCG + bead', 'middle', 'sm') + T(352, 26, 'Control line\nalways turns\nblue', 'middle', 'sm') +
    A(40, 146, 380, 146) + T(210, 166, 'urine moves along the stick', 'middle', 'sm') +
    T(210, 196, 'Two blue lines = pregnant (hCG present).', 'middle', 'sm b') + T(210, 212, 'Control line only = not pregnant.', 'middle', 'sm'));

  F['drug-trials'] = FV('Stages of developing a new drug', [
    ['Discovery: a chemical from a plant or microorganism,\nor one designed by chemists', 'fn'],
    ['Preclinical testing in the lab: on cells, tissues\nand live animals (toxicity, efficacy)', 'fy'],
    ['Clinical trial 1: healthy volunteers, very low doses\n(is it safe? side effects?)', 'fo'],
    ['Clinical trial 2+: patients, to find the optimum dose\n(double-blind, with a placebo group)', 'fr'],
    ['Peer review of the results → licensed for use', 'fg']], { w: 390 });

  F['monoclonal-uses'] = TB(['Use', 'How the antibody is used'], [
    ['Pregnancy tests', 'Antibodies bind to the hormone hCG in urine, showing a coloured line'],
    ['Diagnosis and lab tests', 'Measure hormone levels in blood, or detect pathogens'],
    ['Research', 'Antibodies carrying a fluorescent dye bind to and show where a molecule is in a cell or tissue'],
    ['Treating cancer', 'Antibodies carry a radioactive substance, toxic drug or a chemical that stops cell division straight to cancer cells; or label cancer cells for the immune system to destroy']]);

  /* ============ 4.4 Bioenergetics ============ */
  F['limiting'] = S(250, 'Limiting factors in photosynthesis',
    AX(60, 208, 340, 182, 'Light intensity', 'Rate of photosynthesis') +
    `<path class="sg" d="M62 204L196 96Q222 76 262 74H396"/><path class="sb" d="M196 96L222 75Q248 52 290 48H396"/>` +
    T(396, 66, 'low CO₂', 'end', 'sm tg') + T(396, 40, 'high CO₂', 'end', 'sm tb') +
    L(120, 142, 140, 176, 'Light is the limiting factor here', 'start', 'sm') + L(320, 74, 300, 110, 'Line levels off: another factor\n(CO₂ or temperature) is limiting', 'middle', 'sm'));

  F['inverse-square'] = S(246, 'Inverse square law for light intensity',
    AX(60, 204, 340, 176, '', 'Light intensity') + T(300, 232, 'Distance from the lamp') +
    `<path class="sy" d="${SM(Array.from({ length: 23 }, (_, i) => { const d = 0.82 + i * 0.25; return [r1(60 + d * 55), r1(204 - Math.min(170, 150 / (d * d)))]; }))}"/>` +
    `<path class="kt dash" d="M115 204V54M170 204V166.5"/>` + T(115, 222, 'd', 'middle', 'sm b') + T(170, 222, '2d', 'middle', 'sm b') +
    L(115, 54, 140, 44, 'intensity I', 'start', 'sm') + L(170, 166, 200, 140, 'I ÷ 4 (a quarter)', 'start', 'sm') +
    T(392, 40, 'light intensity ∝ 1 ÷ distance²', 'end', 'sm b'));

  F['pondweed'] = S(214, 'Pondweed practical set-up',
    `<circle class="fy" cx="46" cy="88" r="20"/><path class="kt" d="M46 60v-10M70 88h8M64 68l7-7M64 108l7 7"/><rect class="fn" x="36" y="108" width="20" height="40" rx="3"/>` +
    `<rect class="fb" x="150" y="40" width="70" height="104" rx="8"/>` +
    `<rect class="fn" x="300" y="20" width="32" height="140" rx="14"/><rect class="fb" x="302" y="46" width="28" height="112" rx="12"/>` +
    `<path class="sg" d="M316 150C306 130 326 118 314 100C306 88 322 80 316 70"/>` + [[318, 60], [314, 48], [320, 36]].map(([x, y]) => `<circle class="k" cx="${x}" cy="${y}" r="3.5"/>`).join('') +
    `<path class="k" d="M46 178H318"/>` + A(160, 178, 60, 178, '', 7) + A(200, 178, 306, 178, '', 7) + T(180, 182, 'd', 'middle', 'b') +
    T(46, 204, 'Lamp', 'middle', 'sm') + T(185, 12, 'Beaker of water', 'middle', 'sm') + T(185, 26, '(heat shield)', 'middle', 'sm') +
    L(312, 120, 360, 120, 'Pondweed', 'start', 'sm') + L(320, 42, 344, 40, 'O₂ bubbles:', 'start', 'sm') + T(348, 58, 'count per', 'start', 'sm') + T(348, 72, 'minute', 'start', 'sm') +
    T(316, 204, 'distance measured with a metre ruler', 'end', 'sm'));

  F['respiration-compare'] = TB(['', 'Aerobic', 'Anaerobic in muscles', 'Anaerobic in plants and yeast'], [
    ['Oxygen needed?', 'Yes', 'No', 'No'],
    ['Equation', 'glucose + oxygen → carbon dioxide + water', 'glucose → lactic acid', 'glucose → ethanol + carbon dioxide'],
    ['Energy released', 'A lot', 'Much less (glucose only partly broken down)', 'Much less'],
    ['Where', 'Mostly in mitochondria', 'Cytoplasm of muscle cells', 'Cytoplasm (called fermentation in yeast)'],
    ['Notes', 'Happens all the time in all living cells', 'Causes an oxygen debt', 'Used for bread and alcoholic drinks']]);

  F['oxygen-debt'] = S(226, 'Oxygen uptake during and after exercise',
    AX(56, 190, 346, 160, 'Time', 'Oxygen uptake') +
    `<path class="fo" style="stroke:none" d="M240 64C262 64 272 120 300 150C320 166 336 168 372 170L372 172H240Z"/>` +
    `<path class="sb" d="M58 172H120C132 172 136 64 152 64H240C262 64 272 120 300 150C320 166 336 168 400 172"/>` +
    `<path class="kt dash" d="M120 190V40M240 190V40"/>` + T(180, 34, 'exercise', 'middle', 'sm') +
    T(300, 136, 'oxygen debt', 'start', 'sm b') + T(400, 186, 'resting level', 'end', 'sm'));

  /* ============ 4.5 Homeostasis and response ============ */
  F['control-system'] = FV('A control system', [
    ['Stimulus: a change in the environment', 'fy'],
    ['Receptor cells detect the stimulus', 'fb'],
    ['Coordination centre (brain, spinal cord or\npancreas) receives and processes the information', 'fp'],
    ['Effector (a muscle or a gland) brings about a response', 'fr'],
    ['Response: conditions return to normal', 'fg']], { w: 320, x: 10, loop: 'negative\nfeedback' });

  F['reflex-arc'] = S(270, 'A reflex arc',
    `<circle class="fn" cx="336" cy="132" r="62"/>` +
    `<path class="fp" d="M306 110C320 94 330 124 336 124C342 124 352 94 366 110C376 120 366 134 352 134C366 140 376 150 366 160C352 172 342 140 336 140C330 140 320 172 306 160C296 150 306 140 320 134C306 134 296 120 306 110Z"/>` +
    `<ellipse class="fr" cx="64" cy="74" rx="34" ry="15"/>` + `<circle class="dy" cx="44" cy="214" r="7"/>` +
    `<path class="sb" d="M52 212C150 222 236 182 310 112L322 116"/>` + `<path class="sp" d="M326 118L340 142"/>` + `<path class="sr" d="M346 146C330 230 200 80 98 76"/>` +
    `<circle class="k dash" cx="324" cy="117" r="7"/><circle class="k dash" cx="343" cy="144" r="7"/>` +
    A(180, 198, 196, 192, 'b', 9) + A(170, 92, 154, 86, 'r', 9) +
    L(44, 214, 30, 248, 'Receptor (in the skin)', 'start', 'sm') + L(64, 89, 30, 124, 'Effector (muscle)', 'start', 'sm') +
    L(230, 176, 236, 236, 'Sensory neurone', 'middle', 'sm') + L(220, 120, 214, 40, 'Motor neurone', 'middle', 'sm') + L(333, 130, 380, 30, 'Relay neurone', 'middle', 'sm') +
    L(324, 110, 300, 60, 'Synapse', 'end', 'sm') + T(336, 214, 'Spinal cord (CNS)', 'middle', 'sm'));

  F['synapse'] = S(196, 'A synapse',
    `<path class="fb" d="M10 60H120Q190 40 196 86Q190 132 120 112H10Z"/>` +
    [[160, 70], [172, 94], [150, 92], [166, 110], [178, 78]].map(([x, y]) => `<circle class="fp" cx="${x}" cy="${y}" r="6"/>`).join('') +
    DOTS(9, 200, 222, 62, 110, 41, 'dp', 2.4) +
    `<path class="fo" d="M226 40Q214 86 226 132H410V40Z"/>` + [62, 82, 102].map(y => `<rect class="dp" x="221" y="${y}" width="6" height="12" rx="2"/>`).join('') +
    A(24, 86, 96, 86, 'y') + A(290, 86, 390, 86, 'y') +
    T(60, 146, '1 Impulse\narrives', 'middle', 'sm') + T(166, 146, '2 Chemical is\nreleased', 'middle', 'sm') + T(230, 172, '3 It diffuses\nacross the gap', 'middle', 'sm') + T(340, 146, '4 It binds to receptors:\na new impulse starts', 'middle', 'sm'));

  F['brain'] = S(236, 'Regions of the brain',
    `<path class="fp" d="M60 150C40 80 110 20 210 25C300 30 360 80 350 140C344 166 300 170 270 160C240 152 216 166 184 170C134 176 80 176 60 150Z"/>` +
    `<path class="kt" d="M100 70c20 10 10 30 34 30M160 46c0 24 30 20 26 44M240 46c-6 24 24 30 14 50M300 76c-14 12 4 30-10 42M120 130c20-12 40 6 60-6M210 120c12-14 34-4 44-18"/>` +
    `<path class="fo" d="M262 162C262 146 318 140 330 160C338 176 318 190 290 188C272 186 262 176 262 162Z"/><path class="kt" d="M272 160h50M270 170h54M276 180h40"/>` +
    `<path class="fb" d="M220 162Q228 192 224 222H248Q250 192 250 164Z"/>` +
    L(150, 80, 70, 24, 'Cerebral cortex', 'end', 'sm') + L(320, 178, 360, 210, 'Cerebellum', 'start', 'sm') + L(236, 206, 150, 212, 'Medulla', 'end', 'sm'));

  F['eye'] = S(252, 'Structure of the eye',
    `<circle class="fn" cx="230" cy="130" r="100"/>` +
    `<path class="sr" d="M283.3 53.8A93 93 0 0 1 283.3 206.2"/>` +
    `<path class="fb" d="M143.4 80Q100 130 143.4 180Q130 130 143.4 80Z"/>` +
    `<path class="pn" style="stroke-width:16" d="M326 146L400 166"/>` +
    `<rect class="fo" x="147" y="72" width="7" height="42" rx="2"/><rect class="fo" x="147" y="146" width="7" height="42" rx="2"/>` +
    `<ellipse class="fr" cx="166" cy="66" rx="8" ry="10"/><ellipse class="fr" cx="166" cy="194" rx="8" ry="10"/>` +
    `<path class="kt" d="M161 76L161 98M166 76L166 96M171 76L171 98M161 184L161 162M166 184L166 164M171 184L171 162"/>` +
    `<ellipse class="fb" cx="166" cy="130" rx="13" ry="33"/>` +
    `<path class="sy" style="stroke-width:1.4" d="M90 104H146L322 130M90 156H146L322 130"/>` +
    L(162, 60, 96, 26, 'Ciliary muscle', 'end', 'sm') + L(166, 86, 96, 58, 'Suspensory\nligament', 'end', 'sm') + L(122, 130, 96, 126, 'Cornea', 'end', 'sm') +
    L(152, 186, 96, 194, 'Iris', 'end', 'sm') + L(150, 130, 112, 142, '', 'end', 'sm') + T(92, 147, 'Pupil', 'end', 'sm') + L(170, 150, 96, 226, 'Lens', 'end', 'sm') +
    L(296, 54, 336, 30, 'Sclera', 'start', 'sm') + L(318, 100, 340, 90, 'Retina', 'start', 'sm') + L(372, 158, 360, 206, 'Optic nerve', 'middle', 'sm'));

  F['accommodation'] = TB(['', 'Looking at a near object', 'Looking at a distant object'], [
    ['Ciliary muscles', 'Contract', 'Relax'],
    ['Suspensory ligaments', 'Loosen (slacken)', 'Pulled tight'],
    ['Lens shape', 'Thicker, more rounded', 'Pulled thin'],
    ['Light is refracted', 'More', 'Less']]);

  const eyeRow = (y, title, fx, fix) => `<circle class="fn" cx="230" cy="${y}" r="42"/><path class="sr" d="M266 ${y - 22}A42 42 0 0 1 266 ${y + 22}"/><ellipse class="fb" cx="196" cy="${y}" rx="6" ry="18"/>` +
    `<path class="sy" style="stroke-width:1.4" d="M60 ${y - 14}H196L${fx} ${y}M60 ${y + 14}H196L${fx} ${y}"/>` +
    (fx < 272 ? `<path class="sy dash" style="stroke-width:1.4" d="M${fx} ${y}L272 ${y + (272 - fx) * 0.16}M${fx} ${y}L272 ${y - (272 - fx) * 0.16}"/>` : `<path class="sy dash" style="stroke-width:1.4" d="M272 ${y - 2}L${fx} ${y}L272 ${y + 2}"/>`) +
    `<circle class="dr" cx="${fx}" cy="${y}" r="3.5"/>` + T(14, y - 54, title, 'start', 'sm b') + fix;
  F['eye-defects'] = S(270, 'Short sight and long sight',
    eyeRow(76, 'Short sight (myopia): focus in front of the retina', 248,
      `<path class="fb" d="M346 52Q356 76 346 100H370Q360 76 370 52Z"/>` + T(358, 120, 'concave lens', 'middle', 'sm')) +
    eyeRow(206, 'Long sight (hyperopia): focus behind the retina', 300,
      `<ellipse class="fb" cx="358" cy="206" rx="9" ry="24"/>` + T(358, 248, 'convex lens', 'middle', 'sm')) +
    T(358, 24, 'Fix:', 'middle', 'sm b') + '');

  F['loop-temperature'] = LOOP('Control of body temperature', 'Body temp.\nabout 37 °C',
    ['Too hot', 'Thermo-\nregulatory\ncentre detects\nwarm blood', 'Sweating;\nvasodilation:\nmore heat lost'],
    ['Too cold', 'Thermo-\nregulatory\ncentre detects\ncold blood', 'Shivering;\nvaso-\nconstriction;\nno sweating']);
  F['loop-glucose'] = LOOP('Control of blood glucose', 'Normal blood\nglucose level',
    ['Blood glucose\ntoo high\n(after a meal)', 'Pancreas\nreleases\ninsulin', 'Glucose into\ncells; liver and\nmuscles store\nglycogen'],
    ['Blood glucose\ntoo low\n(exercise)', 'Pancreas\nreleases\nglucagon', 'Liver turns\nglycogen into\nglucose; into\nthe blood']);
  F['loop-water'] = LOOP('Control of water balance with ADH', 'Normal blood\nwater level',
    ['Blood too\nconcentrated', 'Pituitary\nreleases\nmore ADH', 'More water\nreabsorbed:\nsmall volume\nof urine'],
    ['Blood too\ndilute', 'Pituitary\nreleases\nless ADH', 'Less water\nreabsorbed:\nlarge volume\nof urine']);
  F['loop-thyroxine'] = LOOP('Control of thyroxine', 'Normal\nthyroxine level',
    ['Thyroxine\ntoo high', 'Pituitary\nreleases\nless TSH', 'Thyroid\nreleases less\nthyroxine'],
    ['Thyroxine\ntoo low', 'Pituitary\nreleases\nmore TSH', 'Thyroid\nreleases more\nthyroxine']);

  F['endocrine'] = S(300, 'Endocrine glands in the body',
    `<circle class="fn" cx="110" cy="44" r="30"/><rect class="fn" x="98" y="72" width="24" height="16" rx="4"/>` +
    `<path class="fn" d="M58 92Q110 80 162 92L156 250Q110 262 64 250Z"/><path class="k" d="M58 96L34 200M162 96L186 200"/>` +
    `<circle class="dp" cx="110" cy="48" r="5"/><path class="do" d="M100 84q10 8 20 0v8q-10 6-20 0z"/>` +
    `<path class="dy" d="M84 158l10-10l8 10zM118 158l10-10l8 10z"/><path class="dy" d="M100 180q22-8 40 0q-20 10-40 0z"/>` +
    `<circle class="dp" cx="90" cy="226" r="6"/><circle class="dp" cx="130" cy="226" r="6"/>` +
    L(114, 48, 214, 20, 'Pituitary gland', 'start', 'b') + T(218, 40, 'TSH, ADH, FSH, LH', 'start', 'sm') +
    L(120, 88, 214, 70, 'Thyroid', 'start', 'b') + T(218, 90, 'thyroxine', 'start', 'sm') +
    L(128, 152, 214, 120, 'Adrenal glands', 'start', 'b') + T(218, 140, 'adrenaline', 'start', 'sm') +
    L(138, 180, 214, 170, 'Pancreas', 'start', 'b') + T(218, 190, 'insulin, glucagon', 'start', 'sm') +
    L(136, 226, 214, 220, 'Ovaries', 'start', 'b') + T(218, 240, 'oestrogen, progesterone', 'start', 'sm') +
    T(218, 272, 'Testes (in males)', 'start', 'b') + T(218, 292, 'testosterone', 'start', 'sm'));

  F['diabetes-types'] = TB(['', 'Type 1 diabetes', 'Type 2 diabetes'], [
    ['Cause', 'The pancreas makes too little insulin', 'Body cells no longer respond to insulin'],
    ['Usually starts', 'In childhood', 'In adults (but increasingly in young people)'],
    ['Risk factor', 'Genetic; not linked to lifestyle', 'Obesity (also lack of exercise)'],
    ['Treatment', 'Insulin injections or pump; diet and exercise', 'Carbohydrate-controlled diet and exercise; sometimes drugs']]);

  F['kidney'] = S(256, 'How the kidney makes urine',
    `<path class="pr" d="M20 44H400"/>` + A(30, 20, 90, 20, 'r', 8) + T(96, 24, 'blood in', 'start', 'sm') +
    `<path class="py" d="M20 176H330Q360 176 360 206V236"/>` + A(372, 214, 372, 244, 'y', 8) + T(366, 252, 'urine → bladder', 'end', 'sm') +
    A(62, 58, 62, 162, 'o') + T(72, 96, '1 Filtration:', 'start', 'sm b') + T(72, 112, 'water, glucose,', 'start', 'sm') + T(72, 126, 'ions, urea', 'start', 'sm') + T(72, 142, 'forced out', 'start', 'sm') +
    A(186, 162, 186, 58, 'g') + A(262, 162, 262, 58, 'g') + A(338, 162, 338, 58, 'g') +
    T(262, 80, '2 Selective reabsorption:', 'middle', 'sm b') + T(192, 120, 'all\nglucose', 'start', 'sm') + T(268, 120, 'some\nions', 'start', 'sm') + T(344, 120, 'water\n(ADH)', 'start', 'sm') +
    T(20, 208, 'Proteins and blood cells are too big to be filtered.', 'start', 'sm') + T(20, 226, 'Urine = urea + excess water + excess ions.', 'start', 'sm b'));

  F['dialysis'] = S(226, 'Kidney dialysis',
    `<rect class="fr" x="20" y="40" width="380" height="54" rx="8"/><rect class="fb" x="20" y="104" width="380" height="54" rx="8"/>` +
    `<path class="k dash" style="stroke-width:3" d="M20 99H400"/>` +
    A(40, 30, 140, 30, 'r', 8) + T(146, 34, 'blood flows this way', 'start', 'sm') + A(380, 172, 280, 172, 'b', 8) + T(274, 176, 'dialysis fluid flows the other way', 'end', 'sm') +
    A(120, 72, 120, 126, 'y') + A(180, 72, 180, 126, 'y') + T(150, 66, 'urea, excess ions', 'middle', 'sm') +
    `<path class="k" d="M290 72v52M300 72v52"/>` + T(296, 66, 'glucose: no net', 'middle', 'sm') + T(296, 140, 'movement', 'middle', 'sm') +
    T(210, 200, 'Partially permeable membrane between them.', 'middle', 'sm') + T(210, 216, 'Fluid has no urea but the same glucose and useful ion levels as blood.', 'middle', 'sm'));

  F['kidney-treatments'] = TB(['', 'Dialysis', 'Kidney transplant'], [
    ['How often', '3–4 sessions a week, several hours each', 'One operation'],
    ['Advantages', 'Available to anyone; no rejection', 'A long-term cure; normal life and diet; cheaper in the long run'],
    ['Disadvantages', 'Time-consuming; restricted diet; expensive over time; risk of infection and blood clots', 'Shortage of donors; rejection, so immunosuppressant drugs for life (infection risk); surgery risks']]);

  F['menstrual'] = S(282, 'Hormone levels in the menstrual cycle', (() => {
    const X = d => r1(50 + d * 12.6);
    const P = pts => SM(pts.map(([d, y]) => [X(d), y]));
    return AX(50, 200, 360, 176, '', 'Hormone level') + T(300, 228, 'Day of the cycle', 'middle', 'sm') +
      `<path class="sb" d="${P([[0, 160], [3, 128], [7, 150], [11, 146], [13.5, 120], [16, 172], [22, 178], [28, 160]])}"/>` +
      `<path class="sr" d="${P([[0, 186], [9, 184], [12.4, 150], [13.6, 56], [14.8, 150], [17, 184], [28, 186]])}"/>` +
      `<path class="sp" d="${P([[0, 184], [5, 170], [10, 110], [12.4, 84], [14.5, 150], [18, 140], [21, 120], [25, 158], [28, 182]])}"/>` +
      `<path class="sg" d="${P([[0, 192], [13, 190], [16, 160], [20, 96], [23, 104], [26, 170], [28, 190]])}"/>` +
      T(X(13.6), 48, 'LH', 'middle', 'sm tr') + T(X(3), 118, 'FSH', 'middle', 'sm tb') + T(X(9.6), 84, 'oestrogen', 'end', 'sm tp') + T(X(20.5), 88, 'progesterone', 'middle', 'sm tg') +
      [0, 14, 28].map(d => T(X(d), 214, String(d), 'middle', 'sm')).join('') +
      `<rect class="fr" x="${X(0)}" y="236" width="${r1(X(4) - X(0))}" height="20" rx="4"/><rect class="fy" x="${X(4)}" y="236" width="${r1(X(14) - X(4))}" height="20" rx="4"/><rect class="fg" x="${X(14)}" y="236" width="${r1(X(28) - X(14))}" height="20" rx="4"/>` +
      `<path class="k dash" d="M${X(14)} 30V258"/>` + T(X(14), 272, 'ovulation (day 14)', 'middle', 'sm') +
      T(r1((X(0) + X(4)) / 2), 250, 'period', 'middle', 'sm') + T(r1((X(4) + X(14)) / 2), 250, 'lining builds up', 'middle', 'sm') + T(r1((X(14) + X(28)) / 2), 250, 'lining kept thick', 'middle', 'sm');
  })());

  F['menstrual-hormones'] = TB(['Hormone', 'Made in', 'What it does'], [
    ['FSH', 'Pituitary gland', 'Makes an egg mature in the ovary; stimulates the ovary to make oestrogen'],
    ['Oestrogen', 'Ovaries', 'Makes the uterus lining thicken; (HT) inhibits FSH and stimulates LH release'],
    ['LH', 'Pituitary gland', 'Triggers ovulation: the egg is released (about day 14)'],
    ['Progesterone', 'Ovaries (the empty follicle)', 'Keeps the uterus lining thick; (HT) inhibits FSH and LH. When it falls, the lining breaks down (period)']]);

  F['contraception'] = TB(['Method', 'Type', 'How it works'], [
    ['Pill (oral contraceptive)', 'Hormonal', 'Hormones inhibit FSH so no eggs mature'],
    ['Implant, injection, patch', 'Hormonal', 'Slowly release progesterone to stop eggs maturing and being released, for months or years'],
    ['Condom, diaphragm', 'Barrier', 'Stop sperm reaching the egg; condoms also protect against STIs'],
    ['Spermicide', 'Chemical', 'Kills or disables sperm'],
    ['IUD (coil)', 'Device', 'Stops an embryo implanting, or releases a hormone'],
    ['Abstinence', 'Natural', 'No sex around the time of ovulation'],
    ['Sterilisation', 'Surgical', 'Oviducts or sperm ducts are cut or tied']]);

  F['tropism'] = S(240, 'Auxin in phototropism and gravitropism',
    `<path class="kt" d="M20 212H170"/><path class="pg" style="stroke-width:12" d="M88 210C88 140 100 96 128 56"/>` +
    [[82, 190], [82, 160], [86, 132], [94, 104], [106, 80]].map(([x, y]) => `<circle class="dp" cx="${x}" cy="${y}" r="3.5"/>`).join('') +
    A(196, 70, 150, 70, 'y') + A(196, 96, 150, 96, 'y') + T(196, 60, 'light', 'end', 'sm') +
    T(96, 232, 'Shoot bends towards light', 'middle', 'sm b') +
    `<path class="kt" d="M230 50H410"/><path class="pg" style="stroke-width:10" d="M250 54C300 54 340 70 352 130"/>` +
    [[290, 66], [320, 76], [340, 92], [350, 112]].map(([x, y]) => `<circle class="dp" cx="${x}" cy="${y}" r="3.5"/>`).join('') +
    A(390, 120, 390, 176) + T(396, 196, 'gravity', 'end', 'sm') + T(320, 232, 'Root bends down', 'middle', 'sm b') +
    `<circle class="dp" cx="240" cy="16" r="4"/>` + T(250, 20, 'auxin', 'start', 'sm'));

  F['plant-hormones'] = TB(['Hormone', 'Natural role', 'Uses (HT)'], [
    ['Auxin', 'Controls phototropism and gravitropism (unequal growth)', 'Selective weed killers; rooting powder for cuttings; growth in tissue culture'],
    ['Gibberellins', 'Start seed germination', 'End seed dormancy; make plants flower; bigger fruit (e.g. seedless grapes)'],
    ['Ethene', 'Controls cell division and fruit ripening', 'Ripen fruit at the right time during storage and transport']]);

  /* ============ 4.6 Inheritance, variation and evolution ============ */
  F['meiosis'] = S(236, 'Meiosis makes four different gametes',
    `<circle class="fn" cx="50" cy="104" r="40"/>` + CH(38, 96, 'sp', 12) + CH(50, 100, 'so', 12) + CH(62, 92, 'sp', 7) + CH(58, 116, 'so', 7) +
    A(94, 104, 110, 104) +
    `<circle class="fn" cx="156" cy="104" r="42"/>` + XCH(142, 96, 'sp', 11) + XCH(160, 102, 'so', 11) + XCH(170, 90, 'sp', 7) + XCH(152, 122, 'so', 7) +
    A(198, 92, 220, 70) + A(198, 116, 220, 138) +
    `<circle class="fn" cx="252" cy="56" r="30"/>` + XCH(244, 56, 'sp', 10) + XCH(262, 54, 'so', 6) +
    `<circle class="fn" cx="252" cy="152" r="30"/>` + XCH(244, 152, 'so', 10) + XCH(262, 150, 'sp', 6) +
    A(284, 46, 318, 28) + A(284, 66, 318, 82) + A(284, 142, 318, 128) + A(284, 162, 318, 182) +
    [[340, 24, 'sp', 'so'], [340, 82, 'sp', 'so'], [340, 128, 'so', 'sp'], [340, 184, 'so', 'sp']].map(([x, y, a, b], i) => `<circle class="fn" cx="${x}" cy="${y}" r="20"/>` + CH(x - 5, y, i % 2 ? b : a, 9) + CH(x + 6, y, i % 2 ? a : b, 5)).join('') +
    T(50, 168, 'Body cell:\n2 sets of\nchromosomes', 'middle', 'sm') + T(156, 168, 'DNA copied', 'middle', 'sm') + T(252, 214, 'Divides twice', 'middle', 'sm') + T(380, 220, '4 gametes,\n1 set each', 'end', 'sm'));

  F['mitosis-meiosis'] = TB(['', 'Mitosis', 'Meiosis'], [
    ['Used for', 'Growth, repair, asexual reproduction', 'Making gametes (sperm, eggs, pollen)'],
    ['Where', 'All over the body', 'Reproductive organs (testes, ovaries, anthers)'],
    ['Number of divisions', 'One', 'Two'],
    ['Cells made', '2', '4'],
    ['Chromosomes in each', 'Full set (46 in humans)', 'Half (23 in humans)'],
    ['Genetically', 'Identical to the parent cell', 'All different from each other']]);

  F['sexual-asexual'] = TB(['', 'Sexual reproduction', 'Asexual reproduction'], [
    ['Parents', 'Two', 'One'],
    ['Gametes', 'Yes, made by meiosis, then they fuse', 'No; only mitosis'],
    ['Offspring', 'Genetically different (variation)', 'Clones: genetically identical'],
    ['Advantages', 'Variation helps a species survive changes in the environment; allows selective breeding', 'Fast; no mate needed; saves time and energy; many offspring when conditions are good'],
    ['Disadvantages', 'Slower; needs a mate; uses more energy', 'No variation: one disease or change could wipe out the whole population']]);

  F['dna'] = S(300, 'Structure of DNA', (() => {
    let out = '';
    const y1 = x => 110 - 44 * Math.sin((x - 20) / 30), y2 = x => 110 + 44 * Math.sin((x - 20) / 30);
    const pairs = [['dr', 'db'], ['dg', 'dy'], ['db', 'dr'], ['dy', 'dg']];
    for (let x = 28; x < 300; x += 14) {
      const a = y1(x), b = y2(x), m = (a + b) / 2, [c1, c2] = pairs[Math.round(x / 14) % 4];
      if (Math.abs(a - b) < 6) continue;
      out += `<path class="${c1.replace('d', 's')}" style="stroke-width:4" d="M${x} ${r1(a)}L${x} ${r1(m)}"/><path class="${c2.replace('d', 's')}" style="stroke-width:4" d="M${x} ${r1(m)}L${x} ${r1(b)}"/>`;
    }
    const strand = f => 'M' + Array.from({ length: 57 }, (_, i) => { const x = 20 + i * 5; return `${x} ${r1(f(x))}`; }).join('L');
    return out + `<path class="k" style="stroke-width:3" d="${strand(y1)}"/><path class="k" style="stroke-width:3" d="${strand(y2)}"/>` +
      L(70, r1(y1(70)), 330, 40, 'Sugar–phosphate\nbackbone', 'start', 'sm') + L(140, 100, 330, 110, 'Complementary\nbase pair', 'start', 'sm') +
      T(330, 160, 'A pairs with T', 'start', 'sm b') + T(330, 178, 'C pairs with G', 'start', 'sm b') +
      `<circle class="fy" cx="56" cy="252" r="16"/>` + T(56, 257, 'P', 'middle', 'b') + `<path class="k" d="M72 252H96"/>` +
      `<path class="fo" d="M120 232L140 246L132 270H108L100 246Z"/>` + `<path class="k" d="M140 252H160"/><rect class="fg" x="160" y="238" width="70" height="28" rx="6"/>` + T(195, 257, 'base', 'middle', 'sm') +
      T(56, 288, 'phosphate', 'middle', 'sm') + T(120, 288, 'sugar', 'middle', 'sm') + T(244, 248, '= one nucleotide', 'start', 'sm b') + T(244, 266, 'base: A, T, C or G', 'start', 'sm');
  })());

  F['protein-synthesis'] = S(250, 'Protein synthesis',
    `<circle class="fn" cx="80" cy="118" r="70"/>` + T(80, 66, 'Nucleus', 'middle', 'sm') +
    `<path class="k" d="M44 104h70M44 124h70"/>` + [52, 62, 72, 82, 92, 102].map((x, i) => `<path class="${['sr', 'sb', 'sg', 'sy', 'sb', 'sr'][i]}" style="stroke-width:3" d="M${x} 104V124"/>`).join('') +
    `<path class="sp" d="M70 140H150Q200 140 226 162H300"/>` + [80, 92, 104, 116, 128, 140, 236, 248, 260, 272, 284].map(x => `<path class="kt" d="M${x} ${x < 200 ? 140 : 162}v6"/>`).join('') +
    `<ellipse class="fo" cx="262" cy="170" rx="36" ry="18"/><ellipse class="fo" cx="262" cy="146" rx="26" ry="13"/>` +
    [[288, 120, 'dr'], [304, 104, 'db'], [324, 94, 'dg'], [346, 90, 'dy'], [368, 94, 'dp'], [388, 104, 'do']].map(([x, y, c]) => `<circle class="${c}" cx="${x}" cy="${y}" r="8"/>`).join('') +
    `<path class="kt" d="M340 214V196M330 214h20"/><circle class="dg" cx="340" cy="190" r="8"/>` + A(332, 206, 300, 186, '', 7) +
    T(110, 210, '1 A copy of the gene', 'middle', 'sm') + T(110, 224, '(mRNA template) is made', 'middle', 'sm') + T(196, 114, '2 mRNA leaves', 'middle', 'sm') + T(196, 128, 'the nucleus', 'middle', 'sm') +
    T(262, 210, '3 Ribosome reads it', 'middle', 'sm') + T(262, 224, '3 bases at a time', 'middle', 'sm') + T(372, 232, '4 Carrier brings', 'middle', 'sm') + T(372, 246, 'an amino acid', 'middle', 'sm') +
    T(352, 54, '5 The amino acid chain', 'middle', 'sm') + T(352, 70, 'folds into a protein', 'middle', 'sm'));

  F['punnett-bb'] = TB(['', 'B', 'b'], [['B', 'BB (brown)', 'Bb (brown)'], ['b', 'Bb (brown)', 'bb (blue)']]);
  F['punnett-test'] = TB(['', 'B', 'b'], [['b', 'Bb (brown)', 'bb (blue)'], ['b', 'Bb (brown)', 'bb (blue)']]);
  F['punnett-cf'] = TB(['', 'F', 'f'], [['F', 'FF (healthy)', 'Ff (carrier)'], ['f', 'Ff (carrier)', 'ff (cystic fibrosis)']]);
  F['punnett-xy'] = TB(['', 'X (from mum)', 'X (from mum)'], [['X (from dad)', 'XX (girl)', 'XX (girl)'], ['Y (from dad)', 'XY (boy)', 'XY (boy)']]);

  F['pedigree'] = S(236, 'A family tree for cystic fibrosis',
    `<rect class="fn" x="86" y="24" width="32" height="32" rx="2"/><path class="fb" d="M86 24h16v32h-16z"/><circle class="fn" cx="196" cy="40" r="16"/><path class="fb" d="M196 24A16 16 0 0 0 196 56Z"/>` +
    `<path class="k" d="M118 40H180M149 40V96M64 96H234M64 96V120M149 96V120M234 96V120"/>` +
    `<rect class="fn" x="48" y="120" width="32" height="32" rx="2"/><circle class="fb" cx="149" cy="136" r="16"/><rect class="fn" x="218" y="120" width="32" height="32" rx="2"/><path class="fb" d="M218 120h16v32h-16z"/>` +
    T(102, 78, 'Ff', 'middle', 'sm b') + T(196, 78, 'Ff', 'middle', 'sm b') + T(64, 172, 'FF or Ff', 'middle', 'sm') + T(149, 172, 'ff', 'middle', 'sm b') + T(234, 172, 'Ff', 'middle', 'sm') +
    `<rect class="fn" x="300" y="26" width="18" height="18" rx="2"/>` + T(326, 40, 'male', 'start', 'sm') + `<circle class="fn" cx="309" cy="66" r="9"/>` + T(326, 70, 'female', 'start', 'sm') +
    `<rect class="fn" x="300" y="88" width="18" height="18" rx="2"/><path class="fb" d="M300 88h9v18h-9z"/>` + T(326, 102, 'carrier', 'start', 'sm') +
    `<rect class="fb" x="300" y="118" width="18" height="18" rx="2"/>` + T(326, 132, 'has CF', 'start', 'sm') +
    T(10, 206, 'Two carriers (Ff) can have a child with cystic fibrosis (ff):', 'start', 'sm') + T(10, 222, 'the chance is 1 in 4 for each child.', 'start', 'sm'));

  F['natural-selection'] = FV('Evolution by natural selection', [
    ['1 Variation: individuals in a population differ\n(different alleles, from mutations)', 'fp'],
    ['2 Competition: for food, mates, territory;\nthreats from predators and disease', 'fo'],
    ['3 Those best suited to the environment\nare more likely to survive', 'fy'],
    ['4 They breed and pass on their alleles', 'fg'],
    ['5 Over many generations the useful alleles\nbecome more common in the population', 'fb']], { w: 380 });

  F['selective-breeding'] = FV('Selective breeding', [
    ['Choose parents with the characteristic you want', 'fy'],
    ['Breed them together', 'fn'],
    ['Choose the offspring with the most of that characteristic', 'fy'],
    ['Breed them together', 'fn'],
    ['Repeat over many generations until all\noffspring show the characteristic', 'fg']], { w: 380, x: 10, loop: 'repeat' });

  F['genetic-engineering'] = S(300, 'Genetic engineering with a plasmid',
    `<rect class="fn" x="16" y="30" width="190" height="18" rx="4"/><rect class="fy" x="86" y="30" width="44" height="18" rx="2"/>` +
    `<path class="sr" d="M86 22V56M130 22V56"/>` + T(110, 76, 'Enzymes cut out the gene', 'middle', 'sm') + T(110, 16, 'Human DNA', 'middle', 'sm') +
    `<path class="sp" d="M346 30A28 28 0 1 1 318 56"/>` + T(330, 98, 'Plasmid cut open by', 'middle', 'sm') + T(330, 112, 'the same enzyme', 'middle', 'sm') +
    A(110, 86, 186, 138) + A(320, 120, 244, 140) +
    `<circle class="sp" cx="214" cy="164" r="28"/><path class="sy" style="stroke-width:6" d="M196 142A28 28 0 0 1 232 142"/>` + T(214, 210, 'Gene inserted into the plasmid', 'middle', 'sm') + T(214, 224, '(enzymes join it in): the vector', 'middle', 'sm') +
    A(214, 232, 214, 250) +
    `<rect class="fg" x="132" y="254" width="164" height="40" rx="20"/><circle class="sp" cx="236" cy="274" r="10"/><path class="sy" style="stroke-width:4" d="M229 267A10 10 0 0 1 243 267"/>` +
    T(300, 268, 'into a bacterium →', 'start', 'sm') + T(300, 284, 'it makes the protein', 'start', 'sm'));

  F['adult-cloning'] = FV('Adult cell cloning', [
    ['Take a body cell (e.g. skin) from the animal to be\ncloned; remove its nucleus', 'fb'],
    ['Take an unfertilised egg cell from another animal;\nremove and discard its nucleus', 'fy'],
    ['Put the body cell nucleus into the empty egg cell', 'fp'],
    ['An electric shock makes the egg cell divide\ninto an embryo', 'fo'],
    ['Put the embryo into the uterus of a surrogate mother:\nthe offspring is a clone of the first animal', 'fg']], { w: 400 });

  F['cloning-methods'] = TB(['Method', 'How', 'Used for'], [
    ['Cuttings', 'Cut a piece of stem with leaves and plant it', 'Gardeners making many identical plants cheaply'],
    ['Tissue culture', 'Small groups of cells grown on a nutrient medium (with plant hormones)', 'Rare and endangered plants; nurseries producing many identical plants'],
    ['Embryo transplants', 'Split an early embryo before its cells specialise; put the identical embryos into host mothers', 'Farm animals with good characteristics'],
    ['Adult cell cloning', 'Body cell nucleus put into an empty egg cell; electric shock; embryo into a surrogate', 'Dolly the sheep (1996); possibly saving endangered species']]);

  F['speciation'] = FV('How a new species forms', [
    ['One population of a species', 'fn'],
    ['Isolation: the population is split, e.g. by a river,\nmountain range or sea, so the groups can’t interbreed', 'fy'],
    ['Different conditions on each side: natural selection\nfavours different alleles in each group', 'fo'],
    ['Over many generations the groups become so different\nthat they can no longer interbreed to make fertile offspring', 'fp'],
    ['Two different species', 'fg']], { w: 400 });

  F['evo-tree'] = S(236, 'An evolutionary tree',
    `<path class="k" style="stroke-width:2.4" d="M30 120H80M80 60V180M80 60H150M80 180H150M150 30V100M150 30H380M150 100H230M230 80V120M230 80H380M230 120H380M150 160V200M150 160H380M150 200H380"/>` +
    ['A', 'B', 'C', 'D', 'E'].map((t, i) => T(390, [34, 84, 124, 164, 204][i], t, 'start', 'b')).join('') +
    `<circle class="dy" cx="30" cy="120" r="5"/>` + L(30, 120, 30, 160, 'Common\nancestor', 'middle', 'sm') + `<circle class="dr" cx="230" cy="100" r="5"/>` + L(230, 100, 268, 62, 'B and C split most recently', 'start', 'sm') +
    A(30, 224, 380, 224) + T(206, 218, 'time', 'middle', 'sm'));

  F['classification'] = S(260, 'Levels of classification',
    [['Kingdom', 'Animalia'], ['Phylum', 'Chordata'], ['Class', 'Mammalia'], ['Order', 'Primates'], ['Family', 'Hominidae'], ['Genus', 'Homo'], ['Species', 'sapiens']].map(([t, e], i) => {
      const w = 400 - i * 36, x = (420 - w) / 2, y = 6 + i * 36;
      return `<rect class="${['fp', 'fb', 'fg', 'fy', 'fo', 'fr', 'fr'][i]}" x="${x}" y="${y}" width="${w}" height="30" rx="8"/>` + T(210, y + 20, `<tspan class="b">${t}</tspan>: ${e}`, 'middle', '');
    }).join(''));

  F['resistance'] = S(186, 'How antibiotic resistance spreads', (() => {
    const dish = (x, grey, red, seed) => `<circle class="fn" cx="${x}" cy="66" r="44"/>` + DOTS(grey, x - 30, x + 30, 36, 96, seed, 'dn', 4) + DOTS(red, x - 30, x + 30, 36, 96, seed + 7, 'dr', 4.4);
    return dish(52, 14, 1, 3) + A(98, 66, 112, 66) + dish(158, 3, 1, 9) + A(204, 66, 218, 66) + dish(264, 0, 2, 13) + A(310, 66, 324, 66) + dish(370, 0, 14, 21) +
      T(52, 130, 'A mutation\nmakes one\nresistant', 'middle', 'sm') + T(158, 130, 'Antibiotic kills\nthe others', 'middle', 'sm') + T(264, 130, 'Resistant ones\nsurvive', 'middle', 'sm') + T(370, 130, 'They reproduce:\na resistant\nstrain spreads', 'middle', 'sm');
  })());


  /* ============ 4.7 Ecology ============ */
  F['food-chain'] = S(160, 'A food chain',
    FH([['Grass\n(producer)', 'fg'], ['Rabbit\n(primary\nconsumer)', 'fy'], ['Fox\n(secondary\nconsumer)', 'fo']], 14, 72, 40) +
    T(210, 112, 'Arrows mean “is eaten by”: they show the transfer of biomass (energy).', 'middle', 'sm') +
    T(70, 138, 'trophic level 1', 'middle', 'sm') + T(210, 138, 'trophic level 2', 'middle', 'sm') + T(350, 138, 'trophic level 3', 'middle', 'sm'));

  F['predator-prey'] = S(236, 'Predator and prey population cycles',
    AX(50, 196, 356, 176, 'Time', 'Population size') +
    `<path class="sg" d="${SM(Array.from({ length: 36 }, (_, i) => { const x = 52 + i * 10; return [x, r1(110 - 44 * Math.sin((x - 52) / 170 * 2 * Math.PI))]; }))}"/>` +
    `<path class="sr" d="${SM(Array.from({ length: 36 }, (_, i) => { const x = 52 + i * 10; return [x, r1(150 - 26 * Math.sin((x - 94) / 170 * 2 * Math.PI))]; }))}"/>` +
    T(96, 52, 'prey', 'middle', 'sm tg') + T(150, 116, 'predators', 'start', 'sm tr') +
    '');

  F['sampling'] = S(214, 'Random quadrats and a transect',
    `<rect class="fg" x="10" y="20" width="180" height="150" rx="10"/>` +
    [[30, 40], [120, 34], [74, 92], [150, 108], [36, 130], [100, 140]].map(([x, y]) => `<rect class="fn" x="${x}" y="${y}" width="22" height="22"/>`).join('') +
    T(100, 192, 'Random quadrats (random', 'middle', 'sm') + T(100, 206, 'coordinates): population size', 'middle', 'sm') +
    `<circle class="fg" cx="248" cy="64" r="34"/><rect class="fo" x="242" y="96" width="12" height="40"/>` +
    `<path class="k" d="M234 150H410"/>` + [240, 276, 312, 348, 384].map(x => `<rect class="fn" x="${x}" y="138" width="22" height="22"/>`).join('') +
    A(300, 112, 400, 112, 'y', 8) + T(350, 104, 'shade → light', 'middle', 'sm') +
    T(322, 192, 'Transect: quadrats at regular', 'middle', 'sm') + T(322, 206, 'intervals: how distribution changes', 'middle', 'sm'));

  F['carbon-cycle'] = S(298, 'The carbon cycle',
    B(150, 8, 120, 36, 'CO₂ in the air', 'fb') + B(8, 118, 118, 44, 'Green plants\nand algae', 'fg', 'sm') + B(150, 118, 120, 44, 'Animals', 'fo') +
    B(296, 118, 118, 44, 'Decomposers\n(microorganisms)', 'fp', 'sm') + B(150, 224, 120, 44, 'Dead organisms\nand waste', 'fn', 'sm') + B(296, 224, 118, 44, 'Fossil fuels', 'fy') +
    A(160, 46, 62, 116, 'g') + T(84, 74, 'photosynthesis', 'end', 'sm') +
    A(96, 116, 176, 48, 'o') + T(132, 102, 'respiration', 'start', 'sm') +
    A(128, 140, 148, 140) + T(138, 180, 'feeding', 'middle', 'sm') + `<path class="ld" d="M138 168V144"/>` +
    A(226, 116, 226, 48, 'o') + T(232, 86, 'respiration', 'start', 'sm') +
    A(340, 116, 264, 48, 'o') + T(318, 74, 'respiration', 'start', 'sm') +
    A(60, 164, 148, 236) + T(92, 214, 'death', 'end', 'sm') +
    A(210, 164, 210, 222) + T(206, 200, 'death, waste', 'end', 'sm') +
    A(272, 232, 326, 164) + T(306, 206, 'decay', 'start', 'sm') +
    A(272, 254, 294, 254) + T(283, 290, 'no decay: millions of years', 'middle', 'sm') +
    AQ(414, 228, 440, 40, 274, 24, 'r') + T(412, 104, 'combustion', 'end', 'sm'));

  F['water-cycle'] = S(232, 'The water cycle',
    `<rect class="fb" x="230" y="176" width="180" height="46" rx="6"/><path class="fg" d="M10 222V170L80 140L150 160L232 180V222Z"/>` +
    `<circle class="fy" cx="380" cy="34" r="18"/><path class="fn" d="M150 58C140 40 168 28 182 38C190 20 226 22 230 42C250 38 262 58 248 66H156C146 66 144 60 150 58Z"/>` +
    `<rect class="fo" x="66" y="112" width="8" height="34"/><circle class="fg" cx="70" cy="100" r="18"/>` +
    A(320, 172, 252, 76, 'b') + T(300, 120, 'evaporation', 'start', 'sm') +
    A(86, 86, 150, 64, 'g') + T(70, 64, 'transpiration', 'middle', 'sm') +
    `<path class="sb dash" d="M166 72L150 110M186 72L170 110M206 72L190 110"/>` + T(214, 104, 'precipitation', 'start', 'sm') +
    T(200, 16, 'condensation: clouds form', 'middle', 'sm') + A(160, 174, 226, 196, 'b') + T(150, 214, 'rivers and run-off', 'end', 'sm'));

  F['pyramid'] = S(206, 'A pyramid of biomass',
    [[380, 'fg', 'Producers (grass): 2000 kg'], [170, 'fy', 'Primary: 200 kg'], [70, 'fo', 'Secondary: 20 kg'], [26, 'fr', 'Tertiary: 2 kg']].map(([w, c, t], i) => {
      const y = 160 - i * 40, x = (420 - w) / 2;
      return `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="34" rx="4"/>` + (i === 0 ? T(210, y + 22, t, 'middle', 'sm') : T(x + w + 8, y + 22, t, 'start', 'sm'));
    }).join(''));

  F['biomass-losses'] = S(226, 'Why biomass is lost between trophic levels',
    B(8, 92, 92, 40, 'Grass', 'fg') + `<path class="sg" style="stroke-width:14" d="M104 112H150"/>` + A(146, 112, 158, 112, 'g', 16) +
    B(162, 92, 96, 40, 'Rabbit', 'fy') + `<path class="so" style="stroke-width:3" d="M262 112H306"/>` + A(300, 112, 314, 112, 'o') + B(318, 92, 94, 40, 'Fox', 'fo') +
    T(290, 146, 'about 10%', 'middle', 'sm b') +
    A(210, 90, 210, 46) + T(210, 18, 'Respiration: glucose used,', 'middle', 'sm') + T(210, 34, 'energy released as heat', 'middle', 'sm') +
    A(190, 134, 150, 182) + T(140, 200, 'Egestion: faeces', 'middle', 'sm') + T(140, 214, '(not digested)', 'middle', 'sm') +
    A(236, 134, 280, 182) + T(296, 200, 'Excretion: urea in', 'middle', 'sm') + T(296, 214, 'urine, CO₂, water', 'middle', 'sm'));

  F['adaptations'] = TB(['Type', 'Meaning', 'Examples'], [
    ['Structural', 'Body features', 'Thick fur and fat (polar bear); small ears to reduce heat loss; camel’s wide feet; cactus spines (leaves) to cut water loss'],
    ['Behavioural', 'How it acts', 'Migration; hibernation; desert animals active at night'],
    ['Functional', 'Processes inside the body', 'Concentrated urine to save water; making antifreeze proteins; hibernating with a low metabolic rate'],
    ['Extremophiles', 'Live in extreme conditions', 'Bacteria in hot springs or deep-sea vents (high temperature and pressure); organisms in very salty lakes']]);

  F['decay-factors'] = TB(['Factor', 'Effect on decay', 'Why'], [
    ['Temperature', 'Faster when warm, up to an optimum; stops if too hot', 'Decomposers’ enzymes work faster; too hot denatures them'],
    ['Water', 'Faster when moist', 'Decomposers need water to grow and for enzymes to work'],
    ['Oxygen', 'Faster with oxygen', 'Most decomposers respire aerobically; without oxygen, anaerobic decay makes methane'],
    ['Number of decomposers', 'More decomposers, faster decay', 'More enzymes digesting the material']]);

  F['env-change'] = TB(['Change', 'Example of an effect on distribution'], [
    ['Temperature', 'Species move towards the poles or uphill as the climate warms'],
    ['Water availability', 'Droughts or floods change which plants and animals can live in an area'],
    ['Atmospheric gases', 'Lichens can’t grow where there is sulfur dioxide pollution'],
    ['Causes', 'Changes can be seasonal, geographic, or caused by human activity']]);
})();
