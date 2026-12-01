/* The Orchard: deeper Maths notes (AQA GCSE Mathematics 8300, Higher tier).
   Merged into the method notes (MXN) in app.js by applyExtraNotes() — `maths: true`.
   Each subtopic gets fully written-out worked examples (alongside the live model answers),
   the facts and definitions mark schemes look for, and common mistakes from AQA examiner reports. */
(function () {
  const add = (topic, notes) => (window.ORCHARD_NOTES = window.ORCHARD_NOTES || []).push({ topic, notes, maths: true });
  const sec = (h, pts) => [h, pts];

  /* ============ Number ============ */
  add('mnum', {
    'Order of operations': { more: [sec('Worked example', ['20 − 3 × (4 − 1)² = 20 − 3 × 3² = 20 − 3 × 9 = 20 − 27 = −7.', '(8 + 4) ÷ 2² = 12 ÷ 4 = 3.']), sec('Common mistakes', ['Working left to right: 2 + 3 × 4 is 14, not 20.', 'On a calculator, use brackets for fractions: (5 + 7) ÷ (2 × 3).'])] },
    'Negative numbers': { more: [sec('Worked example', ['−6 − (−9) = −6 + 9 = 3.', '(−3)² = 9 but −3² = −9 (the power applies before the minus).', '−24 ÷ −4 × −2 = 6 × −2 = −12.']), sec('Common mistakes', ['Typing −3² on a calculator gives −9: use brackets (−3)².'])] },
    'Fractions': { more: [sec('Worked example', ['2⅓ + 1¾ = 7/3 + 7/4 = 28/12 + 21/12 = 49/12 = 4 1/12.', '2⅖ ÷ 1⅕ = 12/5 ÷ 6/5 = 12/5 × 5/6 = 60/30 = 2.', 'Fraction of an amount: 3/8 of 64 = 64 ÷ 8 × 3 = 24.']), sec('Common mistakes', ['Adding the denominators: 1/3 + 1/4 is not 2/7.', 'Forgetting to convert mixed numbers before multiplying or dividing.'])] },
    'Decimals': { more: [sec('Worked example', ['0.3 × 0.07: 3 × 7 = 21, with 3 decimal places → 0.021.', '4.56 ÷ 0.3 = 45.6 ÷ 3 = 15.2.', 'Given 23 × 47 = 1081, find 2.3 × 0.47: 1 + 2 = 3 decimal places → 1.081.'])] },
    'Factors, multiples and primes': { more: [sec('Worked example', ['360 as a product of primes: 360 = 2 × 180 = 2 × 2 × 90 = 2 × 2 × 2 × 45 = 2³ × 3² × 5.', 'Smallest number to multiply 360 by to make a square: powers must be even, so multiply by 2 × 5 = 10 (3600 = 60²).']), sec('Facts', ['1 is not prime; 2 is the only even prime.', 'Square numbers have all-even powers in prime factor form; cube numbers have powers that are multiples of 3.'])] },
    'HCF and LCM': { more: [sec('Worked example', ['84 = 2² × 3 × 7 and 90 = 2 × 3² × 5.', 'HCF = 2 × 3 = 6 (shared primes, lowest powers).', 'LCM = 2² × 3² × 5 × 7 = 1260 (all primes, highest powers).', 'Context: buses every 12 and 18 minutes leave together; LCM = 36, so they next leave together after 36 minutes.']), sec('Common mistakes', ['Mixing up HCF and LCM in word problems: “next time together” is LCM; “largest equal groups” is HCF.'])] },
  });
  add('mpow', {
    'Index laws': { more: [sec('Worked example', ['(3x²y)³ = 27x⁶y³.', '12a⁵b² ÷ 4a²b = 3a³b.', '2³ × 4² = 2³ × (2²)² = 2³ × 2⁴ = 2⁷.']), sec('Facts', ['a⁰ = 1 for any non-zero a; a¹ = a.'])] },
    'Negative and fractional indices': { more: [sec('Worked example', ['27^(−2/3) = 1 ÷ 27^(2/3) = 1 ÷ (∛27)² = 1 ÷ 9 = 1/9.', '(16/81)^(3/4) = (2/3)³ = 8/27.', 'Solve 2ˣ = 1/32: 1/32 = 2⁻⁵, so x = −5.']), sec('Common mistakes', ['Thinking a negative power makes the answer negative: 2⁻³ = 1/8, which is positive.'])] },
    'Simplifying surds': { more: [sec('Worked example', ['√75 + √12 = 5√3 + 2√3 = 7√3.', '(3 + √2)(3 − √2) = 9 − 2 = 7.', '(2 + √5)² = 4 + 4√5 + 5 = 9 + 4√5.']), sec('Common mistakes', ['√a + √b is not √(a + b).', 'Forgetting the middle term when squaring a bracket with a surd.'])] },
    'Rationalising the denominator': { more: [sec('Worked example', ['6/√3 = 6√3/3 = 2√3.', '4/(3 − √5) = 4(3 + √5)/(9 − 5) = 4(3 + √5)/4 = 3 + √5.'])] },
    'Standard form': { more: [sec('Worked example', ['(4 × 10⁵) × (6 × 10⁻²) = 24 × 10³ = 2.4 × 10⁴.', '(9 × 10⁸) ÷ (3 × 10⁻²) = 3 × 10¹⁰.', 'Adding: 3.2 × 10⁴ + 5 × 10³ = 32 000 + 5000 = 37 000 = 3.7 × 10⁴.']), sec('Common mistakes', ['Leaving 24 × 10³ as the final answer: the first number must be between 1 and 10.'])] },
  });
  add('macc', {
    'Rounding and significant figures': { more: [sec('Worked example', ['0.004 562 to 2 s.f. = 0.0046 (leading zeros are not significant).', '38 450 to 3 s.f. = 38 500.']), sec('Common mistakes', ['Dropping the place-value zeros: 38 450 to 1 s.f. is 40 000, not 4.'])] },
    'Estimation': { more: [sec('Worked example', ['Estimate (4.87 × 61.2) ÷ 0.192: round to 1 s.f.: (5 × 60) ÷ 0.2 = 300 ÷ 0.2 = 1500.', 'Say whether it is an overestimate: if numbers on top were rounded up and the bottom down, the estimate is too big.'])] },
    'Error intervals': { more: [sec('Worked example', ['A length is 7.4 cm to 1 d.p.: 7.35 ≤ L < 7.45.', 'Truncated to 1 d.p. as 7.4: 7.4 ≤ L < 7.5.', 'A mass is 300 g to the nearest 10 g: 295 ≤ m < 305.']), sec('Common mistakes', ['Using ≤ at both ends: the upper bound uses <.'])] },
    'Calculating with bounds': { more: [sec('Worked example', ['Speed = distance ÷ time. d = 100 m (nearest m), t = 12.5 s (1 d.p.).', 'Upper bound of speed = upper distance ÷ lower time = 100.5 ÷ 12.45 = 8.07 m/s.', 'Lower bound = 99.5 ÷ 12.55 = 7.93 m/s.', 'To a suitable degree of accuracy: both round to 8 m/s (1 s.f.), so the speed is 8 m/s.']), sec('Facts', ['To maximise a ÷ b, use the upper bound of a and the lower bound of b. For a − b, maximise a and minimise b.'])] },
  });
  add('mfdp', {
    'Fractions, decimals and percentages': { more: [sec('Worked example', ['Order 0.6, 5/8, 62%: 0.6, 0.625, 0.62 → 0.6, 62%, 5/8.', '3/40 as a decimal: 3 ÷ 40 = 0.075 = 7.5%.']), sec('Facts', ['A fraction in simplest form gives a terminating decimal only if its denominator’s prime factors are 2 and/or 5.'])] },
    'Recurring decimals': { more: [sec('Worked example', ['Write 0.4̇5̇ (0.454545…) as a fraction: x = 0.4545…; 100x = 45.4545…; 99x = 45; x = 45/99 = 5/11.', '0.36̇ (0.3666…): 10x = 3.666…, 100x = 36.666…; 90x = 33; x = 33/90 = 11/30.']), sec('Common mistakes', ['Multiplying by the wrong power of 10: use 10ⁿ where n is the length of the repeating block.'])] },
    'Product rule for counting': { more: [sec('Worked example', ['A code has 2 letters then 3 digits: 26 × 26 × 10 × 10 × 10 = 676 000.', 'Arrangements of 5 different books on a shelf: 5 × 4 × 3 × 2 × 1 = 120.', 'If digits can’t repeat: 10 × 9 × 8 = 720 three-digit codes.'])] },
  });

  /* ============ Algebra ============ */
  add('malg', {
    'Simplifying expressions': { more: [sec('Worked example', ['5a + 3b − 2a + b = 3a + 4b.', '4x²y × 3xy³ = 12x³y⁴.']), sec('Key terms', ['An <b>expression</b> has no equals sign; an <b>equation</b> can be solved; a <b>formula</b> links variables; an <b>identity</b> (≡) is true for all values.'])] },
    'Substitution': { more: [sec('Worked example', ['v = u + at with u = 4, a = −2, t = 3: v = 4 + (−2)(3) = −2.', 'E = ½mv² with m = 6, v = 3: E = 0.5 × 6 × 9 = 27.']), sec('Common mistakes', ['Squaring a negative without brackets: if x = −3, x² = 9.'])] },
    'Expanding brackets': { more: [sec('Worked example', ['(2x − 3)(x + 5) = 2x² + 10x − 3x − 15 = 2x² + 7x − 15.', '(x + 2)(x − 1)(x + 3): (x² + x − 2)(x + 3) = x³ + 4x² + x − 6.']), sec('Common mistakes', ['(x + 3)² is not x² + 9: it is x² + 6x + 9.'])] },
    'Factorising': { more: [sec('Worked example', ['12x²y − 18xy² = 6xy(2x − 3y).', 'Check by expanding back.'])] },
    'Factorising quadratics': { more: [sec('Worked example', ['x² − 2x − 15: two numbers that multiply to −15 and add to −2: −5 and 3. (x − 5)(x + 3).', '6x² + 7x − 3: ac = −18; numbers 9 and −2: 6x² + 9x − 2x − 3 = 3x(2x + 3) − 1(2x + 3) = (3x − 1)(2x + 3).'])] },
    'Difference of two squares': { more: [sec('Worked example', ['x² − 49 = (x + 7)(x − 7).', '9a² − 16b² = (3a + 4b)(3a − 4b).', '99² − 1 = (99 + 1)(99 − 1) = 100 × 98 = 9800.'])] },
    'Rearranging formulae': { more: [sec('Worked example', ['Make x the subject of y = (3x + 2)/(x − 1): y(x − 1) = 3x + 2; xy − y = 3x + 2; xy − 3x = y + 2; x(y − 3) = y + 2; x = (y + 2)/(y − 3).', 'Make r the subject of V = (4/3)πr³: r = ∛(3V/(4π)).']), sec('Common mistakes', ['When the subject appears twice, collect the terms on one side and factorise.'])] },
    'Simplifying algebraic fractions': { more: [sec('Worked example', ['(x² − 9)/(x² + 5x + 6) = (x + 3)(x − 3)/((x + 2)(x + 3)) = (x − 3)/(x + 2).']), sec('Common mistakes', ['Cancelling terms instead of factors: (x + 3)/3 is not x + 1.'])] },
    'Adding and subtracting algebraic fractions': { more: [sec('Worked example', ['2/(x + 1) + 3/(x − 2) = [2(x − 2) + 3(x + 1)]/((x + 1)(x − 2)) = (5x − 1)/((x + 1)(x − 2)).', 'Solve 3/(x + 1) + 2/x = 1: multiply by x(x + 1): 3x + 2(x + 1) = x(x + 1) → x² − 4x − 2 = 0, then use the formula.'])] },
    'Identities and algebraic proof': { more: [sec('Worked example', ['Prove the sum of three consecutive integers is a multiple of 3: n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1).', 'Prove (2n + 1)² − (2n − 1)² is a multiple of 8: = (4n² + 4n + 1) − (4n² − 4n + 1) = 8n.']), sec('Facts', ['Even number: 2n. Odd number: 2n + 1. Consecutive: n, n + 1. Consecutive odds: 2n + 1, 2n + 3.', 'Show a result for all n: an example isn’t a proof; a counter-example disproves a statement.'])] },
  });
  add('meq', {
    'Linear equations': { more: [sec('Worked example', ['5(x − 2) = 3x + 6 → 5x − 10 = 3x + 6 → 2x = 16 → x = 8.', 'Forming equations: angles x, 2x + 10 and 3x − 40 in a triangle: 6x − 30 = 180, x = 35.'])] },
    'Equations with fractions': { more: [sec('Worked example', ['(x + 3)/4 − (x − 1)/3 = 1: multiply by 12: 3(x + 3) − 4(x − 1) = 12 → 3x + 9 − 4x + 4 = 12 → −x = −1 → x = 1.']), sec('Common mistakes', ['Not multiplying every term (including the right-hand side) by the common denominator.'])] },
    'Solving quadratics by factorising': { more: [sec('Worked example', ['2x² − 5x − 3 = 0 → (2x + 1)(x − 3) = 0 → x = −½ or x = 3.', 'Rearrange to = 0 first: x² = 6x − 8 → x² − 6x + 8 = 0 → x = 2 or 4.'])] },
    'The quadratic formula': { more: [sec('Worked example', ['3x² + 4x − 2 = 0: a = 3, b = 4, c = −2. x = (−4 ± √(16 + 24)) ÷ 6 = (−4 ± √40) ÷ 6 → x = 0.387 or x = −1.72 (3 s.f.).']), sec('Facts', ['b² − 4ac > 0: two roots; = 0: one repeated root; < 0: no real roots.']), sec('Common mistakes', ['Getting −b² wrong on a calculator; write b² − 4ac separately first.'])] },
    'Completing the square': { more: [sec('Worked example', ['x² + 6x − 4 = (x + 3)² − 9 − 4 = (x + 3)² − 13. Turning point (−3, −13).', 'Solve: (x + 3)² = 13 → x = −3 ± √13.', '2x² − 8x + 1 = 2(x² − 4x) + 1 = 2[(x − 2)² − 4] + 1 = 2(x − 2)² − 7.'])] },
    'Linear simultaneous equations': { more: [sec('Worked example', ['3x + 2y = 16 and 5x − 2y = 8: add → 8x = 24 → x = 3; then 9 + 2y = 16 → y = 3.5.', 'Context: 2 adult and 3 child tickets cost £27; 1 adult and 2 child cost £16. Let a and c: 2a + 3c = 27; 2a + 4c = 32 → c = 5, a = 6.'])] },
    'Linear and quadratic simultaneous equations': { more: [sec('Worked example', ['y = x + 1 and x² + y² = 13: x² + (x + 1)² = 13 → 2x² + 2x − 12 = 0 → x² + x − 6 = 0 → x = 2 or −3; y = 3 or −2. Points (2, 3) and (−3, −2).']), sec('Common mistakes', ['Giving only x values: always find the matching y values.'])] },
    'Linear inequalities': { more: [sec('Worked example', ['−3 < 2x + 1 ≤ 9 → −4 < 2x ≤ 8 → −2 < x ≤ 4. Integers: −1, 0, 1, 2, 3, 4.']), sec('Common mistakes', ['Multiplying or dividing by a negative without reversing the inequality sign.'])] },
    'Quadratic inequalities': { more: [sec('Worked example', ['x² − x − 12 > 0 → (x − 4)(x + 3) > 0. Roots −3 and 4; the curve is above the axis outside the roots: x < −3 or x > 4.', 'x² ≤ 25 → −5 ≤ x ≤ 5.']), sec('Common mistakes', ['Writing x > ±5 for x² > 25: it is x < −5 or x > 5.'])] },
    'Inequalities and regions': { more: [sec('Worked example', ['Shade y ≥ 1, x + y < 6 and y ≤ 2x: draw y = 1 (solid), x + y = 6 (dashed) and y = 2x (solid), then find the region satisfying all three.']), sec('Facts', ['Solid line: ≤ or ≥ (included). Dashed line: < or > (not included).'])] },
    'Iteration': { more: [sec('Worked example', ['Show x³ + 4x − 1 = 0 has a root between 0 and 1: f(0) = −1, f(1) = 4; a sign change means a root.', 'Use xₙ₊₁ = (1 − xₙ³)/4 with x₀ = 0.2: x₁ = 0.248, x₂ = 0.2462, x₃ = 0.2463.']), sec('Common mistakes', ['Rounding each step: keep full values on the calculator (use ANS).'])] },
  });
  add('mseq', {
    'Linear sequences': { more: [sec('Worked example', ['5, 9, 13, 17: difference 4, so 4n; 4n + 1. Is 101 in the sequence? 4n + 1 = 101 → n = 25, yes.'])] },
    'Quadratic sequences': { more: [sec('Worked example', ['4, 9, 18, 31, 48: first differences 5, 9, 13, 17; second difference 4, so 2n².', 'Subtract 2n² (2, 8, 18, 32, 50): leaves 2, 1, 0, −1, −2 = −n + 3.', 'nth term = 2n² − n + 3.']), sec('Common mistakes', ['Using the second difference as the coefficient of n²: halve it.'])] },
    'Geometric and other sequences': { more: [sec('Worked example', ['Geometric: 3, 6, 12, 24: multiply by 2; nth term 3 × 2ⁿ⁻¹.', 'Fibonacci-type: a, b, a + b, a + 2b…: given terms 3 and 18 are the 2nd and 5th, form equations.', 'Surd sequence: √2, 2, 2√2, 4: ratio √2.'])] },
    'Function notation': { more: [sec('Worked example', ['f(x) = 3x − 5: f(4) = 7; solve f(x) = 10 → x = 5.'])] },
    'Composite and inverse functions': { more: [sec('Worked example', ['f(x) = 2x + 1, g(x) = x²: fg(x) = f(x²) = 2x² + 1; gf(x) = (2x + 1)².', 'Inverse of f(x) = (x + 4)/3: y = (x + 4)/3 → x = 3y − 4 → f⁻¹(x) = 3x − 4.']), sec('Common mistakes', ['fg(x) means do g first, then f.'])] },
  });
  add('mgr', {
    'Gradient and y = mx + c': { more: [sec('Worked example', ['Gradient between (2, 5) and (6, 13) = (13 − 5) ÷ (6 − 2) = 2.', 'In 2y = 6x − 4, rearrange: y = 3x − 2; gradient 3, y-intercept −2.'])] },
    'Equation of a line': { more: [sec('Worked example', ['Line through (3, 7) with gradient −2: 7 = −6 + c → c = 13 → y = −2x + 13.'])] },
    'Parallel and perpendicular lines': { more: [sec('Worked example', ['Perpendicular to y = 4x − 1 through (8, 3): gradient −¼; 3 = −2 + c → c = 5 → y = −¼x + 5.']), sec('Facts', ['Parallel lines have equal gradients; perpendicular gradients multiply to −1.'])] },
    'Quadratic graphs and turning points': { more: [sec('Worked example', ['y = x² − 4x − 5: roots from (x − 5)(x + 1) = 0 → x = 5, −1; y-intercept −5; turning point from (x − 2)² − 9 → (2, −9).'])] },
    'Cubic, reciprocal and exponential graphs': { more: [sec('Facts', ['Cubic y = x³: S-shape through the origin. Reciprocal y = 1/x: two curves with asymptotes on both axes. Exponential y = kˣ (k > 1): passes through (0, 1), grows rapidly, never touches the x-axis.'])] },
    'Trigonometric graphs': { more: [sec('Facts', ['y = sin x: starts at 0, max 1 at 90°, period 360°. y = cos x: starts at 1, min −1 at 180°. y = tan x: asymptotes at 90° and 270°, period 180°.', 'Use symmetry to find other solutions: if sin x = 0.5, x = 30° or 150°.'])] },
    'Equation of a circle and tangents': { more: [sec('Worked example', ['Tangent to x² + y² = 25 at (3, 4): radius gradient 4/3, so tangent gradient −3/4; 4 = −9/4 + c → c = 25/4 → y = −¾x + 25/4.'])] },
    'Graph transformations': { more: [sec('Facts', ['y = f(x) + a: up a. y = f(x + a): left a. y = −f(x): reflect in the x-axis. y = f(−x): reflect in the y-axis.']), sec('Common mistakes', ['f(x + 3) moves the graph left, not right.'])] },
    'Distance-time and velocity-time graphs': { more: [sec('Worked example', ['Velocity–time: from 0 to 12 m/s in 4 s then constant for 6 s: acceleration = 3 m/s²; distance = ½ × 4 × 12 + 6 × 12 = 24 + 72 = 96 m.'])] },
    'Gradients and areas under curves': { more: [sec('Worked example', ['Estimate the area under a curve with the trapezium rule: split into strips, area of each = ½(a + b)h, then add. State whether it is an over- or underestimate (curve concave up → overestimate).', 'Instantaneous rate of change: draw a tangent and find its gradient; give units (m/s², for example).'])] },
  });
  /* ============ Ratio, proportion and rates of change ============ */
  add('mrat', {
    'Simplifying ratios': { more: [sec('Worked example', ['45 : 60 : 75 = 3 : 4 : 5 (divide by 15).', '2.5 m : 75 cm = 250 : 75 = 10 : 3 (same units first).', 'Write 4 : 5 in the form 1 : n → 1 : 1.25.'])] },
    'Sharing in a ratio': { more: [sec('Worked example', ['Share £360 in the ratio 2 : 3 : 7: 12 parts, 1 part = £30 → £60, £90, £210.', 'The difference between two shares in 3 : 8 is £45: 5 parts = £45, 1 part = £9, total = 11 × 9 = £99.'])] },
    'Ratio problems': { more: [sec('Worked example', ['Red : blue = 3 : 5 and blue : green = 2 : 7. Make blue the same (10): red : blue : green = 6 : 10 : 35.', 'Ratio and fractions: if boys : girls = 4 : 5, the fraction of girls is 5/9.']), sec('Common mistakes', ['Giving a ratio part as a fraction of the other part rather than of the total.'])] },
    'Scale drawings and maps': { more: [sec('Worked example', ['Scale 1 : 25 000: 6 cm on the map = 150 000 cm = 1.5 km.', 'Area scale: 1 cm² on a 1 : 100 plan represents 100² = 10 000 cm² = 1 m².'])] },
  });
  add('mprop', {
    'Direct proportion': { more: [sec('Worked example', ['y ∝ x², y = 48 when x = 4: y = kx², 48 = 16k, k = 3, so y = 3x². When x = 5, y = 75.']), sec('Facts', ['Direct proportion graph: a straight line through the origin (y = kx).'])] },
    'Inverse proportion': { more: [sec('Worked example', ['y ∝ 1/√x, y = 6 when x = 9: y = k/√x → 6 = k/3 → k = 18. When x = 36, y = 18/6 = 3.', '4 workers take 9 days; 6 workers take 4 × 9 ÷ 6 = 6 days (same total work).'])] },
    'Best buys and unit conversions': { more: [sec('Worked example', ['500 g for £1.80 or 750 g for £2.55: 0.36p/g v 0.34p/g → 750 g is better value.', 'Convert 72 km/h to m/s: 72 000 m ÷ 3600 s = 20 m/s.', 'Area: 1 m² = 10 000 cm². Volume: 1 m³ = 1 000 000 cm³; 1 litre = 1000 cm³.']), sec('Common mistakes', ['Converting cm² to m² by dividing by 100 instead of 10 000.'])] },
  });
  add('mpct', {
    'Percentage of an amount': { more: [sec('Worked example', ['17.5% of £240 = 0.175 × 240 = £42.', 'Express 36 as a percentage of 150: 36 ÷ 150 × 100 = 24%.'])] },
    'Percentage change': { more: [sec('Worked example', ['Increase £80 by 15%: × 1.15 = £92.', 'A price falls from £250 to £215: change = 35; 35 ÷ 250 × 100 = 14% decrease.', 'Profit as a percentage of cost: (selling price − cost) ÷ cost × 100.'])] },
    'Reverse percentages': { more: [sec('Worked example', ['After a 20% reduction a coat costs £56: 0.8 × original = 56 → original = £70.', 'A price including 20% VAT is £96: original = 96 ÷ 1.2 = £80.']), sec('Common mistakes', ['Taking 20% of the new price and adding it on: always divide by the multiplier.'])] },
    'Compound interest and depreciation': { more: [sec('Worked example', ['£4000 at 3% compound interest for 5 years: 4000 × 1.03⁵ = £4637.10.', 'A car worth £18 000 depreciates 12% a year: after 3 years 18 000 × 0.88³ = £12 266.50.', 'Simple interest: 3% of £4000 = £120 a year, so £600 over 5 years.'])] },
    'Exponential growth and decay': { more: [sec('Worked example', ['Bacteria double every hour: N = 200 × 2ᵗ; after 6 hours, N = 12 800.', 'How many years for £1000 at 5% to exceed £1500? Try: 1.05⁸ = 1.477, 1.05⁹ = 1.551 → 9 years.'])] },
  });
  add('mcomp', {
    'Speed, distance and time': { more: [sec('Worked example', ['A train travels 210 km in 2 h 20 min: 2 h 20 min = 2⅓ h; speed = 210 ÷ 2⅓ = 90 km/h.', 'Average speed for a whole journey = total distance ÷ total time (not the mean of the speeds).']), sec('Common mistakes', ['Writing 2 h 20 min as 2.2 hours.'])] },
    'Density and pressure': { more: [sec('Worked example', ['Density = mass ÷ volume: 540 g with volume 200 cm³ → 2.7 g/cm³.', 'Pressure = force ÷ area: 600 N on 0.25 m² → 2400 N/m² (Pa).', 'Mixing: 300 cm³ of liquid A (density 1.2) and 200 cm³ of B (0.9): mass = 360 + 180 = 540 g; density = 540 ÷ 500 = 1.08 g/cm³.'])] },
  });

  /* ============ Geometry and measures ============ */
  add('mang', {
    'Angle facts': { more: [sec('Facts', ['Angles on a straight line add to 180°; around a point 360°; vertically opposite angles are equal; angles in a triangle add to 180°; in a quadrilateral 360°.', 'Exam answers need reasons written in full: “angles on a straight line add up to 180°”.'])] },
    'Angles in parallel lines': { more: [sec('Facts', ['Alternate angles are equal (Z shape); corresponding angles are equal (F shape); co-interior angles add up to 180° (C shape).']), sec('Common mistakes', ['Calling alternate angles “Z angles” in a reason: use the proper words.'])] },
    'Angles in polygons': { more: [sec('Worked example', ['Sum of interior angles of an n-sided polygon = (n − 2) × 180°. Hexagon: 720°.', 'Regular polygon with exterior angle 24°: n = 360 ÷ 24 = 15 sides; interior angle 156°.'])] },
    'Bearings': { more: [sec('Worked example', ['The bearing of B from A is 065°. The bearing of A from B is 065 + 180 = 245°.']), sec('Facts', ['Bearings are measured clockwise from north and written with three figures (e.g. 045°).'])] },
  });
  add('mcons', {
    'Constructions': { more: [sec('Facts', ['Perpendicular bisector: arcs of equal radius from each end above and below the line, join the crossings.', 'Angle bisector: arc from the vertex, then equal arcs from where it crosses each arm; join to the vertex.', 'Perpendicular from a point to a line: arc from the point to cut the line twice, then bisect.', 'Leave construction arcs showing: they earn the marks.'])] },
    'Loci': { more: [sec('Facts', ['Points a fixed distance from a point: a circle. From a line: a sausage shape (two parallel lines with semicircular ends).', 'Equidistant from two points: the perpendicular bisector. Equidistant from two lines: the angle bisector.'])] },
    'Plans and elevations': { more: [sec('Facts', ['Plan: view from above. Front elevation: view from the front. Side elevation: view from the side.'])] },
  });
  add('mmens', {
    'Area of 2D shapes': { more: [sec('Worked example', ['Trapezium with parallel sides 6 cm and 10 cm, height 4 cm: ½(6 + 10) × 4 = 32 cm².', 'Composite shapes: split into rectangles and triangles, or subtract a cut-out.'])] },
    'Circles, arcs and sectors': { more: [sec('Worked example', ['Sector with radius 9 cm and angle 80°: area = 80/360 × π × 81 = 56.5 cm²; arc length = 80/360 × 2π × 9 = 12.6 cm; perimeter = 12.6 + 18 = 30.6 cm.', 'Exact answers: leave in terms of π, e.g. 18π cm².']), sec('Common mistakes', ['Forgetting the two radii when asked for the perimeter of a sector.'])] },
    'Volume and surface area of prisms': { more: [sec('Worked example', ['Cylinder r = 4 cm, h = 10 cm: volume = π × 16 × 10 = 160π = 503 cm³; total surface area = 2π × 16 + 2π × 4 × 10 = 112π = 352 cm².'])] },
    'Cones, spheres and pyramids': { more: [sec('Worked example', ['Cone r = 6, h = 8: slant height l = √(36 + 64) = 10; volume = ⅓π × 36 × 8 = 96π; curved surface area = π × 6 × 10 = 60π.', 'Hemisphere r = 3: volume = ⅔π × 27 = 18π; total surface area = 2π × 9 + π × 9 = 27π.', 'Frustum: volume of the large cone minus the small cone cut off.'])] },
  });
  add('mtri', {
    'Pythagoras’ theorem': { more: [sec('Worked example', ['Hypotenuse with legs 7 and 24: √(49 + 576) = √625 = 25.', 'Shorter side: hypotenuse 13, other side 5: √(169 − 25) = 12.', 'Distance between (1, 2) and (7, 10): √(6² + 8²) = 10.'])] },
    'Trigonometry (SOHCAHTOA)': { more: [sec('Worked example', ['Opposite 7, hypotenuse 12: sin θ = 7/12, θ = sin⁻¹(0.5833) = 35.7°.', 'Angle 40°, adjacent 15: opposite = 15 tan 40° = 12.6.']), sec('Common mistakes', ['Calculator in radians mode: check it shows D.'])] },
    'Exact trig values': { more: [sec('Facts', ['sin 30 = ½, sin 45 = √2/2, sin 60 = √3/2; cos 30 = √3/2, cos 45 = √2/2, cos 60 = ½; tan 30 = 1/√3 = √3/3, tan 45 = 1, tan 60 = √3; sin 0 = 0, cos 0 = 1, sin 90 = 1, cos 90 = 0, tan 0 = 0.'])] },
    '3D Pythagoras and trigonometry': { more: [sec('Worked example', ['Cuboid 3 × 4 × 12: diagonal = √(9 + 16 + 144) = 13.', 'Angle between the diagonal and the base: base diagonal = 5, so tan θ = 12/5, θ = 67.4°.'])] },
    'Sine rule': { more: [sec('Worked example', ['A = 40°, B = 65°, a = 8: b = 8 sin 65 / sin 40 = 11.3.']), sec('Facts', ['Use the sine rule when you know a side and its opposite angle.'])] },
    'Cosine rule': { more: [sec('Worked example', ['Sides 7 and 9 with included angle 50°: c² = 49 + 81 − 2 × 7 × 9 × cos 50 = 49.0, c = 7.0.', 'Angle from three sides 5, 7, 9: cos C = (25 + 49 − 81)/(2 × 5 × 7) = −0.1, C = 95.7°.'])] },
    'Area of a triangle (½ab sin C)': { more: [sec('Worked example', ['Sides 8 and 11 with included angle 35°: area = ½ × 8 × 11 × sin 35 = 25.2 units².'])] },
  });
  add('mcirc', {
    'Angle theorems': { more: [sec('Facts', ['The angle at the centre is twice the angle at the circumference.', 'The angle in a semicircle is 90°.', 'Angles in the same segment are equal.', 'Opposite angles of a cyclic quadrilateral add up to 180°.', 'Give reasons in full words for each step.'])] },
    'Tangent and chord theorems': { more: [sec('Facts', ['A tangent meets a radius at 90°.', 'Two tangents from a point outside a circle are equal in length.', 'The perpendicular from the centre to a chord bisects the chord.', 'Alternate segment theorem: the angle between a tangent and a chord equals the angle in the alternate segment.'])] },
  });
  add('msim', {
    'Congruent triangles': { more: [sec('Facts', ['Conditions: SSS, SAS, ASA (or AAS), RHS. In a proof, state which sides and angles are equal and why, then the condition.'])] },
    'Similar shapes: lengths': { more: [sec('Worked example', ['Two similar triangles with corresponding sides 6 and 15: scale factor 2.5; a side of 4 in the small triangle is 10 in the large.'])] },
    'Similar shapes: area and volume': { more: [sec('Worked example', ['Length scale factor 3 → area factor 9 → volume factor 27.', 'Two similar cylinders have volumes 54 and 250 cm³: volume factor 125/27, length factor 5/3; if the small one has surface area 36 cm², the large has 36 × 25/9 = 100 cm².'])] },
  });
  add('mtrans', {
    'Reflection, rotation and translation': { more: [sec('Facts', ['Describe a reflection with the mirror line (e.g. y = −x); a rotation with angle, direction and centre; a translation with a column vector.', 'Only give one transformation unless asked for a combination.'])] },
    'Enlargement': { more: [sec('Worked example', ['Enlargement scale factor −2 about (1, 1): the image is on the other side of the centre, twice as far, and upside down.', 'Fractional scale factor ½ makes the shape smaller.'])] },
  });
  add('mvec', {
    'Column vectors': { more: [sec('Worked example', ['a = (3, −1), b = (−2, 4): 2a − b = (6 + 2, −2 − 4) = (8, −6).'])] },
    'Vector geometry and proof': { more: [sec('Worked example', ['OA = a, OB = b, M is the midpoint of AB: AB = b − a; OM = a + ½(b − a) = ½(a + b).', 'To prove points are on a straight line, show one vector is a multiple of the other and they share a point.']), sec('Common mistakes', ['Going the wrong way along a vector without changing its sign.'])] },
  });

  /* ============ Probability and statistics ============ */
  add('mprob', {
    'Probability basics': { more: [sec('Facts', ['Probabilities of all outcomes add to 1; P(not A) = 1 − P(A).', 'Mutually exclusive events: P(A or B) = P(A) + P(B).'])] },
    'Relative frequency and expected outcomes': { more: [sec('Worked example', ['A spinner lands on red 36 times in 120 spins: relative frequency 0.3; expected reds in 500 spins = 150.', 'More trials give a more reliable estimate.'])] },
    'Sample spaces and two-way tables': { more: [sec('Worked example', ['Two dice: 36 outcomes; P(sum of 7) = 6/36 = 1/6.'])] },
    'Venn diagrams and set notation': { more: [sec('Facts', ['A ∩ B: in both. A ∪ B: in either or both. A′: not in A. ξ: the universal set.']), sec('Worked example', ['ξ has 30 students; 18 play football, 12 tennis, 5 both: football only 13, tennis only 7, neither 5. P(F | T) = 5/12.'])] },
    'Tree diagrams': { more: [sec('Worked example', ['Bag with 4 red and 6 blue, two taken without replacement: P(both red) = 4/10 × 3/9 = 12/90 = 2/15.', 'P(one of each) = 4/10 × 6/9 + 6/10 × 4/9 = 48/90 = 8/15.']), sec('Common mistakes', ['Forgetting to reduce both the numerator and denominator on the second pick without replacement.'])] },
    'Conditional probability': { more: [sec('Facts', ['P(A | B) = P(A and B) ÷ P(B).', 'Independent events: P(A and B) = P(A) × P(B).'])] },
  });
  add('mstat', {
    'Averages from lists': { more: [sec('Worked example', ['Five numbers have a mean of 8; four are 5, 7, 9, 11. The fifth = 40 − 32 = 8.'])] },
    'Averages from frequency tables': { more: [sec('Worked example', ['Grouped data: use midpoints; estimated mean = Σ(f × midpoint) ÷ Σf.', 'The modal class has the highest frequency; the median is in the class containing the (n + 1)/2 th value.']), sec('Facts', ['It is an estimate because the exact values within each group are unknown.'])] },
    'Scatter graphs and correlation': { more: [sec('Facts', ['Positive, negative or no correlation; correlation doesn’t prove causation.', 'Draw a line of best fit through the middle of the points; use it to estimate within the data range (interpolation) — extrapolating beyond it is unreliable.'])] },
    'Pie charts and other charts': { more: [sec('Worked example', ['Pie chart: 360 ÷ total frequency = degrees per item. 45 out of 120 → 45 × 3 = 135°.', 'Frequency polygons: plot at the midpoints of the classes and join with straight lines.', 'Time series: plot against time to show trends and seasonal patterns.'])] },
    'Cumulative frequency': { more: [sec('Facts', ['Plot at the upper class boundaries; join with a smooth curve.', 'Median at n/2; quartiles at n/4 and 3n/4; IQR = UQ − LQ.'])] },
    'Box plots': { more: [sec('Facts', ['Compare distributions using a measure of average (median) and a measure of spread (IQR or range), in context: “On average the boys were faster, and their times were more consistent.”'])] },
    'Histograms': { more: [sec('Worked example', ['Frequency density = frequency ÷ class width. A class 20 < t ≤ 30 with frequency 15 has density 1.5.', 'Frequency = frequency density × class width (the area of the bar).']), sec('Common mistakes', ['Plotting frequency instead of frequency density when class widths are unequal.'])] },
    'Sampling and capture-recapture': { more: [sec('Worked example', ['Capture-recapture: 40 fish tagged; later 50 caught, 8 tagged. Population ≈ 40 × 50 ÷ 8 = 250.', 'Assumptions: the population doesn’t change, tags aren’t lost, tagged fish mix randomly.', 'Stratified sampling: sample in proportion to group sizes.'])] },
  });
  add('mexam', {
    'Common mistakes': { more: [sec('From AQA examiner reports', ['Not showing working: method marks can’t be given for an answer alone.', 'Premature rounding in multi-step questions.', 'Not giving units, or not answering the actual question (e.g. finding a value but not saying “yes, it is enough”).', 'Using a ruler-free sketch for construction questions; not leaving construction arcs.', 'Copying numbers wrongly from the question.'])] },
  });
  /* Grade 9 insights for the method notes that had none. */
  add('mnum', { 'HCF and LCM': { tip: 'Use prime factor trees and a Venn diagram: the HCF is the product of the overlap, the LCM is the product of everything in the diagram. Spot LCM in disguise in word problems (“when will both buses next leave together?”) and HCF in “largest equal groups” problems.' } });
  add('mgr', { 'Equation of a line': { tip: 'From two points: find the gradient (change in y ÷ change in x), then substitute one point into y = mx + c to find c. Check your answer with the other point — a quick way to catch sign errors.' } });
  add('mrat', { 'Simplifying ratios': { tip: 'Make the units the same before simplifying (convert 2 m : 50 cm to 200 : 50 = 4 : 1). For 1 : n form, divide both parts by the first, even if that gives a decimal.' } });
  add('mpct', { 'Percentage change': { tip: 'Percentage change = change ÷ original × 100. The commonest error is dividing by the new value. For repeated changes, multiply the multipliers (×1.1 then ×0.9 = ×0.99, a 1% decrease — not “no change”).' } });
  add('mcons', { 'Loci': { tip: 'Translate each condition into a shape: a fixed distance from a point is a circle, from a line is a pair of parallel lines with semicircular ends, equidistant from two points is the perpendicular bisector, equidistant from two lines is the angle bisector. Shade the region and leave construction arcs.' } });
  add('mcons', { 'Plans and elevations': { tip: 'The plan is the view from above, the front elevation from the front and the side elevation from the side. Hidden edges are not shown in GCSE answers; draw to scale on the grid and count squares carefully.' } });
  add('mvec', { 'Column vectors': { tip: 'Add and subtract column vectors component by component; multiplying by a scalar multiplies both. Parallel vectors are scalar multiples of each other — the key idea behind every vector proof.' } });
  add('mprob', { 'Relative frequency and expected outcomes': { tip: 'Relative frequency = frequency ÷ total trials, and it gets closer to the true probability as the number of trials increases. Expected outcomes = probability × number of trials; use relative frequency to decide whether a dice or spinner is biased.' } });
})();
