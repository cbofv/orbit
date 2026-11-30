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
})();
