/* The Orchard: diagrams and summary tables for the Religious Studies notes (AQA GCSE Religious Studies A 8062).
   Each entry in window.NOTE_FIGS is an SVG drawing or an HTML table. A subtopic shows one with
   figs: [[where, key, caption]] in notes/religious-studies.js (see figHTML() in app.js).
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


  /* ============ Christianity: beliefs ============ */
  F['r-god-nature'] = TB(['Quality', 'Meaning', 'Source', 'How it influences Christians'], [
    ['Omnipotent', 'all-powerful: can do anything logically possible', '“With God all things are possible” (Matthew 19:26); creation from nothing (Genesis 1)', 'trust and prayer: God can act; hope that good will win'],
    ['Omnibenevolent', 'all-loving: God’s love is perfect and for everyone', '“God is love” (1 John 4:8); “God so loved the world…” (John 3:16)', 'show agape (selfless love) to others; comfort in hard times'],
    ['Just', 'fair: rewards good, punishes wrongdoing, cares for the oppressed', '“Let justice roll on like a river” (Amos 5:24); the sheep and the goats (Matthew 25)', 'campaign against injustice; live morally, knowing God will judge'],
    ['One God (monotheism)', 'there is only one God, known as Father, Son and Holy Spirit', '“The Lord our God is one Lord” (Mark 12:29); the Nicene Creed', 'worship of God alone; the Trinity shapes prayer and blessing']
  ]);

  F['r-evil-triad'] = S(280, 'The problem of evil: three claims that seem not to fit together',
    `<path class="k dash" d="M190 60L100 182M230 60L320 182M174 208H246"/>` +
    B(130, 10, 160, 48, 'God is\nomnipotent', 'fb', 'sm') +
    B(12, 184, 160, 48, 'God is\nomnibenevolent', 'fg', 'sm') +
    B(248, 184, 160, 48, 'Evil and suffering\nexist', 'fr', 'sm') +
    T(210, 150, 'all three?', 'middle', 'sm tp') +
    T(210, 256, 'If God is able to stop evil and wants to stop it, why does evil exist?', 'middle', 'sm b'));

  F['r-evil-resp'] = TB(['Response', 'The idea', 'Problem with it'], [
    ['Free will', 'God gave humans freedom so love and goodness are real; moral evil comes from its misuse', 'does not explain natural evil, such as earthquakes'],
    ['Soul-making (Irenaeus)', 'suffering helps people grow in courage, compassion and faith', 'some suffering is so great it destroys people rather than building them'],
    ['The Fall', 'evil entered the world when Adam and Eve disobeyed God (Genesis 3)', 'many read Genesis 3 as a story, not history; why should all suffer for one act?'],
    ['Mystery (Job)', 'humans cannot understand God’s reasons; keep faith, as Job did', 'can feel like avoiding the question'],
    ['Practical response', 'help those who suffer, pray, trust God shares pain through Jesus on the cross', 'answers how to respond, not why evil exists']
  ]);

  const SEG = (x1, y1, r1_, x2, y2, r2, c = 'k') => { const d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d; return `<path class="${c}" d="M${r1(x1 + ux * r1_)} ${r1(y1 + uy * r1_)}L${r1(x2 - ux * r2)} ${r1(y2 - uy * r2)}"/>`; };
  F['r-trinity'] = S(270, 'The Shield of the Trinity',
    SEG(210, 40, 32, 72, 222, 32) + SEG(210, 40, 32, 348, 222, 32) + SEG(72, 222, 32, 348, 222, 32) +
    SEG(210, 40, 32, 210, 150, 30, 'kt') + SEG(72, 222, 32, 210, 150, 30, 'kt') + SEG(348, 222, 32, 210, 150, 30, 'kt') +
    `<circle class="fy" cx="210" cy="40" r="32"/><circle class="fb" cx="72" cy="222" r="32"/><circle class="fg" cx="348" cy="222" r="32"/><circle class="fp" cx="210" cy="150" r="30"/>` +
    T(210, 45, 'Father') + T(72, 227, 'Son') + T(348, 219, 'Holy', 'middle', 'sm') + T(348, 233, 'Spirit', 'middle', 'sm') + T(210, 155, 'God', 'middle', 'b') +
    T(218, 100, 'is', 'start', 'sm tp') + T(140, 176, 'is', 'end', 'sm tp') + T(280, 176, 'is', 'start', 'sm tp') +
    T(126, 120, 'is not', 'end', 'sm tr') + T(294, 120, 'is not', 'start', 'sm tr') + T(210, 252, 'is not', 'middle', 'sm tr'));

  F['r-creation'] = TB(['Passage', 'What it says', 'What it shows'], [
    ['Genesis 1:1–3', '“In the beginning God created the heaven and the earth… the Spirit of God moved upon the face of the waters. And God said, Let there be light”', 'God the Father is creator; the Spirit is present and active; God creates by his word'],
    ['John 1:1–3', '“In the beginning was the Word… All things were made by him”', 'the Word (Jesus, the Son) was with God and created everything'],
    ['Together', 'Father, Son (the Word) and Spirit all take part', 'all three persons of the Trinity were involved in creation']
  ]);

  F['r-creation-views'] = TB(['View', 'Belief about Genesis', 'Science'], [
    ['Literalist (creationist)', 'true word for word: six 24-hour days, a few thousand years ago', 'rejects the Big Bang and evolution where they conflict'],
    ['Non-literal (most Christians)', 'a story teaching why the world exists: God made it, it is good, humans have a special role', 'accepts the Big Bang and evolution as how God created'],
    ['Catholic Church', 'no conflict between faith and reason', 'Big Bang first proposed by a priest, Georges Lemaître (1927)']
  ]);

  F['r-afterlife'] = S(250, 'Christian beliefs about what happens after death',
    B(150, 6, 120, 36, 'Death', 'fn') + A(210, 44, 210, 64) +
    B(110, 66, 200, 46, 'Judgement by God\n(at death, or at the end of time)', 'fp', 'sm') +
    A(170, 114, 70, 150) + A(210, 114, 210, 150) + A(250, 114, 350, 150) +
    B(10, 152, 120, 56, 'Heaven\neternal life with God', 'fg', 'sm') +
    B(150, 152, 120, 56, 'Purgatory\ncleansing first\n(Catholic)', 'fy', 'sm') +
    B(290, 152, 120, 56, 'Hell\neternal separation\nfrom God', 'fr', 'sm') +
    T(210, 236, 'Resurrection: the dead will be raised with a “spiritual body” (1 Corinthians 15)', 'middle', 'sm'));

  F['r-heaven-hell'] = TB(['', 'Traditional view', 'Modern / symbolic view'], [
    ['Heaven', 'a real place of paradise and reward, with God', 'a state of being in God’s presence; the images are symbols'],
    ['Hell', 'a place of fire and eternal punishment', 'a state of being without God, chosen by rejecting him'],
    ['Purgatory', 'Catholic: a state of cleansing before heaven', 'most Protestants reject it as not in the Bible'],
    ['Universalism', '—', 'a loving God will in the end save everyone']
  ]);

  F['r-holy-week'] = S(176, 'Timeline from Palm Sunday to Pentecost',
    `<path class="k" d="M10 80H430"/>` +
    [[34, 'Palm\nSunday', 'entry into\nJerusalem'], [102, 'Maundy\nThursday', 'Last\nSupper'], [174, 'Good\nFriday', 'crucifixion'], [254, 'Easter\nSunday', 'resurrection'], [334, '+40\ndays', 'ascension'], [406, '+50\ndays', 'Pentecost:\nthe Spirit']]
      .map(([x, a, b], i) => DOT(x, 80, ['db', 'dp', 'dr', 'dg', 'dy', 'dy'][i], 6) + T(x, 34, a, 'middle', 'sm b') + T(x, 108, b, 'middle', 'sm')).join('') +
    T(144, 160, 'Holy Week', 'middle', 'sm tp') + `<path class="kt" d="M30 146H258"/>` + T(370, 160, 'the Church begins', 'middle', 'sm tp'), 440);

  F['r-jesus'] = TB(['Event', 'What happened', 'Source', 'Why it matters'], [
    ['Incarnation', 'God became human in Jesus, conceived by the Holy Spirit, born of the Virgin Mary', '“The Word was made flesh” (John 1:14); Luke 1:35', 'Jesus is fully God and fully human; God knows human life from the inside'],
    ['Crucifixion', 'executed on a cross under Pontius Pilate; forgave his killers', '“Father, forgive them” (Luke 23:34)', 'the sacrifice that pays for sin; God shares human suffering'],
    ['Resurrection', 'rose from the dead on the third day; the empty tomb; appearances', 'Luke 24; 1 Corinthians 15:14', 'defeat of death; hope of eternal life; proof Jesus is the Son of God'],
    ['Ascension', 'returned to the Father 40 days later', 'Acts 1:9–11', 'Jesus reigns with God; he sends the Holy Spirit to guide the Church']
  ]);

  F['r-salvation'] = FV('From sin to salvation', [
    ['Sin: the Fall (Genesis 3) and our own wrongdoing', 'fr'],
    ['Separation from God:\n“the wages of sin is death” (Romans 6:23)', 'fn'],
    ['Jesus’s death and resurrection: the atonement', 'fp'],
    ['Received through grace, faith, the Spirit (and the law)', 'fb'],
    ['Salvation: restored to God and eternal life', 'fg']
  ], { w: 380 });

  F['r-salv-ways'] = TB(['Way', 'Meaning', 'Source', 'Who stresses it'], [
    ['Law', 'obeying God’s commandments and doing good works', 'the Ten Commandments; “faith without works is dead” (James 2:20)', 'Catholics and others who stress good works and the sacraments'],
    ['Grace', 'a free gift from God that cannot be earned', '“by grace are ye saved through faith” (Ephesians 2:8)', 'many Protestants: salvation by faith alone'],
    ['Spirit', 'the Holy Spirit works within believers to help them live as God wants', 'the Spirit given at Pentecost (Acts 2)', 'all Christians, especially Pentecostal and charismatic churches']
  ]);

  F['r-atonement'] = TB(['View of atonement', 'How Jesus’s death saves', 'Picture'], [
    ['Substitution', 'Jesus took the punishment that humans deserved', 'a person who pays someone else’s fine'],
    ['Sacrifice', 'Jesus is the perfect sacrifice for sin, “the propitiation for our sins” (1 John 2:2)', 'the Lamb of God (John 1:29)'],
    ['Example of love', 'Jesus’s self-giving love moves people to repent and change', 'love that inspires'],
    ['Victory', 'by dying and rising, Jesus defeated sin, death and evil', 'a battle won']
  ]);

  /* ============ Christianity: practices ============ */
  F['r-worship'] = TB(['Form', 'What it is', 'Example', 'Why some prefer it'], [
    ['Liturgical', 'a set order of service, prayers and readings, often led by a priest', 'Catholic Mass; Church of England Holy Communion; Orthodox Divine Liturgy', 'tradition; the same worldwide; everyone knows the words'],
    ['Non-liturgical', 'no fixed order; Bible readings, hymns, a sermon and free prayer', 'many Methodist, Baptist and evangelical churches', 'focus on the Bible; flexible'],
    ['Informal / charismatic', 'spontaneous, lively, Spirit-led; may include speaking in tongues', 'Pentecostal churches; Quaker silent worship is also informal', 'personal and joyful; open to the Holy Spirit'],
    ['Private', 'alone or with family: prayer, Bible reading, meditation', 'daily prayer; reading the Bible; the rosary', 'a personal relationship with God (Matthew 6:6)']
  ]);

  F['r-lords-prayer'] = TB(['Line', 'Meaning'], [
    ['Our Father which art in heaven', 'God is a loving parent to all; “our” shows Christians pray as one family'],
    ['Hallowed be thy name', 'praise (adoration): God’s name is holy'],
    ['Thy kingdom come, thy will be done', 'asking for God’s rule of justice and peace on earth'],
    ['Give us this day our daily bread', 'asking for what we need (supplication), not luxury'],
    ['Forgive us our trespasses, as we forgive', 'confession, and a promise to forgive others'],
    ['Lead us not into temptation, deliver us from evil', 'asking for strength to resist wrongdoing']
  ]);

  F['r-sacraments'] = TB(['Sacrament', 'Catholic and Orthodox', 'Most Protestants'], [
    ['Baptism', '✓', '✓ (commanded by Jesus)'],
    ['Eucharist (Holy Communion)', '✓', '✓ (commanded by Jesus)'],
    ['Confirmation', '✓', 'a rite, not a sacrament'],
    ['Reconciliation (confession)', '✓', '—'],
    ['Anointing of the sick', '✓', '—'],
    ['Marriage', '✓', 'a rite, not a sacrament'],
    ['Holy orders (ordination)', '✓', 'a rite, not a sacrament'],
    ['Quakers and Salvation Army', 'celebrate none: all of life can be sacramental', '']
  ]);

  F['r-baptism'] = TB(['', 'Infant baptism', 'Believers’ baptism'], [
    ['Who', 'babies', 'people old enough to choose for themselves'],
    ['Churches', 'Catholic, Orthodox, Church of England, Methodist', 'Baptist, Pentecostal'],
    ['How', 'water poured on the head in the name of the Trinity; sign of the cross; candle; parents and godparents make promises', 'full immersion in a pool; the person gives a testimony of faith'],
    ['Why', 'removes original sin; welcomes the child into the Church early; God’s grace is a free gift', 'baptism should be a personal decision, as in the New Testament; shows dying to sin and rising to new life'],
    ['Source', 'whole households were baptised (Acts 16:33)', 'Jesus was baptised as an adult (Matthew 3:13–17)']
  ]);

  F['r-communion'] = TB(['Tradition', 'Name', 'Belief about the bread and wine'], [
    ['Catholic', 'Mass', 'transubstantiation: they become the body and blood of Christ; a sacrament received often'],
    ['Orthodox', 'Divine Liturgy', 'they become the body and blood of Christ (a holy mystery)'],
    ['Church of England', 'Holy Communion / Eucharist', 'views vary: many believe Christ is really present in a spiritual way'],
    ['Many Protestants (e.g. Baptists)', 'the Lord’s Supper', 'a memorial: the bread and wine are symbols that help people remember Jesus’s sacrifice']
  ]);

  F['r-pilgrimage'] = TB(['Place', 'Why it is holy', 'What pilgrims do'], [
    ['Lourdes, France', 'Bernadette reported visions of the Virgin Mary in 1858; a spring appeared', 'bathe in or drink the spring water, hoping for healing; candlelit processions; care for sick pilgrims'],
    ['Iona, Scotland', 'St Columba founded a monastery here in 563 CE; the ecumenical Iona Community (1938)', 'prayer, retreat and Bible study; quiet reflection; work and worship together'],
    ['Jerusalem and Bethlehem', 'places of Jesus’s birth, death and resurrection', 'walk the Via Dolorosa; visit the Church of the Holy Sepulchre'],
    ['Walsingham, England', 'a vision of Mary in 1061; a replica of the Holy House', 'processions, prayer and healing services']
  ]);

  F['r-christmas'] = TB(['When', 'Celebration', 'Meaning'], [
    ['Four Sundays before', 'Advent: Advent wreath and candles, Advent calendars', 'preparing for Jesus’s coming'],
    ['24 December', 'carol services, nativity plays, Midnight Mass', 'celebrating the incarnation'],
    ['25 December', 'church services, giving gifts, family meals', 'God’s gift of Jesus; the wise men’s gifts'],
    ['Throughout', 'lights and stars; charity for the poor', 'Jesus the light of the world (John 8:12); the star of Bethlehem']
  ]);

  F['r-easter'] = TB(['Day', 'What is remembered', 'How it is marked'], [
    ['Lent (40 days)', 'Jesus’s 40 days in the wilderness', 'Ash Wednesday ashes; fasting or giving something up'],
    ['Palm Sunday', 'Jesus’s entry into Jerusalem', 'palm crosses, processions'],
    ['Maundy Thursday', 'the Last Supper; Jesus washes the disciples’ feet', 'Holy Communion; foot washing'],
    ['Good Friday', 'the crucifixion', 'sombre services; altars stripped; processions of witness'],
    ['Easter Sunday', 'the resurrection', 'joyful services, sunrise services, the Paschal candle lit, Easter eggs (new life)']
  ]);

  F['r-church-local'] = TB(['Work', 'Example', 'Teaching behind it'], [
    ['Food banks', 'the Trussell network: most food banks are run with local churches', 'the sheep and the goats: “I was an hungred, and ye gave me meat” (Matthew 25:35)'],
    ['Street Pastors', 'trained volunteers who help vulnerable people in town centres at night (started 2003)', '“Love thy neighbour as thyself” (Mark 12:31)'],
    ['Groups for all ages', 'parent and toddler groups, youth clubs, lunch clubs, debt advice', 'the Church as one body caring for all (1 Corinthians 12)'],
    ['Outreach', 'night shelters for the homeless, support for refugees', 'the Good Samaritan (Luke 10)']
  ]);

  F['r-mission'] = FV('Mission, evangelism and church growth', [
    ['The Great Commission:\n“Go ye therefore, and teach all nations” (Matthew 28:19)', 'fy'],
    ['Mission: sharing faith in words and actions', 'fb'],
    ['Evangelism: preaching the gospel,\nAlpha courses, missionaries, online', 'fp'],
    ['Church growth: new members, Fresh Expressions;\nfast growth in Africa, Asia and Latin America', 'fg']
  ], { w: 400, x: 10 });

  F['r-worldwide'] = TB(['Area', 'Example', 'Teaching'], [
    ['Reconciliation', 'Corrymeela Community (Northern Ireland, 1965); Coventry Cathedral’s Community of the Cross of Nails, after its bombing in 1940', '“Blessed are the peacemakers” (Matthew 5:9); “the ministry of reconciliation” (2 Corinthians 5:18)'],
    ['Persecution', 'Open Doors supports persecuted Christians with Bibles, training, aid and campaigning', '“Blessed are they which are persecuted” (Matthew 5:10); “pray for them which… persecute you” (Matthew 5:44)'],
    ['World poverty', 'Christian Aid, CAFOD, Tearfund', '“faith without works is dead” (James 2:20); 1 John 3:17']
  ]);

  F['r-charities'] = TB(['Charity', 'Background', 'Its work'], [
    ['Christian Aid', 'founded 1945 by British and Irish churches', 'long-term development, emergency relief, campaigns on debt, tax and climate'],
    ['CAFOD', 'the Catholic aid agency for England and Wales (1962)', 'emergency aid and development through local partners; campaigns on climate and fair trade'],
    ['Tearfund', 'evangelical Christian charity (1968)', 'works through local churches in poor communities; disaster relief and development']
  ]);

  /* ============ Buddhism: beliefs ============ */
  F['r-three-jewels'] = S(120, 'The Three Jewels (Three Refuges)',
    FH([['The Buddha\nthe teacher and\nexample', 'fy'], ['The Dhamma\nthe teaching:\nthe truth', 'fb'], ['The Sangha\nthe community\nof Buddhists', 'fg']], 6, 74, 24).replace(/<path class="k"[^>]*\/>|<path class="ah"[^>]*\/>/g, '') +
    T(210, 108, '“I go for refuge to the Buddha, the Dhamma and the Sangha”', 'middle', 'sm'));

  F['r-dep-arising'] = FV('Dependent arising: how suffering and rebirth keep going', [
    ['Ignorance: not seeing things\nas they really are', 'fr'],
    ['Craving (tanha) for pleasure,\nexistence or non-existence', 'fy'],
    ['Clinging and unskilful actions (kamma)', 'fo'],
    ['Rebirth, ageing, suffering and death', 'fn']
  ], { w: 330, x: 20, loop: 'the cycle\nrepeats\n(samsara)' });

  F['r-wheel-life'] = (() => {
    const cx = 210, cy = 190, realms = ['gods', 'demi-gods', 'humans', 'animals', 'hungry\nghosts', 'hell\nbeings'];
    let o = `<circle class="fo" cx="${cx}" cy="${cy}" r="172"/><circle class="fn" cx="${cx}" cy="${cy}" r="146"/><circle class="fy" cx="${cx}" cy="${cy}" r="62"/>`;
    for (let i = 0; i < 6; i++) {
      const a = (i * 60 - 90) * Math.PI / 180, b = (i * 60 - 60) * Math.PI / 180;
      o += `<path class="kt" d="M${r1(cx + 62 * Math.cos(a))} ${r1(cy + 62 * Math.sin(a))}L${r1(cx + 146 * Math.cos(a))} ${r1(cy + 146 * Math.sin(a))}"/>` +
        T(r1(cx + 104 * Math.cos(b)), r1(cy + 104 * Math.sin(b) + 4), realms[i], 'middle', 'sm');
    }
    for (let i = 0; i < 12; i++) { const a = i * 30 * Math.PI / 180; o += `<path class="kt" d="M${r1(cx + 146 * Math.cos(a))} ${r1(cy + 146 * Math.sin(a))}L${r1(cx + 172 * Math.cos(a))} ${r1(cy + 172 * Math.sin(a))}"/>`; }
    o += T(cx, cy - 26, 'the three poisons', 'middle', 'sm b') + T(cx, cy - 6, 'greed: cockerel', 'middle', 'sm') + T(cx, cy + 12, 'hatred: snake', 'middle', 'sm') + T(cx, cy + 30, 'ignorance: pig', 'middle', 'sm') +
      T(cx, 14, 'outer rim: the 12 links of dependent arising', 'middle', 'sm');
    return S(370, 'The Tibetan Wheel of Life (bhavachakra)', o);
  })();

  F['r-three-marks'] = TB(['Mark', 'Meaning', 'Example', 'How it leads to the others'], [
    ['Anicca', 'impermanence: everything changes; nothing lasts', 'a flower wilts; friendships and moods change; bodies age', 'if all things change, nothing can give lasting satisfaction'],
    ['Anatta', 'no fixed self: a person is a changing collection of parts (the five aggregates), with no permanent soul', 'the chariot: it is only its parts (Questions of King Milinda)', 'clinging to a “self” that does not exist leads to selfishness and craving'],
    ['Dukkha', 'suffering or unsatisfactoriness', 'illness, loss, and even pleasure that ends', 'craving impermanent things, as if they and we were permanent, causes suffering']
  ]);

  F['r-buddha-life'] = FV('The life of the Buddha', [
    ['Birth in Lumbini (Nepal): Queen Maya’s dream;\nthe sage Asita’s prediction', 'fy'],
    ['Life of luxury in the palace; marries Yasodhara; son Rahula', 'fn'],
    ['The Four Sights → leaves the palace\n(the Great Renunciation), aged 29', 'fr'],
    ['Six years of extreme asceticism →\naccepts rice milk from Sujata', 'fo'],
    ['Discovers the Middle Way', 'fb'],
    ['Enlightenment under the Bodhi tree at Bodh Gaya, aged 35', 'fp'],
    ['First sermon at Sarnath; teaches for 45 years;\ndies aged 80 (parinibbana)', 'fg']
  ], { w: 400, x: 10 });

  F['r-four-sights'] = S(130, 'The Four Sights',
    FH([['Old man\nageing', 'fn'], ['Sick man\nillness', 'fn'], ['Corpse\ndeath', 'fn'], ['Holy man\na way out', 'fg']], 6, 58, 12).replace(/<path class="k"[^>]*\/>|<path class="ah"[^>]*\/>/g, '') +
    `<path class="kt" d="M8 76V86H310V76"/>` + T(159, 104, 'show the reality of suffering (dukkha)', 'middle', 'sm tr') +
    `<path class="kt" d="M318 76V86H414V76"/>` + T(366, 104, 'shows hope', 'middle', 'sm tg'));

  F['r-middle-way'] = S(140, 'The Middle Way',
    A(210, 30, 14, 30) + A(210, 30, 406, 30) + T(210, 20, 'two extremes', 'middle', 'sm') +
    B(4, 48, 130, 52, 'Luxury\nlife in the palace', 'fy', 'sm') + B(150, 48, 120, 52, 'Middle Way\nbalance', 'fg', 'b') + B(286, 48, 130, 52, 'Asceticism\nextreme self-denial', 'fr', 'sm') +
    T(210, 126, 'neither extreme leads to enlightenment: the Middle Way does', 'middle', 'sm'));

  F['r-four-truths'] = TB(['Noble Truth', 'Meaning', 'Like a doctor'], [
    ['1. Dukkha', 'life involves suffering and unsatisfactoriness', 'the diagnosis: you are ill'],
    ['2. Samudaya', 'the cause of suffering is craving (tanha)', 'the cause of the illness'],
    ['3. Nirodha', 'suffering can end: nibbana', 'the prognosis: you can be cured'],
    ['4. Magga', 'the way to end suffering is the Eightfold Path', 'the prescription: the medicine to take']
  ]);

  F['r-dukkha-types'] = TB(['Type of dukkha', 'Meaning', 'Example'], [
    ['Ordinary suffering (dukkha-dukkha)', 'physical and mental pain', 'a broken leg; grief'],
    ['Suffering of change (viparinama-dukkha)', 'happy times never last, so they bring loss', 'the end of a holiday'],
    ['Suffering of conditioned existence (sankhara-dukkha)', 'a deep unease from being made of changing parts', 'a feeling that life is never quite satisfying']
  ]);

  F['r-eightfold'] = (() => {
    const cx = 210, cy = 160, R = 92;
    const items = [['Right understanding', 'dy'], ['Right intention', 'dy'], ['Right speech', 'db'], ['Right action', 'db'], ['Right livelihood', 'db'], ['Right effort', 'dg'], ['Right mindfulness', 'dg'], ['Right concentration', 'dg']];
    let o = `<circle class="k" cx="${cx}" cy="${cy}" r="${R}"/><circle class="fn" cx="${cx}" cy="${cy}" r="20"/>`;
    items.forEach(([t, c], i) => {
      const a = (i * 45 - 90) * Math.PI / 180, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
      o += `<path class="kt" d="M${r1(cx + 20 * Math.cos(a))} ${r1(cy + 20 * Math.sin(a))}L${r1(x)} ${r1(y)}"/>` + DOT(r1(x), r1(y), c, 7);
      const lx = cx + (R + 16) * Math.cos(a), ly = cy + (R + 16) * Math.sin(a) + 5, an = Math.abs(Math.cos(a)) < 0.2 ? 'middle' : Math.cos(a) > 0 ? 'start' : 'end';
      o += T(r1(lx), r1(ly + (Math.abs(Math.cos(a)) < 0.2 ? (Math.sin(a) < 0 ? -6 : 8) : 0)), t, an, 'sm');
    });
    o += DOT(70, 300, 'dy', 6) + T(80, 305, 'Wisdom (panna)', 'start', 'sm') + DOT(190, 300, 'db', 6) + T(200, 305, 'Ethics (sila)', 'start', 'sm') + DOT(290, 300, 'dg', 6) + T(300, 305, 'Meditation (samadhi)', 'start', 'sm');
    return S(320, 'The Noble Eightfold Path as the Dhamma wheel', o);
  })();

  F['r-aggregates'] = TB(['Aggregate (khandha)', 'What it is', 'Example: seeing a cake'], [
    ['1. Form (rupa)', 'the body and the physical senses', 'eyes see the cake'],
    ['2. Sensation (vedana)', 'feelings: pleasant, unpleasant or neutral', 'a pleasant feeling'],
    ['3. Perception (sanna)', 'recognising and labelling', '“that is chocolate cake”'],
    ['4. Mental formations (sankhara)', 'thoughts, intentions, habits; where kamma is made', 'deciding to take a slice'],
    ['5. Consciousness (vinnana)', 'awareness of all of this', 'being aware of the whole experience']
  ]);

  F['r-theravada-mahayana'] = TB(['', 'Theravada', 'Mahayana'], [
    ['Where', 'Sri Lanka, Thailand, Myanmar, Cambodia', 'Tibet, China, Japan, Korea, Vietnam'],
    ['Ideal', 'the arhat: a “perfected person” who reaches nibbana', 'the Bodhisattva: delays final nibbana to help all beings'],
    ['Goal', 'nibbana and freedom from rebirth', 'Buddhahood for all beings'],
    ['Key ideas', 'the five aggregates; following the Buddha’s path; monastic life', 'sunyata (emptiness); Buddha-nature; the six perfections'],
    ['Texts', 'the Pali Canon (Tipitaka)', 'also the Mahayana sutras, e.g. the Lotus Sutra, the Heart Sutra'],
    ['Schools', '—', 'Zen, Pure Land, Tibetan']
  ]);

  F['r-pure-land'] = FV('Pure Land Buddhism', [
    ['Faith in Amitabha (Amida) Buddha’s vow\nto save all who call on him', 'fy'],
    ['Chanting his name: the nembutsu, “Namu Amida Butsu”', 'fb'],
    ['Rebirth in the Pure Land (Sukhavati),\nfree from distractions', 'fg'],
    ['Enlightenment is easy to reach there', 'fp']
  ], { w: 380 });

  /* ============ Buddhism: practices ============ */
  F['r-temple'] = TB(['Feature', 'What it is', 'Purpose'], [
    ['Buddha rupa', 'a statue of the Buddha, often in a mudra (hand gesture)', 'a reminder of the Buddha’s qualities, not a god to worship'],
    ['Shrine', 'a raised area with the Buddha rupa and offerings', 'puja: showing respect and gratitude'],
    ['Meditation hall', 'a quiet room with cushions', 'group and individual meditation'],
    ['Study hall', 'a room for teaching', 'learning the Dhamma from monks and teachers'],
    ['Stupa (pagoda)', 'a dome or tower holding relics', 'walked around clockwise as an act of respect'],
    ['Vihara (monastery)', 'home of the monastic Sangha', 'monks and nuns teach; lay people give dana (gifts such as food)'],
    ['Home shrine', 'a Buddha rupa, candles, incense and flowers at home', 'daily puja and meditation']
  ]);

  F['r-puja'] = TB(['Offering or action', 'Meaning'], [
    ['Flowers', 'they wilt: a reminder of impermanence (anicca)'],
    ['Candles or light', 'the light of the Dhamma, which removes the darkness of ignorance'],
    ['Incense', 'the sweet smell spreads like the Dhamma; purity'],
    ['Food and water', 'generosity (dana) and gratitude'],
    ['Bowing (often three times)', 'respect for the Three Jewels and humility'],
    ['Chanting', 'reciting the Three Refuges and Five Precepts; calms and focuses the mind'],
    ['Mantras and malas', 'sacred phrases such as “Om mani padme hum”, counted on prayer beads (often 108)']
  ]);

  F['r-meditation'] = TB(['Type', 'How it is done', 'Aim', 'Tradition'], [
    ['Samatha (calm)', 'focus on one thing, usually the breath; count breaths', 'concentration and a calm, peaceful mind', 'all, especially Theravada'],
    ['Vipassana (insight)', 'observe thoughts, feelings and sensations as they arise and pass', 'see anicca, anatta and dukkha directly', 'Theravada'],
    ['Metta bhavana', 'wish well to yourself, a friend, a neutral person, an enemy, then all beings', 'loving-kindness', 'all'],
    ['Zazen', '“just sitting”, often facing a wall, aware of the present moment', 'see your Buddha-nature; enlightenment', 'Zen (Mahayana)'],
    ['Visualisation', 'picture a Buddha or Bodhisattva in detail, often using a thangka', 'develop that figure’s qualities, e.g. compassion', 'Tibetan (Mahayana)']
  ]);

  F['r-death-rites'] = TB(['', 'Japan', 'Tibet'], [
    ['Before burial', 'body washed; a posthumous Buddhist name (kaimyo) given; a wake with chanting', 'lamas read the Tibetan Book of the Dead to guide the mind through the bardo (up to 49 days)'],
    ['The body', 'cremated; family members pick out the bones with chopsticks and place them in an urn', 'often sky burial: the body is offered to vultures'],
    ['Afterwards', 'remembered at the butsudan (home shrine); memorial services, e.g. on the 49th day; Obon festival', 'prayers and offerings to help a good rebirth'],
    ['Beliefs shown', 'respect for ancestors; impermanence', 'impermanence; generosity to other beings; the body is an empty shell']
  ]);

  F['r-festivals'] = TB(['', 'Wesak (Vesak)', 'Parinirvana Day'], [
    ['Marks', 'the Buddha’s birth, enlightenment and (for Theravada) death', 'the Buddha’s death and entry into final nibbana'],
    ['When', 'full moon in May (or June)', 'usually 15 February'],
    ['Tradition', 'mainly Theravada', 'mainly Mahayana'],
    ['How', 'lanterns and decorations; visiting temples; gifts to monks; bathing the Buddha rupa; releasing caged birds', 'meditation; reading the Parinibbana Sutta; reflecting on impermanence and loved ones who have died'],
    ['Mood', 'celebration', 'quiet reflection']
  ]);

  F['r-kamma'] = FV('Kamma and rebirth', [
    ['Intention (cetana):\n“it is intention that I call kamma”', 'fy'],
    ['Action: skilful (wholesome) or unskilful', 'fb'],
    ['Results (vipaka): in this life or future lives', 'fp'],
    ['Rebirth in one of the six realms', 'fn']
  ], { w: 330, x: 20, loop: 'samsara:\nuntil\nnibbana' });

  F['r-precepts'] = TB(['Precept: I undertake to abstain from…', 'The positive side', 'Applied to'], [
    ['1. taking life', 'loving-kindness to all beings', 'vegetarianism, war, abortion, euthanasia'],
    ['2. taking what is not given', 'generosity', 'theft, fraud, exploitation'],
    ['3. sexual misconduct', 'contentment, faithfulness', 'adultery, exploitation, harm'],
    ['4. false speech', 'truthfulness', 'lies, gossip, harsh words'],
    ['5. intoxicants that cloud the mind', 'mindfulness', 'alcohol, drugs']
  ]);

  F['r-paramitas'] = TB(['Perfection (paramita)', 'Meaning', 'Example'], [
    ['Generosity (dana)', 'giving time, money, teaching, without wanting anything back', 'giving food to monks'],
    ['Morality (sila)', 'living ethically by the precepts', 'never lying, even when it is easier'],
    ['Patience (kshanti)', 'calm in the face of difficulty and insult', 'not retaliating when provoked'],
    ['Energy (virya)', 'effort and determination', 'meditating daily'],
    ['Meditation (dhyana)', 'developing a calm, focused mind', 'regular samatha practice'],
    ['Wisdom (prajna)', 'understanding emptiness; perfects all the others', 'seeing that self and others are not separate']
  ]);

  F['r-brahmaviharas'] = TB(['Sublime state (brahmavihara)', 'Meaning'], [
    ['Metta', 'loving-kindness: wishing all beings to be happy'],
    ['Karuna', 'compassion: wishing all beings to be free from suffering'],
    ['Mudita', 'sympathetic joy: being glad at others’ happiness'],
    ['Upekkha', 'equanimity: a calm, balanced mind towards all']
  ]);

  /* ============ Theme A: Relationships and families ============ */
  F['r-thA-views'] = TB(['Issue', 'Catholic Church', 'Church of England / many Protestants', 'Buddhism', 'Non-religious (many)'], [
    ['Sex before marriage', 'wrong: sex belongs in marriage', 'ideal is marriage; some accept it in a committed relationship', 'not forbidden; must not cause harm (3rd precept)', 'acceptable between consenting adults'],
    ['Adultery', 'wrong (Exodus 20:14)', 'wrong (Exodus 20:14)', 'wrong: breaks trust, causes harm', 'wrong: betrayal'],
    ['Contraception', 'artificial methods wrong; natural family planning allowed', 'acceptable (Lambeth Conference, 1930)', 'acceptable if it prevents conception', 'acceptable; a matter of choice'],
    ['Same-sex marriage', 'not allowed', 'no church weddings; prayers of blessing since 2023', 'no single view; many accept it', 'generally supported; legal since 2014'],
    ['Cohabitation', 'wrong: marriage is the right place for sex', 'not ideal but often accepted', 'acceptable if loving and harmless', 'widely accepted'],
    ['Divorce', 'marriage cannot be dissolved; annulment possible', 'allowed; remarriage in church at the priest’s discretion', 'acceptable if staying together causes suffering', 'acceptable; no-fault divorce since 2022']
  ]);

  F['r-marriage'] = TB(['Purpose of marriage', 'Christian source'], [
    ['A lifelong union of a man and a woman before God', '“they shall be one flesh” (Genesis 2:24); “What therefore God hath joined together, let not man put asunder” (Mark 10:9)'],
    ['Companionship, love and support', '“It is not good that the man should be alone” (Genesis 2:18)'],
    ['Children, raised in a stable family', '“Be fruitful, and multiply” (Genesis 1:28)'],
    ['A sacrament (Catholic)', 'a sign of God’s love; vows made before God'],
    ['Buddhist view', 'a social contract, not a religious duty; the Sigalovada Sutta lists duties of husband and wife']
  ]);

  F['r-divorce-args'] = TB(['For allowing divorce', 'Against divorce'], [
    ['compassion: it can end abuse and suffering', 'sanctity of vows: promises made before God are for life'],
    ['Jesus allowed it for adultery (Matthew 19:9)', '“let not man put asunder” (Mark 10:9)'],
    ['the lesser of two evils when a marriage has broken down', 'harm to children'],
    ['Buddhism: staying together can cause more suffering', 'couples should work at reconciliation first']
  ]);

  F['r-families'] = TB(['Family type', 'Meaning'], [
    ['Nuclear', 'two parents and their children'],
    ['Extended', 'grandparents, aunts, uncles and cousins, often living close or together'],
    ['Single-parent', 'one parent raising children'],
    ['Step (blended)', 'parents with children from earlier relationships'],
    ['Same-sex parents', 'two parents of the same sex'],
    ['Polygamous', 'a person with more than one spouse: illegal in the UK; rejected by Christianity']
  ]);

  F['r-roles'] = TB(['View', 'Belief', 'Source or example'], [
    ['Traditional Christian', 'equal in worth, different roles: husband leads, wife nurtures', 'Ephesians 5:22–25; Catholic priests are men only'],
    ['Modern Christian', 'equal roles and shared responsibilities', '“neither male nor female… ye are all one in Christ Jesus” (Galatians 3:28); women priests (1994), bishops (2015) and Archbishop of Canterbury (Sarah Mullally, 2026) in the Church of England'],
    ['Buddhist', 'both men and women can reach enlightenment', 'the Buddha ordained women (bhikkhunis); the Sigalovada Sutta’s duties for both'],
    ['UK law', 'discrimination on grounds of sex is illegal', 'Equality Act 2010']
  ]);

  /* ============ Theme B: Religion and life ============ */
  F['r-origins'] = TB(['View', 'Origin of the universe', 'Origin of humans'], [
    ['Science', 'the Big Bang, about 13.8 billion years ago; evidence: red-shift and cosmic microwave background radiation', 'evolution by natural selection (Darwin, 1859)'],
    ['Literalist Christian', 'God made it in six days (Genesis 1)', 'God made Adam from dust and Eve from his rib (Genesis 2)'],
    ['Most Christians', 'God caused the Big Bang: science says how, Genesis says why', 'evolution is God’s method; humans are special as they are made in God’s image'],
    ['Buddhist', 'no creator; endless cycles; the Buddha set aside the question (the Poisoned Arrow)', 'no conflict with evolution'],
    ['Humanist / atheist', 'a natural event that needs no God', 'evolution alone']
  ]);

  F['r-dominion'] = S(150, 'Dominion and stewardship',
    B(6, 8, 196, 92, 'Dominion\nauthority over creation\n(Genesis 1:28)', 'fo', 'sm') +
    B(218, 8, 196, 92, 'Stewardship\ncaring for the world\non God’s behalf (Genesis 2:15)', 'fg', 'sm') +
    T(210, 124, 'Most Christians today read dominion as responsible stewardship:', 'middle', 'sm') +
    T(210, 142, '“The earth is the LORD’s” (Psalm 24:1)', 'middle', 'sm b'));

  F['r-environment'] = TB(['Issue', 'Christian response', 'Buddhist response'], [
    ['Pollution (air, land, sea)', 'stewardship: we will answer to God for the world; Laudato Si’ (2015)', 'dependent arising: harming nature harms ourselves'],
    ['Using up natural resources', 'share resources fairly; future generations are our neighbours', 'greed, one of the three poisons, drives overconsumption'],
    ['Action', 'Eco Church; Christian Aid and Tearfund climate campaigns; A Rocha', 'simple living; mindfulness; eco-temples; vegetarianism']
  ]);

  F['r-animals'] = TB(['', 'Christianity', 'Buddhism'], [
    ['Status of animals', 'part of God’s creation; humans have dominion, but only humans are made in God’s image', 'sentient beings in the cycle of rebirth; little gap between humans and animals'],
    ['Experiments', 'often accepted for medicine if suffering is kept to a minimum; “A righteous man regardeth the life of his beast” (Proverbs 12:10)', 'generally opposed: breaks the first precept; some accept it for vital medicine with compassionate intention'],
    ['Food', 'most eat meat (“every moving thing… shall be meat for you”, Genesis 9:3); some are vegetarian as stewards', 'many are vegetarian, especially Mahayana monks; some eat meat they did not kill or order']
  ]);

  F['r-sanctity'] = TB(['', 'Sanctity of life', 'Quality of life'], [
    ['Meaning', 'life is holy and God-given, so only God may take it', 'how good, healthy and fulfilling a life is'],
    ['Source', '“Thou shalt not kill” (Exodus 20:13); “Before I formed thee in the belly I knew thee” (Jeremiah 1:5)', 'compassion: “love thy neighbour”; the Good Samaritan'],
    ['Leads to', 'opposing abortion and euthanasia', 'accepting them in some situations'],
    ['Buddhism', 'a human life is precious: a rare chance to reach enlightenment', 'compassion (karuna) and intention matter']
  ]);

  F['r-abortion'] = TB(['View', 'Belief', 'Reason'], [
    ['UK law', 'legal up to 24 weeks with two doctors’ agreement; later if the mother’s life is at risk or the baby would be seriously disabled', 'Abortion Act 1967; since April 2026 a woman is no longer prosecuted for ending her own pregnancy in England and Wales'],
    ['Catholic Church', 'always wrong, even if the mother’s life is at risk (though treatment that indirectly ends the pregnancy may be allowed)', 'life begins at conception; sanctity of life'],
    ['Church of England', 'opposed in general, but acceptable in some cases, e.g. risk to the mother', 'compassion; the lesser of two evils'],
    ['Buddhism', 'generally wrong: breaks the first precept; intention and compassion matter', 'rebirth begins at conception'],
    ['Pro-choice (many non-religious)', 'the woman’s right to choose', 'quality of life; bodily autonomy']
  ]);

  F['r-euthanasia'] = TB(['Type', 'Meaning', 'UK law'], [
    ['Voluntary', 'at the person’s own request', 'illegal'],
    ['Non-voluntary', 'the person cannot ask, e.g. in a coma', 'illegal'],
    ['Active', 'doing something to end life, e.g. a lethal injection', 'illegal (murder or assisting suicide)'],
    ['Passive', 'withdrawing or withholding treatment that keeps someone alive', 'can be legal when treatment is no longer in the patient’s interest'],
    ['Assisted dying', 'a doctor provides drugs the patient takes themselves', 'illegal; a bill for England and Wales ran out of time in the Lords (April 2026)']
  ]);

  F['r-afterlife-views'] = TB(['Belief', 'What happens', 'Impact on how life is valued'], [
    ['Christian', 'resurrection, judgement, heaven or hell', 'live morally; life is a gift from God; hope at death'],
    ['Buddhist', 'rebirth according to kamma until nibbana', 'a human life is precious; act skilfully'],
    ['Humanist', 'death is the end', 'this one life is all we have, so it should be lived fully']
  ]);

  /* ============ Theme D: Religion, peace and conflict ============ */
  F['r-thD-terms'] = TB(['Term', 'Meaning', 'Christian source', 'Buddhist source'], [
    ['Peace', 'the absence of conflict; harmony', '“Blessed are the peacemakers” (Matthew 5:9)', 'peace begins in the mind (Dhammapada 201)'],
    ['Justice', 'fairness; putting right what is wrong', '“let judgment run down as waters” (Amos 5:24)', 'right action; compassion for the oppressed'],
    ['Forgiveness', 'letting go of anger towards someone who has wronged you', '“until seventy times seven” (Matthew 18:22)', '“hatred ceases by love” (Dhammapada 5)'],
    ['Reconciliation', 'restoring a relationship after conflict', '“first be reconciled to thy brother” (Matthew 5:24)', 'metta towards former enemies']
  ]);

  F['r-war-reasons'] = TB(['Reason', 'Example', 'Christian view', 'Buddhist view'], [
    ['Greed', 'Iraq’s invasion of Kuwait for oil (1990)', '“the love of money is the root of all evil” (1 Timothy 6:10)', 'greed is one of the three poisons'],
    ['Self-defence', 'defending a country or an ally from attack', 'can be just (just war theory)', 'some accept it as a last resort; many are pacifist'],
    ['Retaliation', 'revenge for an attack', '“turn to him the other also” (Matthew 5:39)', '“hatred never ceases by hatred” (Dhammapada 5)']
  ]);

  F['r-just-war'] = FV('Just war theory: all conditions must be met', [
    ['Just cause, e.g. self-defence', 'fb'],
    ['Legitimate authority: declared by a government', 'fb'],
    ['Right intention: to restore peace,\nnot revenge or gain', 'fb'],
    ['Last resort: peaceful ways have failed', 'fb'],
    ['Reasonable chance of success', 'fb'],
    ['Proportionality: no more force than needed;\ncivilians protected', 'fb']
  ], { w: 380 });

  F['r-war-views'] = TB(['', 'Just war', 'Holy war', 'Pacifism'], [
    ['Belief', 'war can be right as a last resort if it meets the conditions', 'war fought for God, believed to be approved by God', 'all war and violence is wrong'],
    ['Who', 'most Christian churches (Augustine, Aquinas)', 'the Crusades (1095–1291); rejected by most Christians today; Buddhism has no holy war', 'Quakers; many Buddhists; the Dalai Lama'],
    ['Source', '“a time of war, and a time of peace” (Ecclesiastes 3:8)', 'Old Testament battles', '“all they that take the sword shall perish with the sword” (Matthew 26:52); the first precept']
  ]);

  F['r-wmd'] = TB(['For nuclear weapons (deterrence)', 'Against nuclear weapons'], [
    ['they deter attack: no nuclear war since 1945', 'they kill civilians indiscriminately: they break just war proportionality'],
    ['a country can defend itself and its allies', 'long-term harm: radiation and environmental damage'],
    ['', 'Hiroshima and Nagasaki (1945): well over 100,000 killed'],
    ['', 'the money could relieve poverty; risk of accidents or terrorists getting them']
  ]);

  F['r-victims'] = TB(['Organisation', 'Background', 'Work'], [
    ['Christian Aid, CAFOD, Tearfund', 'Christian charities', 'emergency aid for refugees: food, shelter, water, medicine'],
    ['Caritas Internationalis', 'Catholic federation', 'relief and rebuilding after war'],
    ['Tzu Chi Foundation', 'Buddhist charity (Taiwan, 1966)', 'disaster and refugee relief worldwide'],
    ['Teaching', 'the Good Samaritan (Luke 10); karuna', 'help anyone in need, whoever they are']
  ]);

  /* ============ Theme E: Religion, crime and punishment ============ */
  F['r-crime-reasons'] = TB(['Reason', 'Religious response'], [
    ['Poverty and upbringing', 'compassion; tackle the causes (food banks, youth work); still responsible for choices'],
    ['Mental illness and addiction', 'treatment and care rather than only punishment; Buddhists: the fifth precept'],
    ['Greed and hate', 'condemned: greed and hatred are two of the three poisons; “love thy neighbour”'],
    ['Opposition to an unjust law', 'some Christians accept peaceful civil disobedience (“We ought to obey God rather than men”, Acts 5:29; Martin Luther King); others stress obeying the authorities (Romans 13:1)']
  ]);

  F['r-punish-aims'] = TB(['Aim', 'Meaning', 'Religious view'], [
    ['Retribution', 'making the offender pay for the crime', '“Eye for eye” (Exodus 21:24) limited revenge; Jesus taught “turn the other cheek”; Buddhists reject it as driven by hatred'],
    ['Deterrence', 'putting the offender and others off crime', 'accepted by many, as long as it is fair'],
    ['Reformation', 'helping the offender change and return to society', 'favoured by Christians (forgiveness, Ezekiel 33:11) and Buddhists (Angulimala)'],
    ['Protection', 'keeping society safe', 'widely accepted'],
    ['Reparation', 'making amends to the victim or community', 'fits restorative justice and reconciliation']
  ]);

  F['r-treatment'] = TB(['Punishment', 'For', 'Against', 'Religious view'], [
    ['Prison', 'protects society; can reform through education and training', 'can be a “school for crime”; overcrowding', 'accepted, but must be humane: Elizabeth Fry; prison chaplains; Angulimala Buddhist chaplaincy'],
    ['Corporal punishment', 'quick; may deter', 'causes harm; does not reform; illegal in UK courts and schools', 'mostly opposed by Christians and Buddhists (first precept)'],
    ['Community service', 'repays the community; offender stays with family', 'may seem too soft', 'widely supported: reformation and reparation']
  ]);

  F['r-death-penalty'] = TB(['For', 'Against'], [
    ['retribution: “Whoso sheddeth man’s blood, by man shall his blood be shed” (Genesis 9:6)', 'sanctity of life: only God should take life'],
    ['principle of utility: if executing one person deters many murders, it brings the greatest good', 'innocent people have been executed (Timothy Evans, hanged 1950, pardoned 1966)'],
    ['protects society: the offender can never kill again', 'no chance to reform: “I have no pleasure in the death of the wicked” (Ezekiel 33:11)'],
    ['justice for victims’ families', 'little evidence it deters; Buddhists: breaks the first precept'],
    ['', 'Catholic Church: “inadmissible” (2018); abolished for murder in Great Britain in 1965']
  ]);

  /* ============ Exam technique ============ */
  F['r-q-structure'] = TB(['Part', 'Marks', 'Question style', 'What gets the marks', 'Time'], [
    ['.1', '1', 'multiple choice: “Which one of the following…?”', 'the correct letter', '30 s'],
    ['.2', '1', 'short answer: “Give one…” / “Name one…”', 'one word or short phrase; only your first answer counts', '30 s'],
    ['.3', '4', 'Beliefs: “Explain two ways in which belief in… influences Christians/Buddhists today.” Practices and themes: “Explain two different (or similar)…”', 'two points × (1 simple + 1 detailed explanation)', '5 min'],
    ['.4', '6', '“Explain two… Refer to sacred writings or another source of religious belief and teaching in your answer.”', '2 + 2 for the beliefs; 1 for naming a source; 1 for applying it', '7 min'],
    ['.5', '12', '“[Statement]. Evaluate this statement.”', 'levels 1–4: arguments both ways, religious arguments, a justified conclusion; + SPaG', '12–14 min']
  ]);

  F['r-6mark'] = FV('Building a 6-mark answer', [
    ['Belief 1, explained in detail (2 marks)', 'fb'],
    ['Belief 2, explained in detail (2 marks)', 'fb'],
    ['Name a source: “Jesus taught in Matthew 25…” (1 mark)', 'fy'],
    ['Apply it: “This shows that…, so Christians…” (1 mark)', 'fg']
  ], { w: 380 });

  F['r-12mark'] = FV('Planning a 12-mark answer', [
    ['Arguments for the statement,\nwith religious reasons, each explained', 'fg'],
    ['Arguments for a different view,\nwith religious reasons, each explained', 'fr'],
    ['Evaluate as you go:\nwhich reasons are stronger, and why?', 'fy'],
    ['A justified conclusion that answers the statement', 'fp']
  ], { w: 400, x: 10 });

  F['r-12-levels'] = TB(['Level', 'Marks', 'What it looks like'], [
    ['4', '10–12', 'well-argued; different points of view; logical chains of reasoning leading to judgements; religion applied to the issue'],
    ['3', '7–9', 'reasoned consideration of different points of view; clear reference to religion'],
    ['2', '4–6', 'one view with a logical chain of reasoning, or different views each with reasons. Maximum Level 2 if there is no reference to religion'],
    ['1', '1–3', 'a point of view with reasons stated']
  ]);

  F['r-sources'] = TB(['', 'Christianity', 'Buddhism'], [
    ['Sacred writings', 'the Bible: Old and New Testaments', 'the Pali Canon (Tipitaka), the Dhammapada, Mahayana sutras'],
    ['Teachers and leaders', 'Jesus; the Pope; the Archbishop of Canterbury', 'the Buddha’s words and example; the Dalai Lama; Thich Nhat Hanh'],
    ['Teachings and documents', 'the creeds; the Catechism; Humanae Vitae; Laudato Si’', 'the Four Noble Truths; the Five Precepts; the Metta Sutta'],
    ['Community and conscience', 'Church tradition; conscience', 'the Sangha']
  ]);
})();
