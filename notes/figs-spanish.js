/* Orbit: diagrams and tables for the Spanish notes (AQA GCSE Spanish 8692, Higher tier).
   Each entry in window.NOTE_FIGS is an SVG drawing or an HTML table. A subtopic shows one with
   figs: [[where, key, caption]] in notes/spanish.js (see figHTML() in app.js).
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
    const w = o.w || 404, x = o.x == null ? (420 - w) / 2 : o.x;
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

  const SEG = (x1, y1, r1_, x2, y2, r2, c = 'k') => { const d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d; return `<path class="${c}" d="M${r1(x1 + ux * r1_)} ${r1(y1 + uy * r1_)}L${r1(x2 - ux * r2)} ${r1(y2 - uy * r2)}"/>`; };

  /* ============ Tenses ============ */
  const P6 = ['yo', 'tú', 'él / ella / usted', 'nosotros/as', 'vosotros/as', 'ellos / ellas / ustedes'];
  const conj = (head, cols) => TB(['Person'].concat(head), P6.map((p, i) => [p].concat(cols.map(c => c[i]))));

  F['s-timeline'] = S(250, 'Spanish tenses on a timeline from the past to the future',
    A(10, 120, 410, 120, '', 10) +
    `<path class="kt" d="M262 104V136"/>` + T(262, 154, 'NOW', 'middle', 'sm') +
    B(8, 18, 92, 54, 'pluperfect\nhabía comido', 'fp', 'sm') + `<path class="ld" d="M54 72V120"/>` + DOT(54, 120) +
    B(108, 18, 92, 54, 'preterite\ncomí', 'fr', 'sm') + `<path class="ld" d="M154 72V120"/>` + DOT(154, 120) +
    B(208, 18, 92, 54, 'perfect\nhe comido', 'fo', 'sm') + `<path class="ld" d="M244 72L250 120"/>` + DOT(250, 120) +
    B(312, 18, 100, 54, 'near future\nvoy a comer', 'fg', 'sm') + `<path class="ld" d="M340 72V120"/>` + DOT(340, 120) +
    `<path class="sb" d="M96 138H214"/>` + B(92, 168, 126, 54, 'imperfect\ncomía (was eating,\nused to eat)', 'fb', 'sm') +
    `<path class="ld" d="M155 140V168"/>` +
    B(226, 168, 72, 54, 'present\ncomo', 'fy', 'sm') + `<path class="ld" d="M262 140V168"/>` +
    B(306, 168, 106, 54, 'future\ncomeré', 'fg', 'sm') + `<path class="ld" d="M378 128V168"/>` + DOT(378, 120) +
    T(210, 244, 'Conditional (comería) and subjunctive are moods, not points in time.', 'middle', 'sm'));

  F['s-present'] = conj(['hablar (-ar)', 'comer (-er)', 'vivir (-ir)'], [
    ['hablo', 'hablas', 'habla', 'hablamos', 'habláis', 'hablan'],
    ['como', 'comes', 'come', 'comemos', 'coméis', 'comen'],
    ['vivo', 'vives', 'vive', 'vivimos', 'vivís', 'viven']]);
  F['s-present-irr'] = conj(['ser', 'estar', 'ir', 'tener', 'hacer'], [
    ['soy', 'eres', 'es', 'somos', 'sois', 'son'],
    ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'],
    ['voy', 'vas', 'va', 'vamos', 'vais', 'van'],
    ['tengo', 'tienes', 'tiene', 'tenemos', 'tenéis', 'tienen'],
    ['hago', 'haces', 'hace', 'hacemos', 'hacéis', 'hacen']]);

  F['s-continuous'] = S(150, 'Present continuous: estar plus the gerund',
    B(10, 20, 120, 56, 'estar\nestoy, estás, está…', 'fb', 'sm') + T(150, 54, '+') +
    B(170, 20, 240, 56, 'gerund\n-ar → -ando   -er / -ir → -iendo', 'fg', 'sm') +
    T(210, 104, 'estoy hablando · están comiendo · estamos viviendo') +
    T(210, 130, 'Irregular gerunds: leyendo (leer), durmiendo (dormir), pidiendo (pedir)', 'middle', 'sm'));

  F['s-preterite'] = conj(['hablar (-ar)', 'comer (-er)', 'vivir (-ir)'], [
    ['hablé', 'hablaste', 'habló', 'hablamos', 'hablasteis', 'hablaron'],
    ['comí', 'comiste', 'comió', 'comimos', 'comisteis', 'comieron'],
    ['viví', 'viviste', 'vivió', 'vivimos', 'vivisteis', 'vivieron']]);
  F['s-preterite-irr'] = conj(['ir / ser', 'hacer', 'tener', 'estar', 'poder'], [
    ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'],
    ['hice', 'hiciste', 'hizo', 'hicimos', 'hicisteis', 'hicieron'],
    ['tuve', 'tuviste', 'tuvo', 'tuvimos', 'tuvisteis', 'tuvieron'],
    ['estuve', 'estuviste', 'estuvo', 'estuvimos', 'estuvisteis', 'estuvieron'],
    ['pude', 'pudiste', 'pudo', 'pudimos', 'pudisteis', 'pudieron']]);

  F['s-imperfect'] = conj(['hablar (-ar)', 'comer / vivir', 'ser', 'ir', 'ver'], [
    ['hablaba', 'hablabas', 'hablaba', 'hablábamos', 'hablabais', 'hablaban'],
    ['comía', 'comías', 'comía', 'comíamos', 'comíais', 'comían'],
    ['era', 'eras', 'era', 'éramos', 'erais', 'eran'],
    ['iba', 'ibas', 'iba', 'íbamos', 'ibais', 'iban'],
    ['veía', 'veías', 'veía', 'veíamos', 'veíais', 'veían']]);

  F['s-pret-imp'] = S(200, 'Preterite or imperfect: the background runs on, the event cuts in',
    `<path class="sb" d="M20 110q15-14 30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0"/>` +
    T(200, 146, 'imperfect: the scene, what was going on', 'middle', 'sm') +
    T(200, 164, 'Estaba en casa y llovía… (I was at home and it was raining)', 'middle', 'sm') +
    A(170, 30, 170, 100, 'r', 10) + A(290, 30, 290, 100, 'r', 10) +
    T(170, 22, 'sonó el teléfono', 'middle', 'sm') + T(290, 22, 'salí', 'middle', 'sm') +
    T(230, 62, 'preterite: single,\nfinished events', 'middle', 'sm') +
    T(200, 190, 'Habit in the past (used to) → imperfect · Said how many times → preterite', 'middle', 'sm'));

  F['s-perfect'] = S(170, 'Perfect and pluperfect: haber plus the past participle',
    B(10, 14, 170, 64, 'haber (present)\nhe, has, ha,\nhemos, habéis, han', 'fo', 'sm') +
    B(10, 92, 170, 64, 'haber (imperfect)\nhabía, habías, había,\nhabíamos, habíais, habían', 'fp', 'sm') +
    T(200, 90, '+') +
    B(220, 40, 190, 90, 'past participle\n-ar → -ado (hablado)\n-er / -ir → -ido (comido)\nnever changes its ending', 'fg', 'sm'));

  F['s-participles'] = TB(['Infinitive', 'Participle', 'Example'], [
    ['hacer', 'hecho', 'he hecho los deberes (I have done my homework)'],
    ['ver', 'visto', 'nunca he visto el mar (I have never seen the sea)'],
    ['escribir', 'escrito', 'ha escrito un libro (she has written a book)'],
    ['poner', 'puesto', 'hemos puesto la mesa (we have laid the table)'],
    ['volver', 'vuelto', 'han vuelto de Perú (they have come back from Peru)'],
    ['decir', 'dicho', 'me ha dicho la verdad (he has told me the truth)'],
    ['abrir', 'abierto', 'han abierto un parque (they have opened a park)'],
    ['romper', 'roto', 'he roto el móvil (I have broken my phone)'],
    ['morir', 'muerto', 'ha muerto (he / she has died)']]);

  F['s-pluperfect'] = S(150, 'The pluperfect shows which past action came first',
    A(10, 80, 410, 80, '', 10) + `<path class="kt" d="M380 66V94"/>` + T(380, 112, 'now', 'middle', 'sm') +
    DOT(110, 80, 'dn', 6) + DOT(260, 80, 'dn', 6) +
    T(110, 50, '1st: la película había\nempezado (pluperfect)', 'middle', 'sm') +
    T(260, 50, '2nd: llegué\n(preterite)', 'middle', 'sm') +
    T(210, 136, 'Cuando llegué, la película ya había empezado.', 'middle', 'sm'));

  F['s-future'] = TB(['', 'Future (will)', 'Conditional (would)'], [
    ['Endings, added to the whole infinitive', '-é, -ás, -á, -emos, -éis, -án', '-ía, -ías, -ía, -íamos, -íais, -ían'],
    ['Regular', 'hablaré, comeré, viviré', 'hablaría, comería, viviría'],
    ['tener → tendr-', 'tendré', 'tendría'],
    ['hacer → har-', 'haré', 'haría'],
    ['poder → podr-', 'podré', 'podría'],
    ['salir → saldr-', 'saldré', 'saldría'],
    ['poner → pondr-', 'pondré', 'pondría'],
    ['venir → vendr-', 'vendré', 'vendría'],
    ['decir → dir-', 'diré', 'diría'],
    ['querer → querr-', 'querré', 'querría'],
    ['saber → sabr-', 'sabré', 'sabría'],
    ['hay → habr-', 'habrá (there will be)', 'habría (there would be)']]);

  F['s-future-ways'] = TB(['Way', 'Formed with', 'Example', 'Use it for'], [
    ['Present + time phrase', 'present tense', 'mañana juego al tenis', 'fixed arrangements'],
    ['Near future', 'ir + a + infinitive', 'voy a jugar al tenis', 'plans: going to'],
    ['Future', 'infinitive + endings', 'jugaré al tenis', 'predictions and promises: will'],
    ['Cuando + subjunctive', 'cuando + present subjunctive, then future', 'cuando sea mayor, jugaré', 'when something happens (top grade)']]);

  F['s-subjunctive'] = S(218, 'How to form the present subjunctive',
    FH([['infinitive\ntener', 'fn'], ['yo present\ntengo', 'fy'], ['drop -o\nteng-', 'fo'], ['new ending\ntenga', 'fg']], 14, 56, 16) +
    B(10, 96, 196, 72, '-ar verbs take -er endings\nhable, hables, hable,\nhablemos, habléis, hablen', 'fb', 'sm') +
    B(214, 96, 196, 72, '-er / -ir verbs take -ar endings\ncoma, comas, coma,\ncomamos, comáis, coman', 'fb', 'sm') +
    T(210, 190, 'Irregular: ser → sea · ir → vaya · estar → esté', 'middle', 'sm') +
    T(210, 208, 'haber → haya · saber → sepa · dar → dé', 'middle', 'sm'));

  F['s-subj-triggers'] = TB(['Trigger', 'Spanish', 'Example'], [
    ['Wish or want someone else to', 'quiero que, espero que, ojalá', 'espero que haga sol (I hope it is sunny)'],
    ['Emotion', 'me alegra que, es una pena que', 'es una pena que no puedas venir'],
    ['Impersonal opinion', 'es importante que, es necesario que', 'es importante que reciclemos'],
    ['Doubt or denial', 'no creo que, no pienso que, dudo que', 'no creo que sea justo'],
    ['Purpose', 'para que', 'trabajo para que mis hijos tengan más'],
    ['Future “when”', 'cuando + future idea', 'cuando tenga 20 años, viajaré'],
    ['Commands', 'no + subjunctive; usted forms', 'no hables · hable más despacio']]);

  F['s-si'] = TB(['Pattern', 'si + …', 'main verb', 'Example'], [
    ['Real (likely)', 'present', 'future, present or command', 'si llueve, me quedaré en casa (if it rains, I will stay at home)'],
    ['Unreal (imagined)', 'imperfect subjunctive', 'conditional', 'si tuviera dinero, viajaría (if I had money, I would travel)']]);
  F['s-impsubj'] = TB(['Infinitive', 'Preterite (ellos)', 'Imperfect subjunctive (yo)', 'In a si clause'], [
    ['tener', 'tuvieron', 'tuviera', 'si tuviera tiempo… (if I had time…)'],
    ['ser / ir', 'fueron', 'fuera', 'si fuera rico… (if I were rich…)'],
    ['poder', 'pudieron', 'pudiera', 'si pudiera… (if I could…)'],
    ['hacer', 'hicieron', 'hiciera', 'si hiciera buen tiempo… (if the weather were good…)'],
    ['ganar', 'ganaron', 'ganara', 'si ganara la lotería… (if I won the lottery…)'],
    ['vivir', 'vivieron', 'viviera', 'si viviera en España… (if I lived in Spain…)']]);

  /* ============ Key grammar ============ */
  F['s-ser-estar'] = TB(['', 'Ser', 'Estar'], [
    ['Used for', 'what something is: identity, nationality, jobs, personality, appearance, time and dates, what something is made of', 'how or where something is: location, feelings, moods, temporary states, results of a change, continuous tenses'],
    ['Memory aid', 'DOCTOR: Description, Occupation, Characteristic, Time, Origin, Relationship', 'PLACE: Position, Location, Action (-ando / -iendo), Condition, Emotion'],
    ['Examples', 'soy inglés · es profesora · son las tres · es mi hermano', 'estoy en casa · está enfadado · la sopa está fría · estoy leyendo'],
    ['Meaning changes', 'es aburrido (boring) · es listo (clever) · es malo (bad)', 'está aburrido (bored) · está listo (ready) · está malo (ill)'],
    ['Watch out', 'events take ser for where they happen: la fiesta es en mi casa', 'death is a state: está muerto']]);

  F['s-gustar'] = S(212, 'Gustar agrees with the thing liked, not the person',
    B(10, 16, 90, 50, 'me', 'fb') + B(110, 16, 120, 50, 'gusta', 'fy') + B(240, 16, 170, 50, 'el fútbol\n(one thing)', 'fg', 'sm') +
    B(10, 86, 90, 50, 'me', 'fb') + B(110, 86, 120, 50, 'gustan', 'fy') + B(240, 86, 170, 50, 'los deportes\n(more than one)', 'fg', 'sm') +
    T(55, 158, 'who likes it', 'middle', 'sm') + T(170, 158, 'agrees with →', 'middle', 'sm') + T(325, 158, 'the thing liked', 'middle', 'sm') +
    T(210, 184, 'Literally “football pleases me”.', 'middle', 'sm') + T(210, 202, 'Infinitives count as one thing: me gusta nadar y leer.', 'middle', 'sm'));
  F['s-gustar-pron'] = TB(['Person', 'Pronoun', 'Example', 'Meaning'], [
    ['(a mí)', 'me', 'me gusta el cine', 'I like the cinema'],
    ['(a ti)', 'te', '¿te gustan los perros?', 'do you like dogs?'],
    ['(a él / ella / usted)', 'le', 'a mi madre le encanta bailar', 'my mum loves dancing'],
    ['(a nosotros)', 'nos', 'nos interesa la historia', 'we are interested in history'],
    ['(a vosotros)', 'os', '¿os duele la cabeza?', 'do your heads hurt?'],
    ['(a ellos / ellas / ustedes)', 'les', 'a mis padres les molesta el ruido', 'the noise annoys my parents']]);

  F['s-reflexive'] = TB(['Person', 'Pronoun', 'levantarse (to get up)', 'divertirse (to have fun)'], [
    ['yo', 'me', 'me levanto', 'me divierto'], ['tú', 'te', 'te levantas', 'te diviertes'], ['él / ella', 'se', 'se levanta', 'se divierte'],
    ['nosotros', 'nos', 'nos levantamos', 'nos divertimos'], ['vosotros', 'os', 'os levantáis', 'os divertís'], ['ellos / ellas', 'se', 'se levantan', 'se divierten']]);

  /* the boot: forms inside it change their stem */
  F['s-boot'] = S(250, 'Radical-changing verbs: the forms inside the boot change their stem',
    `<path class="fy" d="M60 20H210V150H370Q395 150 395 180V232H60Z"/>` +
    T(135, 54, 'quiero') + T(300, 54, 'queremos') +
    T(135, 112, 'quieres') + T(300, 112, 'queréis') +
    T(135, 186, 'quiere') + T(300, 196, 'quieren') +
    `<path class="kt dash" d="M220 14V244"/>` +
    T(300, 34, 'outside the boot:', 'middle', 'sm') + T(300, 76, 'no change', 'middle', 'sm'));

  F['s-radical'] = TB(['Change', 'Infinitive', 'yo', 'nosotros (no change)', 'Preterite (-ir only)'], [
    ['e → ie', 'querer, pensar, preferir, empezar, entender', 'quiero, pienso, prefiero', 'queremos', 'prefirió (he preferred)'],
    ['o → ue', 'poder, dormir, volver, encontrar, costar', 'puedo, duermo, vuelvo', 'podemos', 'durmió (she slept)'],
    ['u → ue', 'jugar', 'juego', 'jugamos', 'no change: jugó'],
    ['e → i', 'pedir, servir, repetir, seguir, vestirse', 'pido, sirvo, sigo, me visto', 'pedimos', 'pidió (he asked for)']]);

  F['s-verb-inf'] = TB(['Pattern', 'Meaning', 'Example'], [
    ['soler + inf.', 'to usually do', 'suelo cenar a las nueve'],
    ['acabar de + inf.', 'to have just done', 'acabo de llegar'],
    ['volver a + inf.', 'to do again', 'volví a ver la película'],
    ['dejar de + inf.', 'to stop doing', 'he dejado de comer carne'],
    ['empezar a + inf.', 'to start doing', 'empecé a tocar la guitarra'],
    ['tratar de / intentar + inf.', 'to try to', 'trato de comer sano'],
    ['tener que + inf.', 'to have to', 'tengo que estudiar'],
    ['hay que + inf.', 'one must / you have to', 'hay que reciclar'],
    ['al + inf.', 'on doing', 'al llegar, cené'],
    ['antes de / después de + inf.', 'before / after doing', 'después de comer, salí'],
    ['sin + inf.', 'without doing', 'salió sin decir nada'],
    ['llevar + time + gerund', 'to have been doing', 'llevo tres años aprendiendo español']]);

  F['s-commands'] = TB(['', 'tú (friend)', 'usted (formal)', 'vosotros (friends)'], [
    ['Positive, regular', 'habla · come · escribe (él form)', 'hable · coma · escriba', 'hablad · comed · escribid'],
    ['Positive, irregular', 'di, haz, ve, pon, sal, sé, ten, ven', 'diga, haga, vaya, ponga, salga, sea, tenga, venga', 'decid, haced, id…'],
    ['Negative', 'no hables · no comas · no vayas', 'no hable · no coma', 'no habléis · no comáis'],
    ['With pronouns', 'dímelo · levántate (on the end, add an accent)', 'dígamelo · siéntese', 'no me lo digas (before a negative)']]);

  F['s-adjectives'] = TB(['Adjective ends in', 'masc. sing.', 'fem. sing.', 'masc. plural', 'fem. plural'], [
    ['-o', 'alto', 'alta', 'altos', 'altas'],
    ['-e', 'inteligente', 'inteligente', 'inteligentes', 'inteligentes'],
    ['consonant', 'azul', 'azul', 'azules', 'azules'],
    ['-z', 'feliz', 'feliz', 'felices', 'felices'],
    ['nationality (consonant)', 'español', 'española', 'españoles', 'españolas'],
    ['-or', 'trabajador', 'trabajadora', 'trabajadores', 'trabajadoras']]);

  F['s-compare'] = S(176, 'Comparatives and superlatives',
    B(10, 14, 122, 64, 'menos … que\nless … than', 'fr', 'sm') + B(149, 14, 122, 64, 'tan … como\nas … as', 'fy', 'sm') + B(288, 14, 122, 64, 'más … que\nmore … than', 'fg', 'sm') +
    B(10, 94, 194, 64, 'superlative: el / la más …\nla ciudad más bonita\n(the prettiest city)', 'fb', 'sm') +
    B(216, 94, 194, 64, 'irregular: mejor, peor,\nmayor (older), menor (younger)\nvery: -ísimo (carísimo)', 'fp', 'sm'));

  F['s-pronouns'] = TB(['Person', 'Reflexive', 'Indirect (to / for)', 'Direct (it, him, her)', 'After a preposition'], [
    ['yo', 'me', 'me', 'me', 'mí (conmigo)'], ['tú', 'te', 'te', 'te', 'ti (contigo)'], ['él / ella / usted', 'se', 'le (se)', 'lo / la', 'él / ella / usted'],
    ['nosotros', 'nos', 'nos', 'nos', 'nosotros'], ['vosotros', 'os', 'os', 'os', 'vosotros'], ['ellos / ellas / ustedes', 'se', 'les (se)', 'los / las', 'ellos / ellas / ustedes']]);
  F['s-pron-order'] = S(170, 'Where object pronouns go',
    B(10, 12, 400, 44, 'before a conjugated verb: lo compré · se lo di · no lo sé', 'fb', 'sm') +
    B(10, 66, 400, 44, 'on the end of an infinitive, gerund or positive command:\ncomprarlo · estoy haciéndolo · cómpralo', 'fg', 'sm') +
    T(210, 136, 'Order: Reflexive, Indirect, Direct (RID): me lo dio (he gave it to me)', 'middle', 'sm') +
    T(210, 158, 'le / les + lo / la / los / las → se lo: se lo di (I gave it to him)', 'middle', 'sm'));

  F['s-por-para'] = TB(['', 'Para (looks ahead)', 'Por (looks back or along)'], [
    ['Purpose / cause', 'para + inf. = in order to: estudio para aprobar', 'because of: gracias por la ayuda; por eso'],
    ['Place', 'destination: salgo para Madrid', 'through, along, around: paseo por el parque'],
    ['Time', 'deadline: para el lunes', 'part of the day or duration: por la mañana, por dos horas'],
    ['People', 'recipient or opinion: es para ti; para mí, …', 'on behalf of: lo hice por ti'],
    ['Other', 'para + comparison: para su edad…', 'means and exchange: por internet, por teléfono, 10 € por hora']]);

  F['s-negatives'] = TB(['Negative', 'Meaning', 'After the verb (with no)', 'First (no “no”)'], [
    ['nunca / jamás', 'never', 'no voy nunca', 'nunca voy'],
    ['nada', 'nothing', 'no hice nada', '—'],
    ['nadie', 'nobody', 'no vino nadie', 'nadie vino'],
    ['ningún / ninguna', 'no, not any', 'no tengo ningún libro', 'ninguna tienda abre'],
    ['tampoco', 'not either, neither', 'no me gusta tampoco', 'tampoco me gusta'],
    ['ni … ni', 'neither … nor', 'no como ni carne ni pescado', 'ni Ana ni Luis vinieron'],
    ['ya no', 'no longer', '—', 'ya no fumo'],
    ['todavía no', 'not yet', '—', 'todavía no he terminado']]);

  F['s-relatives'] = TB(['Relative', 'Meaning', 'Example'], [
    ['que', 'who, which, that', 'el chico que vive aquí; el libro que leo'],
    ['quien / quienes', 'who (after a preposition)', 'la chica con quien hablé'],
    ['el que, la que, los que, las que', 'which / who (after a preposition)', 'la ciudad en la que vivo'],
    ['lo que', 'what (the thing that)', 'lo que más me gusta es…'],
    ['lo cual', 'which (the whole idea)', 'llovió, lo cual fue una pena'],
    ['donde', 'where', 'el pueblo donde nací'],
    ['cuyo / cuya / cuyos / cuyas', 'whose (agrees with the thing owned)', 'la chica cuya madre es médica']]);

  /* ============ Core language ============ */
  F['s-connectives'] = TB(['Job', 'Connectives'], [
    ['Add', 'y (e before i- / hi-), también, además, incluso, tanto … como'],
    ['Contrast', 'pero, sin embargo, aunque, en cambio, no obstante, por un lado … por otro lado'],
    ['Reason', 'porque, ya que, como (at the start), debido a, a causa de'],
    ['Result', 'así que, por eso, por lo tanto, entonces'],
    ['Sequence', 'primero, luego, después, más tarde, al final, finalmente'],
    ['Example and conclusion', 'por ejemplo, es decir, en resumen, en conclusión']]);

  F['s-time-tense'] = TB(['Time phrase', 'Tense it signals', 'Example'], [
    ['ayer, anoche, el año pasado, hace dos años', 'preterite', 'ayer fui al cine'],
    ['cuando era pequeño/a, antes, de niño, todos los veranos', 'imperfect', 'antes vivía en Leeds'],
    ['ya, nunca, esta semana, alguna vez', 'perfect', '¿has estado alguna vez en Perú?'],
    ['normalmente, a menudo, hoy en día, actualmente', 'present', 'a menudo juego al baloncesto'],
    ['mañana, el año que viene, dentro de cinco años', 'near future or future', 'el año que viene estudiaré historia'],
    ['en un mundo ideal, si pudiera', 'conditional', 'en un mundo ideal, viviría en la playa']]);

  F['s-opinion-scale'] = S(150, 'Opinion scale from hate to love',
    `<path class="so" d="M20 64H400"/>` +
    [[20, 'odio', 'fr'], [100, 'no me gusta\nnada', 'fr'], [190, 'no me\nimporta', 'fy'], [280, 'me gusta\nmucho', 'fg'], [370, 'me\nencanta', 'fg']].map(([x, t, c]) => `<circle class="${c}" cx="${x === 20 ? 30 : x === 370 ? 390 : x}" cy="64" r="9"/>` + T(x === 20 ? 30 : x === 370 ? 390 : x, 98, t, 'middle', 'sm')).join('') +
    T(210, 26, 'Go beyond me gusta: add a reason and an intensifier (bastante, muy, nada)', 'middle', 'sm'));

  F['s-qwords'] = TB(['Question word', 'Meaning', 'Example'], [
    ['¿Qué?', 'what?', '¿Qué haces los fines de semana?'],
    ['¿Cuál? / ¿Cuáles?', 'which? what? (choosing)', '¿Cuál es tu asignatura favorita?'],
    ['¿Quién? / ¿Quiénes?', 'who?', '¿Quién es tu mejor amigo?'],
    ['¿Dónde? / ¿Adónde?', 'where? / where to?', '¿Adónde fuiste de vacaciones?'],
    ['¿Cuándo?', 'when?', '¿Cuándo empieza el concierto?'],
    ['¿Cómo?', 'how? what … like?', '¿Cómo es tu instituto?'],
    ['¿Por qué?', 'why?', '¿Por qué te gusta?'],
    ['¿Cuánto/a? ¿Cuántos/as?', 'how much? how many?', '¿Cuántos hermanos tienes?'],
    ['¿A qué hora?', 'at what time?', '¿A qué hora sale el tren?']]);

  F['s-family-tree'] = S(236, 'A family tree with the Spanish words',
    B(60, 10, 130, 44, 'los abuelos', 'fy', 'sm') + B(230, 10, 130, 44, 'los abuelos', 'fy', 'sm') +
    B(10, 92, 90, 44, 'el tío', 'fn', 'sm') + B(110, 92, 90, 44, 'mi padre', 'fb', 'sm') + B(220, 92, 90, 44, 'mi madre', 'fr', 'sm') + B(320, 92, 90, 44, 'la tía', 'fn', 'sm') +
    `<path class="k" d="M125 54V72H55V92M125 72H155V92M295 54V72H265V92M295 72H365V92M200 114H220M210 114V156"/>` +
    `<path class="k" d="M110 156H310V176M110 156V176M210 156V176"/>` +
    B(60, 176, 100, 44, 'mi hermano', 'fb', 'sm') + B(170, 176, 80, 44, 'yo', 'fg', 'sm') + B(260, 176, 100, 44, 'mi hermana', 'fr', 'sm'));

  /* ============ Exam papers ============ */
  F['s-paper-listen'] = TB(['Section', 'What you do', 'Marks'], [
    ['Reading time', '5 minutes to read the questions before the recording starts', '—'],
    ['Section A', 'listening comprehension: questions in English, answered in English or by ticking / choosing; each recording heard twice', '40'],
    ['Section B', 'dictation: write down short Spanish sentences (at least 30 words at Higher), each heard three times', '10'],
    ['Total', 'about 45 minutes at Higher, including reading and 2 minutes’ checking time; 25% of the GCSE', '50']]);
  F['s-paper-speak'] = TB(['Part', 'Task', 'Time (Higher)', 'Marks'], [
    ['Preparation', 'prepare the role-play, reading aloud text and photo card; make notes to use in the test', '15 minutes', '—'],
    ['1', 'Role-play: five prompts, one of them a question you ask', '1–1.5 minutes', '10'],
    ['2', 'Reading aloud (at least 50 words) then four questions on the same theme', '3–3.5 minutes', '15 (5 reading + 10 answers)'],
    ['3', 'Photo card: talk about the photos, then an unprepared conversation on the theme', '6–7 minutes', '25 (5 photos + 20 conversation)'],
    ['Total', 'one teacher-conducted test, recorded and marked by AQA; 25% of the GCSE', '10–12 minutes', '50']]);
  F['s-paper-read'] = TB(['Section', 'What you do', 'Marks'], [
    ['Section A', 'reading comprehension on a range of texts: questions in English, answered in English or by choosing options', '40'],
    ['Section B', 'translate a Spanish passage (at least 50 words at Higher) into English', '10'],
    ['Total', '1 hour at Higher; 25% of the GCSE', '50']]);
  F['s-paper-write'] = TB(['Question', 'Task', 'Words', 'Marks', 'Suggested time'], [
    ['1', 'translate sentences from English into Spanish', '50+ in the English', '10', '15 minutes'],
    ['2', 'choice of two: write about three bullet points', 'about 90', '15', '20 minutes'],
    ['3', 'choice of two: write about two bullet points', 'about 150', '25', '35 minutes'],
    ['Total', '1 hour 15 minutes at Higher; 25% of the GCSE; check at the end', '', '50', '5 minutes checking']]);

  F['s-listen-steps'] = FV('Listening: the routine for each question', [
    ['Read the question: underline who, when\nand what is being asked', 'fb'],
    ['Predict: what words might you hear?', 'fy'],
    ['1st listening: get the gist and note key words', 'fg'],
    ['2nd listening: check negatives, tenses, distractors', 'fo'],
    ['Write a short answer in English; never leave a blank', 'fn']]);

  F['s-dictation'] = FV('Dictation: how to tackle it', [
    ['1st hearing: just listen to the whole sentence', 'fb'],
    ['2nd hearing: write it down; leave gaps for hard words', 'fg'],
    ['3rd hearing: fill gaps; check every word you wrote', 'fy'],
    ['Check: accents, agreement, verb endings,\nsilent h, b / v, ll / y, c / z / s', 'fo']]);
  F['s-sounds'] = TB(['Spelling', 'Sound', 'Examples'], [
    ['ca, co, cu · que, qui', 'k', 'casa, cosa, cuna · queso, química'],
    ['ce, ci · z', 'th (Spain) or s', 'cine, cerca · zapato, azul'],
    ['ga, go, gu · gue, gui', 'hard g (u silent in gue / gui)', 'gato, gordo · guerra, guitarra'],
    ['ge, gi · j', 'throaty h', 'gente, gimnasio · jamón, joven'],
    ['güe, güi', 'gw (u is said)', 'pingüino, bilingüe'],
    ['h', 'silent', 'hora, hermano, ahora'],
    ['ll · y', 'y (as in yes)', 'llamo, calle · yo, playa'],
    ['ñ', 'ny (as in canyon)', 'España, mañana, niño'],
    ['r · rr', 'tapped r · rolled r (r at the start is rolled too)', 'pero · perro, rojo'],
    ['b · v', 'the same sound', 'bien, vivir, beber'],
    ['ch', 'ch (as in church)', 'chico, mucho']]);

  F['s-stress'] = FV('Where to put the stress when reading aloud', [
    ['Is there a written accent?\nYes → stress that syllable: música, también', 'fy'],
    ['No accent, and the word ends in a vowel, n or s?\n→ stress the second-to-last syllable: casa, hablan', 'fg'],
    ['No accent, and it ends in another consonant?\n→ stress the last syllable: hablar, ciudad, español', 'fb']]);

  F['s-roleplay'] = FV('Role-play: plan each prompt in the 15 minutes', [
    ['Read the scenario: who are you, who is the\nteacher, tú or usted?', 'fb'],
    ['Write one short, full sentence with a verb\nfor each prompt', 'fg'],
    ['Check each prompt’s tense: present, past or future?', 'fy'],
    ['Prepare the question you must ask:\n¿Hay…? ¿Cuánto cuesta…? ¿A qué hora…?', 'fo'],
    ['In the test: answer the prompt directly,\nthen stop', 'fn']]);

  F['s-photo'] = S(230, 'Where things are in a photo',
    `<rect class="fn" x="70" y="10" width="280" height="170" rx="6"/>` +
    `<path class="kt dash" d="M163 10V180M257 10V180M70 66H350M70 124H350"/>` +
    T(116, 42, 'arriba a la\nizquierda', 'middle', 'sm') + T(210, 42, 'en el fondo', 'middle', 'sm') + T(304, 42, 'arriba a la\nderecha', 'middle', 'sm') +
    T(116, 100, 'a la izquierda', 'middle', 'sm') + T(210, 100, 'en el centro', 'middle', 'sm') + T(304, 100, 'a la derecha', 'middle', 'sm') +
    T(116, 158, 'abajo a la\nizquierda', 'middle', 'sm') + T(210, 158, 'en primer plano', 'middle', 'sm') + T(304, 158, 'abajo a la\nderecha', 'middle', 'sm') +
    T(210, 206, 'En la foto hay… · Se puede ver… · Parece que… · Están + gerund', 'middle', 'sm') +
    T(210, 224, 'Describe who, where, what they are doing, and what you think', 'middle', 'sm'));

  /* ---------- Photo card cheat sheet (Paper 2, Part 3) ---------- */
  /* Spanish with its English after it, in a lighter colour; items joined by " · " */
  const E = (es, en) => `<span class="tr-es">${es}</span> <span class="tr-en">(${en})</span>`;
  const EL = items => items.map(([es, en]) => E(es, en)).join(' · ');

  F['s-photo-plan'] = FV('The 90-second plan: “Háblame de las fotos” (tell me about the photos)', [
    ['1 · Overview (5 s): Las dos fotos muestran…\n(the two photos show…): what links them', 'fb'],
    ['2 · Photo 1 (about 35 s): who → where → what they’re doing\n→ clothes, weather, mood', 'fg'],
    ['3 · Photo 2 (about 35 s): the same order, starting\nEn la segunda foto, en cambio… (in the second photo, however…)', 'fg'],
    ['4 · Go further (about 15 s): before, next, feelings\n(puede que… maybe · acaban de… just · van a… going to)', 'fy'],
    ['5 · Finish (about 10 s): compare and give your opinion\n(prefiero… I prefer, me gustaría… I’d like, porque… because)', 'fp']], { w: 412 });

  F['s-photo-people'] = TB(['Who', 'Spanish (English)', 'Watch'], [
    ['One person', EL([['un hombre', 'a man'], ['una mujer', 'a woman'], ['un chico', 'a boy / lad'], ['una chica', 'a girl'], ['un niño', 'a little boy'], ['una niña', 'a little girl'], ['un bebé', 'a baby']]), 'Chico/chica for teenagers; niño/niña for children'],
    ['Several people', EL([['una familia', 'a family'], ['una pareja', 'a couple'], ['un grupo de amigos', 'a group of friends'], ['unos jóvenes', 'some young people'], ['unos adolescentes', 'some teenagers'], ['unos estudiantes', 'some students']]), `${E('un grupo… está', 'a group… is')}: singular verb; ${E('unos jóvenes… están', 'some young people… are')}`],
    ['Family', EL([['los padres', 'the parents'], ['los abuelos', 'the grandparents'], ['los hermanos', 'the brothers and sisters'], ['los primos', 'the cousins'], ['el hijo', 'the son'], ['la hija', 'the daughter']]), `Guess the relationship: ${E('creo que son hermanos', 'I think they’re brother and sister')}`],
    ['Jobs and roles', EL([['un camarero', 'a waiter'], ['un profesor', 'a teacher'], ['un médico', 'a doctor'], ['un turista', 'a tourist'], ['un voluntario', 'a volunteer'], ['un jugador', 'a player'], ['un cantante', 'a singer']]), `Add -a for a woman: ${E('una camarera', 'a waitress')}, ${E('una médica', 'a (female) doctor')}`],
    ['How many', EL([['hay dos personas', 'there are two people'], ['hay mucha gente', 'there are lots of people'], ['hay unas cinco personas', 'there are about five people']]), `La gente (people) takes a singular verb: ${E('la gente está', 'people are')}`],
    ['Age', EL([['es joven', 'he/she is young'], ['es mayor', 'he/she is old'], ['es de mediana edad', 'he/she is middle-aged'], ['tiene unos treinta años', 'he/she is about thirty']]), `Tener (to have) for age: ${E('tiene unos 15 años', 'he/she is about 15')}`]]);

  F['s-photo-looks'] = TB(['Verb', 'Use it for', 'Examples (English)'], [
    ['<b>es</b> / <b>son</b><br><span class="tr-en">(is / are)</span>', 'build and character (what someone is like)', EL([['es alto', 'he is tall'], ['es bajo', 'he is short'], ['es delgado', 'he is slim'], ['es de estatura mediana', 'he is medium height'], ['parece simpático', 'he seems nice']])],
    ['<b>tiene</b> / <b>tienen</b><br><span class="tr-en">(has / have)</span>', 'hair, eyes, beard, age', EL([['tiene el pelo largo / corto', 'has long / short hair'], ['rizado / liso', 'curly / straight'], ['rubio / moreno / castaño / pelirrojo', 'blond / dark / brown / red'], ['tiene los ojos azules / marrones / verdes', 'has blue / brown / green eyes'], ['tiene barba', 'has a beard'], ['tiene bigote', 'has a moustache']])],
    ['<b>lleva</b> / <b>llevan</b><br><span class="tr-en">(wears / wear)</span>', 'things worn: clothes, glasses, jewellery', EL([['lleva gafas', 'wears glasses'], ['lleva gafas de sol', 'is wearing sunglasses'], ['lleva un sombrero', 'is wearing a hat'], ['lleva pendientes', 'is wearing earrings']])],
    ['<b>está</b> / <b>están</b><br><span class="tr-en">(is / are)</span>', 'mood, position or action right now', EL([['está sentado', 'is sitting'], ['está de pie', 'is standing'], ['está contento', 'is happy'], ['está hablando', 'is talking']])]]);

  F['s-photo-actions'] = TB(['Make it', 'Rule', 'Examples (English)'], [
    ['-ar verbs', 'stem + <b>-ando</b>', EL([['hablar → hablando', 'talking'], ['jugar → jugando', 'playing'], ['bailar → bailando', 'dancing'], ['nadar → nadando', 'swimming'], ['cocinar → cocinando', 'cooking']])],
    ['-er / -ir verbs', 'stem + <b>-iendo</b>', EL([['comer → comiendo', 'eating'], ['beber → bebiendo', 'drinking'], ['escribir → escribiendo', 'writing'], ['salir → saliendo', 'going out']])],
    ['Spelling change', 'vowel before -iendo becomes <b>-yendo</b>', EL([['leer → leyendo', 'reading'], ['oír → oyendo', 'hearing'], ['traer → trayendo', 'bringing'], ['ir → yendo', 'going']])],
    ['Stem change (-ir)', 'e → i, o → u', EL([['dormir → durmiendo', 'sleeping'], ['pedir → pidiendo', 'asking for / ordering'], ['decir → diciendo', 'saying'], ['sonreír → sonriendo', 'smiling']])],
    ['Reflexive', 'pronoun before <i>estar</i>, or stuck on the end', EL([['se están divirtiendo = están divirtiéndose', 'they are having fun'], ['se están riendo', 'they are laughing'], ['se está duchando', 'he/she is having a shower']])]]);

  F['s-photo-verbs'] = TB(['Theme', 'They are… (están…)'], [
    ['Free time', EL([['jugando al fútbol', 'playing football'], ['montando en bici', 'riding bikes'], ['nadando', 'swimming'], ['viendo una película', 'watching a film'], ['escuchando música', 'listening to music'], ['sacando fotos', 'taking photos'], ['leyendo', 'reading'], ['haciendo deporte', 'doing sport']])],
    ['Food and family', EL([['comiendo', 'eating'], ['cenando', 'having dinner'], ['bebiendo', 'drinking'], ['cocinando', 'cooking'], ['preparando la comida', 'making the meal'], ['charlando', 'chatting'], ['celebrando un cumpleaños', 'celebrating a birthday'], ['abriendo regalos', 'opening presents']])],
    ['School and work', EL([['estudiando', 'studying'], ['escribiendo', 'writing'], ['trabajando', 'working'], ['escuchando al profesor', 'listening to the teacher'], ['haciendo un examen', 'doing an exam'], ['usando el ordenador', 'using the computer']])],
    ['Festivals', EL([['bailando', 'dancing'], ['cantando', 'singing'], ['desfilando', 'parading'], ['llevando disfraces', 'wearing costumes'], ['tirando tomates', 'throwing tomatoes'], ['viendo los fuegos artificiales', 'watching the fireworks']])],
    ['Travel and town', EL([['esperando el tren', 'waiting for the train'], ['haciendo turismo', 'sightseeing'], ['comprando recuerdos', 'buying souvenirs'], ['paseando', 'going for a walk'], ['visitando un monumento', 'visiting a monument'], ['cruzando la calle', 'crossing the road']])],
    ['Technology', EL([['mirando el móvil', 'looking at their phone'], ['enviando un mensaje', 'sending a message'], ['jugando a videojuegos', 'playing video games'], ['grabando un vídeo', 'filming a video'], ['chateando', 'chatting online']])],
    ['Environment', EL([['recogiendo basura', 'picking up litter'], ['reciclando', 'recycling'], ['plantando árboles', 'planting trees'], ['yendo en bici', 'cycling'], ['ahorrando energía', 'saving energy']])]]);

  F['s-photo-places'] = TB(['Where', 'Spanish (English)'], [
    ['Outdoors', EL([['en la playa', 'on the beach'], ['en el campo', 'in the countryside'], ['en la montaña', 'in the mountains'], ['en un parque', 'in a park'], ['en un bosque', 'in a forest'], ['en un jardín', 'in a garden'], ['al aire libre', 'outdoors']])],
    ['In town', EL([['en la ciudad', 'in the city'], ['en la calle', 'in the street'], ['en una plaza', 'in a square'], ['en un mercado', 'at a market'], ['en una tienda', 'in a shop'], ['en un centro comercial', 'in a shopping centre'], ['en un estadio', 'at a stadium']])],
    ['Inside', EL([['en casa', 'at home'], ['en la cocina', 'in the kitchen'], ['en el salón', 'in the living room'], ['en un restaurante', 'in a restaurant'], ['en un aula', 'in a classroom'], ['en un gimnasio', 'in a gym'], ['en una oficina', 'in an office']])],
    ['Events', EL([['en una fiesta', 'at a party'], ['en una boda', 'at a wedding'], ['en un concierto', 'at a concert'], ['en un festival', 'at a festival'], ['en un partido', 'at a match'], ['en un desfile', 'at a parade']])],
    ['Travel', EL([['en una estación', 'at a station'], ['en el aeropuerto', 'at the airport'], ['en un hotel', 'in a hotel'], ['en un camping', 'at a campsite'], ['en un tren', 'on a train'], ['en un barco', 'on a boat']])],
    ['Position', EL([['delante de', 'in front of'], ['detrás de', 'behind'], ['al lado de', 'next to'], ['entre', 'between'], ['cerca de', 'near'], ['lejos de', 'far from'], ['encima de', 'on top of'], ['debajo de', 'under'], ['alrededor de', 'around']])],
    ['Say it', EL([['Están en…', 'they are in / at…'], ['La foto se sacó en…', 'the photo was taken in…'], ['Parece que están en…', 'it looks like they’re in…'], ['Al fondo se ve…', 'in the background you can see…'], ['En primer plano hay…', 'in the foreground there is…']])]]);

  F['s-photo-moods'] = TB(['Feeling', 'Spanish (English)', 'Clue to mention'], [
    ['Happy', EL([['contento/a', 'happy'], ['feliz', 'happy'], ['alegre', 'cheerful'], ['se lo están pasando bien', 'they’re having a good time']]), E('porque están sonriendo / riéndose', 'because they’re smiling / laughing')],
    ['Relaxed', EL([['relajado/a', 'relaxed'], ['tranquilo/a', 'calm']]), E('porque están tumbados al sol', 'because they’re lying in the sun')],
    ['Excited', EL([['emocionado/a', 'excited'], ['entusiasmado/a', 'thrilled']]), E('porque están gritando / saltando', 'because they’re shouting / jumping')],
    ['Tired', EL([['cansado/a', 'tired'], ['agotado/a', 'exhausted']]), E('porque acaban de correr', 'because they’ve just been running')],
    ['Worried or stressed', EL([['preocupado/a', 'worried'], ['estresado/a', 'stressed'], ['nervioso/a', 'nervous']]), E('porque tienen un examen', 'because they have an exam')],
    ['Sad or bored', EL([['triste', 'sad'], ['aburrido/a', 'bored'], ['decepcionado/a', 'disappointed']]), E('porque han perdido el partido', 'because they’ve lost the match')],
    ['Angry', EL([['enfadado/a', 'angry'], ['de mal humor', 'in a bad mood']]), E('porque están discutiendo', 'because they’re arguing')],
    ['Feeling (tener)', EL([['tienen calor', 'they’re hot'], ['tienen frío', 'they’re cold'], ['tienen hambre', 'they’re hungry'], ['tienen sed', 'they’re thirsty'], ['tienen miedo', 'they’re scared']]), '<i>tener</i> (to have), not <i>estar</i>, for hot, cold, hungry']]);

  F['s-photo-clothes'] = TB(['Kind', 'Spanish (English)'], [
    ['Tops', EL([['una camiseta', 'a T-shirt'], ['una camisa', 'a shirt'], ['un jersey', 'a jumper'], ['una sudadera', 'a hoodie / sweatshirt'], ['una chaqueta', 'a jacket'], ['un abrigo', 'a coat']])],
    ['Bottoms', EL([['unos vaqueros', 'jeans'], ['unos pantalones', 'trousers'], ['unos pantalones cortos', 'shorts'], ['una falda', 'a skirt']])],
    ['Whole outfit', EL([['un vestido', 'a dress'], ['un traje', 'a suit'], ['un uniforme', 'a uniform'], ['un bañador', 'a swimsuit'], ['un disfraz', 'a costume'], ['ropa de deporte', 'sports clothes']])],
    ['Feet', EL([['unas zapatillas de deporte', 'trainers'], ['unos zapatos', 'shoes'], ['unas botas', 'boots'], ['unas sandalias', 'sandals'], ['unas chanclas', 'flip-flops']])],
    ['Extras', EL([['un sombrero', 'a hat'], ['una gorra', 'a cap'], ['un gorro', 'a woolly hat'], ['una bufanda', 'a scarf'], ['unos guantes', 'gloves'], ['una corbata', 'a tie'], ['gafas de sol', 'sunglasses']])],
    ['Colours and patterns', EL([['rojo', 'red'], ['azul', 'blue'], ['verde', 'green'], ['negro', 'black'], ['blanco', 'white'], ['amarillo', 'yellow'], ['gris', 'grey'], ['rosa', 'pink'], ['naranja', 'orange'], ['de rayas', 'striped'], ['de cuadros', 'checked'], ['de manga corta', 'short-sleeved']])],
    ['Grammar', `colour after the noun and agreeing: ${E('una camiseta roja', 'a red T-shirt')}, ${E('unos zapatos negros', 'black shoes')} · rosa and naranja never change`]]);

  F['s-photo-weather'] = TB(['Clue', 'Spanish (English)'], [
    ['Season', EL([['Parece que es verano / invierno / primavera / otoño', 'it looks like summer / winter / spring / autumn'], ['Debe de ser verano', 'it must be summer']])],
    ['Hace…', EL([['hace sol', 'it’s sunny'], ['hace calor', 'it’s hot'], ['hace frío', 'it’s cold'], ['hace viento', 'it’s windy'], ['hace buen tiempo', 'the weather’s good'], ['hace mal tiempo', 'the weather’s bad']])],
    ['Está…', EL([['está nublado', 'it’s cloudy'], ['está despejado', 'the sky is clear'], ['está lloviendo', 'it’s raining'], ['está nevando', 'it’s snowing']])],
    ['Hay…', EL([['hay niebla', 'it’s foggy'], ['hay tormenta', 'there’s a storm'], ['hay nieve', 'there’s snow'], ['hay hojas en el suelo', 'there are leaves on the ground']])],
    ['Time of day', EL([['por la mañana', 'in the morning'], ['al mediodía', 'at midday'], ['por la tarde', 'in the afternoon / evening'], ['por la noche', 'at night'], ['al atardecer', 'at sunset']])],
    ['Back it up', EL([['porque llevan abrigos y bufandas', 'because they’re wearing coats and scarves'], ['porque hay nieve', 'because there’s snow'], ['porque llevan bañadores', 'because they’re wearing swimsuits'], ['porque los árboles no tienen hojas', 'because the trees have no leaves']])],
    ['Past (top marks)', EL([['Hacía mucho calor ese día', 'it was very hot that day'], ['Estaba lloviendo cuando sacaron la foto', 'it was raining when they took the photo']])]]);

  F['s-photo-higher'] = TB(['Do this', 'Spanish (English)', 'Example (English)'], [
    ['Guess', EL([['creo que', 'I think that'], ['me imagino que', 'I imagine that'], ['diría que', 'I’d say that'], ['seguramente', 'probably'], ['a lo mejor', 'maybe'], ['quizás', 'perhaps']]), E('A lo mejor están de vacaciones', 'maybe they’re on holiday')],
    ['Guess with the subjunctive', EL([['puede que / es posible que + subjunctive', 'it may be that / it’s possible that']]), `${E('Puede que sean hermanos', 'they might be brother and sister')} · ${E('Es posible que estén celebrando algo', 'they may be celebrating something')}`],
    ['Must be (probability)', EL([['deber de + infinitive', 'must (a guess)'], ['future for a guess', 'will be = must be']]), `${E('Deben de estar cansados', 'they must be tired')} · ${E('Tendrán unos quince años', 'they must be about fifteen')}`],
    ['Just before the photo', E('acabar de + infinitive', 'to have just…'), E('Acaban de llegar a la playa', 'they’ve just arrived at the beach')],
    ['Before the photo', 'preterite, imperfect or pluperfect', `${E('Antes, habían preparado la comida', 'before, they had made the meal')} · ${E('Hacía calor ese día', 'it was hot that day')}`],
    ['Next', EL([['ir a + infinitive', 'going to'], ['future', 'will']]), `${E('Después van a comer', 'afterwards they’re going to eat')} · ${E('Luego irán a la playa', 'then they’ll go to the beach')}`],
    ['Compare', EL([['mientras que', 'whereas'], ['en cambio', 'on the other hand'], ['las dos fotos muestran', 'both photos show'], ['la primera foto es más… que la segunda', 'the first photo is more… than the second']]), E('En la primera hace sol, mientras que en la segunda está lloviendo', 'in the first it’s sunny, whereas in the second it’s raining')],
    ['Your opinion', EL([['me gustaría + infinitive', 'I would like to'], ['si estuviera allí + conditional', 'if I were there, I would…']]), E('Si estuviera allí, me divertiría mucho', 'if I were there, I’d have a great time')]]);

  F['s-developed'] = FV('How to build a developed answer (speaking and writing)', [
    ['Answer the question directly (present)', 'fb'],
    ['Opinion + reason: me encanta porque…', 'fg'],
    ['Past example: el fin de semana pasado…', 'fr'],
    ['Future or conditional: el año que viene… / me gustaría…', 'fy'],
    ['One complex touch: lo que más…, cuando sea mayor…,\nsi tuviera…, aunque…', 'fp']]);

  F['s-transl-en'] = FV('Translating into English: the checklist', [
    ['Read the whole passage for gist', 'fb'],
    ['Translate sentence by sentence: same tense,\nsame person (who is doing it?)', 'fg'],
    ['Include every small word: muy, también, ya,\ntodavía, nunca, sus, hace…', 'fy'],
    ['Make it natural English (hace dos años =\ntwo years ago) without adding ideas', 'fo'],
    ['Re-read: does every sentence make sense?', 'fn']]);
  F['s-transl-es'] = FV('Translating into Spanish: the checklist', [
    ['Spot the tense and person of every English verb', 'fb'],
    ['Watch the traps: gustar, ser / estar,\npor / para, tener + años, desde hace', 'fy'],
    ['Agree every adjective; check gender of nouns', 'fg'],
    ['Accents and spelling: está / esta, él / el,\nsí / si, tú / tu, más / mas', 'fo'],
    ['If you don’t know a word, rephrase:\nnever leave a gap', 'fn']]);

  F['s-90-plan'] = FV('Question 2 (about 90 words): a plan', [
    ['Bullet 1: 2–3 sentences, opinion + reason (≈30 words)', 'fb'],
    ['Bullet 2: 2–3 sentences, often a past event (≈30 words)', 'fr'],
    ['Bullet 3: 2–3 sentences, often future plans (≈30 words)', 'fg'],
    ['Check: verbs, agreement, accents', 'fn']]);
  F['s-150-plan'] = FV('Question 3 (about 150 words): a plan', [
    ['2 minutes’ plan: note tenses and two complex\nstructures for each bullet', 'fy'],
    ['Bullet 1 (≈75 words): opinions + reasons,\npast example, comparison', 'fb'],
    ['Bullet 2 (≈75 words): justify, contrast\n(sin embargo / aunque), future or si clause', 'fg'],
    ['5 minutes’ check: verb endings, agreement,\naccents, missing words', 'fn']]);
  F['s-mark-bands'] = TB(['What examiners reward', 'What it looks like'], [
    ['Getting the message across (AO2): Q2 10 marks, Q3 15 marks', 'every bullet covered and developed; opinions with reasons; clear, relevant and detailed'],
    ['Language (AO3): Q2 5 marks, Q3 10 marks', 'a range of vocabulary and structures (time frames, complex sentences) used accurately: verb forms, agreement, spelling and accents']]);

  F['s-revise'] = TB(['Day', 'Do this (10–20 minutes)'], [
    ['Every day', 'flashcards both ways, saying the Spanish aloud'],
    ['Twice a week', 'write 90 or 150 words from a past question; check against the notes'],
    ['Once a week', 'one listening, reading or translation from a past paper, marked with the mark scheme'],
    ['Before the speaking test', 'practise the common questions aloud with three time frames; time yourself'],
    ['After every mark', 'add the words you missed to your flashcards']]);
})();
