/* The Orchard: diagrams and summary tables for the Psychology notes (AQA GCSE Psychology 8182).
   Each entry in window.NOTE_FIGS is an SVG drawing or an HTML table. A subtopic shows one with
   figs: [[where, key, caption]] in notes/psychology.js (see figHTML() in app.js).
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


  /* ============ Memory ============ */
  F['p-esr'] = S(96, 'Encoding, storage and retrieval',
    FH([['Encoding\nputting it in', 'fb'], ['Storage\nkeeping it', 'fg'], ['Retrieval\ngetting it out', 'fy']], 8, 56) +
    T(210, 88, 'forgetting can happen at any stage: not encoded, not stored, or not retrieved', 'middle', 'sm'));

  F['p-ltm-types'] = TB(['Type', 'What it stores', 'Example', 'Explicit or implicit?'], [
    ['Episodic', 'personal events, tied to a time and place', 'your last birthday', 'explicit: takes conscious effort'],
    ['Semantic', 'facts and knowledge', 'Paris is the capital of France', 'explicit'],
    ['Procedural', 'how to do things: skills', 'riding a bike', 'implicit: automatic, hard to put into words']
  ]);

  F['p-ms-model'] = S(226, 'The multi-store model of memory',
    T(4, 46, 'sensory\ninput', 'start', 'sm') + A(44, 53, 62, 53) +
    B(64, 24, 80, 58, 'Sensory\nstore', 'fy') + A(146, 53, 196, 53) + T(171, 44, 'attention', 'middle', 'sm') +
    B(200, 24, 80, 58, 'STM', 'fb') + A(282, 44, 336, 44) + T(309, 36, 'encoding', 'middle', 'sm') +
    A(336, 64, 282, 64) + T(309, 80, 'retrieval', 'middle', 'sm') +
    B(340, 24, 76, 58, 'LTM', 'fg') +
    AQ(220, 82, 240, 116, 262, 82) + T(240, 132, 'rehearsal\nloop', 'middle', 'sm') +
    A(104, 84, 104, 150, 'r') + T(104, 168, 'not attended to:\nforgotten', 'middle', 'sm tr') +
    A(240, 150, 240, 186, 'r') + T(240, 204, 'not rehearsed: forgotten\n(displacement, decay)', 'middle', 'sm tr') +
    T(378, 104, 'unlimited;\nlifetime', 'middle', 'sm'));

  F['p-stm-ltm'] = TB(['', 'Capacity', 'Duration', 'Main encoding'], [
    ['Sensory store', 'very large', 'under a second', 'in the form of the sense (sight, sound)'],
    ['Short-term memory', 'about 7 ± 2 items (Miller); more with chunking', 'about 18–30 seconds without rehearsal', 'mainly acoustic'],
    ['Long-term memory', 'thought to be unlimited', 'potentially a lifetime', 'mainly semantic']
  ]);

  F['p-serial'] = (() => {
    let o = AX(60, 200, 340, 180, 'position of the word in the list', '% recalled');
    o += `<path class="sb" d="${SM([[74, 44], [110, 92], [150, 138], [200, 156], [250, 158], [300, 140], [340, 88], [380, 36]])}"/>`;
    o += T(112, 44, 'primacy effect:\nrehearsed, so in LTM', 'start', 'sm tb') + T(300, 86, 'recency effect:\nstill in STM', 'end', 'sm tb') + T(225, 184, 'middle words: recalled least', 'middle', 'sm');
    return S(236, 'The serial position curve (Murdock, 1962)', o);
  })();

  F['p-bartlett'] = FV('How memory is reconstructed', [
    ['A story from an unfamiliar culture\n(War of the Ghosts)', 'fy'],
    ['Gaps and odd details do not fit\nthe reader’s schemas', 'fb'],
    ['Omission: unfamiliar details dropped\nTransformation: changed to familiar ones', 'fo'],
    ['Each retelling is shorter and fits the\nreader’s culture: canoes become boats', 'fg']
  ]);

  F['p-interference'] = TB(['', 'What happens', 'Example'], [
    ['Proactive interference', 'old learning disrupts new learning (old → new)', 'writing last year’s date in January'],
    ['Retroactive interference', 'new learning disrupts old memories (new → old)', 'forgetting your old phone number after learning a new one'],
    ['Most likely when…', 'the two memories are similar', 'learning Spanish and Italian vocabulary in the same evening']
  ]);

  F['p-context'] = (() => {
    const bar = (x, h, c, t) => `<rect class="${c}" x="${x}" y="${190 - h}" width="56" height="${h}"/>` + T(x + 28, 206, t, 'middle', 'sm');
    let o = AX(50, 190, 350, 170, '', '');
    o += T(56, 16, 'words recalled (approximate)', 'start', 'sm');
    o += bar(70, 136, 'fb', 'L → L') + bar(150, 96, 'fr', 'L → W') + bar(240, 128, 'fb', 'W → W') + bar(320, 92, 'fr', 'W → L');
    o += T(210, 226, 'learned → recalled; L = on land, W = underwater', 'middle', 'sm') + T(210, 242, 'blue: same context  ·  red: different context', 'middle', 'sm');
    return S(252, 'Godden and Baddeley (1975): recall was better in the same context', o);
  })();

  /* ============ Perception ============ */
  F['p-sens-perc'] = S(90, 'Sensation and perception',
    FH([['Stimulus\nlight, sound', 'fy'], ['Sensation\nsenses detect it', 'fb'], ['Perception\nbrain interprets', 'fg']], 8, 56) +
    T(210, 84, 'two people can sense the same thing but perceive it differently', 'middle', 'sm'));

  F['p-mono-cues'] = (() => {
    let o = `<path class="k" d="M110 230L200 40M290 230L200 40"/>`;
    for (let i = 0; i < 7; i++) { const t = i / 7, y = 230 - 190 * (1 - Math.pow(1 - t, 1.6)), hw = 90 * (230 - y) / 190; o += `<path class="k" d="M${r1(200 - 90 + hw)} ${r1(y)}H${r1(200 + 90 - hw)}"/>`; }
    o += `<rect class="fg" x="40" y="160" width="40" height="60" rx="6"/><rect class="fg" x="62" y="112" width="20" height="30" rx="4"/><rect class="fg" x="76" y="84" width="10" height="15" rx="2"/>`;
    o += `<circle class="fb" cx="330" cy="190" r="26"/><circle class="fr" cx="356" cy="200" r="24"/>`;
    o += T(330, 40, 'linear perspective:\nparallel rails\nseem to meet', 'middle', 'sm') + T(8, 22, 'relative size and height\nin plane: smaller and\nhigher = further away', 'start', 'sm') + T(344, 150, 'occlusion: the\nred ball is nearer', 'middle', 'sm');
    return S(240, 'Monocular depth cues', o);
  })();

  F['p-bino-cues'] = (() => {
    const eye = (x) => `<circle class="fn" cx="${x}" cy="200" r="14"/>` + `<circle class="dn" cx="${x}" cy="190" r="4"/>`;
    let o = eye(160) + eye(260) + `<path class="k" d="M160 186L210 100M260 186L210 100"/><path class="k dash" d="M160 186L210 30M260 186L210 30"/>`;
    o += `<circle class="dr" cx="210" cy="100" r="7"/><circle class="db" cx="210" cy="30" r="7"/>`;
    o += T(262, 100, 'near: eyes turn in a lot\n(convergence); the two\nimages differ more\n(retinal disparity)', 'start', 'sm') + T(224, 34, 'far object: little convergence,\nlittle disparity', 'start', 'sm') + T(160, 232, 'left eye', 'middle', 'sm') + T(260, 232, 'right eye', 'middle', 'sm');
    return S(244, 'Binocular depth cues: convergence and retinal disparity', o);
  })();

  F['p-illusions'] = (() => {
    let o = '';
    o += `<path class="k" d="M30 50H150M30 50l14 -12M30 50l14 12M150 50l-14 -12M150 50l-14 12"/>`;
    o += `<path class="k" d="M30 110H150M30 110l-14 -12M30 110l-14 12M150 110l14 -12M150 110l14 12"/>`;
    o += T(90, 150, 'Müller-Lyer: the lines\nare the same length', 'middle', 'sm');
    o += `<path class="k" d="M220 130L262 20M320 130L278 20"/><path class="sr" d="M250 40H290"/><path class="sr" d="M250 110H290"/>`;
    o += T(270, 150, 'Ponzo: the red\nlines are equal', 'middle', 'sm');
    const pac = (cx, cy, a) => { const r = 19, a1 = a - 0.52, a2 = a + 0.52; return `<path class="fn" d="M${cx} ${cy}L${r1(cx + r * Math.cos(a2))} ${r1(cy + r * Math.sin(a2))}A${r} ${r} 0 1 1 ${r1(cx + r * Math.cos(a1))} ${r1(cy + r * Math.sin(a1))}Z"/>`; };
    o += pac(350, 112, -0.515) + pac(410, 112, -2.627) + pac(380, 60, 1.5708);
    o += T(380, 150, 'Kanizsa: a\ntriangle that\nis not there', 'middle', 'sm');
    return S(200, 'Three visual illusions', o);
  })();

  F['p-illusion-table'] = TB(['Explanation', 'What the brain does', 'Example'], [
    ['Ambiguity', 'one image has two possible meanings, so perception flips', 'Rubin’s vase, Necker cube'],
    ['Misinterpreted depth cues', 'applies depth cues to a flat image', 'Müller-Lyer, Ponzo'],
    ['Size constancy', 'assumes objects stay the same size', 'the Ames room'],
    ['Fiction', 'perceives something that is not there', 'Kanizsa triangle'],
    ['Context', 'surrounding shapes change how a shape looks', 'Ebbinghaus illusion']
  ]);

  F['p-gibson-gregory'] = TB(['', 'Gibson: direct theory', 'Gregory: constructivist theory'], [
    ['Direction', 'bottom-up: from the senses', 'top-down: from past experience'],
    ['Key idea', 'the light carries enough information; motion parallax gives depth', 'the brain makes inferences to fill gaps, like testing a hypothesis'],
    ['Nature or nurture?', 'nature: perception is innate and evolved', 'nurture: perception is learned'],
    ['Illusions', 'cannot explain them', 'explains them: a wrong inference'],
    ['Supporting evidence', 'babies avoid the visual cliff', 'cultural differences (Hudson), perceptual set studies']
  ]);

  F['p-b13'] = S(160, 'Bruner and Minturn (1955): the ambiguous B or 13',
    T(110, 30, 'shown after letters', 'middle', 'sm') + T(310, 30, 'shown after numbers', 'middle', 'sm') +
    `<text x="110" y="92" text-anchor="middle" style="font-size:40px">A <tspan class="tb" style="letter-spacing:-7px">13</tspan> C</text>` +
    `<text x="310" y="92" text-anchor="middle" style="font-size:40px">12 <tspan class="tb" style="letter-spacing:-7px">13</tspan> 14</text>` +
    T(110, 128, 'most saw a “B”', 'middle', 'b') + T(310, 128, 'most saw “13”', 'middle', 'b') +
    T(210, 154, 'same figure, different expectation', 'middle', 'sm'));

  F['p-set'] = TB(['Factor', 'How it affects perception', 'Evidence'], [
    ['Culture', 'experience shapes how we read depth cues and illusions', 'Hudson (1960); the “carpentered world”'],
    ['Motivation', 'needs make relevant things stand out', 'Gilchrist and Nesberg (1952): hungry people saw food as brighter'],
    ['Emotion', 'slower to see upsetting things, quicker to spot threats', 'perceptual defence (McGinnies, 1949)'],
    ['Expectation', 'context primes what we see', 'Bruner and Minturn (1955): B or 13']
  ]);

  F['p-hudson'] = (() => {
    let o = `<path class="k" d="M20 150H400"/>`;
    o += `<path class="k" d="M60 150L130 70L170 110L230 50L300 120L340 90L400 150"/>`;
    o += `<ellipse class="fn" cx="300" cy="110" rx="22" ry="12"/><path class="k" d="M284 118v12M314 118v12M322 104l8 14"/>`;
    o += `<path class="k" d="M150 140l16 -6l6 12"/><circle class="fn" cx="150" cy="128" r="5"/>`;
    o += `<path class="k" d="M66 100v40M66 112l26 -6M60 140l6 -14l6 14"/><circle class="fn" cx="66" cy="94" r="6"/><path class="sr" d="M92 106L280 106"/>`;
    o += T(306, 168, 'elephant (far away)', 'middle', 'sm') + T(166, 168, 'antelope', 'middle', 'sm') + T(66, 168, 'hunter', 'middle', 'sm');
    o += T(210, 196, 'Using depth cues, the spear points at the antelope; some participants\nwith little experience of pictures said it pointed at the elephant.', 'middle', 'sm');
    return S(226, 'Hudson (1960): a picture used to test cultural differences in depth perception', o);
  })();

  /* ============ Development ============ */
  F['p-brain-dev'] = FV('How the brain develops, from the bottom up', [
    ['Neural tube forms about 3 weeks after conception', 'fn'],
    ['Brain stem (in the womb):\nheart rate, breathing', 'fr'],
    ['Thalamus: relays sensory information\nto the cortex', 'fo'],
    ['Cerebellum (infancy): balance\nand coordination', 'fy'],
    ['Cortex (last, into the teens):\nthinking, language, planning', 'fg']
  ]);

  F['p-assim'] = FV('Piaget: how schemas change', [
    ['New experience: a child sees a cow', 'fy'],
    ['Assimilation: fits it into the “dog”\nschema (four legs, furry) and says “dog”', 'fb'],
    ['Disequilibrium: told it is a cow;\nit does not fit, which feels uncomfortable', 'fr'],
    ['Accommodation: makes a new “cow”\nschema', 'fp'],
    ['Equilibrium: balance is restored', 'fg']
  ]);

  F['p-piaget-stages'] = TB(['Stage', 'Age (approx.)', 'What the child can do', 'Limits'], [
    ['Sensorimotor', '0–2', 'learns through senses and movement; object permanence by about 8 months', 'no symbols or language at first'],
    ['Pre-operational', '2–7', 'language, symbols, pretend play', 'egocentric; cannot conserve'],
    ['Concrete operational', '7–11', 'conserves; logical thinking about real objects', 'struggles with abstract ideas'],
    ['Formal operational', '11+', 'abstract and hypothetical thinking', 'not everyone reaches it fully']
  ]);

  F['p-counters'] = (() => {
    const row = (y, gap, x0) => Array.from({ length: 6 }, (_, i) => `<circle class="db" cx="${x0 + i * gap}" cy="${y}" r="8"/>`).join('');
    let o = T(105, 20, 'Before', 'middle', 'b') + T(315, 20, 'After one row is spread out', 'middle', 'b');
    o += row(50, 26, 40) + row(84, 26, 40) + row(50, 26, 250) + row(84, 37, 228);
    o += `<path class="k dash" d="M210 30V110"/>`;
    o += T(210, 136, '“Are there more in this row, or the same?”', 'middle', '') + T(210, 160, 'Pre-operational children (Piaget) often say the longer row has more:', 'middle', 'sm') + T(210, 176, 'they cannot conserve number.', 'middle', 'sm');
    return S(190, 'Piaget’s conservation of number task', o);
  })();

  F['p-dev-studies'] = TB(['Study', 'Challenged…', 'What they did', 'Finding'], [
    ['McGarrigle and Donaldson (1974)', 'conservation', '“Naughty Teddy” messed up a row by accident', 'about 62% conserved v about 16% when an adult changed it'],
    ['Hughes (1975)', 'egocentrism', 'hid a boy doll from policeman dolls', 'about 90% of 3½–5-year-olds hid him correctly'],
    ['Conclusion', '', 'both made the task make sense to children', 'Piaget underestimated young children']
  ]);

  F['p-mindset'] = TB(['', 'Fixed mindset', 'Growth mindset'], [
    ['Belief', 'ability is set at birth', 'ability grows with effort'],
    ['Challenges', 'avoids them, in case of failure', 'welcomes them'],
    ['Failure', 'proof of low ability', 'a chance to learn'],
    ['Effort', 'pointless', 'the path to mastery'],
    ['Encouraged by', 'praise for being clever', 'praise for effort and strategy']
  ]);

  F['p-willingham'] = TB(['Idea', 'What it means for learning'], [
    ['Learning styles', 'little evidence: teach in the way that suits the content'],
    ['Factual knowledge first', 'you need facts in memory before you can think critically about them'],
    ['Practice', 'repetition makes skills automatic, freeing up working memory'],
    ['Thinking about meaning', 'memory is the residue of thought: what you think about is what you remember']
  ]);

  /* ============ Research methods ============ */
  F['p-hypotheses'] = TB(['Type', 'What it predicts', 'Example'], [
    ['Directional (one-tailed)', 'a difference, and which way it goes', 'Students who revise in silence will recall more words than those who revise with music.'],
    ['Non-directional (two-tailed)', 'a difference, but not which way', 'There will be a difference in words recalled between the silence and music conditions.'],
    ['Null', 'no difference (any difference is due to chance)', 'There will be no difference in words recalled between the two conditions.']
  ]);

  F['p-variables'] = S(176, 'Independent, dependent and extraneous variables',
    B(10, 30, 120, 66, 'IV\nwhat you change\n(music or silence)', 'fb', 'sm') + A(134, 63, 160, 63) +
    B(164, 30, 92, 66, 'participants\ndo the task', 'fn', 'sm') + A(260, 63, 286, 63) +
    B(290, 30, 120, 66, 'DV\nwhat you measure\n(words recalled)', 'fg', 'sm') +
    B(80, 120, 260, 50, 'extraneous variables (noise, time of day,\nage): controlled or kept the same', 'fr', 'sm') + A(210, 118, 210, 100, 'r'));

  F['p-sampling'] = TB(['Method', 'How', 'Strength', 'Weakness'], [
    ['Random', 'everyone has an equal chance: names from a hat', 'unbiased', 'needs a full list; people may refuse'],
    ['Opportunity', 'whoever is available', 'quick and easy', 'biased, unrepresentative'],
    ['Systematic', 'every nth person on a list', 'unbiased once the list is chosen', 'needs a list; can still be unrepresentative'],
    ['Stratified', 'subgroups in the same proportions as the population', 'most representative', 'slow; needs detailed knowledge of the population'],
    ['Volunteer', 'people reply to an advert', 'easy; willing participants', 'volunteers may be more motivated than most']
  ]);

  F['p-designs'] = TB(['Design', 'Participants', 'Strength', 'Weakness', 'Fix'], [
    ['Independent groups', 'different people in each condition', 'no order effects', 'participant variables', 'random allocation'],
    ['Repeated measures', 'the same people do every condition', 'no participant variables', 'order effects (practice, fatigue)', 'counterbalancing'],
    ['Matched pairs', 'different people, matched on key features', 'fewer participant variables; no order effects', 'time-consuming; matching is never perfect', 'pre-test to match carefully']
  ]);

  F['p-ethics'] = TB(['Issue', 'What it means', 'How to deal with it'], [
    ['Informed consent', 'agreeing, knowing what the study involves', 'consent form; parents sign for under-16s'],
    ['Deception', 'misleading participants', 'only if necessary; full debrief afterwards'],
    ['Right to withdraw', 'leaving at any time, with your data', 'tell participants at the start and again in the debrief'],
    ['Confidentiality', 'keeping personal data private', 'use numbers, not names'],
    ['Protection from harm', 'no more risk than everyday life', 'stop the study if distress shows; offer support'],
    ['Debriefing', 'explaining the true aim afterwards', 'check wellbeing; answer questions']
  ]);

  F['p-experiments'] = TB(['Type', 'Setting', 'IV', 'Strength', 'Weakness', 'Example'], [
    ['Laboratory', 'controlled', 'changed by the researcher', 'high control; easy to replicate', 'artificial; demand characteristics', 'Asch'],
    ['Field', 'natural', 'changed by the researcher', 'natural behaviour', 'less control; often no consent', 'Piliavin'],
    ['Natural', 'natural', 'changes naturally', 'can study what would be unethical to change', 'no random allocation; confounding variables', 'Kaij (twins)']
  ]);

  F['p-observations'] = TB(['Type', 'Meaning', 'Trade-off'], [
    ['Naturalistic v controlled', 'usual setting v a set-up environment', 'realism v control'],
    ['Overt v covert', 'participants know v do not know', 'ethics v natural behaviour'],
    ['Participant v non-participant', 'researcher joins in v watches from outside', 'insight v objectivity'],
    ['Behavioural categories', 'clear checklist, e.g. “smiles”, “hits”', 'more reliable; may miss other behaviour'],
    ['Inter-rater reliability', 'two observers compare their tallies', 'high agreement = reliable']
  ]);

  F['p-correlation'] = (() => {
    const g = (x0, pts, t) => `<path class="k" d="M${x0} 20V130H${x0 + 120}"/>` + pts.map(([x, y]) => `<circle class="db" cx="${x0 + x}" cy="${y}" r="3.5"/>`).join('') + T(x0 + 60, 152, t, 'middle', 'sm');
    const pos = [[12, 118], [22, 110], [30, 112], [42, 96], [50, 90], [60, 84], [70, 76], [78, 70], [88, 58], [98, 50], [106, 40], [114, 32]];
    const neg = pos.map(([x, y]) => [x, 150 - y]);
    const none = [[12, 60], [22, 104], [30, 40], [42, 86], [50, 30], [60, 114], [70, 56], [78, 96], [88, 36], [98, 76], [106, 108], [114, 48]];
    return S(166, 'Positive, negative and no correlation', g(14, pos, 'positive: both rise') + g(150, neg, 'negative: one rises,\nthe other falls') + g(286, none, 'no correlation'));
  })();

  F['p-normal'] = (() => {
    const f = x => 150 - 120 * Math.exp(-((x - 210) ** 2) / (2 * 55 ** 2));
    let d = ''; for (let x = 40; x <= 380; x += 5) d += (x === 40 ? 'M' : 'L') + x + ' ' + r1(f(x));
    return S(196, 'A normal distribution', `<path class="k" d="M30 150H390"/><path class="sb" d="${d}"/><path class="k dash" d="M210 150V26"/>` +
      T(214, 20, 'mean = median = mode', 'start', 'sm') + T(210, 172, 'score', 'middle', 'sm') + T(80, 120, 'few low\nscores', 'middle', 'sm') + T(340, 120, 'few high\nscores', 'middle', 'sm') + T(210, 190, 'symmetrical, bell-shaped: e.g. IQ scores', 'middle', 'sm'));
  })();

  F['p-stats'] = TB(['Measure', 'How', 'Strength', 'Weakness'], [
    ['Mean', 'add up, divide by how many', 'uses every score', 'distorted by extreme scores'],
    ['Median', 'middle score, once in order', 'not affected by extreme scores', 'ignores most of the data'],
    ['Mode', 'most common score', 'works for categories', 'may be more than one, or none'],
    ['Range', 'highest − lowest', 'quick measure of spread', 'distorted by extreme scores']
  ]);

  F['p-bar-hist'] = (() => {
    let o = `<path class="k" d="M24 140H190M24 140V20"/>`;
    o += `<rect class="fb" x="44" y="60" width="50" height="80"/><rect class="fg" x="120" y="96" width="50" height="44"/>`;
    o += T(69, 156, 'music', 'middle', 'sm') + T(145, 156, 'silence', 'middle', 'sm') + T(107, 178, 'Bar chart: separate\ncategories; gaps', 'middle', 'sm');
    o += `<path class="k" d="M234 140H400M234 140V20"/>`;
    [40, 70, 104, 92, 58, 30].forEach((h, i) => { o += `<rect class="fp" x="${246 + i * 24}" y="${140 - h}" width="24" height="${h}"/>`; });
    o += T(318, 156, 'score (continuous)', 'middle', 'sm') + T(318, 178, 'Histogram: continuous\ndata; bars touch', 'middle', 'sm');
    return S(210, 'Bar chart and histogram', o);
  })();

  F['p-rel-val'] = TB(['', 'Reliability', 'Validity'], [
    ['Means', 'consistency: the same result each time', 'accuracy: measuring what you claim to'],
    ['Checked by', 'test–retest; inter-rater reliability; replication', 'ecological validity (real life?); comparing with other measures'],
    ['Threats', 'vague procedures; unclear behavioural categories', 'demand characteristics; investigator effects; artificial tasks'],
    ['Improved by', 'standardised procedures; operationalised variables; pilot study', 'single-blind and double-blind procedures; realistic tasks']
  ]);

  /* ============ Social influence ============ */
  F['p-asch'] = (() => {
    let o = `<path class="k" d="M70 40V140" style="stroke-width:4"/>` + T(70, 160, 'standard line', 'middle', 'sm');
    [[220, 80, 'A'], [290, 130, 'B'], [360, 100, 'C']].forEach(([x, h, l]) => { o += `<path class="${l === 'C' ? 'sg' : 'k'}" d="M${x} ${140 - h}V140" style="stroke-width:4"/>` + T(x, 160, l, 'middle', 'b'); });
    o += T(290, 186, 'Clearly C, but the confederates all said A or B', 'middle', 'sm');
    return S(200, 'Asch’s line judgement task', o);
  })();

  F['p-conformity'] = TB(['Factor', 'Type', 'Effect on conformity'], [
    ['Group size', 'situational', 'rises with group size, levelling off after 3–4'],
    ['Anonymity', 'situational', 'falls when answers are private'],
    ['Task difficulty', 'situational', 'rises when the task is harder (informational influence)'],
    ['Personality', 'dispositional', 'higher with low self-esteem or a strong need to be liked'],
    ['Expertise', 'dispositional', 'lower if you know a lot about the task']
  ]);

  F['p-milgram'] = (() => {
    const bars = [['original\n(Yale lab)', 65, 'fr'], ['run-down\noffice', 48, 'fo'], ['orders by\nphone', 21, 'fb']];
    let o = AX(60, 190, 340, 170, '', '') + T(66, 16, '% who went to 450 volts', 'start', 'sm');
    bars.forEach(([t, v, c], i) => { const x = 100 + i * 100, h = v * 2.2; o += `<rect class="${c}" x="${x}" y="${190 - h}" width="60" height="${h}"/>` + T(x + 30, 184 - h, v + '%', 'middle', 'b') + T(x + 30, 208, t, 'middle', 'sm'); });
    return S(244, 'Milgram: obedience in the original study and two variations', o);
  })();

  F['p-agency'] = S(118, 'Agency theory',
    FH([['Autonomous\nstate: I am\nresponsible', 'fg'], ['Agentic shift\nwhen facing\nan authority', 'fy'], ['Agentic state:\nthe authority\nis responsible', 'fr']], 8, 76) +
    T(210, 110, 'more obedience with: close authority, prestigious place, uniform', 'middle', 'sm'));

  F['p-sit-disp'] = TB(['', 'Situational explanation', 'Dispositional explanation'], [
    ['Idea', 'behaviour is caused by the situation', 'behaviour is caused by the person'],
    ['Obedience', 'agency theory: proximity, location, uniform', 'Adorno: the authoritarian personality (F-scale)'],
    ['Conformity', 'group size, anonymity, task difficulty', 'personality (self-esteem), expertise'],
    ['Helping', 'number of bystanders, cost of helping', 'similarity to the victim, expertise'],
    ['Crowds', 'anonymity, social loafing, culture', 'personality, morality']
  ]);

  F['p-bystander'] = (() => {
    const bars = [['alone with\nthe victim', 85], ['with one\nother', 62], ['with four\nothers', 31]];
    let o = AX(60, 190, 340, 170, '', '') + T(66, 16, '% who helped before the fit ended', 'start', 'sm');
    bars.forEach(([t, v], i) => { const x = 100 + i * 100, h = v * 1.7; o += `<rect class="fb" x="${x}" y="${190 - h}" width="60" height="${h}"/>` + T(x + 30, 184 - h, v + '%', 'middle', 'b') + T(x + 30, 208, t, 'middle', 'sm'); });
    return S(244, 'Darley and Latané (1968): diffusion of responsibility', o);
  })();

  F['p-piliavin'] = (() => {
    const bars = [['“ill” victim\n(with a cane)', 95, 'fg'], ['“drunk” victim\n(with a bottle)', 50, 'fr']];
    let o = AX(80, 190, 300, 170, '', '') + T(86, 16, '% of trials where the victim was helped', 'start', 'sm');
    bars.forEach(([t, v, c], i) => { const x = 140 + i * 130, h = v * 1.6; o += `<rect class="${c}" x="${x}" y="${190 - h}" width="70" height="${h}"/>` + T(x + 35, 184 - h, v + '%', 'middle', 'b') + T(x + 35, 208, t, 'middle', 'sm'); });
    return S(244, 'Piliavin et al (1969): helping on the New York subway', o);
  })();

  F['p-crowds'] = TB(['Factor', 'Type', 'Effect'], [
    ['Deindividuation', 'social', 'anonymity in a crowd lowers personal responsibility: more antisocial acts'],
    ['Social loafing', 'social', 'less effort in a group, because individual effort is hidden'],
    ['Culture', 'social', 'collectivist cultures loaf less than individualist ones'],
    ['Personality', 'dispositional', 'some people are more swept along by crowds'],
    ['Morality', 'dispositional', 'strong moral values help people resist antisocial crowd behaviour']
  ]);

  /* ============ Language, thought and communication ============ */
  F['p-thought-lang'] = TB(['', 'Piaget', 'Sapir-Whorf hypothesis'], [
    ['Which comes first?', 'thought: language follows understanding', 'language shapes, or even decides, thought'],
    ['Versions', '—', 'strong: language determines thought; weak: it influences thought'],
    ['Evidence for', 'children grasp ideas before they can name them', 'colour memory and recognition depend on colour words'],
    ['Evidence against', 'language can help children think more clearly', 'people can think about things they have no word for']
  ]);

  F['p-waggle'] = (() => {
    let o = `<circle class="fy" cx="50" cy="40" r="14"/>` + T(50, 74, 'sun', 'middle', 'sm');
    o += `<path class="k dash" d="M233 161V36"/>`;
    o += AQ(267, 69, 160, 70, 233, 161) + AQ(267, 69, 340, 160, 233, 161);
    o += `<path class="sr" d="M233 161L267 69" style="stroke-width:3"/>`;
    o += T(300, 36, 'angle from vertical\n= angle of the food\nfrom the sun', 'start', 'sm');
    o += T(14, 120, 'Round dance:\nfood is close;\nno direction', 'start', 'sm');
    o += T(210, 192, 'red waggle run: its direction gives the direction of the food;', 'middle', 'sm') + T(210, 208, 'its length gives the distance', 'middle', 'sm');
    return S(220, 'Von Frisch: the waggle dance', o);
  })();

  F['p-animal-human'] = TB(['', 'Animal communication', 'Human communication'], [
    ['Purpose', 'survival, reproduction, territory, food', 'anything at all'],
    ['Signals', 'a small, fixed set', 'endless new sentences (creativity)'],
    ['Time', 'here and now', 'past, future and abstract ideas (displacement)'],
    ['Planning', 'very limited', 'plans ahead in detail'],
    ['Example', 'vervet alarm calls; bee dances; birdsong', 'this sentence']
  ]);

  F['p-nvc'] = TB(['Type', 'Functions and features', 'Example or evidence'], [
    ['Eye contact', 'regulates turn-taking; signals attraction; shows emotion', 'Kendon (1967): speakers look away, then back to hand over'],
    ['Body language', 'open v closed posture; postural echo; touch', 'echoing posture signals rapport'],
    ['Personal space', 'varies with culture, status and gender', 'contact cultures stand closer than non-contact cultures such as the UK']
  ]);

  F['p-innate'] = TB(['Innate (nature)', 'Learned (nurture)'], [
    ['Newborns smile and copy expressions very early', 'Gestures mean different things in different cultures'],
    ['People blind from birth make the same expressions as sighted people', 'Personal space varies by culture'],
    ['Ekman: basic expressions recognised across cultures', 'Yuki (2007): Japanese read the eyes, Americans the mouth'],
    ['Darwin: expressions evolved because they helped survival', 'Display rules: when it is acceptable to show emotion']
  ]);

  F['p-yuki'] = S(150, 'Yuki (2007): eyes or mouth?',
    B(20, 20, 180, 80, 'Japanese participants\nfocused on the eyes\n^_^  happy', 'fb', 'sm') +
    B(220, 20, 180, 80, 'American participants\nfocused on the mouth\n:)  happy', 'fr', 'sm') +
    T(210, 128, 'reading facial expressions is partly learned through culture', 'middle', 'sm'));

  /* ============ Brain and neuropsychology ============ */
  F['p-nervous'] = S(214, 'The divisions of the nervous system',
    B(130, 6, 160, 40, 'Nervous system', 'fn') +
    `<path class="k" d="M210 46V60M100 60H320M100 60V72M320 60V72"/>` +
    B(20, 72, 160, 54, 'Central (CNS)\nbrain and spinal cord', 'fb', 'sm') +
    B(240, 72, 160, 54, 'Peripheral (PNS)\nall other nerves', 'fg', 'sm') +
    `<path class="k" d="M320 126V140M250 140H390M250 140V152M390 140V152"/>` +
    B(180, 152, 132, 56, 'Somatic\nvoluntary movement;\nsenses', 'fy', 'sm') +
    B(320, 152, 96, 56, 'Autonomic\nautomatic:\nheart, gut', 'fr', 'sm'));

  F['p-fight-flight'] = FV('Fight or flight', [
    ['Threat detected', 'fr'],
    ['Hypothalamus activates the\nsympathetic branch of the ANS', 'fo'],
    ['Adrenal glands release adrenaline', 'fy'],
    ['Heart and breathing speed up; pupils widen;\nsweating; digestion slows; glucose released', 'fb'],
    ['Threat gone: the parasympathetic branch\ncalms the body (rest and digest)', 'fg']
  ]);

  F['p-james-lange'] = S(110, 'The James-Lange theory of emotion',
    FH([['Event\nbear', 'fy'], ['Arousal\ntremble', 'fr'], ['Brain\nnotices', 'fb'], ['Emotion\nfear', 'fg']], 8, 60, 26) +
    T(210, 100, '“We feel afraid because we tremble”, not the other way round', 'middle', 'sm'));

  F['p-neuron'] = (() => {
    let o = `<circle class="fb" cx="70" cy="90" r="30"/><circle class="dn" cx="70" cy="90" r="7"/>`;
    [[-1.2, 44], [-0.4, 46], [0.6, 44], [1.6, 42], [2.6, 46], [3.6, 44], [4.6, 44]].filter(([a]) => Math.cos(a) < 0.6).forEach(([a, l]) => {
      const x1 = 70 + 30 * Math.cos(a), y1 = 90 + 30 * Math.sin(a), x2 = 70 + l * Math.cos(a) * 1.3, y2 = 90 + l * Math.sin(a) * 1.3;
      o += `<path class="k" d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}M${r1(x2)} ${r1(y2)}l${r1(8 * Math.cos(a - 0.6))} ${r1(8 * Math.sin(a - 0.6))}M${r1(x2)} ${r1(y2)}l${r1(8 * Math.cos(a + 0.6))} ${r1(8 * Math.sin(a + 0.6))}"/>`;
    });
    o += `<path class="k" d="M100 90H330"/>`;
    for (let x = 130; x < 320; x += 48) o += `<rect class="fy" x="${x}" y="80" width="38" height="20" rx="9"/>`;
    o += `<path class="k" d="M330 90L370 62M330 90L376 90M330 90L370 118"/>` + [[370, 62], [376, 90], [370, 118]].map(([x, y]) => `<circle class="dg" cx="${x + 4}" cy="${y}" r="6"/>`).join('');
    o += L(70, 60, 70, 18, 'dendrites', 'middle', 'sm') + L(70, 96, 40, 160, 'cell body\nand nucleus', 'middle', 'sm') + L(150, 100, 170, 150, 'myelin sheath:\nspeeds the impulse', 'start', 'sm') + L(250, 90, 250, 30, 'axon', 'middle', 'sm') + L(376, 118, 390, 156, 'axon\nterminals', 'middle', 'sm');
    o += A(130, 190, 300, 190) + T(215, 206, 'direction of the electrical impulse', 'middle', 'sm');
    return S(214, 'A neuron', o);
  })();

  F['p-neuron-types'] = TB(['Neuron', 'Carries messages', 'Example'], [
    ['Sensory', 'from receptors (senses) to the CNS', 'touching something hot'],
    ['Relay', 'between neurons inside the CNS', 'connects sensory and motor neurons'],
    ['Motor', 'from the CNS to muscles and glands', 'pulling your hand away']
  ]);

  F['p-synapse'] = (() => {
    let o = `<path class="fb" d="M20 30H170Q210 30 210 70V110Q210 150 170 150H20Z"/>`;
    o += `<path class="fg" d="M400 30H270Q250 30 250 60V120Q250 150 270 150H400Z"/>`;
    [[150, 60], [170, 90], [150, 118], [185, 66]].forEach(([x, y]) => { o += `<circle class="fy" cx="${x}" cy="${y}" r="12"/>` + DOTS(4, x - 6, x + 6, y - 6, y + 6, x + y, 'dr', 2); });
    o += DOTS(10, 218, 242, 50, 130, 7, 'dr', 2.5);
    [56, 80, 104, 128].forEach(y => { o += `<rect class="fp" x="250" y="${y - 7}" width="10" height="14" rx="3"/>`; });
    o += T(90, 176, 'neuron 1 (axon terminal)', 'middle', 'sm') + T(330, 176, 'neuron 2', 'middle', 'sm');
    o += L(150, 60, 110, 12, 'vesicles (neurotransmitter)', 'middle', 'sm') + L(230, 90, 290, 12, 'synapse (gap)', 'middle', 'sm') + L(260, 104, 330, 90, 'receptors', 'start', 'sm');
    o += A(40, 90, 110, 90) + T(70, 112, 'impulse', 'middle', 'sm');
    o += T(210, 200, 'excitation: next neuron more likely to fire · inhibition: less likely', 'middle', 'sm');
    return S(210, 'Synaptic transmission', o);
  })();

  F['p-lobes'] = (() => {
    let o = `<path class="fb" d="M70 140C40 120 40 60 90 40C130 20 180 22 200 28L190 130C150 140 110 150 70 140Z"/>`;
    o += `<path class="fg" d="M200 28C240 22 280 30 300 50L250 110L190 130Z"/>`;
    o += `<path class="fy" d="M300 50C340 70 360 110 340 140L290 140L250 110Z"/>`;
    o += `<path class="fr" d="M70 140C110 150 150 140 190 130L250 110L290 140C260 170 200 180 140 170C110 166 86 156 70 140Z"/>`;
    o += `<path class="fp" d="M290 146C320 140 344 146 344 162C344 180 310 186 290 176C276 168 276 152 290 146Z"/>`;
    o += `<path class="k" d="M210 176V200"/>`;
    o += T(112, 74, 'Frontal', 'middle', 'b') + T(112, 92, 'thinking, planning,\nmovement, Broca', 'middle', 'sm') + T(246, 62, 'Parietal', 'middle', 'b') + T(246, 80, 'touch', 'middle', 'sm');
    o += T(312, 106, 'Occipital', 'middle', 'b') + T(312, 124, 'vision', 'middle', 'sm') + T(190, 154, 'Temporal: hearing,', 'middle', 'sm') + T(190, 167, 'memory, Wernicke', 'middle', 'sm');
    o += L(334, 172, 346, 186, 'Cerebellum:\nbalance,\ncoordination', 'start', 'sm') + T(210, 216, 'brain stem', 'middle', 'sm') + T(40, 30, 'front', 'middle', 'sm');
    return S(232, 'The four lobes and the cerebellum (left side view)', o);
  })();

  F['p-localisation'] = TB(['Area', 'Lobe', 'Function', 'Damage causes'], [
    ['Motor area', 'frontal', 'voluntary movement', 'weakness or paralysis on the opposite side'],
    ['Somatosensory area', 'parietal', 'touch, temperature, pain', 'loss of feeling'],
    ['Visual area', 'occipital', 'vision', 'loss of part of the visual field'],
    ['Auditory area', 'temporal', 'hearing', 'hearing problems'],
    ['Broca’s area', 'left frontal', 'producing speech', 'slow, effortful speech (Broca’s aphasia)'],
    ['Wernicke’s area', 'left temporal', 'understanding language', 'fluent but meaningless speech']
  ]);

  F['p-scans'] = TB(['Scan', 'How it works', 'Shows', 'Strength', 'Weakness'], [
    ['CT', 'X-rays from many angles', 'structure', 'quick; finds tumours and damage', 'radiation; shows no activity'],
    ['PET', 'radioactive tracer shows where glucose is used', 'activity (function)', 'shows the brain working', 'invasive; expensive; less detailed'],
    ['fMRI', 'detects changes in blood oxygen', 'activity (function)', 'no radiation; detailed', 'expensive; noisy; must keep very still']
  ]);

  F['p-tulving'] = S(150, 'Tulving (1989): different memories, different areas',
    `<ellipse class="fn" cx="210" cy="80" rx="150" ry="56"/>` +
    `<ellipse class="fr" cx="110" cy="74" rx="44" ry="30"/>` + `<ellipse class="fb" cx="310" cy="74" rx="44" ry="30"/>` +
    T(110, 70, 'front', 'middle', 'b') + T(110, 86, 'episodic', 'middle', 'sm') + T(310, 70, 'back', 'middle', 'b') + T(310, 86, 'semantic', 'middle', 'sm') +
    T(210, 146, 'more blood flow in these areas (clear in 3 of the 6 participants)', 'middle', 'sm'));

  /* ============ Psychological problems ============ */
  F['p-mental-health'] = TB(['Topic', 'Key points'], [
    ['Characteristics (Jahoda)', 'positive self-attitude; self-actualisation; resisting stress; autonomy; accurate view of reality; environmental mastery'],
    ['Incidence', 'reported cases have risen: more awareness, less stigma, better diagnosis; possibly real rises too'],
    ['Effects on individuals', 'relationships, work, education and physical health suffer'],
    ['Effects on society', 'NHS and social care costs; lost working days; benefits']
  ]);

  F['p-depression'] = TB(['', 'Unipolar depression', 'Bipolar depression'], [
    ['Mood', 'persistent low mood', 'low mood alternating with mania (very high mood and energy)'],
    ['ICD key symptoms (2+ weeks)', 'low mood; loss of interest; lack of energy', 'depressive episodes plus manic episodes'],
    ['Other symptoms', 'poor concentration, low confidence, guilt, sleep and appetite changes', 'in mania: racing thoughts, little sleep, risk-taking']
  ]);

  F['p-explanations'] = TB(['', 'Biological (nature)', 'Psychological (nurture)'], [
    ['Depression', 'low serotonin; genes', 'negative schemas; negative attributional style'],
    ['Addiction', 'genetic vulnerability (Kaij’s twins)', 'peer influence; social learning'],
    ['Treatment it leads to', 'antidepressants (SSRIs); drugs such as Antabuse', 'CBT; self-management programmes'],
    ['Problem', 'reductionist: ignores thoughts and situation', 'cause or effect? Thinking may follow depression']
  ]);

  F['p-ssri'] = S(130, 'How SSRIs work',
    B(10, 30, 120, 66, 'Serotonin is\nreleased into\nthe synapse', 'fb', 'sm') + A(134, 63, 160, 63) +
    B(164, 30, 120, 66, 'SSRI blocks\nreuptake into\nneuron 1', 'fr', 'sm') + A(288, 63, 314, 63) +
    B(318, 30, 92, 66, 'More serotonin\nstays: mood\nlifts (weeks)', 'fg', 'sm') +
    T(210, 120, 'SSRI = selective serotonin reuptake inhibitor, e.g. fluoxetine', 'middle', 'sm'));

  F['p-cbt'] = (() => {
    let o = B(150, 8, 120, 46, 'Thoughts\n“I’m useless”', 'fb', 'sm') + B(20, 130, 120, 46, 'Feelings\nlow, anxious', 'fr', 'sm') + B(280, 130, 120, 46, 'Behaviour\nstay in bed', 'fy', 'sm');
    o += AQ(150, 40, 70, 60, 80, 126) + AQ(142, 160, 210, 190, 276, 160) + AQ(340, 126, 350, 60, 272, 40);
    o += T(210, 212, 'CBT breaks the cycle: challenge negative thoughts;', 'middle', 'sm') + T(210, 228, 'homework tests them against reality', 'middle', 'sm');
    return S(240, 'The CBT cycle', o);
  })();

  F['p-wiles'] = (() => {
    const bars = [['usual care +\nCBT', 46, 'fg'], ['usual care\n(antidepressants)', 22, 'fn']];
    let o = AX(80, 190, 300, 170, '', '') + T(86, 16, '% whose symptoms fell by at least half (6 months)', 'start', 'sm');
    bars.forEach(([t, v, c], i) => { const x = 140 + i * 130, h = v * 3; o += `<rect class="${c}" x="${x}" y="${190 - h}" width="70" height="${h}"/>` + T(x + 35, 184 - h, v + '%', 'middle', 'b') + T(x + 35, 208, t, 'middle', 'sm'); });
    return S(244, 'Wiles et al (2013): adding CBT to medication', o);
  })();

  F['p-kaij'] = (() => {
    const bars = [['identical (MZ)\ntwins', 54, 'fp'], ['non-identical\n(DZ) twins', 28, 'fb']];
    let o = AX(80, 190, 300, 170, '', '') + T(86, 16, 'concordance for alcohol abuse', 'start', 'sm');
    bars.forEach(([t, v, c], i) => { const x = 140 + i * 130, h = v * 2.6; o += `<rect class="${c}" x="${x}" y="${190 - h}" width="70" height="${h}"/>` + T(x + 35, 184 - h, v + '%', 'middle', 'b') + T(x + 35, 208, t, 'middle', 'sm'); });
    return S(244, 'Kaij (1960): concordance rates for alcohol abuse', o);
  })();

  F['p-addiction'] = TB(['Term', 'Meaning'], [
    ['Addiction (dependence)', 'a strong need for a substance or activity that is hard to control'],
    ['Substance misuse', 'using a substance in a way it is not meant to be used'],
    ['Substance abuse', 'use that harms health, work or relationships'],
    ['Tolerance', 'needing more to get the same effect'],
    ['Withdrawal', 'unpleasant symptoms when you stop']
  ]);

  F['p-aversion'] = FV('Aversion therapy: classical conditioning', [
    ['Before: emetic drug (Antabuse) → sickness', 'fr'],
    ['During: alcohol + emetic drug → sickness', 'fo'],
    ['After: alcohol alone → feeling of sickness', 'fg'],
    ['So the person avoids alcohol', 'fb']
  ]);

  F['p-treatments'] = TB(['Treatment', 'Strengths', 'Weaknesses'], [
    ['Antidepressants (SSRIs)', 'easy to take; help many people', 'side effects; weeks to work; relapse when stopped'],
    ['CBT', 'tackles thinking; lasting; no side effects', 'needs time and motivation'],
    ['Aversion therapy', 'can work quickly', 'unpleasant; drop-out; may not last outside the clinic'],
    ['Self-management (12-step)', 'free; peer support; long term', 'relies on motivation; hard to measure success']
  ]);

  /* ============ Exam technique ============ */
  F['p-papers'] = TB(['Paper', 'Time', 'Marks', 'Sections (25 marks each)'], [
    ['1 Cognition and behaviour', '1 h 45', '100, 50%', 'memory; perception; development; research methods'],
    ['2 Social context and behaviour', '1 h 45', '100, 50%', 'social influence; language, thought and communication; brain and neuropsychology; psychological problems']
  ]);

  F['p-extended'] = FV('Planning an extended answer', [
    ['Read the question: describe, evaluate,\nor apply to a scenario?', 'fy'],
    ['Describe: the theory or study accurately,\nwith key terms and numbers', 'fb'],
    ['Evaluate: 2–3 developed points, each\nexplained (point, evidence, why it matters)', 'fo'],
    ['Apply: refer to the scenario throughout,\nnot just once', 'fp'],
    ['Finish with a short judgement', 'fg']
  ]);

  F['p-study-plan'] = TB(['Part', 'What to include'], [
    ['Aim', 'what the researcher wanted to find out'],
    ['Method', 'sample (who, how many), type of study, what happened'],
    ['Results', 'the key finding, with numbers'],
    ['Conclusion', 'what it tells us about behaviour'],
    ['Evaluation', 'sample, method, ecological validity, ethics, reliability: explained, not just named']
  ]);

  F['p-command'] = TB(['Command word', 'What to do'], [
    ['Identify / name', 'a word or short phrase'],
    ['Outline', 'the main points, briefly'],
    ['Describe', 'an account of what happens; no reasons needed'],
    ['Explain', 'give reasons: “because”, “so”'],
    ['Evaluate', 'strengths and weaknesses, then a judgement'],
    ['Discuss', 'describe and evaluate'],
    ['Calculate', 'work it out; show your working']
  ]);
})();
