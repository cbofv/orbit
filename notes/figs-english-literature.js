/* The Orchard: diagrams and summary tables for the English Literature notes
   (AQA GCSE English Literature 8702).
   Each entry in window.NOTE_FIGS is an SVG drawing or an HTML table. A subtopic shows one with
   figs: [[where, key, caption]] in notes/english-literature.js (see figHTML() in app.js).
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

  /* ============ Exam skills (all texts) ============ */
  F['e-ao-table'] = TB(['Objective', 'What it rewards', 'Where it is tested'], [
    ['AO1', 'A personal, critical response with an argument; well-chosen quotations used as evidence', 'Every question'],
    ['AO2', 'Analysis of language, form and structure, and their effects, using subject terms', 'Every question (the only AO in the unseen 8-mark question)'],
    ['AO3', 'Links between the text and the contexts in which it was written and received', 'Shakespeare, 19th-century novel, modern text, anthology (not unseen poetry)'],
    ['AO4', 'Spelling, punctuation, grammar and vocabulary (4 marks)', 'Shakespeare and the modern text only'],
  ]);

  F['e-papers'] = TB(['Paper', 'Section', 'Marks', 'Time to spend'], [
    ['Paper 1 (1 hr 45)', 'A: Macbeth (extract, then whole play)', '30 + 4 AO4', 'about 50 minutes'],
    ['', 'B: A Christmas Carol (extract, then whole novel)', '30', 'about 50 minutes'],
    ['Paper 2 (2 hr 15)', 'A: An Inspector Calls (choice of two questions)', '30 + 4 AO4', 'about 45 minutes'],
    ['', 'B: Power and conflict (compare a named poem with one other)', '30', 'about 45 minutes'],
    ['', 'C: Unseen poetry (24-mark essay + 8-mark comparison)', '24 + 8', 'about 45 minutes'],
  ]);

  F['e-essay-plan'] = FV('How to build a literature essay', [
    ['Introduction: your thesis, answering the question\nand naming the writer’s purpose', 'fp'],
    ['Paragraph point (repeat 3–4 times): an idea\nthat answers the question', 'fb'],
    ['Evidence: a short, embedded quotation', 'fn'],
    ['Analysis: the method, a key word, its effect', 'fy'],
    ['Context: why the writer made this choice (AO3)', 'fg'],
    ['Link: back to the question and the whole text', 'fb'],
    ['Conclusion: the writer’s big message', 'fp'],
  ], { w: 380 });

  /* ============ Macbeth ============ */
  F['e-mac-timeline'] = FV('Macbeth act by act', [
    ['Act 1: the prophecies. Lady Macbeth persuades\nMacbeth to murder Duncan.', 'fp'],
    ['Act 2: Duncan is murdered offstage.\nMalcolm and Donalbain flee; Macbeth is crowned.', 'fr'],
    ['Act 3: Banquo is murdered, Fleance escapes.\nBanquo’s ghost at the banquet.', 'fr'],
    ['Act 4: the apparitions. Macduff’s family\nis slaughtered; Malcolm tests Macduff.', 'fo'],
    ['Act 5: Lady Macbeth sleepwalks and dies. Birnam Wood\ncomes; Macduff kills Macbeth; Malcolm is king.', 'fg'],
  ], { w: 408 });

  F['e-mac-arc'] = (() => {
    const X = a => 70 + (a - 1) * 80, Y = v => 200 - v * 1.6;
    const mac = [[1, 25], [2, 45], [3, 75], [4, 95], [5, 90]], lady = [[1, 95], [2, 90], [3, 50], [4, 20], [5, 5]];
    let o = AX(70, 200, 345, 185, '', '') + `<text class="sm" transform="rotate(-90 22 110)" x="22" y="110" text-anchor="middle">Control and ruthlessness</text>`;
    for (let a = 1; a <= 5; a++) o += T(X(a), 220, 'Act ' + a, 'middle', 'sm');
    return S(250, 'Macbeth and Lady Macbeth swap places',
      o + `<path class="sr" d="${SM(mac.map(([a, v]) => [X(a), Y(v)]))}"/>` + `<path class="sp" d="${SM(lady.map(([a, v]) => [X(a), Y(v)]))}"/>` +
      T(X(5) + 6, Y(90) + 20, 'Macbeth', 'end', 'tr') + T(X(1) + 8, Y(95) - 10, 'Lady Macbeth', 'start', 'tp') +
      L(X(3), Y(62), X(3.4), Y(112), 'they swap places (Act 3)', 'start', 'sm') +
      T(X(1) + 6, Y(25) + 18, 'hesitant', 'start', 'sm') + T(X(3.6), Y(5) - 6, 'guilt, sleepwalking, death', 'end', 'sm'));
  })();

  F['e-mac-chars'] = (() => {
    const bx = (x, y, t, c) => B(x, y, 128, 52, t, c, 'sm');
    return S(290, 'Macbeth: who is who',
      bx(6, 10, 'The Witches\nprophecies', 'fp') + bx(146, 10, 'Duncan, King\nmurdered in 2.2', 'fy') + bx(286, 10, 'Malcolm, his son\nking at the end', 'fy') +
      bx(6, 120, 'Macbeth\nThane of Glamis', 'fr') + bx(146, 120, 'Banquo\nmurdered in 3.3', 'fb') + bx(286, 120, 'Macduff\nkills Macbeth (5.8)', 'fg') +
      bx(6, 228, 'Lady Macbeth\ndies in 5.5', 'fr') + bx(146, 228, 'Fleance\nescapes', 'fb') + bx(286, 228, 'Lady Macduff and\nson: killed in 4.2', 'fg') +
      A(70, 64, 70, 116, 'p') + A(210, 64, 210, 118, 'r') +
      PL([[70, 174], [70, 226]], 'k') + A(210, 174, 210, 226) + PL([[350, 174], [350, 226]], 'k') + PL([[350, 64], [350, 118]], 'k dash') +
      T(79, 96, 'tempt', 'start', 'sm') + T(218, 98, 'trusts', 'start', 'sm') + T(79, 206, 'married', 'start', 'sm') + T(218, 206, 'son', 'start', 'sm') + T(359, 206, 'family', 'start', 'sm') + T(359, 96, 'allies', 'start', 'sm'), 420);
  })();

  F['e-tragedy'] = TB(['Term', 'Meaning', 'In Macbeth'], [
    ['Tragic hero', 'a high-status, admirable figure who falls', '“brave Macbeth”, a war hero and thane'],
    ['Hamartia', 'the fatal flaw', 'his “vaulting ambition”'],
    ['Peripeteia', 'the reversal of fortune', 'from king to hunted tyrant'],
    ['Anagnorisis', 'the moment of recognition', '“Tomorrow, and tomorrow…”; learning Macduff was “untimely ripped”'],
    ['Catharsis', 'the audience’s release of pity and fear', 'order is restored under Malcolm'],
  ]);

  F['e-mac-context'] = TB(['Date', 'Event', 'Link to the play'], [
    ['1590', 'North Berwick witch trials: witches accused of raising storms against James', 'the Witches and their storms'],
    ['1597', 'James publishes Daemonologie, a book about witchcraft', 'a real fear for the audience'],
    ['1603', 'James VI of Scotland becomes James I of England', 'a Scottish play for a Scottish king'],
    ['1605', 'The Gunpowder Plot to blow up James and Parliament fails', 'treason and regicide'],
    ['1606', 'Trial of Father Garnet, who defended equivocation', 'the Porter’s “equivocator”'],
    ['c. 1606', 'Macbeth probably first performed', 'Banquo, James’s supposed ancestor, is kept noble'],
  ]);

  F['e-chain'] = FV('The Great Chain of Being', [
    ['God', 'fy'], ['Angels', 'fy'], ['The King (chosen by God)', 'fr'], ['Nobles', 'fb'], ['Ordinary people', 'fb'], ['Animals, plants and rocks', 'fg'],
  ], { w: 260, x: 20, loop: 'Murdering the king\nbreaks the chain,\nso nature itself\nrebels (2.4)' });

  F['e-mac-imagery'] = TB(['Image', 'Example', 'What it shows'], [
    ['Blood', '“Will all great Neptune’s ocean wash this blood / Clean from my hand?” (2.2)', 'guilt that cannot be washed away'],
    ['Darkness', '“Stars, hide your fires” (1.4)', 'evil hiding from God and from itself'],
    ['Sleep', '“Macbeth does murder sleep” (2.2)', 'innocence and peace, destroyed by guilt'],
    ['Clothing', '“like a giant’s robe / Upon a dwarfish thief” (5.2)', 'a stolen title that does not fit'],
    ['Disorder in nature', 'Duncan’s horses turn wild and eat each other (2.4)', 'regicide breaks the natural order'],
  ]);

  /* ============ A Christmas Carol ============ */
  F['e-acc-staves'] = FV('A Christmas Carol: five staves', [
    ['Stave 1, Marley’s Ghost: Scrooge’s meanness;\nMarley’s warning, wearing his chain', 'fn'],
    ['Stave 2, The First of the Three Spirits: Christmas Past;\nthe lonely boy, Fezziwig, Belle', 'fy'],
    ['Stave 3, The Second of the Three Spirits: Christmas Present;\nthe Cratchits, Fred, Ignorance and Want', 'fg'],
    ['Stave 4, The Last of the Spirits: Christmas Yet to Come;\nan unmourned death, Tiny Tim’s death', 'fp'],
    ['Stave 5, The End of It: Scrooge transformed,\ngenerous and joyful', 'fr'],
  ], { w: 408 });

  F['e-acc-arc'] = (() => {
    const X = a => 70 + (a - 1) * 80, Y = v => 200 - v * 1.6;
    const pts = [[1, 5], [2, 30], [3, 55], [4, 80], [5, 100]];
    let o = AX(70, 200, 345, 185, '', '') + `<text class="sm" transform="rotate(-90 22 110)" x="22" y="110" text-anchor="middle">Warmth and generosity</text>`;
    for (let a = 1; a <= 5; a++) o += T(X(a), 220, 'Stave ' + a, 'middle', 'sm');
    const lab = ['“solitary as an oyster”', 'weeps for his past', 'asks if Tiny Tim will live', 'begs to change', '“light as a feather”'];
    return S(250, 'Scrooge’s transformation',
      o + `<path class="sr" d="${SM(pts.map(([a, v]) => [X(a), Y(v)]))}"/>` + pts.map(([a, v], i) => DOT(X(a), Y(v), 'dr', 4) + T(X(a) + (i === 4 ? -8 : i === 0 ? 34 : 8), Y(v) + (i === 0 ? 0 : i === 4 ? -10 : 18), lab[i], i === 4 ? 'end' : 'start', 'sm')).join(''));
  })();

  F['e-acc-chars'] = (() => {
    const L4 = [['Fred\nnephew', 'fg'], ['Fan\nsister, Fred’s mother', 'fy'], ['Belle\nformer fiancée', 'fy'], ['Fezziwig\nfirst employer', 'fy']];
    const R4 = [['Bob Cratchit\nunderpaid clerk', 'fb'], ['Tiny Tim\nBob’s son', 'fb'], ['Jacob Marley\ndead partner', 'fn'], ['The three Ghosts\nPast, Present, Future', 'fp']];
    let o = '';
    L4.forEach(([t, c], i) => { const y = 14 + i * 66; o += PL([[138, y + 22], [160, 150]], 'kt') + B(8, y, 130, 44, t, c, 'sm'); });
    R4.forEach(([t, c], i) => { const y = 14 + i * 66; o += PL([[282, y + 22], [260, 150]], 'kt') + B(282, y, 130, 44, t, c, 'sm'); });
    return S(280, 'A Christmas Carol: who is who', o + B(160, 128, 100, 44, 'Scrooge', 'fr', 'b'));
  })();

  F['e-acc-context'] = TB(['Date', 'Event', 'Link to the novella'], [
    ['1798', 'Thomas Malthus’s essay on population', 'Scrooge’s “surplus population”'],
    ['1824', 'Dickens, aged 12, works in a blacking factory while his father is in a debtors’ prison', 'his sympathy for poor children'],
    ['1834', 'Poor Law Amendment Act: workhouses made deliberately harsh', 'Scrooge’s “Are there no prisons?”'],
    ['1843', 'A government report on child labour; Dickens visits a Ragged School', 'Ignorance and Want'],
    ['December 1843', 'A Christmas Carol published', 'a moral story for Christmas readers'],
  ]);

  F['e-acc-symbols'] = TB(['Symbol', 'Where', 'Meaning'], [
    ['Cold, fog and darkness', 'Stave 1', 'Scrooge’s cold, closed heart'], ['Marley’s chain', 'Stave 1', 'the weight of a selfish life'],
    ['Light', 'Ghost of Christmas Past', 'memory and truth'], ['The Ghost’s torch and feast', 'Stave 3', 'generosity and plenty'],
    ['Ignorance and Want', 'Stave 3', 'the neglected poor, and the danger to society'], ['Tiny Tim’s crutch', 'Staves 3 and 4', 'innocence at risk'],
    ['Bright, frosty weather', 'Stave 5', 'Scrooge’s new warmth and joy'],
  ]);

  /* ============ An Inspector Calls ============ */
  F['e-aic-chain'] = FV('The chain of events that led to Eva’s death', [
    ['Mr Birling sacks Eva for leading a strike for higher wages\n(September 1910)', 'fr'],
    ['Sheila has her sacked from Milwards out of jealousy\n(January 1911)', 'fp'],
    ['Gerald, as Daisy Renton’s lover, keeps her, then ends it\n(spring to September 1911)', 'fb'],
    ['Eric gets her pregnant and gives her stolen money\n(November 1911)', 'fo'],
    ['Mrs Birling persuades her charity to refuse help\n(two weeks before the play)', 'fy'],
    ['Eva dies after drinking disinfectant (1912)', 'fn'],
  ], { w: 408 });

  F['e-aic-dates'] = (() => {
    const X = y => 30 + (y - 1910) * 9.2;
    let o = `<path class="k" d="M20 120H400"/>`;
    [1910, 1920, 1930, 1940, 1950].forEach(y => { o += `<path class="k" d="M${X(y)} 114V126"/>` + T(X(y), 144, y, 'middle', 'sm'); });
    const bar = (a, b, t, c, y) => `<rect class="${c}" x="${X(a)}" y="${y}" width="${r1(X(b) - X(a))}" height="18" rx="4"/>` + T((X(a) + X(b)) / 2, y - 6, t, 'middle', 'sm');
    const pin = (yr, t, up, c) => `<path class="kt" d="M${X(yr)} 120V${up ? 66 : 178}"/>` + DOT(X(yr), 120, c, 5) + T(X(yr), up ? 58 : 194, t, 'middle', 'sm');
    return S(250, 'From 1912 to 1945',
      o + bar(1914, 1918, 'First World War', 'fr', 88) + bar(1939, 1945, 'Second World War', 'fr', 88) +
      pin(1912, 'play set: spring 1912\n(Titanic sinks, April)', false, 'db') + pin(1945, 'written; first performed\nin Moscow', false, 'dg') + pin(1948, 'NHS', true, 'dg') +
      T(210, 238, 'Labour wins the 1945 election and builds the welfare state', 'middle', 'sm'));
  })();

  F['e-aic-generations'] = TB(['Character', 'At the end', 'Changed?'], [
    ['Mr Birling', 'relieved; worried about scandal and his knighthood', 'No'], ['Mrs Birling', 'insists she did nothing wrong', 'No'],
    ['Gerald', 'tries to prove the Inspector was not real', 'No'], ['Sheila', 'frightened that her parents have learned nothing', 'Yes'],
    ['Eric', 'ashamed; agrees with Sheila', 'Yes'],
  ]);

  F['e-aic-structure'] = TB(['Act', 'Who is questioned', 'How it ends'], [
    ['Act 1', 'Mr Birling, then Sheila', 'Gerald’s link to Daisy Renton is exposed and the Inspector returns'],
    ['Act 2', 'Gerald, then Mrs Birling', 'Mrs Birling has condemned the father of the child; Eric walks in'],
    ['Act 3', 'Eric; the final speech', 'the hoax theory, then the phone call: an inspector is on his way'],
  ]);

  F['e-aic-lighting'] = S(150, 'The lighting change',
    B(10, 20, 170, 80, 'Before the Inspector:\nsoft, warm, cosy light', 'fy') + A(188, 60, 228, 60) + B(236, 20, 174, 80, 'When he arrives:\nbrighter and harder', 'fb') +
    T(210, 132, 'The family’s comfort is replaced by harsh scrutiny', 'middle', 'sm'));

  /* ============ Power and conflict ============ */
  F['e-pc-grid'] = TB(['Poem', 'Poet', 'Form', 'Main themes'], [
    ['Ozymandias', 'Percy Bysshe Shelley', 'sonnet', 'power of humans, power of nature, time'],
    ['London', 'William Blake', 'four regular quatrains', 'power of humans, suffering'],
    ['Extract from The Prelude', 'William Wordsworth', 'blank verse', 'power of nature, memory'],
    ['My Last Duchess', 'Robert Browning', 'dramatic monologue in rhyming couplets', 'power of humans, pride'],
    ['The Charge of the Light Brigade', 'Alfred Tennyson', 'six stanzas, galloping dactylic rhythm', 'reality of war, courage'],
    ['Exposure', 'Wilfred Owen', 'eight stanzas, half-rhyme, short final lines', 'reality of war, power of nature'],
    ['Storm on the Island', 'Seamus Heaney', 'one stanza of blank verse', 'power of nature, fear'],
    ['Bayonet Charge', 'Ted Hughes', 'three stanzas of free verse', 'reality of war, fear'],
    ['Remains', 'Simon Armitage', 'dramatic monologue', 'effects of conflict, memory, guilt'],
    ['Poppies', 'Jane Weir', 'free-verse monologue', 'loss, memory, the home front'],
    ['War Photographer', 'Carol Ann Duffy', 'four regular six-line stanzas', 'effects of conflict, indifference'],
    ['Tissue', 'Imtiaz Dharker', 'free verse with a one-line ending', 'power of humans, identity, fragility'],
    ['The Émigrée', 'Carol Rumens', 'free verse', 'memory, identity, exile'],
    ['Checking Out Me History', 'John Agard', 'free verse in dialect', 'identity, power of humans'],
    ['Kamikaze', 'Beatrice Garland', 'seven six-line stanzas', 'effects of conflict, identity, family'],
  ]);

  F['e-pc-pairs'] = TB(['Theme', 'Strong pairs'], [
    ['Power of humans', 'Ozymandias + My Last Duchess; London + Checking Out Me History; Tissue + Ozymandias'],
    ['Power of nature', 'Storm on the Island + Exposure; Extract from The Prelude + Ozymandias'],
    ['Reality of war', 'Bayonet Charge + Exposure; The Charge of the Light Brigade + Bayonet Charge'],
    ['Effects of conflict and memory', 'Remains + Poppies; War Photographer + Remains; Kamikaze + Poppies'],
    ['Identity', 'Checking Out Me History + The Émigrée; Tissue + Kamikaze'],
    ['Loss and absence', 'Poppies + Kamikaze; The Émigrée + Poppies'],
  ]);

  F['e-pc-forms'] = TB(['Form or device', 'What it is', 'Effect to discuss'], [
    ['Sonnet', '14 lines, usually about love', 'irony when used for power or war'],
    ['Dramatic monologue', 'one speaker addresses a listener', 'reveals character, often unintentionally'],
    ['Blank verse', 'unrhymed iambic pentameter', 'natural, thoughtful, serious'],
    ['Free verse', 'no regular rhyme or rhythm', 'speech-like, unpredictable, personal'],
    ['Enjambment', 'a sentence running over a line break', 'pace, overflow, loss of control'],
    ['Caesura', 'a pause in the middle of a line', 'hesitation, shock, emphasis'],
    ['Volta', 'a turn in thought or tone', 'the poem’s key shift in meaning'],
  ]);

  F['e-compare-flow'] = FV('A comparison paragraph', [
    ['Topic sentence about BOTH poems and the question', 'fp'],
    ['Poem A: quotation, method and effect', 'fb'],
    ['Connective: similarly / whereas / in contrast', 'fn'],
    ['Poem B: quotation, method and effect', 'fg'],
    ['Why the poets differ: purpose and context', 'fy'],
  ], { w: 408 });

  F['e-ozy-frame'] = S(250, 'Ozymandias: a story within a story',
    `<rect class="fn" x="10" y="10" width="400" height="200" rx="14"/><rect class="fb" x="40" y="46" width="340" height="150" rx="12"/>` +
    `<rect class="fy" x="70" y="82" width="280" height="100" rx="10"/><rect class="fr" x="100" y="118" width="220" height="50" rx="8"/>` +
    T(210, 32, 'The speaker: “I met a traveller…”', 'middle', 'sm') + T(210, 68, 'The traveller describes the ruined statue', 'middle', 'sm') +
    T(210, 104, 'The sculptor, who “mocked” the king’s passions', 'middle', 'sm') + T(210, 148, 'Ozymandias’s own boast', 'middle', 'b') +
    T(210, 236, 'Each layer distances us from the king’s power', 'middle', 'sm'));

  /* ============ Unseen poetry ============ */
  F['e-unseen-method'] = FV('Reading an unseen poem', [
    ['Read the question: underline its focus', 'fp'],
    ['Read the poem twice: what literally happens?', 'fb'],
    ['Who is speaking, to whom, and how do they feel?', 'fn'],
    ['Find the shift: where does the tone or idea change?', 'fy'],
    ['Pick 4–5 details: language, structure, form', 'fg'],
    ['Plan: an overview, then 4–5 paragraphs', 'fr'],
  ], { w: 408 });

  F['e-unseen-timing'] = (() => {
    const X = m => 20 + m * 380 / 45;
    const seg = (a, b, t, c) => `<rect class="${c}" x="${r1(X(a))}" y="30" width="${r1(X(b) - X(a))}" height="50" rx="6"/>` + T(r1((X(a) + X(b)) / 2), 60, t, 'middle', 'sm');
    return S(130, 'Timing Section C (about 45 minutes)',
      seg(0, 5, 'read', 'fn') + seg(5, 33, '27.1: the 24-mark essay (about 28 min)', 'fb') + seg(33, 45, '27.2: 8 marks', 'fg') +
      [0, 5, 33, 45].map(m => T(r1(X(m)), 100, m + ' min', 'middle', 'sm')).join('') + T(210, 122, 'Don’t let the 24-mark answer eat into the 8-mark one', 'middle', 'sm'));
  })();
})();
