/* The Orchard: diagrams and summary tables for the Maths and Further Maths notes
   (AQA GCSE Mathematics 8300 and AQA Level 2 Further Mathematics 8365).
   Each entry in window.NOTE_FIGS is an SVG drawing or an HTML table. A subtopic shows one with
   figs: [[where, key, caption]] in notes/maths.js or notes/further-maths.js (see figHTML() in app.js).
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

  /* ============ Maths: number and algebra ============ */
  F['m-fdp'] = TB(['Fraction', 'Decimal', 'Percentage'], [
    ['1/2', '0.5', '50%'], ['1/4', '0.25', '25%'], ['3/4', '0.75', '75%'], ['1/5', '0.2', '20%'], ['1/8', '0.125', '12.5%'],
    ['1/10', '0.1', '10%'], ['1/3', '0.333… (0.3̇)', '33⅓%'], ['2/3', '0.666… (0.6̇)', '66⅔%'], ['1/100', '0.01', '1%'],
  ]);

  F['m-index-laws'] = TB(['Law', 'Rule', 'Example'], [
    ['Multiply', 'aᵐ × aⁿ = aᵐ⁺ⁿ', 'x³ × x⁴ = x⁷'], ['Divide', 'aᵐ ÷ aⁿ = aᵐ⁻ⁿ', 'x⁹ ÷ x² = x⁷'],
    ['Power of a power', '(aᵐ)ⁿ = aᵐⁿ', '(x²)⁵ = x¹⁰'], ['Zero power', 'a⁰ = 1', '7⁰ = 1'],
    ['Negative power', 'a⁻ⁿ = 1/aⁿ', '2⁻³ = 1/8'], ['Fraction power', 'a^(1/n) = ⁿ√a', '27^(1/3) = 3'],
    ['Both', 'a^(m/n) = (ⁿ√a)ᵐ', '8^(2/3) = 2² = 4'],
  ]);

  /* number line helper: ticks from a to b, step s, x from 30 to 390 */
  const NL = (y, a, b, s, fmt = v => v) => {
    const X = v => r1(30 + (v - a) / (b - a) * 360);
    let o = `<path class="k" d="M20 ${y}H400"/>`;
    for (let v = a; v <= b + 1e-9; v += s) o += `<path class="k" d="M${X(v)} ${y - 5}V${y + 5}"/>` + T(X(v), y + 22, fmt(Math.round(v * 100) / 100), 'middle', 'sm');
    return [o, X];
  };
  F['m-numberline'] = (() => {
    const [l1, X1] = NL(60, -4, 5, 1), [l2, X2] = NL(150, -4, 5, 1);
    return S(180, 'Inequalities on a number line',
      T(20, 18, '−2 < x ≤ 3', 'start', 'b') + l1 + `<path class="sb" d="M${X1(-2)} 40H${X1(3)}"/>` +
      `<circle class="k" cx="${X1(-2)}" cy="40" r="6" style="fill:var(--bg,#fff)"/>` + `<circle class="db" cx="${X1(3)}" cy="40" r="6"/>` +
      T(X1(-2), 30, 'open: not included', 'middle', 'sm') + T(X1(3) + 10, 30, 'filled: included', 'start', 'sm') +
      T(20, 108, 'x ≥ 1', 'start', 'b') + l2 + `<circle class="db" cx="${X2(1)}" cy="130" r="6"/>` + A(X2(1), 130, 398, 130, 'b'));
  })();

  F['m-error-interval'] = (() => {
    const [l, X] = NL(70, 7.3, 7.5, 0.05, v => v.toFixed(2));
    return S(140, 'Error interval for 7.4 to 1 decimal place', l +
      `<path class="sg" d="M${X(7.35)} 48H${X(7.45)}"/><circle class="dg" cx="${X(7.35)}" cy="48" r="6"/>` +
      `<circle class="k" cx="${X(7.45)}" cy="48" r="6" style="fill:var(--bg,#fff)"/>` +
      T(X(7.35), 30, 'lower bound 7.35 (≤)', 'middle', 'sm') + T(X(7.45), 30, 'upper bound 7.45 (<)', 'middle', 'sm') +
      T(210, 126, '7.35 ≤ L < 7.45', 'middle', 'b'));
  })();

  F['m-sequences'] = TB(['Type', 'Example', 'How to spot it'], [
    ['Linear (arithmetic)', '5, 8, 11, 14 …  nth term 3n + 2', 'Same difference each time'],
    ['Quadratic', '2, 5, 10, 17 …  nth term n² + 1', 'Second difference is constant'],
    ['Geometric', '3, 6, 12, 24 …  nth term 3 × 2ⁿ⁻¹', 'Multiply by the same number (ratio r)'],
    ['Fibonacci-type', '1, 1, 2, 3, 5, 8 …', 'Add the two previous terms'],
    ['Square / cube', '1, 4, 9, 16 … / 1, 8, 27, 64 …', 'n² / n³'],
  ]);

  F['m-fn-machine'] = S(150, 'Composite function gf(x)',
    T(30, 46, 'x', 'middle', 'b') + A(44, 40, 86, 40) + B(90, 16, 70, 48, 'f', 'fb', 'b') + A(162, 40, 204, 40) +
    T(232, 46, 'f(x)', 'middle') + A(258, 40, 290, 40) + B(294, 16, 70, 48, 'g', 'fg', 'b') + A(366, 40, 400, 40) +
    T(396, 80, 'gf(x)', 'end', 'b') +
    T(210, 112, 'gf(x): do f first, then g (work from the x outwards)', 'middle', 'sm') +
    T(210, 134, 'Inverse f⁻¹(x): swap x and y in y = f(x), then make y the subject', 'middle', 'sm'));

  /* ============ Maths: graphs ============ */
  F['m-y-mx-c'] = (() => {
    const X = x => 70 + x * 40, Y = y => 220 - y * 18;
    return S(250, 'Gradient and y-intercept of y = 2x + 1',
      AX(70, 220, 300, 205, 'x', 'y') +
      `<path class="sb" d="M${X(-0.5)} ${Y(0)}L${X(4.6)} ${Y(10.2)}"/>` +
      `<path class="sr" d="M${X(1)} ${Y(3)}H${X(3)}V${Y(7)}"/>` +
      T((X(1) + X(3)) / 2, Y(3) + 20, 'across 2', 'middle', 'tr') + T(X(3) + 8, Y(5) + 5, 'up 4', 'start', 'tr') +
      DOT(X(0), Y(1), 'dg', 5) + L(X(0), Y(1), X(1.3), Y(0.4), 'y-intercept c = 1', 'start', 'sm') +
      T(X(4.6), Y(10.2) - 8, 'y = 2x + 1', 'end', 'b') +
      T(X(7.2), Y(2.6), 'gradient m = up ÷ across', 'end', 'sm') + T(X(7.2), Y(1.6), '= 4 ÷ 2 = 2', 'end', 'sm'));
  })();

  F['m-quad-features'] = (() => {
    const X = x => 90 + (x + 2) / 6.5 * 300, Y = y => 240 - (y + 5) / 11 * 230, f = x => x * x - 2 * x - 3;
    return S(270, 'Key features of y = x² − 2x − 3',
      `<path class="kt" d="M${X(-2.3)} ${r1(Y(0))}H${X(4.5)}M${r1(X(0))} 10V245"/>` + T(X(4.5) + 6, Y(0) + 5, 'x', 'start') + T(X(0) + 8, 20, 'y', 'start') +
      `<path class="k dash" d="M${X(1)} 12V246"/>` +
      `<path class="sb" d="${PLOT(f, -1.9, 3.9, X, Y)}"/>` +
      DOT(X(-1), Y(0), 'dr', 5) + DOT(X(3), Y(0), 'dr', 5) + DOT(X(0), Y(-3), 'dg', 5) + DOT(X(1), Y(-4), 'dp', 5) +
      L(X(-1), Y(0), X(-1.5), Y(-1.5), 'root x = −1', 'end', 'sm') + L(X(3), Y(0), X(3.5), Y(-1.5), 'root x = 3', 'start', 'sm') +
      L(X(0), Y(-3), X(-1.2), Y(-3.6), 'y-intercept (0, −3)', 'end', 'sm') + L(X(1), Y(-4), X(2.1), Y(-4.6), 'turning point (1, −4)', 'start', 'sm') +
      T(X(1) + 6, 24, 'line of symmetry x = 1', 'start', 'sm'));
  })();

  F['m-graph-shapes'] = S(290, 'Graph shapes to recognise',
    GP(20, 10, 110, 100, [-3, 3], [-2.7, 2.7], [[x => 0.7 * x + 0.5]], 'Linear: y = mx + c') +
    GP(155, 10, 110, 100, [-3, 3], [-2.7, 2.7], [[x => x * x - 2], [x => 2 - x * x, 'sr']], 'Quadratic: ∪ or ∩') +
    GP(290, 10, 110, 100, [-3, 3], [-2.7, 2.7], [[x => x * x * x / 3 - x], [x => -x * x * x / 4, 'sr']], 'Cubic: x³ or −x³') +
    GP(20, 150, 110, 100, [-3, 3], [-2.7, 2.7], [[x => Math.abs(x) < 0.05 ? NaN : 0.8 / x]], 'Reciprocal: y = k/x') +
    GP(155, 150, 110, 100, [-3, 3], [-2.7, 2.7], [[x => Math.pow(2, x) - 0.001], [x => Math.pow(2, -x), 'sr']], 'Exponential: y = kˣ') +
    GP(290, 150, 110, 100, [-3, 3], [-2.7, 2.7], [], 'Circle: x² + y² = r²') + CIR(345, 200, 37, 'sb') +
    T(210, 284, 'blue and red show the two ways round', 'middle', 'sm'));

  F['m-trig-graphs'] = (() => {
    const panel = (py, f, name, yr, asym) => {
      const X = x => 50 + x / 360 * 340, Y = y => py + 45 - y / yr * 40;
      let o = `<path class="kt" d="M50 ${py + 45}H${X(375)}M50 ${py}V${py + 90}"/>` + T(14, py + 50, name, 'start', 'b');
      [90, 180, 270, 360].forEach(a => { o += `<path class="kt" d="M${X(a)} ${py + 42}V${py + 48}"/>` + T(X(a), py + 106, a + '°', 'middle', 'sm'); });
      o += T(44, Y(1) + 4, '1', 'end', 'sm') + T(44, Y(-1) + 4, '−1', 'end', 'sm') + `<path class="kt dash" d="M50 ${Y(1)}H${X(360)}M50 ${Y(-1)}H${X(360)}"/>`;
      if (asym) asym.forEach(a => { o += `<path class="k dash" d="M${X(a)} ${py}V${py + 90}"/>`; });
      const g = x => { const y = f(x); return Math.abs(y) > yr * 1.1 ? NaN : y; };
      return o + `<path class="sb" d="${PLOT(g, 0, 360, X, Y, 360)}"/>`;
    };
    const d = Math.PI / 180;
    return S(380, 'Graphs of sin x, cos x and tan x from 0° to 360°',
      panel(5, x => Math.sin(x * d), 'sin', 1) + panel(130, x => Math.cos(x * d), 'cos', 1) +
      panel(255, x => Math.abs(Math.cos(x * d)) < 0.04 ? NaN : Math.tan(x * d), 'tan', 2.2, [90, 270]));
  })();

  F['m-transform-graphs'] = (() => {
    const f = x => Math.pow(2, x), xr = [-3, 3], yr = [-3.5, 3.5];
    const P = (px, py, g, t) => GP(px, py, 170, 100, xr, yr, [[f, 'k dash'], [g, 'sb']], t);
    return S(280, 'Graph transformations of y = f(x)',
      P(25, 8, x => f(x) + 1.5, 'y = f(x) + a: up a') + P(225, 8, x => f(x + 1.5), 'y = f(x + a): left a') +
      P(25, 148, x => -f(x), 'y = −f(x): reflect in x-axis') + P(225, 148, x => f(-x), 'y = f(−x): reflect in y-axis'));
  })();

  F['m-regions'] = (() => {
    const X = x => 70 + (x + 1) * 44, Y = y => 260 - (y + 1) * 34;
    return S(290, 'Region satisfying x ≥ 1, y < 5 and y ≥ x',
      AX(X(0), Y(0), 300, 240, '', '') + T(X(6.6), Y(0) + 22, 'x', 'middle') + T(X(0) - 10, Y(6.4), 'y', 'end') +
      `<path class="fg" d="M${X(1)} ${Y(1)}L${X(1)} ${Y(5)}L${X(5)} ${Y(5)}Z"/>` +
      `<path class="sr" d="M${X(1)} ${Y(-0.8)}V${Y(6.3)}"/>` +
      `<path class="sb dash" d="M${X(-0.8)} ${Y(5)}H${X(6.4)}"/>` +
      `<path class="sp" d="M${X(-0.8)} ${Y(-0.8)}L${X(6)} ${Y(6)}"/>` +
      T(X(1) + 8, Y(6.1), 'x = 1 (solid: ≥)', 'start', 'sm') + T(X(6.4), Y(5) - 8, 'y = 5 (dashed: <)', 'end', 'sm') +
      T(X(6) + 4, Y(5.8), 'y = x', 'start', 'sm') + T(X(2.3), Y(3.9), 'R', 'middle', 'b'));
  })();

  F['m-circle-tangent'] = (() => {
    const X = x => 210 + x * 19, Y = y => 140 - y * 19;
    return S(285, 'Tangent to x² + y² = 25 at (3, 4)',
      `<path class="kt" d="M${X(-7)} ${Y(0)}H${X(7)}M${X(0)} ${Y(7)}V${Y(-7)}"/>` + CIR(X(0), Y(0), 95, 'sb') +
      `<path class="sg" d="M${X(0)} ${Y(0)}L${X(3)} ${Y(4)}"/>` +
      `<path class="sr" d="M${X(-1)} ${Y(7)}L${X(7.4)} ${Y(0.7)}"/>` + RA(X(3), Y(4), X(0), Y(0), X(7), Y(1)) +
      DOT(X(3), Y(4), 'dn', 4) + T(X(3) + 8, Y(4) - 10, '(3, 4)', 'start', 'b') +
      T(X(2.4) + 6, Y(1.6), 'radius:\ngradient 4/3', 'start', 'tg') + T(415, Y(-3), 'tangent:\ngradient −3/4', 'end', 'tr') +
      T(X(-3.6), Y(-5.6), 'x² + y² = 25', 'end', 'tb') + T(X(0) + 6, Y(0) + 16, 'O', 'start', 'sm'));
  })();

  F['m-grad-area'] = (() => {
    const f = x => 0.12 * x * x + 0.6, X = x => 30 + x * 30, X2 = x => 230 + x * 30, Y = y => 190 - y * 32;
    let traps = '';
    [[1, 3], [3, 5]].forEach(([a, b]) => { traps += `<path class="fb" d="M${X2(a)} ${Y(0)}L${X2(a)} ${r1(Y(f(a)))}L${X2(b)} ${r1(Y(f(b)))}L${X2(b)} ${Y(0)}Z"/>`; });
    const t = x => f(4) + 0.96 * (x - 4);
    return S(230, 'Estimating a gradient with a tangent, and an area with trapezia',
      `<path class="kt" d="M${X(0)} ${Y(0)}H${X(6)}M${X(0)} ${Y(0)}V20"/>` + `<path class="sb" d="${PLOT(f, 0, 5.8, X, Y)}"/>` +
      `<path class="sr" d="${PLOT(t, 2.2, 5.6, X, Y)}"/>` + DOT(X(4), r1(Y(f(4))), 'dr', 4) +
      `<path class="kt dash" d="M${X(3)} ${r1(Y(t(3)))}H${X(5)}V${r1(Y(t(5)))}"/>` +
      T(X(3), 214, 'Tangent: up ÷ across', 'middle', 'sm') +
      `<path class="kt" d="M${X2(0)} ${Y(0)}H${X2(6)}M${X2(0)} ${Y(0)}V20"/>` + traps + `<path class="sb" d="${PLOT(f, 0, 5.8, X2, Y)}"/>` +
      T(X2(3), 214, 'Trapezia: ½(a + b)h each', 'middle', 'sm'));
  })();

  F['m-prop-graphs'] = S(165, 'Proportion graphs',
    GP(20, 10, 110, 110, [-0.3, 4], [-0.3, 4], [[x => x >= 0 ? 0.9 * x : NaN]], 'y ∝ x: straight, through O') +
    GP(155, 10, 110, 110, [-0.3, 4], [-0.3, 4], [[x => x >= 0 ? 0.3 * x * x : NaN]], 'y ∝ x²: curve, through O') +
    GP(290, 10, 110, 110, [-0.3, 4], [-0.3, 4], [[x => x > 0.2 ? 1.5 / x : NaN]], 'y ∝ 1/x: never meets axes'));

  F['m-quad-ineq'] = (() => {
    const X = x => 50 + (x + 3) / 7 * 320, Y = y => 120 - y * 16, f = x => x * x - x - 6;
    return S(274, 'Solving x² − x − 6 < 0 with a sketch',
      `<path class="fg" d="M${X(-2)} ${Y(0)}${PLOT(f, -2, 3, X, Y).replace('M', 'L')}Z"/>` +
      `<path class="kt" d="M40 ${Y(0)}H385M${X(0)} 10V${Y(-6.6)}"/>` + `<path class="sb" d="${PLOT(f, -2.9, 3.9, X, Y)}"/>` +
      `<path class="sr" d="M${X(-2)} ${Y(0)}H${X(3)}"/>` + DOT(X(-2), Y(0), 'dr', 5) + DOT(X(3), Y(0), 'dr', 5) +
      T(X(-2), Y(0) - 12, '−2', 'middle', 'b') + T(X(3), Y(0) - 12, '3', 'middle', 'b') +
      T(X(0.5), Y(-3.6), 'below the axis (< 0)', 'middle', 'tg') + T(X(0.5), 244, '−2 < x < 3 (between the roots)', 'middle', 'b') +
      T(X(0.5), 264, 'x² − x − 6 > 0 would be outside: x < −2 or x > 3', 'middle', 'sm'));
  })();
  /* ============ Maths: geometry ============ */
  /* label inside the angle at vertex v between rays to p and q */
  const AL = (v, p, q, t, d = 20, c = 'sm') => {
    const u = (a) => { const l = Math.hypot(a[0] - v[0], a[1] - v[1]); return [(a[0] - v[0]) / l, (a[1] - v[1]) / l]; };
    const a = u(p), b = u(q); let mx = a[0] + b[0], my = a[1] + b[1]; const l = Math.hypot(mx, my) || 1;
    return T(r1(v[0] + mx / l * d), r1(v[1] + my / l * d + 4), t, 'middle', c);
  };
  /* arc marking the angle at v between rays to p and q */
  const AM = (v, p, q, r = 14, c = 'sr') => {
    const ang = a => Math.atan2(v[1] - a[1], a[0] - v[0]) * 180 / Math.PI;
    let a1 = ang(p), a2 = ang(q); let d = ((a2 - a1) % 360 + 360) % 360; if (d > 180) { [a1, a2] = [a2, a1]; d = 360 - d; }
    return ARC(v[0], v[1], r, a1, a1 + d, c);
  };
  const CP = (cx, cy, r, t) => [r1(cx + r * Math.cos(t * Math.PI / 180)), r1(cy - r * Math.sin(t * Math.PI / 180))];

  F['m-angle-facts'] = (() => {
    const o1 = [65, 70], o2 = [175, 70], o3 = [280, 70];
    const p = (o, t, r = 50) => CP(o[0], o[1], r, t);
    return S(160, 'Basic angle facts',
      PL([p(o1, 180), p(o1, 0)]) + PL([o1, p(o1, 60)]) + AL(o1, p(o1, 180), p(o1, 60), 'a', 18) + AL(o1, p(o1, 0), p(o1, 60), 'b', 18) +
      T(65, 124, 'Straight line:\na + b = 180°', 'middle', 'sm') +
      PL([o2, p(o2, 20, 45)]) + PL([o2, p(o2, 140, 45)]) + PL([o2, p(o2, 250, 45)]) +
      AL(o2, p(o2, 20), p(o2, 140), 'a', 16) + AL(o2, p(o2, 140), p(o2, 250), 'b', 16) + AL(o2, p(o2, 250), p(o2, 20), 'c', 16) +
      T(175, 124, 'Around a point:\na + b + c = 360°', 'middle', 'sm') +
      PL([p(o3, 30), p(o3, 210)]) + PL([p(o3, 150), p(o3, 330)]) + AL(o3, p(o3, 150), p(o3, 30), 'x', 18, 'tr') + AL(o3, p(o3, 210), p(o3, 330), 'x', 18, 'tr') +
      T(280, 124, 'Vertically\nopposite: equal', 'middle', 'sm') +
      PL([[345, 100], [410, 100], [372, 35], [345, 100]]) + T(378, 124, 'Triangle:\na + b + c = 180°', 'middle', 'sm') + T(356, 94, 'a', 'middle', 'sm') + T(398, 94, 'b', 'middle', 'sm') + T(372, 60, 'c', 'middle', 'sm'), 420);
  })();

  F['m-parallel'] = (() => {
    const pan = (x0, title, m1, m2, t1, t2, c) => {
      const y1 = 40, y2 = 100, tx = s => x0 + 40 + (s - y1) * 0.5;
      const A1 = [tx(y1), y1], A2 = [tx(y2), y2];
      let o = `<path class="k" d="M${x0} ${y1}H${x0 + 120}M${x0} ${y2}H${x0 + 120}"/>` + A(x0 + 52, y1, x0 + 62, y1, '', 7) + A(x0 + 52, y2, x0 + 62, y2, '', 7) +
        PL([[tx(15), 15], [tx(125), 125]]);
      const pt = { l: [x0, 0], r: [x0 + 120, 0], u: [tx(15), 15], d: [tx(125), 125] };
      const at = (V, k) => k === 'u' || k === 'd' ? pt[k] : [pt[k][0], V[1]];
      o += AM(A1, at(A1, m1[0]), at(A1, m1[1]), 14, c) + AM(A2, at(A2, m2[0]), at(A2, m2[1]), 14, c) +
        AL(A1, at(A1, m1[0]), at(A1, m1[1]), t1, 26, 'b') + AL(A2, at(A2, m2[0]), at(A2, m2[1]), t2, 26, 'b');
      return o + T(x0 + 60, 146, title, 'middle', 'sm');
    };
    return S(200, 'Angles in parallel lines',
      pan(10, 'Alternate:\nequal (Z)', ['r', 'd'], ['l', 'u'], 'a', 'a', 'sr') +
      pan(150, 'Corresponding:\nequal (F)', ['r', 'd'], ['r', 'd'], 'a', 'a', 'sb') +
      pan(290, 'Co-interior:\nadd to 180° (C)', ['r', 'd'], ['r', 'u'], 'a', 'b', 'sg') +
      T(210, 192, 'arrows mark the parallel lines', 'middle', 'sm'));
  })();

  F['m-polygons'] = TB(['Polygon', 'Sides', 'Sum of interior angles', 'Each interior (regular)', 'Each exterior (regular)'], [
    ['Triangle', '3', '180°', '60°', '120°'], ['Quadrilateral', '4', '360°', '90°', '90°'], ['Pentagon', '5', '540°', '108°', '72°'],
    ['Hexagon', '6', '720°', '120°', '60°'], ['Octagon', '8', '1080°', '135°', '45°'], ['Decagon', '10', '1440°', '144°', '36°'],
    ['Any (n sides)', 'n', '(n − 2) × 180°', '180° − exterior', '360° ÷ n'],
  ]);

  F['m-bearings'] = (() => {
    const Aa = [140, 150], Bb = CP(140, 150, 120, 90 - 70);
    return S(260, 'Bearing of B from A is 070°',
      A(Aa[0], Aa[1] + 60, Aa[0], 30, '') + T(Aa[0], 22, 'N', 'middle', 'b') + DOT(Aa[0], Aa[1], 'dn', 4) + T(Aa[0] - 10, Aa[1] + 18, 'A', 'end', 'b') +
      PL([Aa, Bb], 'sb') + DOT(Bb[0], Bb[1], 'db', 4) + T(Bb[0] + 8, Bb[1] + 4, 'B', 'start', 'b') +
      ARC(Aa[0], Aa[1], 44, 20, 90, 'sr') + A(...CP(140, 150, 44, 30), ...CP(140, 150, 44, 20), 'r', 7) + T(Aa[0] + 30, Aa[1] - 52, '70°', 'start', 'tr') +
      T(250, 170, '1. Start at North', 'start', 'sm') + T(250, 188, '2. Turn clockwise', 'start', 'sm') + T(250, 206, '3. Use 3 figures: 070°', 'start', 'sm') +
      T(250, 232, 'Back bearing: ± 180° → 250°', 'start', 'sm'));
  })();

  F['m-constructions'] = (() => {
    const A1 = [40, 150], B1 = [190, 150], mx = 115, h = 78;
    const arc = (cx, cy, r, a1, a2) => ARC(cx, cy, r, a1, a2, 'kt');
    const O = [250, 170], P = CP(250, 170, 150, 0), Q = CP(250, 170, 150, 50), r = 60;
    const p1 = CP(250, 170, r, 0), p2 = CP(250, 170, r, 50), bis = CP(250, 170, 150, 25);
    return S(250, 'Perpendicular bisector and angle bisector',
      PL([A1, B1]) + DOT(...A1) + DOT(...B1) + T(A1[0] - 6, A1[1] + 18, 'A', 'middle', 'b') + T(B1[0] + 6, B1[1] + 18, 'B', 'middle', 'b') +
      arc(A1[0], A1[1], 105, 30, 60) + arc(A1[0], A1[1], 105, -60, -30) + arc(B1[0], B1[1], 105, 120, 150) + arc(B1[0], B1[1], 105, 210, 240) +
      `<path class="sr" d="M${mx} ${150 - h - 14}V${150 + h + 14}"/>` + RA(mx, 150, mx + 20, 150, mx, 120) +
      T(115, 18, 'Same compass width from A and B', 'middle', 'sm') +
      PL([O, P]) + PL([O, Q]) + arc(250, 170, r, -10, 60) +
      arc(p1[0], p1[1], 55, 35, 70) + arc(p2[0], p2[1], 55, -20, 15) + `<path class="sr" d="M250 170L${bis[0]} ${bis[1]}"/>` +
      T(340, 205, 'Angle bisector', 'middle', 'sm'));
  })();

  F['m-loci'] = TB(['Locus of points…', 'Shape'], [
    ['A fixed distance from a point', 'A circle'], ['A fixed distance from a line segment', 'A “sausage”: two parallel lines joined by semicircles'],
    ['Equidistant from two points', 'The perpendicular bisector'], ['Equidistant from two lines', 'The angle bisector'],
    ['Closer to A than to B', 'The side of the perpendicular bisector containing A'],
  ]);

  F['m-area-table'] = TB(['Shape', 'Area', 'On the formula sheet?'], [
    ['Rectangle', 'length × width', 'No: learn'], ['Triangle', '½ × base × perpendicular height', 'No: learn'], ['Parallelogram', 'base × perpendicular height', 'No: learn'],
    ['Trapezium', '½(a + b)h', 'Yes'], ['Circle', 'area πr²; circumference 2πr = πd', 'Yes'],
    ['Sector', '(θ/360) × πr²; arc length (θ/360) × 2πr', 'No: learn'], ['Any triangle', '½ab sin C', 'Yes (Higher)'],
  ]);

  F['m-volume-table'] = TB(['Solid', 'Volume', 'Surface area', 'Given?'], [
    ['Prism (incl. cylinder)', 'area of cross-section × length; cylinder πr²h', 'add the faces; cylinder curved surface 2πrh', 'Prism volume on the sheet'],
    ['Cuboid', 'length × width × height', 'add the six faces', 'Learn'],
    ['Pyramid', '⅓ × base area × height', 'add the faces', 'Learn'],
    ['Cone', '⅓πr²h', 'curved surface πrl (l = slant height)', 'Printed in the question'],
    ['Sphere', '⁴⁄₃πr³', '4πr²', 'Printed in the question'],
  ]);

  F['m-formula-sheet'] = TB(['On the AQA Higher formula sheet', 'NOT on it: learn these'], [
    ['Trapezium area ½(a + b)h; prism volume', 'Rectangle, triangle, parallelogram and sector areas; arc length'],
    ['Circle: circumference 2πr = πd, area πr²', 'Pyramid volume; cone and sphere (given in the question when needed)'],
    ['Pythagoras a² + b² = c²; sin, cos, tan', 'Exact trig values for 0°, 30°, 45°, 60°, 90°'],
    ['Sine rule, cosine rule, area ½ab sin C', 'Speed, density and pressure formulas'],
    ['Quadratic formula', 'Gradient, y = mx + c, circle x² + y² = r², index laws'],
    ['Compound interest P(1 + r/100)ⁿ', 'Percentage change = change ÷ original × 100'],
    ['P(A or B) = P(A) + P(B) − P(A and B); P(A and B) = P(A given B) × P(B)', 'Mean from a frequency table; frequency density = frequency ÷ class width'],
  ]);

  F['m-circle-parts'] = (() => {
    const c = [210, 125], R = 90, p = t => CP(210, 125, R, t);
    const s1 = p(20), s2 = p(80), q = (t, k) => CP(210, 125, R * k, t);
    return S(250, 'Parts of a circle',
      `<path class="fb" d="M${c[0]} ${c[1]}L${s1[0]} ${s1[1]}A${R} ${R} 0 0 0 ${s2[0]} ${s2[1]}Z"/>` +
      `<path class="fy" d="M${p(200)[0]} ${p(200)[1]}A${R} ${R} 0 0 0 ${p(250)[0]} ${p(250)[1]}Z"/>` +
      CIR(c[0], c[1], R) + PL([p(180), p(0)], 'sg') + PL([p(120), p(330)], 'sp') + PL([c, p(150)], 'so') + DOT(...c) +
      `<path class="sr" d="M${c[0] - 100} ${p(270)[1]}H${c[0] + 100}"/>` +
      L(...q(50, 0.7), 325, 40, 'sector', 'start', 'sm') + L(...q(5, 0.75), 325, 110, 'diameter', 'start', 'sm') +
      L(...q(330, 0.8), 325, 160, 'chord', 'start', 'sm') + L(c[0] + 80, p(270)[1], 325, 222, 'tangent', 'start', 'sm') +
      L(...p(105), 95, 30, 'arc', 'end', 'sm') + L(...q(150, 0.6), 95, 90, 'radius', 'end', 'sm') +
      L(...q(225, 0.92), 95, 200, 'segment', 'end', 'sm') + T(c[0] + 6, c[1] - 8, 'O', 'start', 'sm'));
  })();

  F['m-right-tri'] = (() => {
    const Ar = [50, 200], Bq = [320, 200], Cq = [320, 50];
    return S(240, 'SOHCAHTOA: naming the sides',
      PL([Ar, Bq, Cq, Ar]) + RA(...Bq, ...Ar, ...Cq) + AM(Ar, Bq, Cq, 34, 'sr') + T(98, 192, 'θ', 'middle', 'tr') +
      T(185, 226, 'adjacent (A): next to θ', 'middle', 'tg') + T(328, 130, 'opposite (O)', 'start', 'tb') + T(328, 148, 'facing θ', 'start', 'sm') +
      T(170, 92, 'hypotenuse (H)', 'end', 'tp') + T(170, 110, 'longest side', 'end', 'sm') +
      T(210, 20, 'sin θ = O/H · cos θ = A/H · tan θ = O/A', 'middle', 'b'));
  })();

  F['m-exact-trig'] = TB(['', '0°', '30°', '45°', '60°', '90°'], [
    ['sin', '0', '½', '√2/2', '√3/2', '1'], ['cos', '1', '√3/2', '√2/2', '½', '0'], ['tan', '0', '√3/3 (1/√3)', '1', '√3', 'undefined'],
  ]);

  F['m-sine-cos-rule'] = (() => {
    const Ap = [40, 190], Bp = [330, 190], Cp = [210, 50];
    return S(310, 'Labelling a triangle for the sine and cosine rules',
      PL([Ap, Bp, Cp, Ap]) + AM(Ap, Bp, Cp, 26, 'sr') + AM(Bp, Ap, Cp, 26, 'sb') + AM(Cp, Ap, Bp, 22, 'sg') +
      T(28, 205, 'A', 'middle', 'b') + T(344, 205, 'B', 'middle', 'b') + T(210, 38, 'C', 'middle', 'b') +
      T(276, 116, 'a', 'start', 'tr') + T(116, 116, 'b', 'end', 'tb') + T(185, 214, 'c', 'middle', 'tg') +
      T(210, 244, 'Side a is opposite angle A (and so on)', 'middle', 'sm') +
      T(210, 270, 'Sine rule: a/sin A = b/sin B = c/sin C', 'middle', 'b') + T(210, 294, 'Cosine rule: a² = b² + c² − 2bc cos A', 'middle', 'b'));
  })();

  F['m-3d-pythag'] = (() => {
    const o = [60, 200], w = 220, d = [90, -60], h = 110;
    const P = (x, y, z) => [r1(o[0] + x * w + y * d[0]), r1(o[1] + y * d[1] - z * h)];
    const E = (a, b, c = 'k') => PL([P(...a), P(...b)], c);
    return S(250, 'Space diagonal of a cuboid',
      E([0, 0, 0], [1, 0, 0]) + E([1, 0, 0], [1, 1, 0]) + `<path class="k dash" d="M${P(0, 0, 0).join(' ')}L${P(0, 1, 0).join(' ')}L${P(1, 1, 0).join(' ')}M${P(0, 1, 0).join(' ')}L${P(0, 1, 1).join(' ')}"/>` +
      E([0, 0, 1], [1, 0, 1]) + E([0, 0, 0], [0, 0, 1]) + E([1, 0, 0], [1, 0, 1]) + E([1, 1, 0], [1, 1, 1]) + E([0, 0, 1], [0, 1, 1]) + E([1, 0, 1], [1, 1, 1]) + E([0, 1, 1], [1, 1, 1]) +
      E([0, 0, 0], [1, 1, 0], 'sg') + E([0, 0, 0], [1, 1, 1], 'sr') + RA(...P(1, 1, 0), ...P(0, 0, 0), ...P(1, 1, 1), 10) +
      T(170, 224, 'base diagonal (green)', 'middle', 'tg') + T(P(0.4, 0.4, 0.4)[0] - 10, P(0.4, 0.4, 0.4)[1] - 12, 'space diagonal', 'end', 'tr') +
      AM(P(0, 0, 0), P(1, 1, 0), P(1, 1, 1), 40, 'sp') + T(P(0, 0, 0)[0] + 56, P(0, 0, 0)[1] - 14, 'θ', 'start', 'tp') +
      T(410, 225, 'd² = a² + b² + c²', 'end', 'b'));
  })();

  /* circle theorem panels: 2 × 2, radius 52 */
  const CT = (label, panels) => S(370, label, panels.map((f, i) => { const cx = i % 2 ? 315 : 105, cy = i < 2 ? 70 : 255; return f(cx, cy, 52); }).join(''));
  F['m-circle-angles'] = CT('Circle theorems: angles', [
    (cx, cy, r) => { const a = CP(cx, cy, r, 215), b = CP(cx, cy, r, 325), c = CP(cx, cy, r, 95), o = [cx, cy];
      return CIR(cx, cy, r) + PL([a, o, b], 'sb') + PL([a, c, b], 'sr') + DOT(cx, cy) + AL(o, a, b, '2x', 16, 'tb') + AL(c, a, b, 'x', 20, 'tr') + T(cx, cy + r + 22, 'Angle at the centre is twice\nthe angle at the circumference', 'middle', 'sm'); },
    (cx, cy, r) => { const a = CP(cx, cy, r, 180), b = CP(cx, cy, r, 0), c = CP(cx, cy, r, 60);
      return CIR(cx, cy, r) + PL([a, b], 'k') + PL([a, c, b], 'sr') + DOT(cx, cy) + RA(...c, ...a, ...b, 9) + T(cx, cy + r + 22, 'Angle in a semicircle = 90°', 'middle', 'sm'); },
    (cx, cy, r) => { const a = CP(cx, cy, r, 205), b = CP(cx, cy, r, 335), c = CP(cx, cy, r, 60), d = CP(cx, cy, r, 125);
      return CIR(cx, cy, r) + PL([a, c, b], 'sr') + PL([a, d, b], 'sb') + AL(c, a, b, 'x', 18, 'tr') + AL(d, a, b, 'x', 18, 'tb') + T(cx, cy + r + 22, 'Angles in the same\nsegment are equal', 'middle', 'sm'); },
    (cx, cy, r) => { const p = [100, 200, 290, 20].map(t => CP(cx, cy, r, t));
      return CIR(cx, cy, r) + PL([...p, p[0]], 'sg') + AL(p[0], p[3], p[1], 'a', 16, 'tg') + AL(p[2], p[1], p[3], 'b', 16, 'tg') + T(cx, cy + r + 22, 'Cyclic quadrilateral:\nopposite angles a + b = 180°', 'middle', 'sm'); },
  ]);
  F['m-circle-tangents'] = CT('Circle theorems: tangents and chords', [
    (cx, cy, r) => { const t = CP(cx, cy, r, 270);
      return CIR(cx, cy, r) + PL([[cx, cy], t], 'sb') + `<path class="sr" d="M${cx - 75} ${t[1]}H${cx + 75}"/>` + RA(...t, cx, cy, cx + 50, t[1], 9) + DOT(cx, cy) + T(cx, cy + r + 22, 'Tangent ⟂ radius', 'middle', 'sm'); },
    (cx, cy, r) => { const p = [cx + 2 * r - 8, cy], t1 = CP(cx, cy, r, 62), t2 = CP(cx, cy, r, -62);
      return CIR(cx, cy, r) + PL([t1, p, t2], 'sr') + DOT(...p) + DOT(cx, cy) + PL([[cx, cy], t1], 'kt') + PL([[cx, cy], t2], 'kt') +
        T((t1[0] + p[0]) / 2 + 6, (t1[1] + p[1]) / 2 - 4, '|', 'middle', 'tr') + T((t2[0] + p[0]) / 2 + 6, (t2[1] + p[1]) / 2 + 12, '|', 'middle', 'tr') + T(cx + 10, cy + r + 22, 'Two tangents from a\npoint are equal', 'middle', 'sm'); },
    (cx, cy, r) => { const t = CP(cx, cy, r, 270), a = CP(cx, cy, r, 25), b = CP(cx, cy, r, 140), e = [cx + 80, t[1]];
      return CIR(cx, cy, r) + `<path class="k" d="M${cx - 80} ${t[1]}H${cx + 80}"/>` + PL([t, a, b, t], 'sb') +
        AM(t, e, a, 20, 'sr') + AL(t, e, a, 'x', 30, 'tr') + AM(b, t, a, 16, 'sr') + AL(b, t, a, 'x', 26, 'tr') + T(cx, cy + r + 22, 'Alternate segment theorem:\ntangent–chord angle = x', 'middle', 'sm'); },
    (cx, cy, r) => { const a = CP(cx, cy, r, 200), b = CP(cx, cy, r, 340), m = [cx, a[1]];
      return CIR(cx, cy, r) + PL([a, b], 'sg') + PL([[cx, cy], m], 'sb') + RA(...m, cx, cy, ...b, 8) + DOT(cx, cy) +
        T((a[0] + cx) / 2, a[1] + 16, '|', 'middle', 'tg') + T((b[0] + cx) / 2, a[1] + 16, '|', 'middle', 'tg') + T(cx, cy + r + 22, 'Perpendicular from the\ncentre bisects a chord', 'middle', 'sm'); },
  ]);

  F['m-congruence'] = TB(['Condition', 'Meaning'], [
    ['SSS', 'all three sides equal'], ['SAS', 'two sides and the angle between them'], ['ASA (or AAS)', 'two angles and a corresponding side'],
    ['RHS', 'right angle, hypotenuse and one other side'], ['Not enough', 'AAA (gives similar, not congruent); SSA'],
  ]);
  F['m-similar'] = TB(['If lengths are multiplied by', 'Areas are multiplied by', 'Volumes are multiplied by'], [
    ['k', 'k²', 'k³'], ['2', '4', '8'], ['3', '9', '27'], ['½', '¼', '⅛'],
  ]);
  F['m-transform'] = TB(['Transformation', 'To describe it fully, give…'], [
    ['Reflection', 'the mirror line (e.g. y = x, x = 2)'], ['Rotation', 'the angle, the direction (clockwise or anticlockwise) and the centre'],
    ['Translation', 'the column vector (right/left over up/down)'], ['Enlargement', 'the scale factor and the centre'],
  ]);

  F['m-enlargement'] = (() => {
    const c = [40, 200], tri = [[90, 170], [130, 170], [90, 140]], k = 2.5;
    const img = tri.map(p => [r1(c[0] + k * (p[0] - c[0])), r1(c[1] + k * (p[1] - c[1]))]);
    return S(240, 'Enlargement scale factor 2.5 from a centre',
      tri.map((p, i) => PL([c, img[i]], 'kt dash')).join('') + `<path class="fb" d="M${tri.map(p => p.join(' ')).join('L')}Z"/>` +
      `<path class="fg" d="M${img.map(p => p.join(' ')).join('L')}Z"/>` + DOT(...c, 'dr', 4) + T(c[0] - 6, c[1] + 18, 'centre', 'middle', 'tr') +
      T(112, 190, 'object', 'middle', 'sm') + T(240, 112, 'image', 'middle', 'sm') +
      T(410, 200, 'Each point is 2.5 times as far', 'end', 'sm') + T(410, 218, 'from the centre. Negative k: opposite side', 'end', 'sm'));
  })();

  F['m-vectors'] = (() => {
    const O = [50, 190], Ap = [170, 60], Bp = [330, 190], M = [(Ap[0] + Bp[0]) / 2, (Ap[1] + Bp[1]) / 2];
    return S(240, 'Vectors: going round a shape',
      A(...O, ...Ap, 'b') + A(...O, ...Bp, 'g') + A(...Ap, ...Bp, 'r') + DOT(...M, 'dp', 4) +
      T(O[0] - 8, O[1] + 16, 'O', 'end', 'b') + T(Ap[0], Ap[1] - 10, 'A', 'middle', 'b') + T(Bp[0] + 8, Bp[1] + 16, 'B', 'start', 'b') +
      T(98, 116, 'a', 'end', 'tb') + T(190, 208, 'b', 'middle', 'tg') + T(262, 114, 'AB = −a + b', 'start', 'tr') + T(M[0] + 10, M[1] + 22, 'M (midpoint)', 'start', 'tp') +
      T(210, 232, 'OM = a + ½(−a + b) = ½(a + b)', 'middle', 'sm'));
  })();
  /* ============ Maths: probability and statistics ============ */
  F['m-venn'] = S(230, 'Venn diagram regions',
    `<rect class="k" x="20" y="14" width="380" height="190" rx="6"/>` + T(32, 36, 'ξ', 'start', 'b') +
    `<path class="fy" d="M210 52A80 80 0 0 1 210 166A80 80 0 0 1 210 52Z"/>` +
    `<circle class="sb" cx="160" cy="109" r="80"/><circle class="sr" cx="260" cy="109" r="80"/>` +
    T(100, 40, 'A', 'middle', 'tb') + T(320, 40, 'B', 'middle', 'tr') +
    T(130, 114, 'A only', 'middle', 'sm') + T(210, 114, 'A ∩ B', 'middle', 'b') + T(290, 114, 'B only', 'middle', 'sm') +
    T(360, 192, '(A ∪ B)′', 'middle', 'sm') + T(210, 224, 'A ∪ B: everything inside either circle · A′: everything outside A', 'middle', 'sm'));

  F['m-tree'] = (() => {
    const r = [30, 110], br = (a, b, c = '') => PL([a, b], c ? 's' + c : 'k');
    const R1 = [150, 55], B1 = [150, 165];
    const ends = [[270, 25], [270, 85], [270, 135], [270, 195]];
    return S(225, 'Tree diagram without replacement',
      br(r, R1) + br(r, B1) + br(R1, ends[0]) + br(R1, ends[1]) + br(B1, ends[2]) + br(B1, ends[3]) +
      DOT(...R1, 'dr', 4) + DOT(...B1, 'db', 4) + T(150, 42, 'R', 'middle', 'tr') + T(150, 186, 'B', 'middle', 'tb') +
      T(78, 72, '3/5', 'middle', 'sm') + T(78, 156, '2/5', 'middle', 'sm') +
      T(210, 30, '2/4', 'middle', 'sm') + T(210, 86, '2/4', 'middle', 'sm') + T(210, 140, '3/4', 'middle', 'sm') + T(210, 196, '1/4', 'middle', 'sm') +
      ['R, R: 3/5 × 2/4 = 6/20', 'R, B: 3/5 × 2/4 = 6/20', 'B, R: 2/5 × 3/4 = 6/20', 'B, B: 2/5 × 1/4 = 2/20'].map((t, i) => T(278, ends[i][1] + 5, t, 'start', 'sm')).join('') +
      T(10, 218, '3 red, 2 blue · multiply along branches · add the outcomes you want', 'start', 'sm'));
  })();

  F['m-sample-space'] = TB(['+', '1', '2', '3', '4', '5', '6'], [1, 2, 3, 4, 5, 6].map(a => [String(a), ...[1, 2, 3, 4, 5, 6].map(b => String(a + b))]));

  F['m-scatter'] = (() => {
    let s = 7;
    const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    const pan = (px, f, t) => {
      let o = `<path class="k" d="M${px} 120H${px + 115}M${px} 120V10"/>`;
      for (let i = 0; i < 14; i++) { const x = 0.05 + 0.9 * i / 13, y = f(x, rnd()); o += DOT(r1(px + x * 110), r1(118 - y * 104), 'db', 3.2); }
      return o + T(px + 58, 142, t, 'middle', 'sm');
    };
    return S(155, 'Types of correlation',
      pan(15, (x, e) => 0.1 + 0.75 * x + 0.15 * e, 'Positive') + pan(155, (x, e) => 0.88 - 0.75 * x + 0.12 * e, 'Negative') + pan(295, (x, e) => 0.1 + 0.8 * e, 'No correlation'));
  })();

  F['m-box-plot'] = (() => {
    const X = v => 40 + v * 7, y = 74;
    const v = { min: 8, lq: 18, med: 25, uq: 34, max: 46 };
    let ax = `<path class="k" d="M${X(0)} 140H${X(50)}"/>`;
    for (let t = 0; t <= 50; t += 10) ax += `<path class="k" d="M${X(t)} 135V145"/>` + T(X(t), 162, t, 'middle', 'sm');
    return S(180, 'Box plot',
      ax + `<path class="k" d="M${X(v.min)} ${y}H${X(v.lq)}M${X(v.uq)} ${y}H${X(v.max)}M${X(v.min)} ${y - 12}V${y + 12}M${X(v.max)} ${y - 12}V${y + 12}"/>` +
      `<rect class="fb" x="${X(v.lq)}" y="${y - 26}" width="${X(v.uq) - X(v.lq)}" height="52"/>` + `<path class="sr" d="M${X(v.med)} ${y - 26}V${y + 26}"/>` +
      T(X(v.min), y - 20, 'min', 'middle', 'sm') + T(X(v.max), y - 20, 'max', 'middle', 'sm') + T(X(v.lq), y - 34, 'LQ', 'middle', 'sm') +
      T(X(v.med), y - 34, 'median', 'middle', 'tr') + T(X(v.uq), y - 34, 'UQ', 'middle', 'sm') +
      `<path class="kt" d="M${X(v.lq)} 118H${X(v.uq)}"/>` + T((X(v.lq) + X(v.uq)) / 2, 114, 'IQR = UQ − LQ = 16', 'middle', 'sm'));
  })();

  F['m-cum-freq'] = (() => {
    const X = x => 60 + x * 5.6, Y = c => 225 - c * 2.5;
    const pts = [[0, 0], [10, 4], [20, 14], [30, 40], [40, 66], [50, 76], [60, 80]];
    let o = AX(60, 225, 350, 215, '', '') + T(235, 262, 'Time (minutes)', 'middle', 'sm') + `<text class="sm" transform="rotate(-90 18 120)" x="18" y="120" text-anchor="middle">Cumulative frequency</text>`;
    for (let t = 10; t <= 60; t += 10) o += T(X(t), 240, t, 'middle', 'sm');
    [20, 40, 60, 80].forEach(c => { o += T(54, Y(c) + 4, c, 'end', 'sm'); });
    const read = [[20, 22.3, 'LQ'], [40, 30, 'median'], [60, 37.7, 'UQ']];
    read.forEach(([c, x, t]) => { o += `<path class="kt dash" d="M60 ${Y(c)}H${X(x)}V225"/>` + T(X(x) + 4, Y(c) - 8, t, 'end', 'tr'); });
    return S(272, 'Reading a cumulative frequency graph (80 people)',
      o + `<path class="sb" d="${SM(pts.map(([x, c]) => [X(x), Y(c)]))}"/>` + pts.map(([x, c]) => DOT(X(x), Y(c), 'db', 3.5)).join('') +
      T(400, 140, 'Plot at the upper', 'end', 'sm') + T(400, 156, 'end of each class', 'end', 'sm') +
      T(400, 186, 'Median at n ÷ 2 = 40', 'end', 'sm') + T(400, 202, 'LQ at 20, UQ at 60', 'end', 'sm'));
  })();

  F['m-histogram'] = (() => {
    const X = x => 60 + x * 6.6, Y = d => 220 - d * 40;
    const bars = [[0, 10, 1], [10, 15, 3], [15, 20, 4], [20, 30, 2], [30, 50, 0.5]];
    let o = AX(60, 220, 350, 200, '', '') + T(235, 256, 'Mass (kg)', 'middle', 'sm') + `<text class="sm" transform="rotate(-90 18 130)" x="18" y="130" text-anchor="middle">Frequency density</text>`;
    [0, 10, 15, 20, 30, 50].forEach(t => { o += T(X(t), 236, t, 'middle', 'sm'); });
    [1, 2, 3, 4].forEach(d => { o += T(54, Y(d) + 4, d, 'end', 'sm'); });
    bars.forEach(([a, b, d]) => { o += `<rect class="fb" x="${X(a)}" y="${Y(d)}" width="${r1(X(b) - X(a))}" height="${r1(220 - Y(d))}"/>`; });
    return S(266, 'Histogram with unequal class widths',
      o + T(X(17.5), Y(4) - 8, 'f = 4 × 5 = 20', 'middle', 'sm') + T(X(40), Y(0.5) - 34, 'Frequency = area', 'middle', 'b') +
      T(X(40), Y(0.5) - 16, 'fd = frequency ÷ width', 'middle', 'sm'));
  })();

  F['m-averages'] = TB(['Average', 'From a list', 'From a frequency table'], [
    ['Mean', 'total ÷ how many', 'Σfx ÷ Σf (use midpoints if grouped: an estimate)'],
    ['Median', 'middle value when in order: the (n + 1)/2 th', 'find the (n + 1)/2 th value with running totals'],
    ['Mode', 'most common value', 'value (or class) with the highest frequency'],
    ['Range', 'largest − smallest', 'largest possible − smallest possible'],
  ]);
  /* ============ Further Maths ============ */
  F['f-pascal'] = (() => {
    const rows = [[1]];
    for (let n = 1; n <= 6; n++) { const p = rows[n - 1]; rows.push([1, ...p.slice(1).map((v, i) => v + p[i]), 1]); }
    return S(250, 'Pascal’s triangle', rows.map((r, n) => T(30, 26 + n * 30, 'n = ' + n, 'start', 'sm') +
      r.map((v, i) => T(r1(235 + (i - n / 2) * 44), 26 + n * 30, v, 'middle', n === 4 ? 'b' : '')).join('')).join('') +
      T(220, 242, 'Each number is the sum of the two above it · row n gives (a + b)ⁿ', 'middle', 'sm'));
  })();

  F['f-circle-eq'] = (() => {
    const X = x => 70 + x * 26, Y = y => 230 - y * 26, c = [4, 4], r = 3.2, pt = [4 + 3.2 * 0.8, 4 + 3.2 * 0.6];
    return S(260, 'Equation of a circle with centre (a, b)',
      `<path class="kt" d="M${X(-0.5)} ${Y(0)}H${X(9)}M${X(0)} ${Y(-0.5)}V${Y(8.4)}"/>` + T(X(9) + 4, Y(0) + 5, 'x', 'start') + T(X(0), Y(8.4) - 6, 'y', 'middle') +
      CIR(X(c[0]), Y(c[1]), r1(r * 26), 'sb') + DOT(X(c[0]), Y(c[1])) + DOT(r1(X(pt[0])), r1(Y(pt[1])), 'dr', 4) +
      PL([[X(c[0]), Y(c[1])], [r1(X(pt[0])), r1(Y(pt[1]))]], 'sr') + `<path class="sg" d="M${X(c[0])} ${Y(c[1])}H${r1(X(pt[0]))}V${r1(Y(pt[1]))}"/>` +
      RA(r1(X(pt[0])), Y(c[1]), X(c[0]), Y(c[1]), r1(X(pt[0])), r1(Y(pt[1])), 8) +
      T(X(c[0]) - 6, Y(c[1]) + 18, '(a, b)', 'end', 'b') + T(r1(X(pt[0])) + 8, r1(Y(pt[1])) - 6, '(x, y)', 'start', 'b') +
      T((X(c[0]) + X(pt[0])) / 2, Y(c[1]) + 18, 'x − a', 'middle', 'tg') + T(X(pt[0]) + 8, (Y(c[1]) + Y(pt[1])) / 2 + 4, 'y − b', 'start', 'tg') +
      T((X(c[0]) + X(pt[0])) / 2 - 6, (Y(c[1]) + Y(pt[1])) / 2 - 6, 'r', 'end', 'tr') +
      T(410, 24, 'Pythagoras:', 'end', 'b') + T(410, 44, '(x − a)² + (y − b)² = r²', 'end', 'b'));
  })();

  F['f-tangent-normal'] = (() => {
    const X = x => 160 + x * 50, Y = y => 220 - y * 30, f = x => 0.5 * x * x, p = [2, 2];
    return S(250, 'Tangent and normal to a curve',
      `<path class="kt" d="M${X(-2.6)} ${Y(0)}H${X(4.8)}M${X(0)} ${Y(-0.3)}V${Y(7)}"/>` + `<path class="sb" d="${PLOT(f, -2.5, 3.7, X, Y)}"/>` +
      `<path class="sr" d="${PLOT(x => 2 + 2 * (x - 2), 0.6, 4.2, X, Y)}"/>` + `<path class="sg" d="${PLOT(x => 2 - 0.5 * (x - 2), -2.2, 4.6, X, Y)}"/>` +
      RA(X(2), Y(2), X(3), Y(4), X(4), Y(1), 9) + DOT(X(2), Y(2), 'dn', 4) + T(X(2) - 10, Y(2) - 8, '(2, 2)', 'end', 'b') +
      T(X(-2.4), Y(6.6), 'tangent: gradient m = dy/dx', 'start', 'tr') + T(X(-2.2), Y(4.1) - 8, 'normal: gradient −1/m', 'start', 'tg') +
      T(X(-2.4), Y(2.6) + 30, 'y = ½x²', 'start', 'tb'));
  })();

  F['f-stationary'] = (() => {
    const X = x => 210 + x * 70, Y = y => 125 - y * 22, f = x => x * x * x - 3 * x;
    return S(305, 'Stationary points of a cubic',
      `<path class="kt" d="M${X(-2.6)} ${Y(0)}H${X(2.7)}M${X(0)} ${Y(4)}V${Y(-4.6)}"/>` + `<path class="sb" d="${PLOT(f, -2.15, 2.15, X, Y)}"/>` +
      DOT(X(-1), Y(2), 'dr', 5) + DOT(X(1), Y(-2), 'dg', 5) +
      `<path class="sr" d="M${X(-1.5)} ${Y(2)}H${X(-0.5)}"/><path class="sg" d="M${X(0.5)} ${Y(-2)}H${X(1.5)}"/>` +
      T(X(-1), Y(2) - 16, 'maximum (−1, 2)', 'middle', 'tr') + T(X(-1), Y(2) - 34, '+  0  −', 'middle', 'sm') +
      T(X(1), Y(-2) + 26, 'minimum (1, −2)', 'middle', 'tg') + T(X(1), Y(-2) + 44, '−  0  +', 'middle', 'sm') +
      T(210, 258, 'y = x³ − 3x', 'middle', 'tb') + T(210, 278, 'dy/dx = 3x² − 3 = 0 → x = ±1', 'middle', 'sm') +
      T(210, 296, 'd²y/dx² = 6x: negative → max, positive → min', 'middle', 'sm'));
  })();

  F['f-unit-square'] = (() => {
    const X = x => 70 + x * 80, Y = y => 210 - y * 80;
    const sq = [[0, 0], [1, 0], [1, 1], [0, 1]], im = [[0, 0], [2, 0], [3, 1], [1, 1]];
    const poly = (p, c) => `<path class="${c}" d="M${p.map(([x, y]) => X(x) + ' ' + Y(y)).join('L')}Z"/>`;
    return S(250, 'The unit square under the matrix (2 1 / 0 1)',
      `<path class="kt" d="M${X(-0.3)} ${Y(0)}H${X(4.2)}M${X(0)} ${Y(-0.3)}V${Y(2.2)}"/>` +
      poly(im, 'fg') + poly(sq, 'fb') + T(X(0.5), Y(0.5) + 5, 'object', 'middle', 'sm') + T(X(2.1), Y(0.5) + 5, 'image', 'middle', 'sm') +
      T(X(1), Y(0) + 20, '(1, 0)', 'middle', 'sm') + T(X(2), Y(0) + 20, '→ (2, 0)', 'start', 'tg') +
      T(X(0) - 20, Y(1) - 26, '(0, 1) → (1, 1)', 'start', 'tg') + T(X(3) + 6, Y(1) - 8, '(1, 1) → (3, 1)', 'start', 'sm') +
      T(410, Y(2) + 2, 'columns = images of (1, 0) and (0, 1)', 'end', 'b'));
  })();

  F['f-matrices'] = TB(['Transformation', 'Matrix (rows)'], [
    ['Reflect in the x-axis', '(1 0 / 0 −1)'], ['Reflect in the y-axis', '(−1 0 / 0 1)'], ['Reflect in y = x', '(0 1 / 1 0)'], ['Reflect in y = −x', '(0 −1 / −1 0)'],
    ['Rotate 90° anticlockwise about O', '(0 −1 / 1 0)'], ['Rotate 90° clockwise about O', '(0 1 / −1 0)'], ['Rotate 180° about O', '(−1 0 / 0 −1)'],
    ['Enlarge by scale factor k, centre O', '(k 0 / 0 k)'], ['Identity (no change)', '(1 0 / 0 1)'],
  ]);

  F['f-trig-solve'] = (() => {
    const X = x => 50 + x / 360 * 340, Y = y => 100 - y * 60, d = Math.PI / 180;
    let o = `<path class="kt" d="M50 ${Y(0)}H${X(375)}M50 ${Y(1.25)}V${Y(-1.25)}"/>`;
    [90, 180, 270, 360].forEach(a => { o += T(X(a), Y(0) + 18, a + '°', 'middle', 'sm'); });
    return S(200, 'Solving sin x = 0.5 for 0° ≤ x ≤ 360°',
      o + `<path class="sb" d="${PLOT(x => Math.sin(x * d), 0, 360, X, Y, 180)}"/>` + `<path class="sr dash" d="M50 ${Y(0.5)}H${X(360)}"/>` +
      `<path class="kt dash" d="M${X(30)} ${Y(0.5)}V${Y(0)}M${X(150)} ${Y(0.5)}V${Y(0)}"/>` + DOT(X(30), Y(0.5), 'dr', 4) + DOT(X(150), Y(0.5), 'dr', 4) +
      T(X(30), Y(0.5) - 10, '30°', 'middle', 'tr') + T(X(150), Y(0.5) - 10, '150°', 'middle', 'tr') + T(X(360) + 6, Y(0.5) + 4, 'y = 0.5', 'start', 'sm') +
      T(210, 186, 'sin: 180° − x · cos: 360° − x · tan: x + 180°', 'middle', 'b'));
  })();

  F['f-ambiguous'] = (() => {
    const Ap = [40, 190], ang = 35 * Math.PI / 180, b = 230, Cp = [r1(40 + b * Math.cos(ang)), r1(190 - b * Math.sin(ang))], a = 150;
    const h = 190 - Cp[1], dx = Math.sqrt(a * a - h * h), B1 = [r1(Cp[0] - dx), 190], B2 = [r1(Cp[0] + dx), 190];
    return S(240, 'Ambiguous case: two possible triangles',
      `<path class="k" d="M30 190H410"/>` + PL([Ap, Cp]) + PL([Cp, B1], 'sb') + PL([Cp, B2], 'sr') +
      ARC(Cp[0], Cp[1], a, 235, 305, 'kt dash') + AM(Ap, [400, 190], Cp, 30, 'k') + T(80, 182, 'A', 'middle', 'sm') +
      T(Ap[0] - 4, 208, 'A', 'middle', 'b') + T(Cp[0], Cp[1] - 10, 'C', 'middle', 'b') + T(B1[0], 208, 'B₁', 'middle', 'tb') + T(B2[0], 208, 'B₂', 'middle', 'tr') +
      T(Cp[0] - 50, Cp[1] + 70, 'a', 'end', 'tb') + T(Cp[0] + 50, Cp[1] + 70, 'a', 'start', 'tr') + T(110, 120, 'b', 'end', 'sm') +
      T(210, 232, 'B₁ (obtuse) = 180° − B₂ (acute): check both give A + B < 180°', 'middle', 'sm'));
  })();

  F['f-piecewise'] = (() => {
    const X = x => 50 + x * 48, Y = y => 210 - y * 36;
    let o = `<path class="kt" d="M${X(0)} ${Y(0)}H${X(7.6)}M${X(0)} ${Y(0)}V${Y(5)}"/>`;
    for (let t = 1; t <= 7; t++) o += T(X(t), Y(0) + 18, t, 'middle', 'sm');
    [2, 4].forEach(v => { o += T(X(0) - 6, Y(v) + 4, v, 'end', 'sm'); });
    return S(240, 'A piecewise function',
      o + `<path class="fb" d="M${X(0)} ${Y(0)}L${X(2)} ${Y(4)}H${X(5)}L${X(7)} ${Y(0)}Z"/>` +
      `<path class="sb" d="M${X(0)} ${Y(0)}L${X(2)} ${Y(4)}"/><path class="sr" d="M${X(2)} ${Y(4)}H${X(5)}"/><path class="sg" d="M${X(5)} ${Y(4)}L${X(7)} ${Y(0)}"/>` +
      T(X(0.9), Y(3), 'y = 2x', 'end', 'tb') + T(X(3.5), Y(4) - 10, 'y = 4', 'middle', 'tr') + T(X(6.2), Y(3.2), 'y = 14 − 2x', 'start', 'tg') +
      T(X(3.5), Y(1.6), 'area = ½(3 + 7) × 4 = 20', 'middle', 'b'));
  })();

  F['f-poly-sketch'] = (() => {
    const X = x => 170 + x * 60, Y = y => 160 - y * 18, f = x => (x + 1) * (x - 2) * (x - 2);
    return S(272, 'Sketching y = (x + 1)(x − 2)²',
      `<path class="kt" d="M${X(-2.4)} ${Y(0)}H${X(3.9)}M${X(0)} ${Y(-4.8)}V${Y(8)}"/>` + `<path class="sb" d="${PLOT(f, -1.33, 3.3, X, Y)}"/>` +
      DOT(X(-1), Y(0), 'dr', 5) + DOT(X(2), Y(0), 'dg', 5) + DOT(X(0), Y(4), 'dp', 5) +
      L(X(-1), Y(0), X(-2.4), Y(4), 'crosses at x = −1', 'start', 'sm') + L(X(2), Y(0), X(3.4), Y(-3), 'touches at x = 2\n(squared factor)', 'end', 'sm') +
      L(X(0), Y(4), X(0.6), Y(7.2), 'y-intercept (0, 4)', 'start', 'sm') + T(210, 262, 'Positive x³: bottom left to top right', 'middle', 'sm'));
  })();

  F['f-ratio-line'] = (() => {
    const X = x => 50 + x * 34, Y = y => 210 - y * 22, P = [4, 4];
    return S(240, 'Point P dividing AB in the ratio 1 : 2',
      PL([[X(1), Y(2)], [X(10), Y(8)]], 'sb') + DOT(X(1), Y(2)) + DOT(X(10), Y(8)) + DOT(X(4), Y(4), 'dr', 5) +
      `<path class="kt dash" d="M${X(1)} ${Y(2)}H${X(10)}V${Y(8)}"/>` +
      T(X(1) - 6, Y(2) + 18, 'A(1, 2)', 'middle', 'b') + T(X(10), Y(8) - 10, 'B(10, 8)', 'middle', 'b') + T(X(4) - 8, Y(4) - 10, 'P(4, 4)', 'end', 'tr') +
      T((X(1) + X(10)) / 2, Y(2) + 18, 'across 9', 'middle', 'sm') + T(X(10) + 8, Y(5) + 4, 'up 6', 'start', 'sm') +
      T(210, 232, 'P = A + ⅓ of the change: (1 + ⅓ × 9, 2 + ⅓ × 6) = (4, 4)', 'middle', 'sm'));
  })();
})();
