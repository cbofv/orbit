/* The Orchard: Further Maths notes (AQA Level 2 Certificate in Further Mathematics 8365).
   This file is the single source for the Further Maths notes: app.js starts with an empty MXN and
   applyExtraNotes() fills it from here (`maths: true`). Each subtopic has a summary (s), method
   steps, facts to know, worked examples, an exam-style question with mark-scheme ticks, common
   mistakes, diagrams (figs, drawn in notes/figs-maths.js) and a Grade 9 tip. The live model answers
   and the practice ladder are generated separately in app.js. */
(function () {
  const add = (topic, notes) => (window.ORCHARD_NOTES = window.ORCHARD_NOTES || []).push({ topic, notes, maths: true });
  /* Content that overlaps GCSE Maths (index laws, sequences, trig graphs…) is in notes/maths.js. */

  add('fnum', {
    'Product rule for counting': {
      s: 'If one choice can be made in m ways and a second in n ways, together they can be made in m × n ways.',
      steps: [
        'Draw a box for each stage or position',
        'Fill the most restricted box first (for example, “must be odd” or “cannot start with 0”)',
        'Write the number of choices in each box',
        'Multiply the numbers together',
      ],
      facts: [
        'With repeats allowed, each position keeps the same number of choices',
        'Without repeats, each position has one fewer choice',
        'n! = n × (n − 1) × … × 1 counts the ways to arrange n different items',
        'Items that must stay together: treat them as one block, then multiply by the ways to arrange inside the block',
      ],
      more: [
        ['Worked example', [
          'How many 4-digit numbers have all digits odd? 5 × 5 × 5 × 5 = 625.',
          'How many even 3-digit numbers can be made from 1–6 without repeats? Last digit: 3 choices; then 5 × 4 → 3 × 5 × 4 = 60.',
        ]],
        ['Exam-style question', [
          'How many odd 3-digit numbers can be made from the digits 1 to 7 if no digit is repeated? [2 marks]',
          '✓ Last digit first: 4 odd choices; then 6 and 5',
          '✓ 4 × 6 × 5 = 120',
        ]],
        ['Common mistakes', [
          'Not starting with the most restricted position.',
        ]],
      ],
      tip: 'When a condition affects two positions (such as first digit even and last digit even), split into cases and add the cases together.',
    },
    'Rationalising harder denominators': {
      s: 'Removing surds from the bottom of a fraction, including denominators like a + √b.',
      steps: [
        'If the denominator is √a, multiply top and bottom by √a',
        'If the denominator is a + √b, multiply top and bottom by its conjugate a − √b',
        'The bottom becomes a² − b, a whole number (difference of two squares)',
        'Expand the top and simplify, cancelling common factors',
      ],
      facts: [
        '(a + √b)(a − √b) = a² − b',
        '(√a + √b)(√a − √b) = a − b',
        'Only change the sign between the terms to make the conjugate',
      ],
      more: [
        ['Worked example', [
          '(3 + √2)/(1 − √2) = (3 + √2)(1 + √2)/(1 − 2) = (3 + 3√2 + √2 + 2)/(−1) = −5 − 4√2.',
        ]],
        ['Exam-style question', [
          'Write (5 + √3)/(2 − √3) in the form a + b√3, where a and b are integers. [3 marks]',
          '✓ Multiply top and bottom by (2 + √3)',
          '✓ Top: 10 + 5√3 + 2√3 + 3 = 13 + 7√3; bottom: 4 − 3 = 1',
          '✓ 13 + 7√3',
        ]],
        ['Common mistakes', [
          'Sign errors when the denominator becomes negative.',
        ]],
      ],
      tip: 'To get an answer in the form p + q√c, divide every term on the top by the whole-number denominator. Check by multiplying back.',
    },
    'Surds in algebra': {
      s: 'Expanding, simplifying and solving with surds.',
      steps: [
        'Expand brackets exactly as with algebra: √b × √b = b',
        'Collect whole-number terms and surd terms separately',
        'To solve, collect the x terms, factorise x out, then divide',
        'Rationalise the denominator of your answer',
      ],
      facts: [
        '√a × √b = √(ab)',
        '(a + √b)² = a² + 2a√b + b',
        'Comparing coefficients: if p + q√c = r + s√c (p, q, r, s rational), then p = r and q = s',
      ],
      more: [
        ['Worked example', [
          'Solve x√3 + 2 = x + 5: x(√3 − 1) = 3 → x = 3/(√3 − 1) = 3(√3 + 1)/2.',
        ]],
        ['Exam-style question', [
          '(p + √3)² = 28 + 10√3, where p is an integer. Find p. [3 marks]',
          '✓ Expand: p² + 2p√3 + 3',
          '✓ Compare surd parts: 2p = 10',
          '✓ p = 5 (check: 25 + 3 = 28)',
        ]],
        ['Common mistakes', [
          'Forgetting the middle term when squaring a bracket with a surd.',
        ]],
      ],
      tip: 'For (p + q√c)² = A + B√c, set up two equations: p² + cq² = A and 2pq = B, then try factor pairs.',
    },
  });

  add('falg', {
    'Binomial expansion': {
      s: 'Expanding (a + b)ⁿ quickly using Pascal’s triangle or nCr.',
      steps: [
        'Find the coefficients from row n of Pascal’s triangle (or nCr)',
        'The powers of the first term go down from n to 0',
        'The powers of the second term go up from 0 to n',
        'Multiply each coefficient by its two powers, keeping any minus signs inside brackets',
      ],
      facts: [
        'Row 3: 1, 3, 3, 1 · Row 4: 1, 4, 6, 4, 1 · Row 5: 1, 5, 10, 10, 5, 1',
        'nCr = n! ÷ (r!(n − r)!)',
        'The term in xʳ of (a + bx)ⁿ is nCr × aⁿ⁻ʳ × (bx)ʳ',
      ],
      more: [
        ['Worked example', [
          '(2 + x)⁴ using Pascal’s triangle 1 4 6 4 1: 16 + 32x + 24x² + 8x³ + x⁴.',
          'Coefficient of x³ in (1 − 3x)⁵: 10 × (−3)³ = −270.',
        ]],
        ['Exam-style question', [
          'Find the coefficient of x² in the expansion of (2 − 3x)⁵. [2 marks]',
          '✓ ⁵C₂ × 2³ × (−3x)²',
          '✓ 10 × 8 × 9 = 720',
        ]],
        ['Common mistakes', [
          'Not applying the power to the number inside the term: (2x)³ = 8x³.',
        ]],
      ],
      figs: [
        ['', 'f-pascal', 'Row 4 (1, 4, 6, 4, 1) gives the coefficients of (a + b)⁴.'],
      ],
      tip: 'Put the whole second term in brackets before raising it to a power: (−3x)² = 9x², not −3x².',
    },
    'Factor theorem': {
      s: 'If f(a) = 0, then (x − a) is a factor of f(x).',
      steps: [
        'To show (x − a) is a factor: substitute x = a and show f(a) = 0',
        'To find a factor: try x = ±1, ±2, ±3… (factors of the constant term) until f(a) = 0',
        'To find an unknown coefficient: set f(a) = 0 and solve',
        'With two unknowns, use two factors to make two equations and solve simultaneously',
      ],
      facts: [
        '(x + 3) is a factor if f(−3) = 0: watch the sign',
        'For (2x − 1), substitute x = ½',
      ],
      more: [
        ['Worked example', [
          'Show (x − 2) is a factor of f(x) = x³ − 3x² − 4x + 12: f(2) = 8 − 12 − 8 + 12 = 0, so it is.',
          'If (x + 1) is a factor of x³ + ax² − 5x + 2, then f(−1) = −1 + a + 5 + 2 = 0 → a = −6.',
        ]],
        ['Exam-style question', [
          'f(x) = 2x³ + ax² − 7x + 6, and (x − 2) is a factor of f(x). Find a. [2 marks]',
          '✓ f(2) = 16 + 4a − 14 + 6 = 0',
          '✓ 4a = −8, so a = −2',
        ]],
        ['Common mistakes', [
          'Substituting x = −2 for the factor (x − 2): use x = 2.',
        ]],
      ],
      tip: 'Write “f(a) = 0, so (x − a) is a factor” as your final line. The conclusion earns a mark.',
    },
    'Algebraic division': {
      s: 'Dividing a cubic by a linear factor (x − a) to get a quadratic.',
      steps: [
        'Divide the first term: x³ ÷ x = x²',
        'Multiply (x − a) by x² and subtract from the cubic',
        'Bring down the next term and repeat',
        'Stop when the remainder is a constant (0 if it is a factor)',
      ],
      facts: [
        'Missing terms: write them as 0 (for example, x³ + 0x² − 7x + 6)',
        'Comparing coefficients also works: (x − a)(px² + qx + r), then match each power',
      ],
      more: [
        ['Worked example', [
          '(x³ − 3x² − 4x + 12) ÷ (x − 2) = x² − x − 6, which factorises to (x − 3)(x + 2).',
        ]],
        ['Exam-style question', [
          'Divide x³ + 2x² − 5x − 6 by (x + 1). [3 marks]',
          '✓ First term x²; x²(x + 1) = x³ + x², leaving x² − 5x',
          '✓ Next term x, then −6',
          '✓ Quotient x² + x − 6, remainder 0',
        ]],
        ['Common mistakes', [
          'Subtracting wrongly: −5x − (+x) = −6x.',
          'Leaving out a missing power: write 0x² as a placeholder.',
        ]],
      ],
      tip: 'Check the quotient by expanding it with the divisor: it must give the original cubic exactly.',
    },
    'Solving cubic equations': {
      s: 'Solving ax³ + bx² + cx + d = 0 using the factor theorem.',
      steps: [
        'Use the factor theorem to find one root a',
        'Divide by (x − a) to get a quadratic',
        'Solve the quadratic by factorising or the formula',
        'List all the solutions',
      ],
      facts: [
        'A cubic has up to three real roots',
        'If the quadratic has a negative discriminant, there is only one real root',
      ],
      more: [
        ['Worked example', [
          'x³ − 3x² − 4x + 12 = 0: (x − 2)(x − 3)(x + 2) = 0 → x = 2, 3, −2.',
          'Try factors of the constant term (±1, ±2, ±3…) to find the first root.',
        ]],
        ['Exam-style question', [
          'Solve x³ + 2x² − 5x − 6 = 0. [4 marks]',
          '✓ f(−1) = 0, so (x + 1) is a factor',
          '✓ Divides to get x² + x − 6',
          '✓ (x + 1)(x + 3)(x − 2) = 0',
          '✓ x = −1, −3 or 2',
        ]],
        ['Common mistakes', [
          'Stopping after finding one root.',
        ]],
      ],
      tip: 'If asked for “exact” answers, leave the quadratic roots as surds rather than decimals.',
    },
    'Equations with indices': {
      s: 'Solving equations where the unknown is in the power.',
      steps: [
        'Write both sides as powers of the same base (for example, 8 = 2³, 9 = 3²)',
        'Use (aᵐ)ⁿ = aᵐⁿ to tidy each side',
        'Set the powers equal and solve',
        'For 2²ˣ and 2ˣ together, substitute y = 2ˣ to get a quadratic',
      ],
      facts: [
        'aᵐ × aⁿ = aᵐ⁺ⁿ · aᵐ ÷ aⁿ = aᵐ⁻ⁿ',
        'a⁰ = 1 · a⁻ⁿ = 1 ÷ aⁿ · a^(1/n) = ⁿ√a',
        '2²ˣ = (2ˣ)²',
      ],
      more: [
        ['Worked example', [
          'Solve 4ˣ = 8: 2²ˣ = 2³ → x = 1.5.',
          'Solve 9ˣ − 4 × 3ˣ + 3 = 0: let y = 3ˣ: y² − 4y + 3 = 0 → y = 1 or 3 → x = 0 or 1.',
        ]],
        ['Exam-style question', [
          'Solve 8^(x + 1) = 4^(2x). [3 marks]',
          '✓ 2^(3x + 3) = 2^(4x)',
          '✓ 3x + 3 = 4x',
          '✓ x = 3',
        ]],
        ['Common mistakes', [
          'Forgetting to multiply the whole power: (2³)^(x + 1) = 2^(3x + 3).',
        ]],
      ],
      tip: 'After substituting y = 2ˣ, reject any value of y that is zero or negative, because 2ˣ is always positive.',
    },
    'Completing the square with ax²': {
      s: 'Writing ax² + bx + c in the form a(x + p)² + q.',
      steps: [
        'Take a out of the x² and x terms only: a(x² + (b/a)x) + c',
        'Complete the square inside: (x + b/2a)² − (b/2a)²',
        'Multiply the a back in and collect the constants',
        'Read the turning point: (−p, q)',
      ],
      facts: [
        'If a > 0 the turning point is a minimum; if a < 0 it is a maximum',
        'The minimum or maximum value of the expression is q',
      ],
      more: [
        ['Worked example', [
          '3x² + 12x + 5 = 3(x² + 4x) + 5 = 3[(x + 2)² − 4] + 5 = 3(x + 2)² − 7. Minimum point (−2, −7).',
        ]],
        ['Exam-style question', [
          'Write 2x² − 12x + 7 in the form a(x + b)² + c. Hence state the minimum value of 2x² − 12x + 7. [3 marks]',
          '✓ 2(x² − 6x) + 7 = 2[(x − 3)² − 9] + 7',
          '✓ 2(x − 3)² − 11',
          '✓ Minimum value −11 (when x = 3)',
        ]],
        ['Common mistakes', [
          'Forgetting to multiply the −9 by 2.',
        ]],
      ],
      tip: 'The most common slip is forgetting to multiply the subtracted square by a. Expand your answer to check.',
    },
  });

  add('ffun', {
    'Function notation': {
      s: 'f(x) is a rule that turns an input x into an output.',
      steps: [
        'f(3): replace every x with 3',
        'Solve f(x) = k: write the rule = k and solve',
        'f(x + 2) or f(2x): replace every x with the new bracket, then expand',
        'f(x) = g(x): set the two rules equal and solve',
      ],
      facts: [
        'f(x) can be called y when sketching',
        'Composite and inverse functions are on the Higher Maths tab',
      ],
      more: [
        ['Worked example', [
          'f(x) = x² − 4: solve f(x) = 12 → x² = 16 → x = ±4. f(2a) = 4a² − 4.',
        ]],
        ['Exam-style question', [
          'f(x) = 3x − 5. Solve f(2x) = f(x) + 7. [3 marks]',
          '✓ f(2x) = 6x − 5',
          '✓ 6x − 5 = 3x − 5 + 7',
          '✓ x = 7/3',
        ]],
        ['Common mistakes', [
          'Treating f(2x) as 2f(x).',
        ]],
      ],
      tip: 'When substituting a negative number or an expression, always use brackets: f(−2) = 3(−2)² …',
    },
    'Domain and range': {
      s: 'The domain is the set of inputs; the range is the set of outputs.',
      steps: [
        'Sketch the graph over the given domain',
        'Find the values at the ends of the domain',
        'Check for turning points inside the domain',
        'Range: from the lowest to the highest output',
      ],
      facts: [
        'Domain is written with x, range with f(x)',
        '√(x − a) needs x ≥ a; 1 ÷ (x − a) needs x ≠ a',
        'Completing the square gives the minimum or maximum value',
      ],
      more: [
        ['Worked example', [
          'f(x) = x² + 1 for −2 ≤ x ≤ 3: range 1 ≤ f(x) ≤ 10 (the minimum is at x = 0, not at an end).',
          'f(x) = √(x − 3): domain x ≥ 3; range f(x) ≥ 0.',
          'f(x) = 1/(x − 2): x ≠ 2.',
        ]],
        ['Exam-style question', [
          'f(x) = x² − 4x + 1 for 0 ≤ x ≤ 5. Find the range of f. [3 marks]',
          '✓ f(x) = (x − 2)² − 3, so the minimum is −3 (at x = 2)',
          '✓ f(0) = 1 and f(5) = 6',
          '✓ −3 ≤ f(x) ≤ 6',
        ]],
        ['Common mistakes', [
          'Only checking the endpoints when the graph has a turning point inside the domain.',
        ]],
      ],
      tip: 'Do not just put the end values in: a quadratic may turn inside the domain, giving a smaller minimum or bigger maximum.',
    },
    'Piecewise functions': {
      s: 'A function defined by different rules on different parts of its domain.',
      steps: [
        'Find which part of the domain the input belongs to',
        'Use only that rule',
        'To sketch, draw each piece only over its own interval',
        'To solve f(x) = k, check each piece separately and reject answers outside that piece’s interval',
      ],
      facts: [
        'Pieces are usually straight lines or simple curves',
        'Areas under straight pieces are triangles, rectangles or trapezia',
      ],
      more: [
        ['Worked example', [
          'f(x) = 2x for 0 ≤ x < 2; 4 for 2 ≤ x < 5; 14 − 2x for 5 ≤ x ≤ 7. Sketch each part on its interval; check where pieces join.',
          'Find the area under it by splitting into triangles and rectangles.',
        ]],
        ['Exam-style question', [
          'f(x) = 2x for 0 ≤ x < 2; 4 for 2 ≤ x < 5; 14 − 2x for 5 ≤ x ≤ 7. (a) Find f(6). (b) Solve f(x) = 3. [3 marks]',
          '✓ (a) 14 − 12 = 2',
          '✓ (b) 2x = 3 gives x = 1.5',
          '✓ 14 − 2x = 3 gives x = 5.5',
        ]],
        ['Common mistakes', [
          'Using a rule outside its own interval.',
        ]],
      ],
      figs: [
        ['', 'f-piecewise', 'The function in the worked example, with its area.'],
      ],
      tip: 'Watch the inequality signs at the boundaries: they tell you which rule to use at the joining points.',
    },
    'Sketching polynomials': {
      s: 'Sketching quadratics and cubics from their factors.',
      steps: [
        'Factorise fully',
        'Roots: where each factor is zero (x-intercepts)',
        'y-intercept: put x = 0',
        'Shape: positive x³ goes bottom left to top right; negative x³ goes top left to bottom right',
        'A squared factor means the curve touches the axis there instead of crossing',
      ],
      facts: [
        'Quadratic: ∪ if the x² coefficient is positive, ∩ if negative',
        'A cubic has up to two turning points',
        'A repeated root means the curve touches the axis; the sign of the highest power decides the end behaviour.',
      ],
      more: [
        ['Worked example', [
          'y = (x + 1)(x − 2)²: crosses at x = −1, touches at x = 2 (repeated root), y-intercept 4, positive cubic shape.',
        ]],
        ['Exam-style question', [
          'Sketch y = x(x − 3)(x + 2). Label the points where it meets the axes. [3 marks]',
          '✓ Positive cubic shape',
          '✓ Crosses the x-axis at −2, 0 and 3',
          '✓ Passes through the origin (y-intercept 0)',
        ]],
        ['Common mistakes', [
          'Making the curve cross the axis at a repeated root: it touches.',
        ]],
      ],
      figs: [
        ['', 'f-poly-sketch', ''],
      ],
      tip: 'Label every intercept with coordinates on your sketch. That is where most of the marks are.',
    },
  });

  add('feqn', {
    'Three unknowns': {
      s: 'Solving three linear equations in x, y and z.',
      steps: [
        'Number the equations (1), (2) and (3)',
        'Use two pairs of equations to eliminate the same letter',
        'This leaves two equations in two unknowns: solve them',
        'Substitute back to find the third letter',
      ],
      facts: [
        'Choose the letter that is easiest to eliminate (often one with a coefficient of 1)',
        'You need three independent equations to find three unknowns',
      ],
      more: [
        ['Worked example', [
          'x + y + z = 6, 2x − y + z = 3, x + 2y − z = 3. Add equations 1 and 3: 2x + 3y = 9. Add 2 and 3: 3x + y = 6. Solve: x = 1, y = 3, z = 2.',
        ]],
        ['Exam-style question', [
          'Solve x + y + z = 2, 2x − y + 3z = 9 and x + 2y − z = −3. [4 marks]',
          '✓ Eliminates z twice, e.g. (1) + (3): 2x + 3y = −1 and (2) + 3 × (3): 5x + 5y = 0',
          '✓ y = −x, so −x = −1',
          '✓ x = 1, y = −1',
          '✓ z = 2',
        ]],
        ['Common mistakes', [
          'Eliminating a different letter in each pair: you must remove the same letter twice.',
        ]],
      ],
      tip: 'Check your answer in the equation you did not use last. It catches most arithmetic slips.',
    },
    'Quadratic inequalities with ax²': {
      s: 'Solving inequalities like 2x² + 5x − 3 < 0.',
      steps: [
        'Rearrange so one side is 0',
        'Find the critical values by solving the equation',
        'Sketch the graph (∪ if a > 0, ∩ if a < 0)',
        'Below the axis (< 0) or above (> 0): read off the x-values',
      ],
      facts: [
        'Between the roots: one inequality such as −3 < x < ½',
        'Outside the roots: two inequalities such as x < −3 or x > ½',
        'A negative leading coefficient flips the shape: multiply through by −1 and reverse the sign if you prefer',
      ],
      more: [
        ['Worked example', [
          '2x² − 5x − 3 ≤ 0 → (2x + 1)(x − 3) ≤ 0 → −½ ≤ x ≤ 3.',
        ]],
        ['Exam-style question', [
          'Solve 3x² + 5x − 2 ≥ 0. [3 marks]',
          '✓ (3x − 1)(x + 2) = 0 gives x = ⅓ and x = −2',
          '✓ ∪ shape: above the axis outside the roots',
          '✓ x ≤ −2 or x ≥ ⅓',
        ]],
      ],
      figs: [
        ['', 'm-quad-ineq', ''],
      ],
      tip: 'Always sketch. Getting “between” and “outside” the wrong way round is the most common error.',
    },
    'Limiting value of a sequence': {
      s: 'What happens to the nth term as n gets very large.',
      steps: [
        'Divide every term on top and bottom by the highest power of n',
        'Terms like 3/n or 5/n² tend to 0 as n → ∞',
        'The limit is what remains',
      ],
      facts: [
        '(an + b) ÷ (cn + d) → a ÷ c',
        'If the bottom has a higher power of n than the top, the limit is 0',
      ],
      more: [
        ['Worked example', [
          'nth term (3n + 1)/(n + 2): divide by n → (3 + 1/n)/(1 + 2/n) → 3 as n → ∞.',
        ]],
        ['Exam-style question', [
          'The nth term of a sequence is (4n − 3)/(2n + 5). Find the limiting value as n → ∞. [2 marks]',
          '✓ Divide by n: (4 − 3/n)/(2 + 5/n)',
          '✓ → 4/2 = 2',
        ]],
        ['Common mistakes', [
          'Substituting a large n and giving a decimal instead of the exact limit.',
        ]],
      ],
      tip: 'Write a sentence of explanation: “as n → ∞, the fractions with n on the bottom tend to 0, so the limit is …”.',
    },
  });

  add('fcoord', {
    'Dividing a line in a ratio': {
      s: 'Finding the point that splits a line segment in a given ratio.',
      steps: [
        'For AP : PB = m : n, P is m/(m + n) of the way from A to B',
        'Find the change from A to B in x and in y',
        'Multiply each change by m/(m + n)',
        'Add to the coordinates of A',
      ],
      facts: [
        'The midpoint is the ratio 1 : 1',
        'Work backwards to find an end point: scale the change from A to P up to A to B',
      ],
      more: [
        ['Worked example', [
          'A(1, 2), B(10, 8); P divides AB in the ratio 1 : 2: P = A + ⅓(B − A) = (1 + 3, 2 + 2) = (4, 4).',
        ]],
        ['Exam-style question', [
          'A is (−2, 5) and B is (10, −1). P lies on AB with AP : PB = 2 : 1. Find P. [2 marks]',
          '✓ Change A to B: (12, −6); ⅔ of it: (8, −4)',
          '✓ P = (6, 1)',
        ]],
        ['Common mistakes', [
          'Using 2/1 instead of 2/3: the fraction is out of the total parts.',
        ]],
      ],
      figs: [
        ['', 'f-ratio-line', ''],
      ],
      tip: 'Draw a quick sketch to check the point is between A and B, and nearer the correct end.',
    },
    'Perpendicular bisectors': {
      s: 'The line that cuts AB in half at right angles.',
      steps: [
        'Find the midpoint of AB',
        'Find the gradient of AB',
        'Perpendicular gradient = −1 ÷ gradient',
        'Use y − y₁ = m(x − x₁) through the midpoint',
      ],
      facts: [
        'Gradients of perpendicular lines multiply to −1',
        'Every point on the perpendicular bisector is the same distance from A and B',
        'The perpendicular bisectors of any two chords meet at the centre of the circle',
      ],
      more: [
        ['Worked example', [
          'A(2, 1), B(6, 9): midpoint (4, 5); gradient AB = 2, so perpendicular gradient −½; y − 5 = −½(x − 4) → y = −½x + 7.',
        ]],
        ['Exam-style question', [
          'A is (1, 3) and B is (5, 7). Find the equation of the perpendicular bisector of AB in the form x + y = c. [3 marks]',
          '✓ Midpoint (3, 5)',
          '✓ Gradient AB = 1, so perpendicular gradient −1',
          '✓ y − 5 = −(x − 3), so x + y = 8',
        ]],
        ['Common mistakes', [
          'Using point A instead of the midpoint.',
        ]],
      ],
      tip: 'For ax + by + c = 0 with integers, clear fractions first, then move everything to one side.',
    },
    'Equation of a circle': {
      s: 'A circle with centre (a, b) and radius r is (x − a)² + (y − b)² = r².',
      steps: [
        'Find the centre (a, b)',
        'Find r², often by Pythagoras from the centre to a point on the circle',
        'Write (x − a)² + (y − b)² = r²',
      ],
      facts: [
        'A diameter’s midpoint is the centre',
        'A point is inside if (x − a)² + (y − b)² < r², outside if > r²',
        'To find where it meets the x-axis, put y = 0',
        '(x − a)² + (y − b)² = r²: centre (a, b), radius r.',
        'A point lies on the circle if it satisfies the equation; inside if the left side is less than r².',
      ],
      more: [
        ['Exam-style question', [
          'A(−1, 2) and B(5, 10) are the ends of a diameter of a circle. Find the equation of the circle. [3 marks]',
          '✓ Centre = midpoint (2, 6)',
          '✓ Radius = ½√(6² + 8²) = 5',
          '✓ (x − 2)² + (y − 6)² = 25',
        ]],
        ['Common mistakes', [
          'Getting the signs wrong: centre (2, 6) gives (x − 2) and (y − 6).',
        ]],
      ],
      figs: [
        ['', 'f-circle-eq', 'The equation is Pythagoras from the centre to any point on the circle.'],
      ],
      tip: 'Leave r² as a number; do not square-root it. The equation uses r², and r may not be a whole number.',
    },
    'Finding centre and radius': {
      s: 'Rewriting x² + y² + Dx + Ey + F = 0 to find the centre and radius.',
      steps: [
        'Group the x terms and the y terms',
        'Complete the square for each',
        'Move the constants to the right-hand side',
        'Read off centre (a, b) and r = √(right-hand side)',
      ],
      facts: [
        'Centre = (−D/2, −E/2)',
        'r² = (D/2)² + (E/2)² − F',
      ],
      more: [
        ['Worked example', [
          'x² + y² − 6x + 4y − 12 = 0 → (x − 3)² − 9 + (y + 2)² − 4 = 12 → (x − 3)² + (y + 2)² = 25. Centre (3, −2), radius 5.',
          'Given a diameter AB, the centre is the midpoint and the radius is half AB.',
        ]],
        ['Exam-style question', [
          'Find the centre and radius of x² + y² + 8x − 2y − 8 = 0. [3 marks]',
          '✓ (x + 4)² − 16 + (y − 1)² − 1 = 8',
          '✓ (x + 4)² + (y − 1)² = 25',
          '✓ Centre (−4, 1), radius 5',
        ]],
        ['Common mistakes', [
          'Forgetting to move the subtracted squares to the other side.',
        ]],
      ],
      tip: 'Watch the signs: (x − 3)² means the centre has x-coordinate +3.',
    },
    'Tangents to a circle': {
      s: 'A tangent touches a circle once and is perpendicular to the radius there.',
      steps: [
        'Find the gradient of the radius from the centre to the point',
        'Tangent gradient = −1 ÷ radius gradient',
        'Use y − y₁ = m(x − x₁) through the point',
      ],
      facts: [
        'Tangent ⟂ radius at the point of contact',
        'Length of a tangent from an outside point T: √(CT² − r²)',
      ],
      more: [
        ['Worked example', [
          'Circle (x − 1)² + (y − 2)² = 25, point (4, 6) on it. Radius gradient = 4/3, so tangent gradient −3/4; y − 6 = −¾(x − 4) → 4y + 3x = 36.',
        ]],
        ['Exam-style question', [
          'P(5, 3) lies on the circle (x − 2)² + (y + 1)² = 25. Find the equation of the tangent at P in the form ax + by = c. [4 marks]',
          '✓ Radius gradient (3 − (−1)) ÷ (5 − 2) = 4/3',
          '✓ Tangent gradient −3/4',
          '✓ y − 3 = −¾(x − 5)',
          '✓ 3x + 4y = 27',
        ]],
      ],
      figs: [
        ['', 'm-circle-tangent', 'The same idea works for any centre: use the centre, not the origin, when the circle is not centred at O.'],
      ],
      tip: 'Use the centre of this circle, not the origin: it is the most common mistake when the centre is not (0, 0).',
    },
  });

  add('fcalc', {
    'The gradient function': {
      s: 'dy/dx gives the gradient of a curve at any point.',
      steps: [
        'Differentiate to get dy/dx',
        'Substitute the x-value to get the gradient there',
        'To find where the gradient is k, set dy/dx = k and solve',
      ],
      facts: [
        'dy/dx is also written f′(x)',
        'The gradient of a straight line y = mx + c is m everywhere',
        'The gradient of a constant is 0',
        'dy/dx is the rate of change of y with respect to x, and gives the gradient of the tangent at any point on the curve.',
      ],
      more: [
        ['Exam-style question', [
          'y = x³ − 6x. (a) Find the gradient when x = 2. (b) Find the coordinates of the points where the gradient is 6. [4 marks]',
          '✓ dy/dx = 3x² − 6',
          '✓ (a) 3 × 4 − 6 = 6',
          '✓ (b) 3x² − 6 = 6, so x = ±2',
          '✓ (2, −4) and (−2, 4)',
        ]],
        ['Common mistakes', [
          'Giving only x-values when coordinates are asked for.',
        ]],
      ],
      figs: [
        ['', 'f-tangent-normal', 'dy/dx is the gradient of the tangent at each point.'],
      ],
      tip: 'After finding x, put it back into y (not dy/dx) to get the coordinates of the point.',
    },
    'Differentiating powers of x': {
      s: 'If y = kxⁿ, then dy/dx = nkxⁿ⁻¹.',
      steps: [
        'Rewrite every term as a power of x: 1/x² = x⁻², √x = x^½',
        'Expand brackets and split fractions first',
        'Multiply by the power, then reduce the power by 1',
        'Constants disappear',
      ],
      facts: [
        'd/dx(x) = 1 · d/dx(k) = 0',
        'd/dx(x⁻¹) = −x⁻² · d/dx(x^½) = ½x^(−½)',
      ],
      more: [
        ['Worked example', [
          'y = 4x³ − 2x² + 7x − 5: dy/dx = 12x² − 4x + 7.',
          'y = 3/x² = 3x⁻²: dy/dx = −6x⁻³ = −6/x³.',
          'y = (x + 3)(x − 1) = x² + 2x − 3: dy/dx = 2x + 2 (expand first).',
        ]],
        ['Exam-style question', [
          'y = 4√x + 3/x + x². Find dy/dx. [3 marks]',
          '✓ Rewrite: 4x^½ + 3x⁻¹ + x²',
          '✓ 2x^(−½) − 3x⁻²',
          '✓ + 2x',
        ]],
        ['Common mistakes', [
          'Differentiating a product without expanding it first.',
          'Reducing a negative power the wrong way: x⁻¹ becomes x⁻², not x⁰.',
        ]],
      ],
      tip: 'You cannot differentiate a product or quotient term by term: expand or divide first.',
    },
    'Tangents and normals': {
      s: 'The tangent touches the curve; the normal is perpendicular to it.',
      steps: [
        'Find the point: substitute x into y',
        'Find the gradient: substitute x into dy/dx',
        'Tangent: y − y₁ = m(x − x₁)',
        'Normal: gradient −1/m, then y − y₁ = (−1/m)(x − x₁)',
      ],
      facts: [
        'The tangent and normal at a point are perpendicular',
        'A horizontal tangent (gradient 0) has a vertical normal',
      ],
      more: [
        ['Worked example', [
          'y = x² − 3x at x = 4: y = 4; dy/dx = 2x − 3 = 5. Tangent: y − 4 = 5(x − 4) → y = 5x − 16. Normal gradient −⅕: y − 4 = −⅕(x − 4).',
        ]],
        ['Exam-style question', [
          'Find the equation of the normal to y = x³ − 2x at the point where x = 1. [4 marks]',
          '✓ y = 1 − 2 = −1',
          '✓ dy/dx = 3x² − 2 = 1 at x = 1',
          '✓ Normal gradient −1',
          '✓ y + 1 = −(x − 1), so y = −x',
        ]],
        ['Common mistakes', [
          'Using the tangent gradient for the normal.',
        ]],
      ],
      figs: [
        ['', 'f-tangent-normal', ''],
      ],
      tip: 'If asked for ax + by + c = 0, give integers with no common factor. Multiply out fractions carefully.',
    },
    'Increasing and decreasing functions': {
      s: 'A function is increasing where its gradient is positive, decreasing where it is negative.',
      steps: [
        'Find f′(x)',
        'Increasing: solve f′(x) > 0 · Decreasing: solve f′(x) < 0',
        'For a quadratic f′(x), sketch it to see where it is positive or negative',
      ],
      facts: [
        'Always increasing: f′(x) > 0 for all x',
        'A quadratic f′ that is never negative has discriminant ≤ 0',
      ],
      more: [
        ['Worked example', [
          'y = x³ − 12x: dy/dx = 3x² − 12 > 0 when x < −2 or x > 2 (increasing); decreasing for −2 < x < 2.',
        ]],
        ['Exam-style question', [
          'Show that y = x³ + 3x is an increasing function for all x. [2 marks]',
          '✓ dy/dx = 3x² + 3',
          '✓ x² ≥ 0, so 3x² + 3 ≥ 3 > 0 for all x, so it is increasing',
        ]],
        ['Common mistakes', [
          'Testing a few x-values instead of showing it for all x.',
        ]],
      ],
      tip: 'To prove a function is always increasing, show f′(x) is a square plus a positive number, which is always positive.',
    },
    'Stationary points': {
      s: 'Points where the gradient is zero: maxima and minima.',
      steps: [
        'Find dy/dx',
        'Set dy/dx = 0 and solve for x',
        'Substitute each x into y for the coordinates',
        'Decide the nature with d²y/dx² or by checking the gradient either side',
      ],
      facts: [
        'Maximum: gradient goes + → 0 → −',
        'Minimum: gradient goes − → 0 → +',
        'A cubic usually has two stationary points',
      ],
      more: [
        ['Worked example', [
          'y = 2x³ − 3x² − 12x + 4: dy/dx = 6x² − 6x − 12 = 6(x − 2)(x + 1) = 0 → x = 2 or −1. Points (2, −16) and (−1, 11).',
          'd²y/dx² = 12x − 6: at x = 2 it is 18 > 0 (minimum); at x = −1 it is −18 < 0 (maximum).',
        ]],
        ['Problem solving', [
          'Maximise the volume of an open box made from a 12 cm square by cutting squares of side x: V = x(12 − 2x)²; dV/dx = 0 → x = 2, V = 128 cm³.',
        ]],
        ['Exam-style question', [
          'Find the stationary points of y = x³ − 3x² − 9x + 2 and determine their nature. [6 marks]',
          '✓ dy/dx = 3x² − 6x − 9',
          '✓ 3(x − 3)(x + 1) = 0, so x = 3 or x = −1',
          '✓ (3, −25)',
          '✓ (−1, 7)',
          '✓ d²y/dx² = 6x − 6: at x = 3 it is 12 > 0, a minimum',
          '✓ at x = −1 it is −12 < 0, a maximum',
        ]],
        ['Common mistakes', [
          'Substituting x into dy/dx instead of y for the coordinates.',
        ]],
      ],
      figs: [
        ['', 'f-stationary', ''],
      ],
      tip: 'Put the x-values back into the original equation y, not dy/dx. Many marks are lost here.',
    },
    'The second derivative': {
      s: 'd²y/dx² is the derivative of dy/dx: it tells you the nature of a stationary point.',
      steps: [
        'Differentiate y to get dy/dx',
        'Differentiate again to get d²y/dx²',
        'At a stationary point: d²y/dx² > 0 means a minimum; < 0 means a maximum',
      ],
      facts: [
        'Also written f″(x)',
        'If d²y/dx² = 0, the test does not decide: check the gradient either side',
        'd²y/dx² > 0: minimum; < 0: maximum; = 0: test further (e.g. gradient either side).',
      ],
      more: [
        ['Exam-style question', [
          'y = 2x³ − 9x² + 12x. Find the stationary points and use d²y/dx² to decide their nature. [4 marks]',
          '✓ dy/dx = 6x² − 18x + 12 = 6(x − 1)(x − 2)',
          '✓ d²y/dx² = 12x − 18',
          '✓ x = 1: −6 < 0, maximum',
          '✓ x = 2: 6 > 0, minimum',
        ]],
        ['Common mistakes', [
          'Mixing up the signs: positive second derivative means a minimum (∪ shape).',
        ]],
      ],
      tip: 'Show the value of d²y/dx² at each point and then state “so it is a minimum” or “so it is a maximum”.',
    },
  });

  add('fmat', {
    'Multiplying matrices': {
      s: 'Multiplying 2 × 2 matrices by a number, a vector or another matrix.',
      steps: [
        'A number times a matrix: multiply every entry',
        'Matrix × vector: each row of the matrix × the column',
        'Matrix × matrix: row of the first × column of the second, for each of the four entries',
        'Row × column means multiply pairs and add',
      ],
      facts: [
        'Order matters: AB is usually not the same as BA',
        'A 2 × 2 times a 2 × 1 gives a 2 × 1',
      ],
      more: [
        ['Worked example', [
          '(2 1; 3 4)(1 0; −2 5) = (2×1 + 1×−2, 2×0 + 1×5; 3×1 + 4×−2, 3×0 + 4×5) = (0 5; −5 20).',
        ]],
        ['Exam-style question', [
          'A = (1 3 / 2 −1) and B = (4 0 / −2 5). Work out AB. [2 marks]',
          '✓ Row × column for at least two entries correct',
          '✓ AB = (−2 15 / 10 −5)',
        ]],
        ['Common mistakes', [
          'Matrix multiplication isn’t commutative: AB ≠ BA in general.',
        ]],
      ],
      tip: 'Work out each entry on a separate line so you can check it: top left = row 1 × column 1, and so on.',
    },
    'The identity matrix': {
      s: 'I = (1 0 / 0 1) leaves any matrix or point unchanged.',
      steps: [
        'AI = IA = A',
        'If AB = I, compare entries to find unknowns',
        'If M² = I, the transformation undoes itself',
      ],
      facts: [
        'Reflections and the 180° rotation all satisfy M² = I',
        'The identity matrix represents “no transformation”',
        'I = (1 0; 0 1); AI = IA = A. It represents a transformation that leaves points unchanged.',
      ],
      more: [
        ['Exam-style question', [
          'A = (2 1 / 5 3) and B = (3 −1 / −5 2). Show that AB = I. [2 marks]',
          '✓ Full working: 6 − 5, −2 + 2, 15 − 15, −5 + 6',
          '✓ = (1 0 / 0 1) = I',
        ]],
        ['Common mistakes', [
          'Writing only the answer in a “show that” question.',
        ]],
      ],
      tip: 'When asked to “show” M² = I, write out the full multiplication, not just the answer.',
    },
    'Transforming the unit square': {
      s: 'A matrix moves points; the unit square shows what it does.',
      steps: [
        'The image of (1, 0) is the first column',
        'The image of (0, 1) is the second column',
        'Multiply the matrix by each point as a column vector',
        'Sketch the image to recognise the transformation',
      ],
      facts: [
        '(0, 0) never moves under a matrix transformation',
        'The image of (1, 1) is the sum of the two columns',
        'The images of (1, 0) and (0, 1) are the columns of the matrix.',
        'Reflection in y = x: (0 1; 1 0). Rotation 90° anticlockwise about O: (0 −1; 1 0). Enlargement scale factor k: (k 0; 0 k).',
      ],
      more: [
        ['Exam-style question', [
          'The unit square is transformed by the matrix (3 0 / 0 2). (a) Find the coordinates of the image. (b) Find the area of the image. [3 marks]',
          '✓ (a) (0, 0), (3, 0), (3, 2), (0, 2)',
          '✓ (b) 3 × 2',
          '✓ = 6 square units',
        ]],
      ],
      figs: [
        ['', 'f-unit-square', 'The columns of the matrix are where (1, 0) and (0, 1) go.'],
      ],
      tip: 'To describe a transformation, give every detail: type, angle and direction, line of reflection, or scale factor and centre.',
    },
    'Finding a transformation matrix': {
      s: 'Building the matrix for a given transformation.',
      steps: [
        'Find where (1, 0) goes: that is the first column',
        'Find where (0, 1) goes: that is the second column',
        'Write the two columns side by side',
      ],
      facts: [
        'Reflect in x-axis: (1 0 / 0 −1) · y-axis: (−1 0 / 0 1)',
        'Reflect in y = x: (0 1 / 1 0) · y = −x: (0 −1 / −1 0)',
        'Rotate 90° anticlockwise: (0 −1 / 1 0) · 180°: (−1 0 / 0 −1) · 90° clockwise: (0 1 / −1 0)',
        'Enlarge by k: (k 0 / 0 k)',
      ],
      more: [
        ['Worked example', [
          'A transformation maps (1, 0) to (0, −1) and (0, 1) to (1, 0): matrix (0 1; −1 0), a rotation of 90° clockwise about the origin.',
        ]],
        ['Exam-style question', [
          'Write down the matrix for (a) a reflection in the line y = −x (b) a rotation of 90° clockwise about the origin. [2 marks]',
          '✓ (a) (0 −1 / −1 0)',
          '✓ (b) (0 1 / −1 0)',
        ]],
        ['Common mistakes', [
          'Writing the images as rows instead of columns.',
        ]],
      ],
      figs: [
        ['', 'f-matrices', ''],
      ],
      tip: 'Sketch the unit square and its image each time rather than memorising: it is quick and reliable.',
    },
    'Combining transformations': {
      s: 'Doing one transformation and then another.',
      steps: [
        'A followed by B is the matrix BA (the first one goes on the right)',
        'Multiply the matrices in that order',
        'Recognise the result using the images of (1, 0) and (0, 1)',
      ],
      facts: [
        'Two reflections combine to make a rotation',
        'An enlargement combined with a rotation is a rotation and enlargement',
      ],
      more: [
        ['Worked example', [
          'Transformation A then B is represented by the matrix BA (apply the right-hand one first).',
        ]],
        ['Exam-style question', [
          'A = (1 0 / 0 −1) is a reflection in the x-axis. B = (0 1 / 1 0) is a reflection in y = x. Find the single matrix for A followed by B, and describe the transformation. [3 marks]',
          '✓ A followed by B = BA',
          '✓ BA = (0 −1 / 1 0)',
          '✓ Rotation 90° anticlockwise about the origin',
        ]],
      ],
      figs: [
        ['', 'f-matrices', ''],
      ],
      tip: 'Order really matters: write “A followed by B = BA” at the start of your working.',
    },
  });

  add('ftrig', {
    'Ambiguous case of the sine rule': {
      s: 'When you know two sides and a non-included angle, there can be two possible triangles.',
      steps: [
        'Use the sine rule to find sin B',
        'Calculator gives the acute angle B₁ = sin⁻¹(…)',
        'The obtuse option is B₂ = 180° − B₁',
        'Check each option leaves a positive third angle: A + B < 180°',
      ],
      facts: [
        'sin x = sin(180° − x)',
        'Two triangles occur when the side opposite the known angle is shorter than the other given side (but long enough to reach)',
      ],
      more: [
        ['Worked example', [
          'a = 7, b = 9, A = 40°: sin B = 9 sin 40 / 7 = 0.826 → B = 55.7° or 124.3°. Both work because 40 + 124.3 < 180, so there are two triangles.',
        ]],
        ['Exam-style question', [
          'In triangle ABC, AB = 10 cm, BC = 7 cm and angle A = 40°. Find the two possible sizes of angle C. [3 marks]',
          '✓ sin C = 10 sin 40 ÷ 7 = 0.918…',
          '✓ C = 66.7°',
          '✓ or C = 180 − 66.7 = 113.3° (40 + 113.3 < 180, so both work)',
        ]],
        ['Common mistakes', [
          'Giving only the calculator (acute) answer.',
        ]],
      ],
      figs: [
        ['', 'f-ambiguous', ''],
      ],
      tip: 'Keep full calculator values until the end; round only your final answers to 1 decimal place.',
    },
    'Angles between planes': {
      s: 'Finding angles in 3D shapes using right-angled triangles.',
      steps: [
        'Identify the line where the two planes meet',
        'Draw a line in each plane perpendicular to that meeting line, at the same point',
        'The angle between these two lines is the angle between the planes',
        'Find the lengths you need with Pythagoras, then use trigonometry',
      ],
      facts: [
        'Line and plane: drop a perpendicular from the line to the plane and use the right-angled triangle formed',
        'Pyramid face to base: use the midpoint of a base edge',
        'Pyramid edge to base: use half the base diagonal',
      ],
      more: [
        ['Worked example', [
          'Cuboid 6 × 8 × 5: angle between the space diagonal and the base: base diagonal 10, tan θ = 5/10, θ = 26.6°.',
          'Identify the right-angled triangle containing the angle, find two sides, then use trigonometry.',
        ]],
        ['Exam-style question', [
          'A square-based pyramid has base side 8 cm. Its vertex is 6 cm directly above the centre of the base. Find the angle between a sloping face and the base. [3 marks]',
          '✓ Use the midpoint of a base edge: horizontal distance 4 cm',
          '✓ tan θ = 6 ÷ 4',
          '✓ θ = 56.3°',
        ]],
        ['Common mistakes', [
          'Using half the diagonal (for an edge) when the question asks about a face.',
        ]],
      ],
      figs: [
        ['', 'm-3d-pythag', 'Find the right-angled triangle, then use Pythagoras and trig.'],
      ],
      tip: 'Draw the right-angled triangle separately, flat on the page, and label it before calculating.',
    },
    'Trig identities': {
      s: 'Two identities that are true for every angle.',
      steps: [
        'tan θ ≡ sin θ ÷ cos θ',
        'sin²θ + cos²θ ≡ 1',
        'To prove an identity: start with one side and work until you reach the other',
        'Rearrangements: 1 − sin²θ = cos²θ and 1 − cos²θ = sin²θ',
      ],
      facts: [
        'sin²θ means (sin θ)²',
        'For an acute angle, sin θ, cos θ and tan θ are all positive',
      ],
      more: [
        ['Worked example', [
          'Prove (1 − cos²θ)/sin θ ≡ sin θ: 1 − cos²θ = sin²θ, so sin²θ/sin θ = sin θ.',
          'Prove tan θ cos θ ≡ sin θ: tan θ = sin θ/cos θ.',
        ]],
        ['Exam-style question', [
          'Prove that (1 − sin²θ) tan θ ≡ sin θ cos θ. [3 marks]',
          '✓ 1 − sin²θ = cos²θ',
          '✓ cos²θ × sin θ ÷ cos θ',
          '✓ = sin θ cos θ, as required',
        ]],
        ['Common mistakes', [
          'Working on both sides at once.',
        ]],
      ],
      tip: 'Never “do the same to both sides” of an identity you are proving. Work on one side only.',
    },
    'Trig equations from 0° to 360°': {
      s: 'Finding every angle between 0° and 360° that solves the equation.',
      steps: [
        'Rearrange to sin x = k, cos x = k or tan x = k',
        'Find the principal value (calculator or exact values)',
        'sin: second answer is 180° − x · cos: second answer is 360° − x · tan: add 180°',
        'For quadratics in sin x or cos x, factorise first, then solve each factor',
      ],
      facts: [
        'Exact values: sin 30° = ½, sin 45° = 1/√2, sin 60° = √3/2',
        'cos 30° = √3/2, cos 45° = 1/√2, cos 60° = ½',
        'tan 30° = 1/√3, tan 45° = 1, tan 60° = √3',
        'sin x and cos x can only be between −1 and 1',
      ],
      more: [
        ['Worked example', [
          '2 sin x = −1 → sin x = −½ → x = 210° or 330°.',
          'tan x = √3 → x = 60° or 240°.',
          '2cos²x − cos x − 1 = 0 → (2cos x + 1)(cos x − 1) = 0 → cos x = −½ (x = 120°, 240°) or cos x = 1 (x = 0°, 360°).',
        ]],
        ['Exam-style question', [
          'Solve 2cos²x + 3cos x − 2 = 0 for 0° ≤ x ≤ 360°. [4 marks]',
          '✓ (2cos x − 1)(cos x + 2) = 0',
          '✓ cos x = ½ (cos x = −2 has no solutions)',
          '✓ x = 60°',
          '✓ x = 300°',
        ]],
      ],
      figs: [
        ['', 'f-trig-solve', 'Draw y = k across the graph and count the crossings.'],
      ],
      tip: 'Sketch the graph from 0° to 360° and draw the horizontal line y = k. Count the crossings so you know how many answers to find.',
    },
  });

  add('fproof', {
    'Writing a geometric proof': {
      s: 'A clear chain of reasoning that uses known facts to show a result.',
      steps: [
        'Mark the diagram with what you know',
        'Write each step as a statement and a reason',
        'Use correct names for angle facts and circle theorems',
        'Finish with a sentence that states what was to be proved',
      ],
      facts: [
        'Circle theorems: angle at the centre is twice the angle at the circumference; angles in the same segment are equal; opposite angles in a cyclic quadrilateral add to 180°; tangent ⟂ radius; angle in a semicircle is 90°; alternate segment theorem',
        'Congruence: SSS, SAS, ASA, RHS',
        'Isosceles triangles are often made by two radii',
      ],
      more: [
        ['How to score full marks', [
          'State each fact with its reason (e.g. “angles in a triangle add up to 180°”); work logically towards the result; finish with a clear conclusion.',
          'Circle theorems and congruence conditions are allowed as reasons.',
        ]],
        ['Exam-style question', [
          'AB is a diameter of a circle centre O, and C is another point on the circle. Prove that angle ACB = 90°. [4 marks]',
          '✓ OA = OB = OC (radii), so triangles OAC and OBC are isosceles',
          '✓ Angle OCA = angle OAC = a and angle OCB = angle OBC = b',
          '✓ Angles in triangle ABC: 2a + 2b = 180°',
          '✓ So a + b = 90°: angle ACB = 90°',
        ]],
        ['Common mistakes', [
          'Using the result you are asked to prove as a reason.',
        ]],
      ],
      figs: [
        ['', 'm-circle-angles', ''],
        ['', 'm-circle-tangents', ''],
      ],
      tip: 'Every statement needs a reason. “Angle ABC = 2x” scores nothing without “angle at the centre is twice the angle at the circumference”.',
    },
  });

  add('fexam', {
    'How the papers work': {
      s: 'Two papers, each 1 hour 45 minutes and 80 marks.',
      steps: [
        'Paper 1: no calculator',
        'Paper 2: calculator allowed',
        'Both papers can test any topic',
        'Grades 9 to 4 are awarded; below grade 4 is unclassified',
      ],
      facts: [
        'June 2026 boundaries (out of 160): grade 9 = 133, 8 = 115, 7 = 98, 6 = 81, 5 = 64, 4 = 55',
        'Questions get harder through each paper',
      ],
      tip: 'Boundaries are much lower as a percentage than GCSE Maths: about 83% for a 9 and 34% for a 4. Every mark you can get counts.',
    },
    'Formulae to learn': {
      s: 'There is a formulae sheet in both papers, but several key results are not on it.',
      steps: [
        'Learn: dy/dx of axⁿ is naxⁿ⁻¹',
        'Learn: nCr and the binomial expansion of (a + b)ⁿ',
        'Learn: the exact values of sin, cos and tan for 0°, 30°, 45°, 60° and 90°',
        'Learn: the matrices for reflections, rotations and enlargements',
      ],
      facts: [
        'On the sheet: quadratic formula, Pythagoras, sin/cos/tan in a right-angled triangle, sine rule, cosine rule, area ½ab sin C',
        'Also on the sheet: tan θ = sin θ ÷ cos θ, sin²θ + cos²θ = 1, y − y₁ = m(x − x₁) and (x − a)² + (y − b)² = r²',
        'Plus trapezium area, prism volume, and circle area and circumference',
      ],
      figs: [
        ['', 'f-matrices', ''],
        ['', 'm-exact-trig', ''],
      ],
      tip: 'Having a formula on the sheet only helps if you can use it fast. Use the paper maker weekly so you rarely need to look.',
    },
    'Exam technique': {
      s: 'How to pick up marks you might otherwise miss.',
      steps: [
        'Show every step: method marks are available even if the answer is wrong',
        '“Show that” questions: write every line, ending with the result given',
        '“Hence” means use the previous part',
        'Give exact answers (fractions, surds) unless told to round',
      ],
      facts: [
        'Exact answers are expected on the non-calculator paper',
        'Use “f(a) = 0 so (x − a) is a factor” style conclusions',
      ],
      tip: 'If you get stuck on part (a) of a multi-part question, make up a sensible value and carry on: later parts can still score.',
    },
    'Common mistakes': {
      s: 'Slips that cost marks every year.',
      steps: [
        'Sign errors when substituting negatives: use brackets',
        'Forgetting the second solution of a trig equation',
        'Writing AB instead of BA for “A followed by B”',
        'Using the wrong centre for a circle tangent',
        'Putting x back into dy/dx instead of y',
      ],
      facts: [
        'Check answers by substituting back where possible',
        'Read the required form carefully: y = mx + c or ax + by + c = 0',
      ],
      more: [
        ['From AQA examiner reports', [
          'Not showing that a point lies on a curve or that a factor works (show the substitution).',
          'Losing marks by not using the second derivative or a gradient test to justify the nature of a stationary point.',
          'Matrix order errors in combined transformations.',
          'Giving only one solution to a trig equation in the interval.',
        ]],
      ],
      tip: 'Spend the last 5 minutes checking the questions you were least sure about, not re-reading easy ones.',
    },
  });
})();
