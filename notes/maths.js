/* Orbit: Maths notes (AQA GCSE Mathematics 8300, Higher tier).
   This file is the single source for the Maths notes: app.js starts with an empty MXN and
   applyExtraNotes() fills it from here (`maths: true`). Each subtopic has a summary (s), method
   steps, facts to know, worked examples, an exam-style question with mark-scheme ticks, common
   mistakes, diagrams (figs, drawn in notes/figs-maths.js) and a Grade 9 tip. The live model answers
   and the practice ladder are generated separately in app.js. */
(function () {
  const add = (topic, notes) => (window.ORBIT_NOTES = window.ORBIT_NOTES || []).push({ topic, notes, maths: true });

  add('mnum', {
    'Order of operations': {
      s: 'Work through a calculation in a fixed order so everyone gets the same answer.',
      steps: [
        '<b>B</b>rackets first',
        '<b>I</b>ndices (powers and roots)',
        '<b>D</b>ivision and <b>M</b>ultiplication, left to right',
        '<b>A</b>ddition and <b>S</b>ubtraction, left to right',
      ],
      facts: [
        'A fraction line acts like brackets: work out the whole top and the whole bottom first',
        '(−3)² = 9 but −3² = −9: the bracket matters',
      ],
      more: [
        ['Worked example', [
          '20 − 3 × (4 − 1)² = 20 − 3 × 3² = 20 − 3 × 9 = 20 − 27 = −7.',
          '(8 + 4) ÷ 2² = 12 ÷ 4 = 3.',
        ]],
        ['Exam-style question', [
          'Work out 5 + 3 × (8 − 2)² ÷ 4. [2 marks]',
          '✓ (8 − 2)² = 36, then 3 × 36 ÷ 4 = 27',
          '✓ 5 + 27 = 32',
        ]],
        ['Common mistakes', [
          'Working left to right: 2 + 3 × 4 is 14, not 20.',
          'On a calculator, use brackets for fractions: (5 + 7) ÷ (2 × 3).',
        ]],
      ],
      tip: 'Division and multiplication have equal priority: 12 ÷ 3 × 2 = 8, not 2. Work left to right.',
    },
    'Negative numbers': {
      s: 'Adding, subtracting, multiplying and dividing with negatives.',
      steps: [
        'Subtracting a negative is the same as adding: 5 − (−3) = 8',
        'Adding a negative is the same as subtracting: 5 + (−3) = 2',
        'Multiplying or dividing: same signs give a positive, different signs give a negative',
      ],
      facts: [
        'An even power of a negative is positive; an odd power stays negative',
      ],
      more: [
        ['Worked example', [
          '−6 − (−9) = −6 + 9 = 3.',
          '(−3)² = 9 but −3² = −9 (the power applies before the minus).',
          '−24 ÷ −4 × −2 = 6 × −2 = −12.',
        ]],
        ['Exam-style question', [
          'At 6 am the temperature was −7 °C. By noon it had risen by 12 °C. By midnight it had fallen by 9 °C from the noon value. What was the temperature at midnight? [2 marks]',
          '✓ −7 + 12 = 5 °C at noon',
          '✓ 5 − 9 = −4 °C',
        ]],
        ['Common mistakes', [
          'Typing −3² on a calculator gives −9: use brackets (−3)².',
        ]],
      ],
      tip: 'For temperature questions, draw a quick number line: it stops sign errors.',
    },
    'Fractions': {
      s: 'The four operations with fractions and mixed numbers.',
      steps: [
        'Turn mixed numbers into improper fractions first',
        'Adding or subtracting: make the denominators the same, then add or subtract the tops',
        'Multiplying: multiply the tops and multiply the bottoms',
        'Dividing: keep the first, change ÷ to ×, flip the second',
        'Simplify, and convert back to a mixed number if asked',
      ],
      more: [
        ['Worked example', [
          '2⅓ + 1¾ = 7/3 + 7/4 = 28/12 + 21/12 = 49/12 = 4 1/12.',
          '2⅖ ÷ 1⅕ = 12/5 ÷ 6/5 = 12/5 × 5/6 = 60/30 = 2.',
          'Fraction of an amount: 3/8 of 64 = 64 ÷ 8 × 3 = 24.',
        ]],
        ['Exam-style question', [
          'Work out 3⅓ ÷ 1⅞. Give your answer as a mixed number in its simplest form. [3 marks]',
          '✓ 10/3 ÷ 15/8',
          '✓ 10/3 × 8/15 = 80/45',
          '✓ = 16/9 = 1 7/9',
        ]],
        ['Common mistakes', [
          'Adding the denominators: 1/3 + 1/4 is not 2/7.',
          'Forgetting to convert mixed numbers before multiplying or dividing.',
        ]],
      ],
      tip: 'In “fraction of what is left” problems, multiply the fractions that are LEFT, not the fractions spent.',
    },
    'Decimals': {
      s: 'Calculating with decimals without a calculator.',
      steps: [
        'Multiplying: ignore the points, multiply, then put back the total number of decimal places',
        'Dividing: multiply both numbers by 10, 100… until you divide by a whole number',
        'Use a given fact: count how many times each number was ×10 or ÷10',
      ],
      more: [
        ['Worked example', [
          '0.3 × 0.07: 3 × 7 = 21, with 3 decimal places → 0.021.',
          '4.56 ÷ 0.3 = 45.6 ÷ 3 = 15.2.',
          'Given 23 × 47 = 1081, find 2.3 × 0.47: 1 + 2 = 3 decimal places → 1.081.',
        ]],
        ['Exam-style question', [
          'Given that 36 × 54 = 1944, work out (a) 3.6 × 5.4 (b) 1944 ÷ 0.54. [2 marks]',
          '✓ (a) 19.44',
          '✓ (b) 3600',
        ]],
        ['Common mistakes', [
          'Not lining up the decimal points when adding or subtracting in columns.',
          'Dividing by a decimal without first multiplying both numbers by the same power of 10.',
        ]],
      ],
      tip: 'Sense-check with an estimate: 0.3 × 0.2 must be smaller than both numbers.',
    },
    'Factors, multiples and primes': {
      s: 'Factors divide into a number; multiples are in its times table; primes have exactly two factors.',
      steps: [
        'Use a factor tree: split the number until every branch is a prime',
        'Write the primes in order, using index form: 2³ × 3 × 5',
        'To make a square, every prime power must be even; for a cube, a multiple of 3',
      ],
      facts: [
        '1 is not prime; 2 is the only even prime',
        'Primes to 50: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47',
        '1 is not prime; 2 is the only even prime.',
        'Square numbers have all-even powers in prime factor form; cube numbers have powers that are multiples of 3.',
      ],
      more: [
        ['Worked example', [
          '360 as a product of primes: 360 = 2 × 180 = 2 × 2 × 90 = 2 × 2 × 2 × 45 = 2³ × 3² × 5.',
          'Smallest number to multiply 360 by to make a square: powers must be even, so multiply by 2 × 5 = 10 (3600 = 60²).',
        ]],
        ['Exam-style question', [
          'Write 252 as a product of its prime factors. Give your answer in index form. [2 marks]',
          '✓ Correct method, e.g. a factor tree ending in 2, 2, 3, 3, 7',
          '✓ 2² × 3² × 7',
        ]],
        ['Common mistakes', [
          'Including 1 in the product, or leaving a non-prime (such as 9) at the end of a branch.',
        ]],
      ],
      figs: [
        ['', 'm-index-laws', 'Index form uses powers: 2 × 2 = 2².'],
      ],
      tip: 'Squaring a number in prime-factor form doubles every power: (2³ × 5)² = 2⁶ × 5².',
    },
    'HCF and LCM': {
      tip: 'For two positive integers, HCF × LCM equals their product. If the HCF is 6, the LCM is 180 and one number is 30, the other is 36. Check both factors: the product test alone does not guarantee the stated HCF.',
      s: 'Highest common factor and lowest common multiple.',
      steps: [
        'Write both numbers as products of primes (or use a Venn diagram)',
        'HCF: multiply the shared primes, each to its LOWEST power',
        'LCM: multiply every prime, each to its HIGHEST power',
      ],
      facts: [
        'HCF × LCM = the product of the two numbers',
        'Things that “happen together again” need the LCM; “largest equal groups” need the HCF',
      ],
      more: [
        ['Exam-style question', [
          'Find (a) the highest common factor and (b) the lowest common multiple of 60 and 72. [3 marks]',
          '✓ 60 = 2² × 3 × 5 and 72 = 2³ × 3²',
          '✓ (a) HCF = 2² × 3 = 12',
          '✓ (b) LCM = 2³ × 3² × 5 = 360',
        ]],
      ],
    },
  });

  add('mpow', {
    'Index laws': {
      s: 'Rules for multiplying, dividing and raising powers of the same base.',
      steps: [
        'Multiply: add the powers, aᵐ × aⁿ = aᵐ⁺ⁿ',
        'Divide: subtract the powers, aᵐ ÷ aⁿ = aᵐ⁻ⁿ',
        'Power of a power: multiply, (aᵐ)ⁿ = aᵐⁿ',
        'Numbers in front are multiplied or divided normally',
      ],
      facts: [
        'a¹ = a and a⁰ = 1',
        'To solve 2ⁿ = 4³ × 8, write everything as powers of 2',
        'a⁰ = 1 for any non-zero a; a¹ = a.',
      ],
      more: [
        ['Worked example', [
          '(3x²y)³ = 27x⁶y³.',
          '12a⁵b² ÷ 4a²b = 3a³b.',
          '2³ × 4² = 2³ × (2²)² = 2³ × 2⁴ = 2⁷.',
        ]],
        ['Exam-style question', [
          'Simplify fully (2x³y)⁴ ÷ 8x⁵y². [2 marks]',
          '✓ (2x³y)⁴ = 16x¹²y⁴',
          '✓ 16x¹²y⁴ ÷ 8x⁵y² = 2x⁷y²',
        ]],
        ['Common mistakes', [
          'Forgetting to raise the number to the power: (2x³)⁴ = 16x¹², not 2x¹² or 8x¹².',
        ]],
      ],
      figs: [
        ['', 'm-index-laws', 'The index laws, with an example of each.'],
      ],
      tip: 'Every part of the bracket gets the power: (3x²)³ = 27x⁶, not 3x⁶.',
    },
    'Negative and fractional indices': {
      s: 'Negative powers mean reciprocals; fractional powers mean roots.',
      steps: [
        'a⁻ⁿ = 1 ÷ aⁿ: flip it',
        'a^(1/n) = the nth root of a',
        'a^(m/n): take the root first, then the power',
        'Negative fractional power: flip, then root, then power',
      ],
      more: [
        ['Worked example', [
          '27^(−2/3) = 1 ÷ 27^(2/3) = 1 ÷ (∛27)² = 1 ÷ 9 = 1/9.',
          '(16/81)^(3/4) = (2/3)³ = 8/27.',
          'Solve 2ˣ = 1/32: 1/32 = 2⁻⁵, so x = −5.',
        ]],
        ['Exam-style question', [
          'Work out the value of (8/27)^(−2/3). Give your answer as a fraction. [2 marks]',
          '✓ Flip for the negative power: (27/8)^(2/3)',
          '✓ Cube root then square: (3/2)² = 9/4',
        ]],
        ['Common mistakes', [
          'Thinking a negative power makes the answer negative: 2⁻³ = 1/8, which is positive.',
        ]],
      ],
      figs: [
        ['', 'm-index-laws', 'Negative powers flip; fraction powers are roots.'],
      ],
      tip: 'Root first keeps the numbers small: 27^(2/3) = 3² = 9, rather than ∛729.',
    },
    'Simplifying surds': {
      s: 'A surd is a root that is not a whole number, such as √2. Leave it exact.',
      steps: [
        'Find the largest square factor: √48 = √16 × √3 = 4√3',
        'Add or subtract only like surds: 2√3 + 5√3 = 7√3',
        'Multiply: √a × √b = √(ab), and √a × √a = a',
        'Expand brackets exactly like algebra',
      ],
      facts: [
        'Square numbers to learn: 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144',
      ],
      more: [
        ['Worked example', [
          '√75 + √12 = 5√3 + 2√3 = 7√3.',
          '(3 + √2)(3 − √2) = 9 − 2 = 7.',
          '(2 + √5)² = 4 + 4√5 + 5 = 9 + 4√5.',
        ]],
        ['Exam-style question', [
          'Show that √48 + √27 can be written as 7√3. [2 marks]',
          '✓ √48 = √16 × √3 = 4√3 and √27 = √9 × √3 = 3√3',
          '✓ 4√3 + 3√3 = 7√3',
        ]],
        ['Common mistakes', [
          '√a + √b is not √(a + b).',
          'Forgetting the middle term when squaring a bracket with a surd.',
        ]],
      ],
      tip: '√(a + b) is NOT √a + √b: √(9 + 16) = 5, not 7.',
    },
    'Rationalising the denominator': {
      s: 'Removing a surd from the bottom of a fraction.',
      steps: [
        'Single surd: multiply top and bottom by that surd',
        'Bracket (a + √b): multiply top and bottom by (a − √b)',
        'The bottom becomes a² − b, a whole number',
        'Expand the top and simplify',
      ],
      more: [
        ['Worked example', [
          '6/√3 = 6√3/3 = 2√3.',
          '4/(3 − √5) = 4(3 + √5)/(9 − 5) = 4(3 + √5)/4 = 3 + √5.',
        ]],
        ['Exam-style question', [
          'Write 6/(√3 + 1) in the form a√3 + b, where a and b are integers. [3 marks]',
          '✓ Multiply top and bottom by (√3 − 1)',
          '✓ Denominator (√3 + 1)(√3 − 1) = 3 − 1 = 2',
          '✓ 6(√3 − 1)/2 = 3√3 − 3',
        ]],
        ['Common mistakes', [
          'Multiplying only the denominator: whatever you multiply the bottom by, multiply the top by too.',
          'Using the same sign: for √3 + 1 you multiply by √3 − 1.',
        ]],
      ],
      tip: 'Always check whether the final fraction cancels, e.g. 6√2 ÷ 4 = 3√2 ÷ 2.',
    },
    'Standard form': {
      s: 'A × 10ⁿ where 1 ≤ A < 10. Used for very big and very small numbers.',
      steps: [
        'Place the point after the first non-zero digit',
        'Count the places it moved: big numbers → positive power, small → negative',
        'Multiplying: multiply the numbers, add the powers',
        'Dividing: divide the numbers, subtract the powers',
        'Adding or subtracting: convert to ordinary numbers first',
        'Readjust if A is not between 1 and 10',
      ],
      more: [
        ['Worked example', [
          '(4 × 10⁵) × (6 × 10⁻²) = 24 × 10³ = 2.4 × 10⁴.',
          '(9 × 10⁸) ÷ (3 × 10⁻²) = 3 × 10¹⁰.',
          'Adding: 3.2 × 10⁴ + 5 × 10³ = 32 000 + 5000 = 37 000 = 3.7 × 10⁴.',
        ]],
        ['Exam-style question', [
          'The mass of an atom is 2.3 × 10⁻²³ g. Work out the mass of 6 × 10²³ of these atoms. Give your answer in standard form. [2 marks]',
          '✓ 2.3 × 6 = 13.8 and 10⁻²³ × 10²³ = 10⁰',
          '✓ 13.8 = 1.38 × 10¹ g',
        ]],
        ['Common mistakes', [
          'Leaving 24 × 10³ as the final answer: the first number must be between 1 and 10.',
        ]],
      ],
      tip: '23 × 10⁴ is not standard form: rewrite as 2.3 × 10⁵.',
    },
  });

  add('macc', {
    'Rounding and significant figures': {
      s: 'Rounding to decimal places or significant figures.',
      steps: [
        'Count to the digit you are rounding to',
        'Look at the next digit: 5 or more rounds up',
        'For s.f., the first significant figure is the first non-zero digit',
        'Keep place value: fill with zeros for big numbers',
      ],
      more: [
        ['Worked example', [
          '0.004 562 to 2 s.f. = 0.0046 (leading zeros are not significant).',
          '38 450 to 3 s.f. = 38 500.',
        ]],
        ['Exam-style question', [
          'Round 0.070 459 to (a) 3 significant figures (b) 2 decimal places. [2 marks]',
          '✓ (a) 0.0705',
          '✓ (b) 0.07',
        ]],
        ['Common mistakes', [
          'Dropping the place-value zeros: 38 450 to 1 s.f. is 40 000, not 4.',
        ]],
      ],
      tip: 'Zeros after rounding can be significant: 0.69997 to 3 s.f. is 0.700, not 0.7.',
    },
    'Estimation': {
      s: 'Round every number to 1 significant figure, then calculate.',
      steps: [
        'Round each number to 1 s.f.',
        'Calculate with the rounded numbers',
        'Dividing by a decimal: 600 ÷ 0.2 = 3000',
        'For roots, use the nearest square number',
      ],
      more: [
        ['Worked example', [
          'Estimate (4.87 × 61.2) ÷ 0.192: round to 1 s.f.: (5 × 60) ÷ 0.2 = 300 ÷ 0.2 = 1500.',
          'Say whether it is an overestimate: if numbers on top were rounded up and the bottom down, the estimate is too big.',
        ]],
        ['Exam-style question', [
          'Estimate the value of (19.6 × 4.12) ÷ 0.483. [3 marks]',
          '✓ Rounds each number to 1 s.f.: 20, 4 and 0.5',
          '✓ 20 × 4 = 80',
          '✓ 80 ÷ 0.5 = 160',
        ]],
        ['Common mistakes', [
          'Rounding to 1 decimal place instead of 1 significant figure.',
          'Treating ÷ 0.5 as halving: dividing by 0.5 doubles.',
        ]],
      ],
      tip: 'Over or underestimate? Look at which way each number was rounded and how it affects the answer (rounding a divisor UP makes the answer smaller).',
    },
    'Error intervals': {
      s: 'The range of values a rounded number could have been.',
      steps: [
        'Halve the unit it was rounded to',
        'Lower bound = value − half; upper bound = value + half',
        'Write lower ≤ x < upper',
      ],
      facts: [
        'Truncation: lower bound is the value itself; upper bound adds a whole unit',
      ],
      more: [
        ['Worked example', [
          'A length is 7.4 cm to 1 d.p.: 7.35 ≤ L < 7.45.',
          'Truncated to 1 d.p. as 7.4: 7.4 ≤ L < 7.5.',
          'A mass is 300 g to the nearest 10 g: 295 ≤ m < 305.',
        ]],
        ['Exam-style question', [
          'A length l is 230 cm, rounded to 2 significant figures. Write down the error interval for l. [2 marks]',
          '✓ 225 ≤ l',
          '✓ l < 235',
        ]],
        ['Common mistakes', [
          'Using ≤ at both ends: the upper bound uses <.',
        ]],
      ],
      figs: [
        ['', 'm-error-interval', 'Lower bound included (≤), upper bound not included (<).'],
      ],
      tip: 'The upper bound uses < not ≤: 7.5 would round up to 8, not 7.',
    },
    'Calculating with bounds': {
      s: 'Finding the largest and smallest possible results.',
      steps: [
        'Find the bounds of every measurement',
        'Add: upper + upper for the maximum',
        'Subtract: upper − lower for the maximum',
        'Multiply: upper × upper for the maximum',
        'Divide: upper ÷ lower for the maximum (and lower ÷ upper for the minimum)',
      ],
      facts: [
        'To maximise a ÷ b, use the upper bound of a and the lower bound of b. For a − b, maximise a and minimise b.',
      ],
      more: [
        ['Worked example', [
          'Speed = distance ÷ time. d = 100 m (nearest m), t = 12.5 s (1 d.p.).',
          'Upper bound of speed = upper distance ÷ lower time = 100.5 ÷ 12.45 = 8.07 m/s.',
          'Lower bound = 99.5 ÷ 12.55 = 7.93 m/s.',
          'To a suitable degree of accuracy: both round to 8 m/s (1 s.f.), so the speed is 8 m/s.',
        ]],
        ['Exam-style question', [
          'A rectangle is 8.4 cm long and 5.2 cm wide, both measured to 1 decimal place. Work out the upper bound of its area. [2 marks]',
          '✓ Upper bounds 8.45 and 5.25',
          '✓ 8.45 × 5.25 = 44.3625 cm²',
        ]],
        ['Common mistakes', [
          'Using 8.49 or 8.499… as the upper bound: it is 8.45.',
          'Using the upper bound of the denominator when you want the biggest answer to a division.',
        ]],
      ],
      tip: '“Suitable degree of accuracy”: round both bounds; the answer is the most accurate value they agree on.',
    },
  });

  add('mfdp', {
    'Fractions, decimals and percentages': {
      s: 'Converting between the three forms and ordering them.',
      steps: [
        'Fraction → decimal: divide top by bottom',
        'Decimal → percentage: × 100',
        'Percentage → fraction: put over 100 and simplify',
        'To order, convert everything to decimals',
      ],
      facts: [
        'A simplified fraction terminates only if its denominator has prime factors 2 and 5 only',
        'A fraction in simplest form gives a terminating decimal only if its denominator’s prime factors are 2 and/or 5.',
      ],
      more: [
        ['Worked example', [
          'Order 0.6, 5/8, 62%: 0.6, 0.625, 0.62 → 0.6, 62%, 5/8.',
          '3/40 as a decimal: 3 ÷ 40 = 0.075 = 7.5%.',
        ]],
        ['Exam-style question', [
          'Write these in order of size, smallest first: 0.38, 3/8, 37%, 0.4. [2 marks]',
          '✓ Converts to decimals: 0.38, 0.375, 0.37, 0.4',
          '✓ 37%, 3/8, 0.38, 0.4',
        ]],
        ['Common mistakes', [
          'Thinking a longer decimal is bigger: 0.4 is bigger than 0.38.',
          'Writing 3/8 as 0.38: it is 0.375.',
        ]],
      ],
      figs: [
        ['', 'm-fdp', 'Equivalents worth knowing by heart.'],
      ],
      tip: 'Learn the common ones: ⅛ = 0.125, ⅓ = 0.333…, ⅕ = 0.2, 3/8 = 0.375.',
    },
    'Recurring decimals': {
      s: 'Converting a recurring decimal to a fraction with algebra.',
      steps: [
        'Let x = the decimal',
        'Multiply by 10, 100 or 1000 so the recurring part lines up',
        'If a digit does not recur, also multiply to line that up',
        'Subtract the two equations so the recurring part cancels',
        'Solve for x and simplify',
      ],
      facts: [
        '0.ȧ = a/9; 0.ȧḃ = ab/99',
      ],
      more: [
        ['Worked example', [
          'Write 0.4̇5̇ (0.454545…) as a fraction: x = 0.4545…; 100x = 45.4545…; 99x = 45; x = 45/99 = 5/11.',
          '0.36̇ (0.3666…): 10x = 3.666…, 100x = 36.666…; 90x = 33; x = 33/90 = 11/30.',
        ]],
        ['Exam-style question', [
          'Prove algebraically that 0.4̇5̇ = 5/11. [3 marks]',
          '✓ x = 0.4545… and 100x = 45.4545…',
          '✓ 99x = 45',
          '✓ x = 45/99 = 5/11',
        ]],
        ['Common mistakes', [
          'Multiplying by the wrong power of 10: use 10ⁿ where n is the length of the repeating block.',
          'Multiplying by 10 when two digits recur: multiply by 100 so the recurring parts line up.',
          'Not simplifying the final fraction when the question asks for it.',
        ]],
      ],
      tip: '“Prove” questions need the full algebra: writing the answer alone scores nothing.',
    },
    'Product rule for counting': {
      s: 'If there are m ways to do one thing and n ways to do another, there are m × n ways to do both.',
      steps: [
        'List the choices for each position',
        'Deal with restrictions first (e.g. “must be odd”)',
        'Multiply the number of choices',
        'If items can’t repeat, reduce the choices each time',
      ],
      facts: [
        'Arranging n different items: n × (n − 1) × … × 1',
      ],
      more: [
        ['Worked example', [
          'A code has 2 letters then 3 digits: 26 × 26 × 10 × 10 × 10 = 676 000.',
          'Arrangements of 5 different books on a shelf: 5 × 4 × 3 × 2 × 1 = 120.',
          'If digits can’t repeat: 10 × 9 × 8 = 720 three-digit codes.',
        ]],
        ['Exam-style question', [
          'A code is 2 letters (A to Z) followed by 3 digits (0 to 9). Letters and digits can repeat. How many different codes are possible? [2 marks]',
          '✓ 26 × 26 × 10 × 10 × 10',
          '✓ 676 000',
        ]],
        ['Common mistakes', [
          'Adding the numbers of choices instead of multiplying them.',
        ]],
      ],
      tip: 'Pairs from a group (handshakes, matches): n(n − 1) ÷ 2, because each pair is counted twice.',
    },
  });

  add('malg', {
    'Simplifying expressions': {
      s: 'Collecting like terms and using index laws.',
      steps: [
        'Like terms have exactly the same letters and powers',
        'Add or subtract their coefficients, keeping the sign in front of each term',
        'Multiplying: numbers × numbers, letters with index laws',
      ],
      more: [
        ['Worked example', [
          '5a + 3b − 2a + b = 3a + 4b.',
          '4x²y × 3xy³ = 12x³y⁴.',
        ]],
        ['Key terms', [
          'An <b>expression</b> has no equals sign; an <b>equation</b> can be solved; a <b>formula</b> links variables; an <b>identity</b> (≡) is true for all values.',
        ]],
        ['Exam-style question', [
          'Simplify (a) 4a²b × 3ab³ (b) 5x − 2y − 3x + 7y. [2 marks]',
          '✓ (a) 12a³b⁴',
          '✓ (b) 2x + 5y',
        ]],
        ['Common mistakes', [
          'Combining unlike terms: x² + x is not x³.',
          'Losing the sign in front of a term when collecting: the sign belongs to the term after it.',
        ]],
      ],
      tip: 'x² and x are not like terms: 3x² + 2x does not simplify.',
    },
    'Substitution': {
      s: 'Replacing letters with numbers.',
      steps: [
        'Write the formula with brackets where each letter goes',
        'Put the numbers in',
        'Use the order of operations',
      ],
      more: [
        ['Worked example', [
          'v = u + at with u = 4, a = −2, t = 3: v = 4 + (−2)(3) = −2.',
          'E = ½mv² with m = 6, v = 3: E = 0.5 × 6 × 9 = 27.',
        ]],
        ['Exam-style question', [
          'v² = u² + 2as. Work out the positive value of v when u = 3, a = 2 and s = 4. [2 marks]',
          '✓ v² = 9 + 16 = 25',
          '✓ v = 5',
        ]],
        ['Common mistakes', [
          'Squaring a negative without brackets: if x = −3, x² = 9.',
          'Squaring a negative without brackets: (−3)² = 9.',
          'Forgetting to square-root at the end when the formula gives v².',
        ]],
      ],
      tip: 'Put negatives in brackets: if a = −3, a² = (−3)² = 9.',
    },
    'Expanding brackets': {
      s: 'Multiplying out brackets.',
      steps: [
        'Single bracket: multiply every term inside',
        'Double brackets: multiply each term by each term (FOIL or a grid)',
        'Triple brackets: expand two, then multiply by the third',
        'Collect like terms',
      ],
      more: [
        ['Worked example', [
          '(2x − 3)(x + 5) = 2x² + 10x − 3x − 15 = 2x² + 7x − 15.',
          '(x + 2)(x − 1)(x + 3): (x² + x − 2)(x + 3) = x³ + 4x² + x − 6.',
        ]],
        ['Exam-style question', [
          'Expand and simplify (x + 3)(x − 5)(2x + 1). [3 marks]',
          '✓ (x + 3)(x − 5) = x² − 2x − 15',
          '✓ Multiplies each term by (2x + 1)',
          '✓ 2x³ − 3x² − 32x − 15',
        ]],
        ['Common mistakes', [
          '(x + 3)² is not x² + 9: it is x² + 6x + 9.',
          'Forgetting the middle term: (x + 3)² is x² + 6x + 9, not x² + 9.',
        ]],
      ],
      tip: '(x + 3)² is (x + 3)(x + 3) = x² + 6x + 9, not x² + 9.',
    },
    'Factorising': {
      s: 'Putting an expression into brackets: the reverse of expanding.',
      steps: [
        'Find the HCF of the numbers',
        'Find the lowest power of each common letter',
        'Take these outside the bracket',
        'Check by expanding',
      ],
      more: [
        ['Worked example', [
          '12x²y − 18xy² = 6xy(2x − 3y).',
          'Check by expanding back.',
        ]],
        ['Exam-style question', [
          'Factorise fully 12x²y − 18xy². [2 marks]',
          '✓ Takes out a common factor',
          '✓ 6xy(2x − 3y)',
        ]],
        ['Common mistakes', [
          'Not factorising fully: 3xy(4x − 6y) still has a common factor of 2.',
        ]],
      ],
      tip: '“Factorise fully” means take out EVERY common factor: 6x² + 9x = 3x(2x + 3), not x(6x + 9).',
    },
    'Factorising quadratics': {
      s: 'Writing ax² + bx + c as two brackets.',
      steps: [
        'If a = 1: find two numbers that multiply to c and add to b',
        'If a > 1: find two numbers that multiply to ac and add to b',
        'Split the middle term with them, then factorise in pairs',
        'Look for a common factor first',
      ],
      more: [
        ['Worked example', [
          'x² − 2x − 15: two numbers that multiply to −15 and add to −2: −5 and 3. (x − 5)(x + 3).',
          '6x² + 7x − 3: ac = −18; numbers 9 and −2: 6x² + 9x − 2x − 3 = 3x(2x + 3) − 1(2x + 3) = (3x − 1)(2x + 3).',
        ]],
        ['Exam-style question', [
          'Factorise 3x² + 10x − 8. [2 marks]',
          '✓ Finds −2 and 12 (multiply to −24, add to 10)',
          '✓ (3x − 2)(x + 4)',
        ]],
        ['Common mistakes', [
          'Not checking by expanding: the middle term catches sign errors.',
        ]],
      ],
      tip: 'Check signs by expanding: it takes ten seconds and catches most errors.',
    },
    'Difference of two squares': {
      s: 'a² − b² = (a + b)(a − b).',
      steps: [
        'Check both terms are squares and there is a minus between them',
        'Square root each term',
        'Write (first + second)(first − second)',
      ],
      more: [
        ['Worked example', [
          'x² − 49 = (x + 7)(x − 7).',
          '9a² − 16b² = (3a + 4b)(3a − 4b).',
          '99² − 1 = (99 + 1)(99 − 1) = 100 × 98 = 9800.',
        ]],
        ['Exam-style question', [
          '(a) Factorise 4x² − 81. (b) Use factorising to work out 101² − 99² without a calculator. [3 marks]',
          '✓ (a) (2x − 9)(2x + 9)',
          '✓ (b) (101 − 99)(101 + 99)',
          '✓ = 2 × 200 = 400',
        ]],
        ['Common mistakes', [
          'Trying to factorise a sum: x² + 9 does not factorise.',
        ]],
      ],
      tip: 'Spot it inside bigger questions: x⁴ − 16 and 3x² − 12 (take out 3 first).',
    },
    'Rearranging formulae': {
      s: 'Changing the subject of a formula.',
      steps: [
        'Do the inverse operations in reverse order',
        'Remove fractions by multiplying both sides',
        'If the subject appears twice: collect those terms on one side, then factorise',
        'Squares ↔ square roots',
      ],
      more: [
        ['Worked example', [
          'Make x the subject of y = (3x + 2)/(x − 1): y(x − 1) = 3x + 2; xy − y = 3x + 2; xy − 3x = y + 2; x(y − 3) = y + 2; x = (y + 2)/(y − 3).',
          'Make r the subject of V = (4/3)πr³: r = ∛(3V/(4π)).',
        ]],
        ['Exam-style question', [
          'Make x the subject of 3(x + a) = bx + 5. [3 marks]',
          '✓ 3x + 3a = bx + 5',
          '✓ 3x − bx = 5 − 3a, so x(3 − b) = 5 − 3a',
          '✓ x = (5 − 3a)/(3 − b)',
        ]],
        ['Common mistakes', [
          'When the subject appears twice, collect the terms on one side and factorise.',
          'Leaving x on both sides: collect the x terms and factorise x out.',
        ]],
      ],
      tip: 'Subject appears twice? Get every term containing it on one side and factorise it out: x(y − 1) = …',
    },
    'Simplifying algebraic fractions': {
      s: 'Cancelling common factors in algebraic fractions.',
      steps: [
        'Factorise the top fully',
        'Factorise the bottom fully',
        'Cancel any brackets that appear on both',
      ],
      more: [
        ['Worked example', [
          '(x² − 9)/(x² + 5x + 6) = (x + 3)(x − 3)/((x + 2)(x + 3)) = (x − 3)/(x + 2).',
        ]],
        ['Exam-style question', [
          'Simplify fully (x² − 9)/(x² + x − 6). [3 marks]',
          '✓ Top: (x − 3)(x + 3)',
          '✓ Bottom: (x + 3)(x − 2)',
          '✓ (x − 3)/(x − 2)',
        ]],
        ['Common mistakes', [
          'Cancelling terms instead of factors: (x + 3)/3 is not x + 1.',
          'Cancelling terms instead of factors: you cannot cancel the x² in (x² − 9)/(x² + x − 6).',
        ]],
      ],
      tip: 'You can only cancel factors (whole brackets), never individual terms.',
    },
    'Adding and subtracting algebraic fractions': {
      s: 'Combining algebraic fractions into one.',
      steps: [
        'Find a common denominator (multiply the denominators if needed)',
        'Multiply each numerator by what its denominator was multiplied by',
        'Combine the numerators, taking care with minus signs',
        'Simplify; factorise the top if possible',
        'Dividing: keep, change, flip, then factorise and cancel',
      ],
      more: [
        ['Worked example', [
          '2/(x + 1) + 3/(x − 2) = [2(x − 2) + 3(x + 1)]/((x + 1)(x − 2)) = (5x − 1)/((x + 1)(x − 2)).',
          'Solve 3/(x + 1) + 2/x = 1: multiply by x(x + 1): 3x + 2(x + 1) = x(x + 1) → x² − 4x − 2 = 0, then use the formula.',
        ]],
        ['Exam-style question', [
          'Write 3/(x + 2) − 1/(x − 1) as a single fraction in its simplest form. [3 marks]',
          '✓ Common denominator (x + 2)(x − 1)',
          '✓ 3(x − 1) − (x + 2)',
          '✓ (2x − 5)/((x + 2)(x − 1))',
        ]],
        ['Common mistakes', [
          'Sign error when subtracting: −(x + 2) is −x − 2.',
        ]],
      ],
      tip: 'Put brackets round the second numerator when subtracting: −3(x + 1) = −3x − 3.',
    },
    'Identities and algebraic proof': {
      s: 'Proving something is always true using algebra.',
      steps: [
        'Use n for any integer; 2n is even, 2n + 1 is odd',
        'Consecutive integers: n, n + 1, n + 2',
        'Expand and simplify',
        'Factorise to show the property, e.g. 4(n + 2) is a multiple of 4',
        'Finish with a sentence that answers the question',
      ],
      facts: [
        '≡ means “identically equal”: true for every value',
        'For identities, expand and compare coefficients',
        'Even number: 2n. Odd number: 2n + 1. Consecutive: n, n + 1. Consecutive odds: 2n + 1, 2n + 3.',
        'Show a result for all n: an example isn’t a proof; a counter-example disproves a statement.',
      ],
      more: [
        ['Worked example', [
          'Prove the sum of three consecutive integers is a multiple of 3: n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1).',
          'Prove (2n + 1)² − (2n − 1)² is a multiple of 8: = (4n² + 4n + 1) − (4n² − 4n + 1) = 8n.',
        ]],
        ['Exam-style question', [
          'Prove that the sum of any three consecutive integers is a multiple of 3. [3 marks]',
          '✓ n + (n + 1) + (n + 2)',
          '✓ = 3n + 3',
          '✓ = 3(n + 1), which is a multiple of 3',
        ]],
        ['Common mistakes', [
          'Testing a few numbers: examples are not a proof.',
          'Missing the conclusion sentence.',
        ]],
      ],
      tip: 'Testing examples is not a proof. You must use general algebra.',
    },
  });

  add('meq', {
    'Linear equations': {
      s: 'Equations where x appears to the power 1.',
      steps: [
        'Expand any brackets',
        'Collect the x terms on the side with more x',
        'Collect the numbers on the other side',
        'Divide to find x',
      ],
      more: [
        ['Worked example', [
          '5(x − 2) = 3x + 6 → 5x − 10 = 3x + 6 → 2x = 16 → x = 8.',
          'Forming equations: angles x, 2x + 10 and 3x − 40 in a triangle: 6x − 30 = 180, x = 35.',
        ]],
        ['Exam-style question', [
          'Solve 5(2x − 3) = 3x + 13. [3 marks]',
          '✓ 10x − 15 = 3x + 13',
          '✓ 7x = 28',
          '✓ x = 4',
        ]],
        ['Common mistakes', [
          'Only multiplying the first term in the bracket.',
        ]],
      ],
      tip: 'Leave answers as fractions unless asked for decimals: x = 7/3 is exact.',
    },
    'Equations with fractions': {
      s: 'Equations with algebraic fractions.',
      steps: [
        'Multiply every term by the lowest common denominator',
        'Put brackets around numerators',
        'Expand, simplify and solve',
      ],
      more: [
        ['Worked example', [
          '(x + 3)/4 − (x − 1)/3 = 1: multiply by 12: 3(x + 3) − 4(x − 1) = 12 → 3x + 9 − 4x + 4 = 12 → −x = −1 → x = 1.',
        ]],
        ['Exam-style question', [
          'Solve (x + 4)/3 − (x − 2)/5 = 2. [3 marks]',
          '✓ Multiply every term by 15: 5(x + 4) − 3(x − 2) = 30',
          '✓ 2x + 26 = 30',
          '✓ x = 2',
        ]],
        ['Common mistakes', [
          'Not multiplying every term (including the right-hand side) by the common denominator.',
          'Forgetting to multiply the right-hand side by the common denominator.',
          'Sign error: −3(x − 2) = −3x + 6.',
        ]],
      ],
      tip: 'Multiply EVERY term, including the one with no fraction.',
    },
    'Solving quadratics by factorising': {
      s: 'Solving ax² + bx + c = 0 when it factorises.',
      steps: [
        'Rearrange so one side is 0',
        'Factorise',
        'Set each bracket equal to 0 and solve',
      ],
      more: [
        ['Worked example', [
          '2x² − 5x − 3 = 0 → (2x + 1)(x − 3) = 0 → x = −½ or x = 3.',
          'Rearrange to = 0 first: x² = 6x − 8 → x² − 6x + 8 = 0 → x = 2 or 4.',
        ]],
        ['Exam-style question', [
          'Solve 2x² − 5x − 12 = 0. [3 marks]',
          '✓ (2x + 3)(x − 4) = 0',
          '✓ x = −1.5',
          '✓ x = 4',
        ]],
        ['Common mistakes', [
          'Not rearranging to = 0 before factorising.',
          'Dividing by x and losing the solution x = 0.',
        ]],
      ],
      tip: 'Never divide by x: x² = 5x has two solutions, x = 0 and x = 5.',
    },
    'The quadratic formula': {
      s: 'x = (−b ± √(b² − 4ac)) ÷ 2a. Works for every quadratic. It is on the formula sheet.',
      steps: [
        'Rearrange to ax² + bx + c = 0',
        'Write down a, b and c, including signs',
        'Substitute carefully, using brackets for negatives',
        'Work out b² − 4ac first',
        'Find both answers (+ and −), then round',
      ],
      facts: [
        'b² − 4ac < 0: no real solutions; = 0: one repeated solution',
        'b² − 4ac > 0: two roots; = 0: one repeated root; < 0: no real roots.',
      ],
      more: [
        ['Worked example', [
          '3x² + 4x − 2 = 0: a = 3, b = 4, c = −2. x = (−4 ± √(16 + 24)) ÷ 6 = (−4 ± √40) ÷ 6 → x = 0.387 or x = −1.72 (3 s.f.).',
        ]],
        ['Exam-style question', [
          'Solve 3x² − 2x − 7 = 0. Give your answers to 2 decimal places. [3 marks]',
          '✓ x = (2 ± √(4 + 84)) ÷ 6',
          '✓ x = (2 ± √88) ÷ 6',
          '✓ x = 1.90 or x = −1.23',
        ]],
        ['Common mistakes', [
          'Getting −b² wrong on a calculator; write b² − 4ac separately first.',
          'Getting −b wrong when b is negative: here −b = +2.',
          'Dividing only the square root by 2a, not the whole top.',
        ]],
      ],
      tip: '“Give your answer to 2 d.p.” is the hint that it won’t factorise.',
    },
    'Completing the square': {
      s: 'Writing x² + bx + c as (x + p)² + q.',
      steps: [
        'Halve the coefficient of x: (x + b/2)²',
        'Subtract (b/2)² to cancel the extra term',
        'Add c and simplify',
        'If a ≠ 1, take a out of the x terms first',
      ],
      facts: [
        'Turning point of y = (x + p)² + q is (−p, q)',
        'To solve: rearrange to (x + p)² = k, then square root (±)',
      ],
      more: [
        ['Worked example', [
          'x² + 6x − 4 = (x + 3)² − 9 − 4 = (x + 3)² − 13. Turning point (−3, −13).',
          'Solve: (x + 3)² = 13 → x = −3 ± √13.',
          '2x² − 8x + 1 = 2(x² − 4x) + 1 = 2[(x − 2)² − 4] + 1 = 2(x − 2)² − 7.',
        ]],
        ['Exam-style question', [
          '(a) Write x² + 8x + 5 in the form (x + p)² + q. (b) Write down the turning point of y = x² + 8x + 5. [3 marks]',
          '✓ (x + 4)² − 16 + 5',
          '✓ (x + 4)² − 11',
          '✓ (b) (−4, −11)',
        ]],
        ['Common mistakes', [
          'Getting the sign of the turning point wrong: (x + 4)² gives x = −4.',
        ]],
      ],
      figs: [
        ['', 'm-quad-features', 'Completing the square gives the turning point.'],
      ],
      tip: 'Completing the square gives exact surd answers: x = −3 ± √5.',
    },
    'Linear simultaneous equations': {
      s: 'Two equations, two unknowns.',
      steps: [
        'Line up x, y and numbers',
        'Multiply one or both equations so a letter has matching coefficients',
        'Same signs: subtract; different signs: add',
        'Solve for one letter, then substitute back',
        'Check in the other equation',
      ],
      more: [
        ['Worked example', [
          '3x + 2y = 16 and 5x − 2y = 8: add → 8x = 24 → x = 3; then 9 + 2y = 16 → y = 3.5.',
          'Context: 2 adult and 3 child tickets cost £27; 1 adult and 2 child cost £16. Let a and c: 2a + 3c = 27; 2a + 4c = 32 → c = 5, a = 6.',
        ]],
        ['Exam-style question', [
          'Solve 3x + 2y = 16 and 5x − 3y = 14. [4 marks]',
          '✓ Makes y coefficients match: 9x + 6y = 48 and 10x − 6y = 28',
          '✓ Adds: 19x = 76',
          '✓ x = 4',
          '✓ y = 2',
        ]],
        ['Common mistakes', [
          'Adding when the signs are the same (subtract), or subtracting when they differ (add).',
        ]],
      ],
      tip: 'For word problems, define the letters first: “let a = cost of an adult ticket”.',
    },
    'Linear and quadratic simultaneous equations': {
      s: 'A line and a curve: up to two points of intersection.',
      steps: [
        'Rearrange the linear equation for x or y',
        'Substitute into the quadratic',
        'Rearrange to = 0 and solve',
        'Substitute each x back into the LINEAR equation to find y',
        'Pair the answers correctly',
      ],
      more: [
        ['Worked example', [
          'y = x + 1 and x² + y² = 13: x² + (x + 1)² = 13 → 2x² + 2x − 12 = 0 → x² + x − 6 = 0 → x = 2 or −3; y = 3 or −2. Points (2, 3) and (−3, −2).',
        ]],
        ['Exam-style question', [
          'Solve the simultaneous equations y = x + 1 and x² + y² = 13. [5 marks]',
          '✓ x² + (x + 1)² = 13',
          '✓ 2x² + 2x − 12 = 0, so x² + x − 6 = 0',
          '✓ (x + 3)(x − 2) = 0',
          '✓ x = 2, y = 3',
          '✓ x = −3, y = −2',
        ]],
        ['Common mistakes', [
          'Giving only x values: always find the matching y values.',
          'Squaring (x + 1) as x² + 1.',
          'Not pairing each x with its own y value.',
        ]],
      ],
      tip: 'Give answers as pairs: x = 2, y = 5 and x = −1, y = −4.',
    },
    'Linear inequalities': {
      s: 'Solving like equations, but with an inequality sign.',
      steps: [
        'Solve as if it were an equation',
        'If you multiply or divide by a negative, FLIP the sign',
        'Double inequalities: do the same to all three parts',
        'Show on a number line: open circle for < >, filled for ≤ ≥',
      ],
      more: [
        ['Worked example', [
          '−3 < 2x + 1 ≤ 9 → −4 < 2x ≤ 8 → −2 < x ≤ 4. Integers: −1, 0, 1, 2, 3, 4.',
        ]],
        ['Exam-style question', [
          'Find all the integer values of n such that −3 ≤ 2n + 1 < 7. [3 marks]',
          '✓ −4 ≤ 2n < 6',
          '✓ −2 ≤ n < 3',
          '✓ −2, −1, 0, 1, 2',
        ]],
        ['Common mistakes', [
          'Multiplying or dividing by a negative without reversing the inequality sign.',
          'Forgetting to reverse the sign when multiplying or dividing by a negative.',
        ]],
      ],
      figs: [
        ['', 'm-numberline', 'Open circle: not included. Filled circle: included.'],
      ],
      tip: 'Integer questions: list values carefully at the ends, checking < versus ≤.',
    },
    'Quadratic inequalities': {
      s: 'Solving quadratics with < or >.',
      steps: [
        'Rearrange to quadratic < 0 or > 0',
        'Find the roots by factorising',
        'Sketch the u-shaped curve',
        '< 0: between the roots (a < x < b)',
        '> 0: outside the roots (x < a or x > b)',
      ],
      more: [
        ['Worked example', [
          'x² − x − 12 > 0 → (x − 4)(x + 3) > 0. Roots −3 and 4; the curve is above the axis outside the roots: x < −3 or x > 4.',
          'x² ≤ 25 → −5 ≤ x ≤ 5.',
        ]],
        ['Exam-style question', [
          'Solve x² − 3x − 10 > 0. [3 marks]',
          '✓ Critical values from (x − 5)(x + 2) = 0: x = 5 and x = −2',
          '✓ Sketch: above the axis means outside the roots',
          '✓ x < −2 or x > 5',
        ]],
        ['Common mistakes', [
          'Writing x > ±5 for x² > 25: it is x < −5 or x > 5.',
        ]],
      ],
      figs: [
        ['', 'm-quad-ineq', 'Below the axis (< 0): between the roots. Above (> 0): outside them.'],
      ],
      tip: 'Always sketch: it takes five seconds and shows which region you need.',
    },
    'Inequalities and regions': {
      s: 'Showing inequalities as shaded regions on a graph.',
      steps: [
        'Draw each boundary line (replace the sign with =)',
        'Solid line for ≤ or ≥; dashed for < or >',
        'Test a point such as (0, 0) to decide which side to shade',
        'Label the region that satisfies all of them',
      ],
      facts: [
        'Solid line: ≤ or ≥ (included). Dashed line: < or > (not included).',
      ],
      more: [
        ['Worked example', [
          'Shade y ≥ 1, x + y < 6 and y ≤ 2x: draw y = 1 (solid), x + y = 6 (dashed) and y = 2x (solid), then find the region satisfying all three.',
        ]],
        ['Exam-style question', [
          'Shade the region that satisfies y ≥ 1, x + y < 6 and y ≤ 2x. Label it R. [4 marks]',
          '✓ y = 1 drawn solid',
          '✓ x + y = 6 drawn dashed',
          '✓ y = 2x drawn solid',
          '✓ Correct region labelled R',
        ]],
        ['Common mistakes', [
          'Using a solid line for < or >: those need a dashed line.',
        ]],
      ],
      figs: [
        ['', 'm-regions', 'Solid line for ≤ or ≥; dashed for < or >. Test a point to pick the side.'],
      ],
      tip: 'Points on a dashed line are NOT included.',
    },
    'Iteration': {
      s: 'Finding an approximate solution by repeatedly using a formula.',
      steps: [
        'Rearrange the equation into the form x = …',
        'Put x₀ into the formula to get x₁',
        'Use ANS on your calculator to repeat',
        'Stop when the values agree to the accuracy needed',
      ],
      facts: [
        'A sign change in f(x) between two values shows a root lies between them',
      ],
      more: [
        ['Worked example', [
          'Show x³ + 4x − 1 = 0 has a root between 0 and 1: f(0) = −1, f(1) = 4; a sign change means a root.',
          'Use xₙ₊₁ = (1 − xₙ³)/4 with x₀ = 0.2: x₁ = 0.248, x₂ = 0.2462, x₃ = 0.2463.',
        ]],
        ['Exam-style question', [
          '(a) Show that x³ − 5x + 1 = 0 has a solution between 0 and 1. (b) Use xₙ₊₁ = (xₙ³ + 1) ÷ 5 with x₀ = 0 to find x₃ to 5 decimal places. [4 marks]',
          '✓ (a) At x = 0: 1 (positive); at x = 1: −3 (negative)',
          '✓ Sign change, so there is a solution between 0 and 1',
          '✓ (b) x₁ = 0.2, x₂ = 0.2016',
          '✓ x₃ = 0.20164',
        ]],
        ['Common mistakes', [
          'Rounding each step: keep full values on the calculator (use ANS).',
          'Not stating “sign change” and the conclusion in (a).',
        ]],
      ],
      tip: 'Type the formula once using ANS, then keep pressing = to get x₂, x₃, …',
    },
  });

  add('mseq', {
    'Linear sequences': {
      s: 'Sequences that go up or down by the same amount each time.',
      steps: [
        'Find the common difference d: the nth term starts dn',
        'Compare dn with the sequence to find the adjustment',
        'nth term = dn + (first term − d)',
      ],
      more: [
        ['Worked example', [
          '5, 9, 13, 17: difference 4, so 4n; 4n + 1. Is 101 in the sequence? 4n + 1 = 101 → n = 25, yes.',
        ]],
        ['Exam-style question', [
          '(a) Find the nth term of 7, 11, 15, 19 … (b) Is 101 a term in the sequence? Give a reason. [3 marks]',
          '✓ (a) 4n + 3',
          '✓ (b) 4n + 3 = 101 gives n = 24.5',
          '✓ Not a whole number, so 101 is not a term',
        ]],
        ['Common mistakes', [
          'Writing n + 4 instead of 4n: the difference goes in front of n.',
        ]],
      ],
      figs: [
        ['', 'm-sequences', 'Types of sequence and how to spot them.'],
      ],
      tip: 'To check whether a number is in the sequence, set the nth term equal to it: n must be a positive whole number.',
    },
    'Quadratic sequences': {
      s: 'Sequences with a constant second difference.',
      steps: [
        'Find the first differences, then the second differences',
        'Halve the second difference: that is a (in an²)',
        'Subtract an² from each term',
        'Find the nth term of what is left (linear)',
        'Add the parts together',
      ],
      more: [
        ['Worked example', [
          '4, 9, 18, 31, 48: first differences 5, 9, 13, 17; second difference 4, so 2n².',
          'Subtract 2n² (2, 8, 18, 32, 50): leaves 2, 1, 0, −1, −2 = −n + 3.',
          'nth term = 2n² − n + 3.',
        ]],
        ['Exam-style question', [
          'Find the nth term of 4, 9, 18, 31, 48 … [3 marks]',
          '✓ Second difference 4, so 2n²',
          '✓ Sequence − 2n²: 2, 1, 0, −1, −2, which is −n + 3',
          '✓ 2n² − n + 3',
        ]],
        ['Common mistakes', [
          'Using the second difference as the coefficient of n²: halve it.',
          'Using the second difference as the n² coefficient: halve it.',
        ]],
      ],
      tip: 'Check your nth term with the 1st and 3rd terms before moving on.',
    },
    'Geometric and other sequences': {
      s: 'Geometric sequences multiply by a common ratio; Fibonacci-type add the previous two terms.',
      steps: [
        'Geometric: ratio r = any term ÷ the term before',
        'nth term = ar^(n−1)',
        'Fibonacci-type: each term = the sum of the two before',
      ],
      facts: [
        'Special sequences: square numbers, cube numbers, triangular numbers 1, 3, 6, 10…',
      ],
      more: [
        ['Worked example', [
          'Geometric: 3, 6, 12, 24: multiply by 2; nth term 3 × 2ⁿ⁻¹.',
          'Fibonacci-type: a, b, a + b, a + 2b…: given terms 3 and 18 are the 2nd and 5th, form equations.',
          'Surd sequence: √2, 2, 2√2, 4: ratio √2.',
        ]],
        ['Exam-style question', [
          'A geometric sequence starts 2√3, 6, 6√3, 18 … (a) Find the common ratio. (b) Find the 6th term. [3 marks]',
          '✓ (a) 6 ÷ 2√3 = √3',
          '✓ (b) 18 × √3 = 18√3, then 18√3 × √3',
          '✓ = 54',
        ]],
      ],
      tip: 'With unknown first terms, write every term in terms of p and q, then form equations.',
    },
    'Function notation': {
      s: 'f(x) is a rule that takes an input x and gives an output.',
      steps: [
        'f(3): replace every x with 3',
        'f(x) = 7: solve the equation',
        'f(2x): replace every x with (2x)',
      ],
      more: [
        ['Worked example', [
          'f(x) = 3x − 5: f(4) = 7; solve f(x) = 10 → x = 5.',
        ]],
        ['Exam-style question', [
          'f(x) = 2x² − 3. (a) Find f(−2). (b) Solve f(x) = 15. [3 marks]',
          '✓ (a) 2(−2)² − 3 = 5',
          '✓ (b) 2x² = 18',
          '✓ x = 3 or x = −3',
        ]],
        ['Common mistakes', [
          'Forgetting the negative square root.',
        ]],
      ],
      tip: 'f(x) = g(x) means set the two expressions equal and solve.',
    },
    'Composite and inverse functions': {
      s: 'fg(x) means do g first, then f. The inverse undoes a function.',
      steps: [
        'fg(x): put g(x) into f in place of x',
        'Inverse: write y = f(x)',
        'Rearrange to make x the subject',
        'Replace y with x and write f⁻¹(x) =',
      ],
      more: [
        ['Worked example', [
          'f(x) = 2x + 1, g(x) = x²: fg(x) = f(x²) = 2x² + 1; gf(x) = (2x + 1)².',
          'Inverse of f(x) = (x + 4)/3: y = (x + 4)/3 → x = 3y − 4 → f⁻¹(x) = 3x − 4.',
        ]],
        ['Exam-style question', [
          'f(x) = 3x − 1 and g(x) = x². (a) Find fg(2). (b) Find f⁻¹(x). [3 marks]',
          '✓ (a) g(2) = 4, f(4) = 11',
          '✓ (b) y = 3x − 1 → x = (y + 1) ÷ 3',
          '✓ f⁻¹(x) = (x + 1)/3',
        ]],
        ['Common mistakes', [
          'fg(x) means do g first, then f.',
          'Doing fg(x) in the wrong order: g is applied first.',
        ]],
      ],
      figs: [
        ['', 'm-fn-machine', ''],
      ],
      tip: 'Order matters: fg(x) is usually different from gf(x). Work from the inside out.',
    },
  });

  add('mgr', {
    'Gradient and y = mx + c': {
      s: 'In y = mx + c, m is the gradient and c is the y-intercept.',
      steps: [
        'Gradient = change in y ÷ change in x',
        'Rearrange to y = … to read off m and c',
        'Crosses the y-axis where x = 0; the x-axis where y = 0',
      ],
      more: [
        ['Worked example', [
          'Gradient between (2, 5) and (6, 13) = (13 − 5) ÷ (6 − 2) = 2.',
          'In 2y = 6x − 4, rearrange: y = 3x − 2; gradient 3, y-intercept −2.',
        ]],
        ['Exam-style question', [
          'Find the gradient and the y-intercept of the line 4x + 2y = 10. [2 marks]',
          '✓ Rearrange: y = −2x + 5',
          '✓ Gradient −2, y-intercept (0, 5)',
        ]],
        ['Common mistakes', [
          'Reading m from 4x + 2y = 10 without making y the subject first.',
        ]],
      ],
      figs: [
        ['', 'm-y-mx-c', 'Gradient = up ÷ across. c is where the line crosses the y-axis.'],
      ],
      tip: 'A line going down from left to right has a negative gradient.',
    },
    'Equation of a line': {
      tip: 'A line perpendicular to one with gradient 2/3 has gradient −3/2. Through (4, −1) it is y + 1 = −3/2(x − 4). Check the point before expanding. A line perpendicular to a horizontal line is vertical, so use x = constant.',
      s: 'Finding y = mx + c from given information.',
      steps: [
        'Find the gradient m (from two points if needed)',
        'Substitute one point into y = mx + c',
        'Solve for c',
        'Write the equation',
      ],
      facts: [
        'Alternative: y − y₁ = m(x − x₁)',
        'Intersection of two lines: set them equal',
      ],
      more: [
        ['Exam-style question', [
          'Find the equation of the line through (2, 7) and (5, 16). [3 marks]',
          '✓ Gradient = (16 − 7) ÷ (5 − 2) = 3',
          '✓ 7 = 3 × 2 + c, so c = 1',
          '✓ y = 3x + 1',
        ]],
        ['Common mistakes', [
          'Mixing up the order of the points: subtract in the same order top and bottom.',
        ]],
      ],
    },
    'Parallel and perpendicular lines': {
      s: 'Parallel lines have equal gradients; perpendicular gradients multiply to −1.',
      steps: [
        'Parallel: use the same m',
        'Perpendicular: negative reciprocal, m → −1/m',
        'Substitute the given point to find c',
      ],
      facts: [
        'Perpendicular bisector: through the midpoint, with the perpendicular gradient',
        'Parallel lines have equal gradients; perpendicular gradients multiply to −1.',
      ],
      more: [
        ['Worked example', [
          'Perpendicular to y = 4x − 1 through (8, 3): gradient −¼; 3 = −2 + c → c = 5 → y = −¼x + 5.',
        ]],
        ['Exam-style question', [
          'Line L passes through (4, 1) and is perpendicular to y = 2x − 3. Find the equation of L. [3 marks]',
          '✓ Perpendicular gradient = −½',
          '✓ 1 = −½ × 4 + c, so c = 3',
          '✓ y = −½x + 3',
        ]],
        ['Common mistakes', [
          'Only flipping or only changing the sign: the perpendicular gradient is the negative reciprocal.',
        ]],
      ],
      tip: 'Negative reciprocal of 2/3 is −3/2: flip AND change sign.',
    },
    'Quadratic graphs and turning points': {
      s: 'Parabolas: u-shaped if the x² coefficient is positive, n-shaped if negative.',
      steps: [
        'Roots: solve y = 0',
        'y-intercept: put x = 0',
        'Turning point: complete the square, (x + p)² + q gives (−p, q)',
        'Line of symmetry: halfway between the roots',
      ],
      more: [
        ['Worked example', [
          'y = x² − 4x − 5: roots from (x − 5)(x + 1) = 0 → x = 5, −1; y-intercept −5; turning point from (x − 2)² − 9 → (2, −9).',
        ]],
        ['Exam-style question', [
          'Sketch y = x² − 6x + 8. Label the roots, the y-intercept and the turning point. [4 marks]',
          '✓ Roots x = 2 and x = 4',
          '✓ y-intercept (0, 8)',
          '✓ x² − 6x + 8 = (x − 3)² − 1, so turning point (3, −1)',
          '✓ ∪-shaped sketch through these points',
        ]],
      ],
      figs: [
        ['', 'm-quad-features', 'The features to label on any quadratic sketch.'],
      ],
      tip: 'Reading roots from a graph: find where the curve crosses the x-axis.',
    },
    'Cubic, reciprocal and exponential graphs': {
      s: 'Recognise and sketch the standard graph shapes.',
      steps: [
        'Cubic (x³): S-shaped; roots where each bracket = 0',
        'Reciprocal (1/x): two branches, asymptotes on the axes',
        'Exponential (kˣ): passes through (0, 1), never touches the x-axis',
      ],
      facts: [
        'For y = abˣ, a is the y-intercept and b is the growth factor',
        'Cubic y = x³: S-shape through the origin. Reciprocal y = 1/x: two curves with asymptotes on both axes. Exponential y = kˣ (k > 1): passes through (0, 1), grows rapidly, never touches the x-axis.',
      ],
      more: [
        ['Exam-style question', [
          '(a) Write down where y = 3 × 2ˣ crosses the y-axis. (b) Describe what happens to y as x becomes very negative. [2 marks]',
          '✓ (a) (0, 3)',
          '✓ (b) y gets closer and closer to 0 but never reaches it',
        ]],
        ['Common mistakes', [
          'Drawing an exponential graph crossing the x-axis.',
        ]],
      ],
      figs: [
        ['', 'm-graph-shapes', 'Recognise each shape from its equation.'],
      ],
      tip: 'Sketch questions: label the intercepts and asymptotes.',
    },
    'Trigonometric graphs': {
      s: 'The graphs of sin x, cos x and tan x.',
      steps: [
        'sin: starts at 0, max 1 at 90°, repeats every 360°',
        'cos: starts at 1, min −1 at 180°, repeats every 360°',
        'tan: 0 at 0°, asymptotes at 90° and 270°, repeats every 180°',
        'Use symmetry to find second solutions',
      ],
      facts: [
        'sin x = k: x and 180° − x',
        'cos x = k: x and 360° − x',
        'tan x = k: x and x + 180°',
        'y = sin x: starts at 0, max 1 at 90°, period 360°. y = cos x: starts at 1, min −1 at 180°. y = tan x: asymptotes at 90° and 270°, period 180°.',
        'Use symmetry to find other solutions: if sin x = 0.5, x = 30° or 150°.',
      ],
      more: [
        ['Exam-style question', [
          'Find all the values of x between 0° and 360° for which sin x = −0.5. [2 marks]',
          '✓ 210°',
          '✓ 330°',
        ]],
        ['Common mistakes', [
          'Giving only the calculator answer (−30°), which is outside the range.',
        ]],
      ],
      figs: [
        ['', 'm-trig-graphs', 'sin and cos repeat every 360°; tan every 180°, with asymptotes at 90° and 270°.'],
      ],
      tip: 'Sketch the graph and draw the horizontal line y = k: count where it crosses.',
    },
    'Equation of a circle and tangents': {
      s: 'x² + y² = r² is a circle centre (0, 0), radius r.',
      steps: [
        'Radius = √(the number on the right)',
        'Tangent: find the gradient of the radius to the point',
        'The tangent gradient is its negative reciprocal',
        'Use the point to find the equation',
      ],
      more: [
        ['Worked example', [
          'Tangent to x² + y² = 25 at (3, 4): radius gradient 4/3, so tangent gradient −3/4; 4 = −9/4 + c → c = 25/4 → y = −¾x + 25/4.',
        ]],
        ['Exam-style question', [
          'The point P(−5, 12) lies on the circle x² + y² = 169. Find the equation of the tangent at P. [4 marks]',
          '✓ Gradient of OP = 12 ÷ −5 = −12/5',
          '✓ Tangent gradient = 5/12',
          '✓ y − 12 = 5/12(x + 5)',
          '✓ 12y = 5x + 169 (or equivalent)',
        ]],
        ['Common mistakes', [
          'Using the radius gradient for the tangent instead of the negative reciprocal.',
        ]],
      ],
      figs: [
        ['', 'm-circle-tangent', 'The tangent is perpendicular to the radius.'],
      ],
      tip: 'The tangent meets the radius at 90°: this is the whole method.',
    },
    'Graph transformations': {
      s: 'How changing the equation moves the graph.',
      steps: [
        'f(x) + a: up a',
        'f(x + a): LEFT a (opposite to the sign)',
        '−f(x): reflect in the x-axis',
        'f(−x): reflect in the y-axis',
      ],
      facts: [
        'y = f(x) + a: up a. y = f(x + a): left a. y = −f(x): reflect in the x-axis. y = f(−x): reflect in the y-axis.',
      ],
      more: [
        ['Exam-style question', [
          'y = f(x) has a turning point at (3, −2). Write down the turning point of (a) y = f(x) + 5 (b) y = f(x − 4) (c) y = −f(x). [3 marks]',
          '✓ (a) (3, 3)',
          '✓ (b) (7, −2)',
          '✓ (c) (3, 2)',
        ]],
        ['Common mistakes', [
          'f(x + 3) moves the graph left, not right.',
          'Moving f(x − 4) left: it moves right 4.',
        ]],
      ],
      figs: [
        ['', 'm-transform-graphs', 'Changes outside the bracket move y; inside the bracket move x the “wrong” way.'],
      ],
      tip: 'Changes inside the bracket affect x and work “backwards”; changes outside affect y as expected.',
    },
    'Distance-time and velocity-time graphs': {
      s: 'Real-life graphs of motion.',
      steps: [
        'Distance-time: gradient = speed; flat = stationary',
        'Velocity-time: gradient = acceleration',
        'Velocity-time: area under the graph = distance travelled',
        'Split the area into triangles, rectangles and trapeziums',
      ],
      more: [
        ['Worked example', [
          'Velocity–time: from 0 to 12 m/s in 4 s then constant for 6 s: acceleration = 3 m/s²; distance = ½ × 4 × 12 + 6 × 12 = 24 + 72 = 96 m.',
        ]],
        ['Exam-style question', [
          'A car accelerates uniformly from rest to 20 m/s in 8 s, then travels at 20 m/s for 12 s. Work out (a) the acceleration (b) the total distance travelled. [4 marks]',
          '✓ (a) 20 ÷ 8 = 2.5 m/s²',
          '✓ (b) Area of triangle ½ × 8 × 20 = 80 m',
          '✓ Area of rectangle 12 × 20 = 240 m',
          '✓ Total 320 m',
        ]],
        ['Common mistakes', [
          'Using the gradient of a velocity–time graph for distance: distance is the area.',
        ]],
      ],
      figs: [
        ['', 'distance-time', 'Distance–time: gradient = speed.'],
        ['', 'velocity-time', 'Velocity–time: gradient = acceleration, area = distance.'],
      ],
      tip: 'Average speed = TOTAL distance ÷ TOTAL time.',
    },
    'Gradients and areas under curves': {
      s: 'Estimating rates of change and areas for curved graphs.',
      steps: [
        'Gradient at a point: draw a tangent, find its gradient',
        'Average rate of change: gradient of the chord between two points',
        'Area: split into trapeziums of equal width and add them',
      ],
      facts: [
        'Trapezium area = ½(a + b)h',
      ],
      more: [
        ['Worked example', [
          'Estimate the area under a curve with the trapezium rule: split into strips, area of each = ½(a + b)h, then add. State whether it is an over- or underestimate (curve concave up → overestimate).',
          'Instantaneous rate of change: draw a tangent and find its gradient; give units (m/s², for example).',
        ]],
        ['Exam-style question', [
          'A velocity–time curve passes through (0, 0), (2, 6), (4, 10) and (6, 12), with t in seconds and v in m/s. Use 3 strips of equal width to estimate the distance travelled in 6 s. Is this an underestimate or an overestimate? [4 marks]',
          '✓ ½ × 2 × (0 + 6) + ½ × 2 × (6 + 10) + ½ × 2 × (10 + 12)',
          '✓ = 6 + 16 + 22',
          '✓ = 44 m',
          '✓ Underestimate: the curve lies above the straight tops of the trapezia',
        ]],
        ['Common mistakes', [
          'Forgetting units: area under a velocity–time graph is a distance in metres.',
        ]],
      ],
      figs: [
        ['', 'm-grad-area', 'Gradient at a point: tangent. Area: trapezia.'],
      ],
      tip: 'If the curve bends upwards, trapeziums overestimate the area.',
    },
  });

  add('mrat', {
    'Simplifying ratios': {
      tip: 'To combine A:B = 3:4 with B:C = 6:5, match B using the LCM of 4 and 6. This gives 9:12:10. If the total is 155, divide by 31 parts before multiplying by each share.',
      s: 'Write ratios in their simplest whole-number form.',
      steps: [
        'Make the units the same',
        'Remove decimals or fractions by multiplying',
        'Divide every part by the HCF',
      ],
      facts: [
        '1 : n form: divide both parts by the first number',
      ],
      more: [
        ['Exam-style question', [
          'Write 1.2 kg : 450 g in its simplest form. [2 marks]',
          '✓ Same units: 1200 : 450',
          '✓ 8 : 3',
        ]],
        ['Common mistakes', [
          'Simplifying without converting to the same units first.',
        ]],
      ],
    },
    'Sharing in a ratio': {
      s: 'Dividing an amount in a given ratio.',
      steps: [
        'Add the parts to get the total number of parts',
        'Divide the amount by the total parts: one part',
        'Multiply by each share',
      ],
      more: [
        ['Worked example', [
          'Share £360 in the ratio 2 : 3 : 7: 12 parts, 1 part = £30 → £60, £90, £210.',
          'The difference between two shares in 3 : 8 is £45: 5 parts = £45, 1 part = £9, total = 11 × 9 = £99.',
        ]],
        ['Exam-style question', [
          '£480 is shared between Amy, Ben and Cal in the ratio 3 : 4 : 5. How much more does Cal get than Amy? [3 marks]',
          '✓ 3 + 4 + 5 = 12 parts; one part = £40',
          '✓ Cal £200, Amy £120',
          '✓ £80 more',
        ]],
        ['Common mistakes', [
          'Dividing by the number of people instead of the total number of parts.',
        ]],
      ],
      tip: 'If you are told the DIFFERENCE between shares, divide by the difference in parts instead.',
    },
    'Ratio problems': {
      s: 'Ratio linked to fractions, percentages and algebra.',
      steps: [
        'A : B = 2 : 3 means A is 2/5 of the total',
        'Combining ratios: make the shared part equal',
        'Ratio equations: write as fractions and cross-multiply',
      ],
      more: [
        ['Worked example', [
          'Red : blue = 3 : 5 and blue : green = 2 : 7. Make blue the same (10): red : blue : green = 6 : 10 : 35.',
          'Ratio and fractions: if boys : girls = 4 : 5, the fraction of girls is 5/9.',
        ]],
        ['Exam-style question', [
          'The ratio of boys to girls in a club is 4 : 5. There are 18 more girls than boys. How many children are in the club? [3 marks]',
          '✓ Difference = 1 part = 18',
          '✓ Total = 9 parts',
          '✓ 9 × 18 = 162',
        ]],
        ['Common mistakes', [
          'Giving a ratio part as a fraction of the other part rather than of the total.',
          'Treating the difference as the total.',
        ]],
      ],
      tip: 'Draw a bar model when the ratio changes: it makes the steps clear.',
    },
    'Scale drawings and maps': {
      s: 'Using scales on maps, plans and models.',
      steps: [
        'Scale 1 : n: real = map × n',
        'Convert units carefully: 100,000 cm = 1 km',
        'Map distance = real distance ÷ n',
      ],
      more: [
        ['Worked example', [
          'Scale 1 : 25 000: 6 cm on the map = 150 000 cm = 1.5 km.',
          'Area scale: 1 cm² on a 1 : 100 plan represents 100² = 10 000 cm² = 1 m².',
        ]],
        ['Exam-style question', [
          'A map has a scale of 1 : 25 000. Two towns are 7.2 cm apart on the map. Work out the real distance in kilometres. [2 marks]',
          '✓ 7.2 × 25 000 = 180 000 cm',
          '✓ = 1.8 km',
        ]],
        ['Common mistakes', [
          'Converting cm to km wrongly: divide by 100 000.',
        ]],
      ],
      tip: 'Areas scale by n², not n.',
    },
  });

  add('mprop', {
    'Direct proportion': {
      s: 'y ∝ x: as one increases, the other increases at the same rate.',
      steps: [
        'Write y = kx (or kx², k√x, kx³ as stated)',
        'Substitute the given pair to find k',
        'Write the full formula',
        'Use it to find the unknown',
      ],
      facts: [
        'The graph of y = kx is a straight line through the origin',
        'Direct proportion graph: a straight line through the origin (y = kx).',
      ],
      more: [
        ['Worked example', [
          'y ∝ x², y = 48 when x = 4: y = kx², 48 = 16k, k = 3, so y = 3x². When x = 5, y = 75.',
        ]],
        ['Exam-style question', [
          'y is directly proportional to x². When x = 3, y = 36. Find y when x = 5. [3 marks]',
          '✓ y = kx²',
          '✓ 36 = 9k, so k = 4',
          '✓ y = 4 × 25 = 100',
        ]],
        ['Common mistakes', [
          'Using y = kx when the question says “proportional to x²”.',
        ]],
      ],
      figs: [
        ['', 'm-prop-graphs', ''],
      ],
      tip: 'Write the formula with k as your first line: it earns a mark.',
    },
    'Inverse proportion': {
      s: 'y ∝ 1/x: as one increases, the other decreases.',
      steps: [
        'Write y = k/x (or k/x², k/√x)',
        'Find k from the given pair',
        'Write the formula and use it',
      ],
      more: [
        ['Worked example', [
          'y ∝ 1/√x, y = 6 when x = 9: y = k/√x → 6 = k/3 → k = 18. When x = 36, y = 18/6 = 3.',
          '4 workers take 9 days; 6 workers take 4 × 9 ÷ 6 = 6 days (same total work).',
        ]],
        ['Exam-style question', [
          'F is inversely proportional to d². F = 20 when d = 3. Find F when d = 6. [3 marks]',
          '✓ F = k ÷ d²',
          '✓ k = 20 × 9 = 180',
          '✓ F = 180 ÷ 36 = 5',
        ]],
        ['Common mistakes', [
          'Multiplying by k ÷ d instead of k ÷ d² when the square is in the question.',
        ]],
      ],
      figs: [
        ['', 'm-prop-graphs', ''],
      ],
      tip: '“Workers and days” problems: total work = workers × days stays the same.',
    },
    'Best buys and unit conversions': {
      s: 'Comparing value and converting units.',
      steps: [
        'Best buy: work out the cost per unit (or units per £) for each',
        'Area units: 1 m² = 10,000 cm²',
        'Volume units: 1 m³ = 1,000,000 cm³; 1 litre = 1000 cm³',
        'Speed: km/h ÷ 3.6 = m/s',
      ],
      more: [
        ['Worked example', [
          '500 g for £1.80 or 750 g for £2.55: 0.36p/g v 0.34p/g → 750 g is better value.',
          'Convert 72 km/h to m/s: 72 000 m ÷ 3600 s = 20 m/s.',
          'Area: 1 m² = 10 000 cm². Volume: 1 m³ = 1 000 000 cm³; 1 litre = 1000 cm³.',
        ]],
        ['Exam-style question', [
          'A 400 g jar of jam costs £2.60. A 650 g jar costs £4.10. Which jar is better value? Show your working. [3 marks]',
          '✓ 260 ÷ 400 = 0.65p per gram',
          '✓ 410 ÷ 650 = 0.63p per gram (2 d.p.)',
          '✓ The 650 g jar is better value',
        ]],
        ['Common mistakes', [
          'Converting cm² to m² by dividing by 100 instead of 10 000.',
          'Giving a decision without the comparison values.',
        ]],
      ],
      tip: 'State which is better value AND show the comparison numbers.',
    },
  });

  add('mpct', {
    'Percentage of an amount': {
      s: 'Finding and changing amounts by a percentage.',
      steps: [
        'Non-calculator: build from 10%, 5% and 1%',
        'Calculator: use a decimal multiplier',
        'Increase by r%: × (1 + r/100); decrease: × (1 − r/100)',
      ],
      more: [
        ['Worked example', [
          '17.5% of £240 = 0.175 × 240 = £42.',
          'Express 36 as a percentage of 150: 36 ÷ 150 × 100 = 24%.',
        ]],
        ['Exam-style question', [
          'Without a calculator, work out 17.5% of £360. [2 marks]',
          '✓ 10% = 36, 5% = 18, 2.5% = 9',
          '✓ 36 + 18 + 9 = £63',
        ]],
        ['Common mistakes', [
          'Finding 1% by dividing by 10.',
        ]],
      ],
      tip: 'A rise then fall of the same % does NOT return to the start: multiply the multipliers.',
    },
    'Percentage change': {
      tip: 'A 20% fall needs a 25% rise to reverse it. Solve 0.8 × k = 1 to get k = 1.25. For a fall of p%, the required multiplier is 100/(100 − p), provided p is below 100.',
      s: 'How much something has changed as a percentage.',
      steps: [
        'Find the change (increase or decrease)',
        'Divide by the ORIGINAL amount',
        '× 100',
      ],
      facts: [
        'Percentage profit = profit ÷ cost price × 100',
      ],
      more: [
        ['Exam-style question', [
          'A house was bought for £180 000 and sold for £207 000. Work out the percentage profit. [2 marks]',
          '✓ 27 000 ÷ 180 000 × 100',
          '✓ 15%',
        ]],
        ['Common mistakes', [
          'Dividing by the new amount instead of the original.',
        ]],
      ],
    },
    'Reverse percentages': {
      s: 'Finding the original amount before a change.',
      steps: [
        'Decide what percentage the new amount is (e.g. after a 20% rise, it is 120%)',
        'Divide by the multiplier (1.2)',
      ],
      more: [
        ['Worked example', [
          'After a 20% reduction a coat costs £56: 0.8 × original = 56 → original = £70.',
          'A price including 20% VAT is £96: original = 96 ÷ 1.2 = £80.',
        ]],
        ['Exam-style question', [
          'After a 15% discount, a coat costs £68. Work out the original price. [2 marks]',
          '✓ £68 is 85%, so 68 ÷ 0.85',
          '✓ £80',
        ]],
        ['Common mistakes', [
          'Taking 20% of the new price and adding it on: always divide by the multiplier.',
          'Finding 15% of £68 and adding it on.',
        ]],
      ],
      tip: 'Never take 20% off the new price: that is the most common mistake.',
    },
    'Compound interest and depreciation': {
      s: 'Repeated percentage change.',
      steps: [
        'Multiplier for one year: 1 + r/100 (or 1 − r/100 for depreciation)',
        'After n years: original × multiplierⁿ',
        'Simple interest: the same amount each year',
      ],
      facts: [
        'Compound interest is on the formula sheet: P(1 + r/100)ⁿ',
      ],
      more: [
        ['Worked example', [
          '£4000 at 3% compound interest for 5 years: 4000 × 1.03⁵ = £4637.10.',
          'A car worth £18 000 depreciates 12% a year: after 3 years 18 000 × 0.88³ = £12 266.50.',
          'Simple interest: 3% of £4000 = £120 a year, so £600 over 5 years.',
        ]],
        ['Exam-style question', [
          '£5000 is invested at 3.2% compound interest per year. Work out its value after 4 years. [3 marks]',
          '✓ Multiplier 1.032',
          '✓ 5000 × 1.032⁴',
          '✓ £5671.38',
        ]],
        ['Common mistakes', [
          'Using simple interest (adding the same amount each year).',
        ]],
      ],
      tip: '“How many years until…” questions: try values of n on your calculator.',
    },
    'Exponential growth and decay': {
      s: 'Quantities that grow or shrink by the same factor each time.',
      steps: [
        'Growth: multiplier > 1; decay: multiplier < 1',
        'Value after t steps: initial × multiplierᵗ',
        'Half-life: halves every fixed time',
      ],
      more: [
        ['Worked example', [
          'Bacteria double every hour: N = 200 × 2ᵗ; after 6 hours, N = 12 800.',
          'How many years for £1000 at 5% to exceed £1500? Try: 1.05⁸ = 1.477, 1.05⁹ = 1.551 → 9 years.',
        ]],
        ['Exam-style question', [
          'A car worth £15 000 loses 18% of its value each year. Work out its value after 3 years. [3 marks]',
          '✓ Multiplier 0.82',
          '✓ 15 000 × 0.82³',
          '✓ £8270.52',
        ]],
        ['Common mistakes', [
          'Using 0.18 as the multiplier: that is the part lost, not the part kept.',
        ]],
      ],
      figs: [
        ['', 'm-graph-shapes', 'Growth and decay follow exponential curves.'],
      ],
      tip: 'For y = abᵗ with two points, divide the equations to find b.',
    },
  });

  add('mcomp', {
    'Speed, distance and time': {
      s: 'Speed = distance ÷ time.',
      steps: [
        'Use the triangle: D = S × T, S = D ÷ T, T = D ÷ S',
        'Check the units match (km and hours, or m and seconds)',
        'Convert decimal hours to minutes: × 60',
      ],
      more: [
        ['Worked example', [
          'A train travels 210 km in 2 h 20 min: 2 h 20 min = 2⅓ h; speed = 210 ÷ 2⅓ = 90 km/h.',
          'Average speed for a whole journey = total distance ÷ total time (not the mean of the speeds).',
        ]],
        ['Exam-style question', [
          'A train travels 156 km in 1 hour 36 minutes. Work out its average speed in km/h. [3 marks]',
          '✓ 36 minutes = 0.6 hours, so 1.6 hours',
          '✓ 156 ÷ 1.6',
          '✓ 97.5 km/h',
        ]],
        ['Common mistakes', [
          'Writing 2 h 20 min as 2.2 hours.',
          'Writing 1 hour 36 minutes as 1.36 hours.',
        ]],
      ],
      tip: '1.25 hours is 1 hour 15 minutes, not 1 hour 25 minutes.',
    },
    'Density and pressure': {
      s: 'Density = mass ÷ volume; pressure = force ÷ area.',
      steps: [
        'Use the triangle for each formula',
        'Check the units: g/cm³, kg/m³, N/m²',
        'For mixtures, add the masses and add the volumes, then divide',
      ],
      more: [
        ['Worked example', [
          'Density = mass ÷ volume: 540 g with volume 200 cm³ → 2.7 g/cm³.',
          'Pressure = force ÷ area: 600 N on 0.25 m² → 2400 N/m² (Pa).',
          'Mixing: 300 cm³ of liquid A (density 1.2) and 200 cm³ of B (0.9): mass = 360 + 180 = 540 g; density = 540 ÷ 500 = 1.08 g/cm³.',
        ]],
        ['Exam-style question', [
          '(a) A force of 240 N acts on an area of 0.8 m². Work out the pressure. (b) A 2.4 kg block has density 8 g/cm³. Work out its volume. [4 marks]',
          '✓ (a) 240 ÷ 0.8',
          '✓ = 300 N/m²',
          '✓ (b) 2400 g ÷ 8',
          '✓ = 300 cm³',
        ]],
        ['Common mistakes', [
          'Mixing units: kg with g/cm³. Convert first.',
        ]],
      ],
      tip: 'Convert cm² to m² by dividing by 10,000.',
    },
  });

  add('mang', {
    'Angle facts': {
      s: 'The basic angle rules.',
      steps: [
        'Straight line: 180°',
        'Around a point: 360°',
        'Triangle: 180°; quadrilateral: 360°',
        'Vertically opposite angles are equal',
        'Isosceles triangle: base angles equal',
      ],
      facts: [
        'Angles on a straight line add to 180°; around a point 360°; vertically opposite angles are equal; angles in a triangle add to 180°; in a quadrilateral 360°.',
        'Exam answers need reasons written in full: “angles on a straight line add up to 180°”.',
      ],
      more: [
        ['Exam-style question', [
          'The angles of a triangle are x, 2x and 3x + 30. Work out the size of the largest angle. [3 marks]',
          '✓ x + 2x + 3x + 30 = 180',
          '✓ 6x = 150, x = 25',
          '✓ Largest angle 3 × 25 + 30 = 105°',
        ]],
        ['Common mistakes', [
          'Stopping at x = 25 instead of answering the question asked.',
        ]],
      ],
      figs: [
        ['', 'm-angle-facts', ''],
      ],
      tip: 'Always give a reason in words, e.g. “angles on a straight line add up to 180°”.',
    },
    'Angles in parallel lines': {
      s: 'Angles made when a line crosses parallel lines.',
      steps: [
        'Alternate angles are equal (Z shape)',
        'Corresponding angles are equal (F shape)',
        'Co-interior angles add up to 180° (C shape)',
      ],
      facts: [
        'Alternate angles are equal (Z shape); corresponding angles are equal (F shape); co-interior angles add up to 180° (C shape).',
      ],
      more: [
        ['Exam-style question', [
          'Two parallel lines are crossed by a transversal. Two alternate angles are 3x + 10 and 5x − 30. Find x, giving a reason. [3 marks]',
          '✓ 3x + 10 = 5x − 30',
          '✓ x = 20',
          '✓ Reason: alternate angles are equal',
        ]],
        ['Common mistakes', [
          'Calling alternate angles “Z angles” in a reason: use the proper words.',
          'Writing “Z angles” or “F angles”: use the proper names, alternate and corresponding.',
        ]],
      ],
      figs: [
        ['', 'm-parallel', 'Alternate and corresponding angles are equal; co-interior angles add to 180°.'],
      ],
      tip: 'Use the exact words: “alternate”, “corresponding”, “co-interior”. Not “Z angles”.',
    },
    'Angles in polygons': {
      s: 'Interior and exterior angles of polygons.',
      steps: [
        'Sum of interior angles = (n − 2) × 180°',
        'Exterior angles always add up to 360°',
        'Regular: each exterior = 360 ÷ n',
        'Interior + exterior = 180°',
      ],
      more: [
        ['Worked example', [
          'Sum of interior angles of an n-sided polygon = (n − 2) × 180°. Hexagon: 720°.',
          'Regular polygon with exterior angle 24°: n = 360 ÷ 24 = 15 sides; interior angle 156°.',
        ]],
        ['Exam-style question', [
          'Each interior angle of a regular polygon is 156°. How many sides does it have? [2 marks]',
          '✓ Exterior angle = 180 − 156 = 24°',
          '✓ 360 ÷ 24 = 15 sides',
        ]],
        ['Common mistakes', [
          'Dividing 360 by the interior angle instead of the exterior angle.',
        ]],
      ],
      figs: [
        ['', 'm-polygons', ''],
      ],
      tip: 'Finding n from an angle: work out the exterior angle, then 360 ÷ exterior.',
    },
    'Bearings': {
      s: 'Directions measured clockwise from north, with three figures.',
      steps: [
        'Draw a north line at the starting point',
        'Measure clockwise',
        'Back bearing: add or subtract 180°',
        'Use parallel north lines and angle facts',
      ],
      facts: [
        'Bearings are measured clockwise from north and written with three figures (e.g. 045°).',
      ],
      more: [
        ['Worked example', [
          'The bearing of B from A is 065°. The bearing of A from B is 065 + 180 = 245°.',
        ]],
        ['Exam-style question', [
          'The bearing of B from A is 125°. Work out the bearing of A from B. [2 marks]',
          '✓ 125 + 180',
          '✓ 305°',
        ]],
        ['Common mistakes', [
          'Measuring anticlockwise, or not from North.',
          'Writing 70° instead of 070°: bearings have three figures.',
        ]],
      ],
      figs: [
        ['', 'm-bearings', ''],
      ],
      tip: 'Bearing of B FROM A: put the north line at A.',
    },
  });

  add('mcons', {
    'Constructions': {
      s: 'Accurate drawings using a ruler and compasses.',
      steps: [
        'Perpendicular bisector: equal arcs from both ends, join the crossings',
        'Angle bisector: arc across both arms, equal arcs from those points, join to the vertex',
        '60°: equilateral triangle; 30°: bisect 60°; 90°: perpendicular; 45°: bisect 90°',
      ],
      facts: [
        'Perpendicular bisector: arcs of equal radius from each end above and below the line, join the crossings.',
        'Angle bisector: arc from the vertex, then equal arcs from where it crosses each arm; join to the vertex.',
        'Perpendicular from a point to a line: arc from the point to cut the line twice, then bisect.',
        'Leave construction arcs showing: they earn the marks.',
      ],
      more: [
        ['Exam-style question', [
          'AB is a line 8 cm long. Use ruler and compasses to construct the perpendicular bisector of AB. You must show all your construction lines. [2 marks]',
          '✓ Two pairs of intersecting arcs, same radius (more than 4 cm), centred on A and B',
          '✓ Straight line drawn through both crossing points',
        ]],
        ['Common mistakes', [
          'Rubbing out the construction arcs: they are the evidence for the marks.',
        ]],
      ],
      figs: [
        ['', 'm-constructions', 'Keep the compass width the same; leave the arcs showing.'],
      ],
      tip: 'Leave every arc showing. Construction marks earn the marks.',
    },
    'Loci': {
      tip: 'Closer to A than B means the A side of the perpendicular bisector, excluding the line. Within 4 cm of A means inside the circle. Shade only the overlap and leave construction arcs visible.',
      s: 'A locus is the set of points that follow a rule.',
      steps: [
        'Fixed distance from a point: circle',
        'Fixed distance from a line: parallel lines with semicircle ends',
        'Equidistant from two points: perpendicular bisector',
        'Equidistant from two lines: angle bisector',
        'Shade the region that fits all the rules',
      ],
      more: [
        ['Exam-style question', [
          'Shade the region of points that are less than 3 cm from point P and closer to A than to B. [3 marks]',
          '✓ Circle of radius 3 cm, centre P',
          '✓ Perpendicular bisector of AB',
          '✓ Correct region shaded',
        ]],
      ],
      figs: [
        ['', 'm-loci', 'The basic loci.'],
      ],
    },
    'Plans and elevations': {
      tip: 'A plan gives occupied positions, not stack heights. To minimise cubes, place a tall stack where it satisfies both a front and side maximum. To maximise, each occupied square can be as tall as the smaller of its two corresponding maxima.',
      s: '2D views of 3D shapes.',
      steps: [
        'Plan: view from above',
        'Front elevation: view from the front',
        'Side elevation: view from the side',
        'Draw hidden edges only if asked',
      ],
      more: [
        ['Exam-style question', [
          'A cuboid 4 cm long, 3 cm deep and 2 cm high stands on its 4 cm × 3 cm face. Draw its plan and its front elevation. [2 marks]',
          '✓ Plan: a 4 cm × 3 cm rectangle',
          '✓ Front elevation: a 4 cm × 2 cm rectangle',
        ]],
        ['Common mistakes', [
          'Drawing a 3D sketch instead of a flat 2D view.',
        ]],
      ],
    },
  });

  add('mmens', {
    'Area of 2D shapes': {
      s: 'Areas of the standard shapes.',
      steps: [
        'Rectangle: l × w',
        'Triangle: ½ × b × h (perpendicular height)',
        'Parallelogram: b × h',
        'Trapezium: ½(a + b)h (on the formula sheet)',
        'Compound shapes: split, then add or subtract',
      ],
      more: [
        ['Worked example', [
          'Trapezium with parallel sides 6 cm and 10 cm, height 4 cm: ½(6 + 10) × 4 = 32 cm².',
          'Composite shapes: split into rectangles and triangles, or subtract a cut-out.',
        ]],
        ['Exam-style question', [
          'A trapezium has parallel sides 7 cm and 13 cm, and perpendicular height 6 cm. Work out its area. [2 marks]',
          '✓ ½ × (7 + 13) × 6',
          '✓ 60 cm²',
        ]],
        ['Common mistakes', [
          'Using the slant side instead of the perpendicular height.',
        ]],
      ],
      figs: [
        ['', 'm-area-table', ''],
      ],
      tip: 'Algebraic area questions: form an equation, then solve the quadratic.',
    },
    'Circles, arcs and sectors': {
      s: 'Circle formulas and fractions of circles.',
      steps: [
        'Circumference = πd = 2πr',
        'Area = πr²',
        'Arc length = θ/360 × 2πr',
        'Sector area = θ/360 × πr²',
        'Sector perimeter = arc + 2 radii',
      ],
      more: [
        ['Worked example', [
          'Sector with radius 9 cm and angle 80°: area = 80/360 × π × 81 = 56.5 cm²; arc length = 80/360 × 2π × 9 = 12.6 cm; perimeter = 12.6 + 18 = 30.6 cm.',
          'Exact answers: leave in terms of π, e.g. 18π cm².',
        ]],
        ['Exam-style question', [
          'A sector has radius 9 cm and angle 80°. Work out its perimeter. Give your answer to 1 decimal place. [3 marks]',
          '✓ Arc = 80/360 × 2π × 9 = 4π',
          '✓ Perimeter = 4π + 9 + 9',
          '✓ 30.6 cm',
        ]],
        ['Common mistakes', [
          'Forgetting the two radii when asked for the perimeter of a sector.',
          'Forgetting to add the two radii for the perimeter of a sector.',
        ]],
      ],
      figs: [
        ['', 'm-circle-parts', ''],
      ],
      tip: '“In terms of π” means leave π in the answer: 25π cm².',
    },
    'Volume and surface area of prisms': {
      s: 'Prisms have the same cross-section all the way through.',
      steps: [
        'Volume = area of cross-section × length',
        'Cylinder: πr²h',
        'Surface area: add the area of every face',
        'Cylinder surface: 2πr² + 2πrh',
      ],
      more: [
        ['Worked example', [
          'Cylinder r = 4 cm, h = 10 cm: volume = π × 16 × 10 = 160π = 503 cm³; total surface area = 2π × 16 + 2π × 4 × 10 = 112π = 352 cm².',
        ]],
        ['Exam-style question', [
          'A cylinder has radius 4 cm and height 10 cm. Work out (a) its volume (b) its total surface area. Give both answers in terms of π. [4 marks]',
          '✓ (a) π × 4² × 10',
          '✓ = 160π cm³',
          '✓ (b) 2 × π × 4² + 2π × 4 × 10',
          '✓ = 32π + 80π = 112π cm²',
        ]],
        ['Common mistakes', [
          'Forgetting one of the circular ends in the surface area.',
        ]],
      ],
      figs: [
        ['', 'm-volume-table', ''],
      ],
      tip: 'Draw a net to make sure you include every face.',
    },
    'Cones, spheres and pyramids': {
      s: 'Volumes and surface areas of pointed and curved solids.',
      steps: [
        'Pyramid: ⅓ × base area × height',
        'Cone: ⅓πr²h; curved surface πrl',
        'Sphere: ⁴⁄₃πr³; surface area 4πr²',
        'Hemisphere: half a sphere (add the flat circle for total surface area)',
        'Slant height l: Pythagoras with r and h',
      ],
      more: [
        ['Worked example', [
          'Cone r = 6, h = 8: slant height l = √(36 + 64) = 10; volume = ⅓π × 36 × 8 = 96π; curved surface area = π × 6 × 10 = 60π.',
          'Hemisphere r = 3: volume = ⅔π × 27 = 18π; total surface area = 2π × 9 + π × 9 = 27π.',
          'Frustum: volume of the large cone minus the small cone cut off.',
        ]],
        ['Exam-style question', [
          'A solid hemisphere has radius 6 cm. Work out its total surface area in terms of π. (Surface area of a sphere = 4πr².) [3 marks]',
          '✓ Curved surface = ½ × 4π × 6² = 72π',
          '✓ Flat circle = π × 6² = 36π',
          '✓ Total = 108π cm²',
        ]],
        ['Common mistakes', [
          'Using the vertical height instead of the slant height in πrl.',
        ]],
      ],
      figs: [
        ['', 'm-volume-table', ''],
      ],
      tip: 'Questions usually print these formulas, but learn them anyway.',
    },
  });

  add('mtri', {
    'Pythagoras’ theorem': {
      s: 'a² + b² = c² in a right-angled triangle, where c is the hypotenuse.',
      steps: [
        'Label the hypotenuse (opposite the right angle)',
        'Finding the hypotenuse: square, ADD, square root',
        'Finding a shorter side: square, SUBTRACT, square root',
      ],
      facts: [
        'Distance between two points: Pythagoras on the horizontal and vertical differences',
      ],
      more: [
        ['Worked example', [
          'Hypotenuse with legs 7 and 24: √(49 + 576) = √625 = 25.',
          'Shorter side: hypotenuse 13, other side 5: √(169 − 25) = 12.',
          'Distance between (1, 2) and (7, 10): √(6² + 8²) = 10.',
        ]],
        ['Exam-style question', [
          'A 6.5 m ladder leans against a wall. Its foot is 2.5 m from the wall. How far up the wall does it reach? [3 marks]',
          '✓ 6.5² − 2.5²',
          '✓ = 42.25 − 6.25 = 36',
          '✓ √36 = 6 m',
        ]],
        ['Common mistakes', [
          'Adding the squares when finding a shorter side: subtract from the hypotenuse squared.',
        ]],
      ],
      tip: 'Check: the hypotenuse must be the longest side.',
    },
    'Trigonometry (SOHCAHTOA)': {
      s: 'Using sin, cos and tan in right-angled triangles.',
      steps: [
        'Label the sides: hypotenuse, opposite and adjacent (to the angle)',
        'Pick the ratio with the two sides you have or need',
        'SOH: sin = O/H; CAH: cos = A/H; TOA: tan = O/A',
        'Finding an angle: use the inverse (sin⁻¹ etc.)',
      ],
      more: [
        ['Worked example', [
          'Opposite 7, hypotenuse 12: sin θ = 7/12, θ = sin⁻¹(0.5833) = 35.7°.',
          'Angle 40°, adjacent 15: opposite = 15 tan 40° = 12.6.',
        ]],
        ['Exam-style question', [
          'A right-angled triangle has hypotenuse 12 cm and an angle of 35°. Work out the side opposite the 35° angle. Give your answer to 3 significant figures. [2 marks]',
          '✓ sin 35 = x ÷ 12, so x = 12 sin 35',
          '✓ 6.88 cm',
        ]],
        ['Common mistakes', [
          'Calculator in radians mode: check it shows D.',
          'Calculator in radians: check it shows D (degrees).',
        ]],
      ],
      figs: [
        ['', 'm-right-tri', 'Label H, O and A from the angle you are using.'],
      ],
      tip: 'Check your calculator is in degrees (D on the screen).',
    },
    'Exact trig values': {
      s: 'Values for 0°, 30°, 45°, 60° and 90° you must know without a calculator.',
      steps: [
        'sin 30 = ½, sin 45 = √2/2, sin 60 = √3/2',
        'cos 30 = √3/2, cos 45 = √2/2, cos 60 = ½',
        'tan 30 = √3/3, tan 45 = 1, tan 60 = √3',
        'sin 0 = 0, sin 90 = 1, cos 0 = 1, cos 90 = 0, tan 0 = 0',
      ],
      facts: [
        'sin 30 = ½, sin 45 = √2/2, sin 60 = √3/2; cos 30 = √3/2, cos 45 = √2/2, cos 60 = ½; tan 30 = 1/√3 = √3/3, tan 45 = 1, tan 60 = √3; sin 0 = 0, cos 0 = 1, sin 90 = 1, cos 90 = 0, tan 0 = 0.',
      ],
      more: [
        ['Exam-style question', [
          'Without a calculator, show that sin 60° × tan 30° = ½. [2 marks]',
          '✓ (√3/2) × (1/√3)',
          '✓ = 1/2',
        ]],
      ],
      figs: [
        ['', 'm-exact-trig', ''],
      ],
      tip: 'Rebuild them from two triangles: half an equilateral triangle (1, 2, √3) and the right isosceles triangle (1, 1, √2).',
    },
    '3D Pythagoras and trigonometry': {
      s: 'Using right-angled triangles inside 3D shapes.',
      steps: [
        'Find a right-angled triangle that contains what you need',
        'Often you need the diagonal of the base first',
        'Cuboid diagonal: d² = a² + b² + c²',
        'Angle with a plane: tan θ = height ÷ base diagonal',
      ],
      more: [
        ['Worked example', [
          'Cuboid 3 × 4 × 12: diagonal = √(9 + 16 + 144) = 13.',
          'Angle between the diagonal and the base: base diagonal = 5, so tan θ = 12/5, θ = 67.4°.',
        ]],
        ['Exam-style question', [
          'A cuboid is 5 cm by 4 cm by 3 cm. Work out (a) the length of the space diagonal (b) the angle it makes with the base. [4 marks]',
          '✓ (a) √(5² + 4² + 3²) = √50',
          '✓ = 7.07 cm',
          '✓ (b) base diagonal √41; tan θ = 3 ÷ √41',
          '✓ θ = 25.1°',
        ]],
        ['Common mistakes', [
          'Using the wrong right-angled triangle: draw it out flat first.',
        ]],
      ],
      figs: [
        ['', 'm-3d-pythag', ''],
      ],
      tip: 'Sketch the triangle separately with its lengths labelled.',
    },
    'Sine rule': {
      s: 'a/sin A = b/sin B = c/sin C. On the formula sheet.',
      steps: [
        'Use it when you have a side and its opposite angle',
        'Finding a side: a = b sin A ÷ sin B',
        'Finding an angle: flip it, sin A/a = sin B/b',
      ],
      facts: [
        'Use the sine rule when you know a side and its opposite angle.',
      ],
      more: [
        ['Worked example', [
          'A = 40°, B = 65°, a = 8: b = 8 sin 65 / sin 40 = 11.3.',
        ]],
        ['Exam-style question', [
          'In triangle ABC, angle A = 42°, angle B = 75° and a = 8 cm. Work out b to 3 significant figures. [3 marks]',
          '✓ b ÷ sin 75 = 8 ÷ sin 42',
          '✓ b = 8 sin 75 ÷ sin 42',
          '✓ 11.5 cm',
        ]],
        ['Common mistakes', [
          'Pairing a side with the wrong angle: side a goes with the angle opposite it.',
        ]],
      ],
      figs: [
        ['', 'm-sine-cos-rule', ''],
      ],
      tip: 'Ambiguous case: if you find an angle, 180° minus it may also work.',
    },
    'Cosine rule': {
      s: 'a² = b² + c² − 2bc cos A. On the formula sheet.',
      steps: [
        'Use it when you have two sides and the angle between them (find the third side)',
        'Or all three sides (find an angle)',
        'Angle: cos A = (b² + c² − a²) ÷ 2bc',
      ],
      more: [
        ['Worked example', [
          'Sides 7 and 9 with included angle 50°: c² = 49 + 81 − 2 × 7 × 9 × cos 50 = 49.0, c = 7.0.',
          'Angle from three sides 5, 7, 9: cos C = (25 + 49 − 81)/(2 × 5 × 7) = −0.1, C = 95.7°.',
        ]],
        ['Exam-style question', [
          'In triangle ABC, b = 7 cm, c = 9 cm and angle A = 52°. Work out a to 3 significant figures. [3 marks]',
          '✓ a² = 7² + 9² − 2 × 7 × 9 × cos 52',
          '✓ a² = 52.4… ',
          '✓ a = 7.24 cm',
        ]],
        ['Common mistakes', [
          'Working out (b² + c² − 2bc) first and then multiplying by cos A: do 2bc cos A first.',
        ]],
      ],
      figs: [
        ['', 'm-sine-cos-rule', ''],
      ],
      tip: 'Type it in one go with brackets, or work out 2bc cos A separately to avoid errors.',
    },
    'Area of a triangle (½ab sin C)': {
      s: 'Area = ½ab sin C, where C is the angle between sides a and b. On the formula sheet.',
      steps: [
        'Identify two sides and the angle BETWEEN them',
        'Substitute and calculate',
        'Reverse it to find a side or angle',
      ],
      more: [
        ['Worked example', [
          'Sides 8 and 11 with included angle 35°: area = ½ × 8 × 11 × sin 35 = 25.2 units².',
        ]],
        ['Exam-style question', [
          'A triangle has sides 8 cm and 11 cm with an angle of 120° between them. Work out its area in the form a√3. [3 marks]',
          '✓ ½ × 8 × 11 × sin 120',
          '✓ sin 120 = √3/2',
          '✓ 22√3 cm²',
        ]],
        ['Common mistakes', [
          'Using an angle that is not between the two sides.',
        ]],
      ],
      tip: 'If the angle isn’t between your two sides, use the sine or cosine rule first.',
    },
  });

  add('mcirc', {
    'Angle theorems': {
      s: 'Facts about angles in circles.',
      steps: [
        'Angle at the centre = 2 × angle at the circumference',
        'Angle in a semicircle = 90°',
        'Angles in the same segment are equal',
        'Opposite angles in a cyclic quadrilateral add up to 180°',
      ],
      facts: [
        'The angle at the centre is twice the angle at the circumference.',
        'The angle in a semicircle is 90°.',
        'Angles in the same segment are equal.',
        'Opposite angles of a cyclic quadrilateral add up to 180°.',
        'Give reasons in full words for each step.',
      ],
      more: [
        ['Exam-style question', [
          'A, B and C lie on a circle with centre O. Angle AOC = 136°, and B is on the major arc. Work out angle ABC, giving a reason. [2 marks]',
          '✓ 136 ÷ 2 = 68°',
          '✓ The angle at the centre is twice the angle at the circumference',
        ]],
        ['Common mistakes', [
          'Naming the theorem loosely: write the full reason.',
        ]],
      ],
      figs: [
        ['', 'm-circle-angles', ''],
      ],
      tip: 'Look for radii: two radii make an isosceles triangle.',
    },
    'Tangent and chord theorems': {
      s: 'Facts about tangents and chords.',
      steps: [
        'A tangent meets a radius at 90°',
        'Two tangents from a point are equal in length',
        'The perpendicular from the centre bisects a chord',
        'Alternate segment: angle between tangent and chord = angle in the alternate segment',
      ],
      facts: [
        'A tangent meets a radius at 90°.',
        'Two tangents from a point outside a circle are equal in length.',
        'The perpendicular from the centre to a chord bisects the chord.',
        'Alternate segment theorem: the angle between a tangent and a chord equals the angle in the alternate segment.',
      ],
      more: [
        ['Exam-style question', [
          'TA and TB are tangents to a circle with centre O. Angle ATB = 50°. Work out angle AOB, giving reasons. [3 marks]',
          '✓ Angles OAT and OBT are 90°: a tangent is perpendicular to the radius',
          '✓ Angles in a quadrilateral add to 360°',
          '✓ AOB = 360 − 90 − 90 − 50 = 130°',
        ]],
        ['Common mistakes', [
          'Using the alternate segment theorem without a tangent and chord meeting at the point.',
        ]],
      ],
      figs: [
        ['', 'm-circle-tangents', ''],
      ],
      tip: 'Write each theorem as your reason, in full: reasons carry marks.',
    },
  });

  add('msim', {
    'Congruent triangles': {
      s: 'Congruent means identical in shape and size.',
      steps: [
        'SSS: three sides equal',
        'SAS: two sides and the angle between them',
        'ASA or AAS: two angles and a corresponding side',
        'RHS: right angle, hypotenuse and one side',
      ],
      facts: [
        'Conditions: SSS, SAS, ASA (or AAS), RHS. In a proof, state which sides and angles are equal and why, then the condition.',
      ],
      more: [
        ['Exam-style question', [
          'ABCD is a parallelogram. Prove that triangles ABC and CDA are congruent. [3 marks]',
          '✓ AB = CD and BC = DA (opposite sides of a parallelogram are equal)',
          '✓ AC is common to both triangles',
          '✓ So they are congruent (SSS)',
        ]],
        ['Common mistakes', [
          'Using AAA: equal angles only prove the triangles are similar.',
        ]],
      ],
      figs: [
        ['', 'm-congruence', ''],
      ],
      tip: 'In proofs, give a reason for every pair of equal sides or angles, then state the condition.',
    },
    'Similar shapes: lengths': {
      s: 'Similar shapes are enlargements of each other.',
      steps: [
        'Match the corresponding sides',
        'Scale factor = new length ÷ original length',
        'Multiply or divide other lengths by it',
      ],
      more: [
        ['Worked example', [
          'Two similar triangles with corresponding sides 6 and 15: scale factor 2.5; a side of 4 in the small triangle is 10 in the large.',
        ]],
        ['Exam-style question', [
          'Triangles ABC and ADE are similar. AB = 6 cm, AD = 9 cm and BC = 8 cm. Work out DE. [2 marks]',
          '✓ Scale factor 9 ÷ 6 = 1.5',
          '✓ DE = 8 × 1.5 = 12 cm',
        ]],
        ['Common mistakes', [
          'Adding the difference instead of multiplying by the scale factor.',
        ]],
      ],
      tip: 'Redraw overlapping triangles separately so corresponding sides are clear.',
    },
    'Similar shapes: area and volume': {
      s: 'Area and volume scale factors.',
      steps: [
        'Length scale factor k',
        'Area scale factor k²',
        'Volume (and mass of the same material) scale factor k³',
        'Going backwards: square root or cube root',
      ],
      more: [
        ['Worked example', [
          'Length scale factor 3 → area factor 9 → volume factor 27.',
          'Two similar cylinders have volumes 54 and 250 cm³: volume factor 125/27, length factor 5/3; if the small one has surface area 36 cm², the large has 36 × 25/9 = 100 cm².',
        ]],
        ['Exam-style question', [
          'Two similar bottles are 12 cm and 18 cm tall. The smaller bottle holds 400 ml. How much does the larger bottle hold? [3 marks]',
          '✓ Length scale factor 1.5',
          '✓ Volume scale factor 1.5³ = 3.375',
          '✓ 400 × 3.375 = 1350 ml',
        ]],
        ['Common mistakes', [
          'Using the length scale factor for an area or a volume.',
        ]],
      ],
      figs: [
        ['', 'm-similar', ''],
      ],
      tip: 'Given volumes and asked for an area: cube root to get k, then square it.',
    },
  });

  add('mtrans', {
    'Reflection, rotation and translation': {
      s: 'Transformations that keep the shape the same size.',
      steps: [
        'Reflection: give the mirror line (e.g. y = x)',
        'Rotation: give the angle, direction and centre',
        'Translation: give the column vector',
      ],
      facts: [
        '90° clockwise about the origin: (x, y) → (y, −x)',
        '180° about the origin: (x, y) → (−x, −y)',
        'Describe a reflection with the mirror line (e.g. y = −x); a rotation with angle, direction and centre; a translation with a column vector.',
        'Only give one transformation unless asked for a combination.',
      ],
      more: [
        ['Exam-style question', [
          'Triangle P has vertices (1, 1), (3, 1) and (1, 2). It is rotated 90° clockwise about the origin. Write down the vertices of the image. [2 marks]',
          '✓ (x, y) → (y, −x)',
          '✓ (1, −1), (1, −3) and (2, −1)',
        ]],
        ['Common mistakes', [
          'Describing a single transformation with two transformations: the question wants one.',
        ]],
      ],
      figs: [
        ['', 'm-transform', 'Every detail needed to “describe fully”.'],
      ],
      tip: 'Describe ONE transformation with every detail: that is where the marks are.',
    },
    'Enlargement': {
      s: 'Changing size from a centre of enlargement.',
      steps: [
        'Draw lines from the centre through each point',
        'Multiply the distance from the centre by the scale factor',
        'Fractional scale factor: the shape gets smaller',
        'Negative scale factor: go through the centre to the other side',
      ],
      more: [
        ['Worked example', [
          'Enlargement scale factor −2 about (1, 1): the image is on the other side of the centre, twice as far, and upside down.',
          'Fractional scale factor ½ makes the shape smaller.',
        ]],
        ['Exam-style question', [
          'A triangle has vertices (2, 2), (4, 2) and (2, 3). Enlarge it by scale factor −2, centre (1, 1). Write down the image vertices. [3 marks]',
          '✓ Vectors from the centre: (1, 1), (3, 1), (1, 2)',
          '✓ Multiply by −2: (−2, −2), (−6, −2), (−2, −4)',
          '✓ Image (−1, −1), (−5, −1), (−1, −3)',
        ]],
        ['Common mistakes', [
          'Forgetting the centre and enlarging from the origin.',
        ]],
      ],
      figs: [
        ['', 'm-enlargement', ''],
      ],
      tip: 'To find the centre, join corresponding points and extend the lines until they meet.',
    },
  });

  add('mvec', {
    'Column vectors': {
      tip: 'To prove points A, B and C are collinear, show AB and AC as vectors with a common origin and one a scalar multiple of the other. If AC = 1.5 AB, then B lies between A and C and AB:BC = 2:1.',
      s: 'Vectors have size and direction.',
      steps: [
        'Add or subtract the top numbers and the bottom numbers',
        'Multiply by a scalar: multiply both numbers',
        'Magnitude = √(x² + y²)',
        'Vector AB = B − A',
      ],
      more: [
        ['Exam-style question', [
          'a = (3, −2) and b = (−1, 4) as column vectors. Work out 2a − 3b and its magnitude. [3 marks]',
          '✓ 2a = (6, −4) and 3b = (−3, 12)',
          '✓ 2a − 3b = (9, −16)',
          '✓ Magnitude √(81 + 256) = √337 = 18.4',
        ]],
        ['Common mistakes', [
          'Sign errors when subtracting a negative component.',
        ]],
      ],
    },
    'Vector geometry and proof': {
      s: 'Using vector paths to prove geometric facts.',
      steps: [
        'Write each path as a route through known vectors',
        'Going backwards along a vector: make it negative',
        'Midpoint or ratio: use a fraction of the vector',
        'Parallel: one vector is a multiple of the other',
        'Collinear: parallel AND share a point',
      ],
      more: [
        ['Worked example', [
          'OA = a, OB = b, M is the midpoint of AB: AB = b − a; OM = a + ½(b − a) = ½(a + b).',
          'To prove points are on a straight line, show one vector is a multiple of the other and they share a point.',
        ]],
        ['Exam-style question', [
          'OA = a and OB = b. M is the midpoint of AB. Show that OM = ½(a + b). [3 marks]',
          '✓ AB = −a + b',
          '✓ AM = ½(b − a)',
          '✓ OM = a + ½(b − a) = ½(a + b)',
        ]],
        ['Common mistakes', [
          'Going the wrong way along a vector without changing its sign.',
          'Getting a direction wrong: going against an arrow makes the vector negative.',
        ]],
      ],
      figs: [
        ['', 'm-vectors', ''],
      ],
      tip: 'For “straight line” proofs, state both parts: a multiple of each other AND a common point.',
    },
  });

  add('mprob', {
    'Probability basics': {
      s: 'Probability = number of ways it can happen ÷ total outcomes.',
      steps: [
        'Probabilities are between 0 and 1',
        'All outcomes add up to 1',
        'P(not A) = 1 − P(A)',
      ],
      facts: [
        'Probabilities of all outcomes add to 1; P(not A) = 1 − P(A).',
        'Mutually exclusive events: P(A or B) = P(A) + P(B).',
      ],
      more: [
        ['Exam-style question', [
          'A bag has red, blue and green counters only. P(red) = 0.35 and P(blue) = 0.4. There are 15 green counters. How many counters are there in total? [3 marks]',
          '✓ P(green) = 1 − 0.35 − 0.4 = 0.25',
          '✓ 0.25 of the total = 15',
          '✓ 60 counters',
        ]],
        ['Common mistakes', [
          'Writing probabilities as ratios (1 : 4) instead of fractions, decimals or percentages.',
        ]],
      ],
      tip: 'Give answers as fractions, decimals or percentages, never as “2 out of 5” or a ratio.',
    },
    'Relative frequency and expected outcomes': {
      tip: 'Pool counts before dividing. For 3 successes in 10 and 18 in 90, the combined estimate is 21/100, not the mean of 30% and 20%. Over 500 comparable trials expect 105 successes, with sampling variation.',
      s: 'Estimating probability from experiments.',
      steps: [
        'Relative frequency = frequency ÷ number of trials',
        'Expected number = probability × number of trials',
        'More trials give a more reliable estimate',
      ],
      more: [
        ['Exam-style question', [
          'A dice is rolled 200 times and shows a six 52 times. (a) Find the relative frequency of a six. (b) How many sixes would you expect in 500 rolls? (c) Is the dice biased? [3 marks]',
          '✓ (a) 52 ÷ 200 = 0.26',
          '✓ (b) 0.26 × 500 = 130',
          '✓ (c) Probably: 0.26 is much more than 1/6 ≈ 0.17 over a large number of rolls',
        ]],
        ['Common mistakes', [
          'Using 1/6 in (b) when the question gives experimental data.',
        ]],
      ],
    },
    'Sample spaces and two-way tables': {
      s: 'Listing all outcomes in an organised way.',
      steps: [
        'Sample space: a grid of every combination',
        'Two-way table: complete the totals first',
        'Read probabilities from the right row or column',
      ],
      more: [
        ['Worked example', [
          'Two dice: 36 outcomes; P(sum of 7) = 6/36 = 1/6.',
        ]],
        ['Exam-style question', [
          'Two fair six-sided dice are rolled and the scores added. Work out the probability that the total is 9. [2 marks]',
          '✓ 4 ways: (3, 6), (4, 5), (5, 4), (6, 3) out of 36',
          '✓ 4/36 = 1/9',
        ]],
        ['Common mistakes', [
          'Counting (4, 5) and (5, 4) as the same outcome.',
        ]],
      ],
      figs: [
        ['', 'm-sample-space', 'All 36 outcomes for the total of two dice.'],
      ],
      tip: '“Given that…” questions: only use the row or column you are told about.',
    },
    'Venn diagrams and set notation': {
      s: 'Showing sets in overlapping circles.',
      steps: [
        'Fill in the overlap (A ∩ B) first',
        'Then A only, B only and outside',
        'A ∪ B: in A or B or both; A′: not in A',
        'ξ is the universal set: everything',
      ],
      facts: [
        'A ∩ B: in both. A ∪ B: in either or both. A′: not in A. ξ: the universal set.',
      ],
      more: [
        ['Worked example', [
          'ξ has 30 students; 18 play football, 12 tennis, 5 both: football only 13, tennis only 7, neither 5. P(F | T) = 5/12.',
        ]],
        ['Exam-style question', [
          'ξ = {1, 2, …, 12}. A = multiples of 3. B = even numbers. A number is picked at random. Find (a) P(A ∩ B) (b) P(A ∪ B). [3 marks]',
          '✓ A ∩ B = {6, 12}',
          '✓ (a) 2/12 = 1/6',
          '✓ (b) A ∪ B has 4 + 6 − 2 = 8 numbers, so 8/12 = 2/3',
        ]],
        ['Common mistakes', [
          'Counting the overlap twice in A ∪ B.',
        ]],
      ],
      figs: [
        ['', 'm-venn', ''],
      ],
      tip: 'P(B | A): use only the numbers inside circle A as the denominator.',
    },
    'Tree diagrams': {
      s: 'Showing combined events.',
      steps: [
        'Each branch pair adds up to 1',
        'Multiply along the branches',
        'Add the outcomes you want',
        'Without replacement: the numbers on the second branches change',
      ],
      more: [
        ['Worked example', [
          'Bag with 4 red and 6 blue, two taken without replacement: P(both red) = 4/10 × 3/9 = 12/90 = 2/15.',
          'P(one of each) = 4/10 × 6/9 + 6/10 × 4/9 = 48/90 = 8/15.',
        ]],
        ['Exam-style question', [
          'A bag holds 3 red and 2 blue counters. Two are taken without replacement. Work out the probability that both are the same colour. [3 marks]',
          '✓ P(RR) = 3/5 × 2/4 = 6/20',
          '✓ P(BB) = 2/5 × 1/4 = 2/20',
          '✓ 6/20 + 2/20 = 8/20 = 2/5',
        ]],
        ['Common mistakes', [
          'Forgetting to reduce both the numerator and denominator on the second pick without replacement.',
          'Not changing the second-pick fractions when there is no replacement.',
        ]],
      ],
      figs: [
        ['', 'm-tree', ''],
      ],
      tip: '“At least one” questions: 1 − P(none) is much quicker.',
    },
    'Conditional probability': {
      s: 'The probability of an event given that another has happened.',
      steps: [
        'P(A | B) = P(A and B) ÷ P(B)',
        'P(A and B) = P(A) × P(B | A)',
        'Independent: P(A and B) = P(A) × P(B)',
      ],
      facts: [
        'P(A | B) = P(A and B) ÷ P(B).',
        'Independent events: P(A and B) = P(A) × P(B).',
      ],
      more: [
        ['Exam-style question', [
          'In a group of 50 students, 30 study French, 20 study Spanish and 8 study both. A student who studies French is chosen at random. Find the probability that they also study Spanish. [2 marks]',
          '✓ Out of the 30 French students',
          '✓ 8/30 = 4/15',
        ]],
        ['Common mistakes', [
          'Dividing by the whole group instead of the “given” group.',
        ]],
      ],
      figs: [
        ['', 'm-venn', 'Given A: the denominator becomes the A circle.'],
      ],
      tip: 'To test for independence, compare P(A) × P(B) with P(A and B).',
    },
  });

  add('mstat', {
    'Averages from lists': {
      s: 'Mean, median, mode and range.',
      steps: [
        'Mean: total ÷ number of values',
        'Median: middle value in order',
        'Mode: most common',
        'Range: highest − lowest',
      ],
      more: [
        ['Worked example', [
          'Five numbers have a mean of 8; four are 5, 7, 9, 11. The fifth = 40 − 32 = 8.',
        ]],
        ['Exam-style question', [
          'Five numbers have a mean of 12. Four of them are 8, 15, 10 and 14. Find the fifth number. [2 marks]',
          '✓ Total = 5 × 12 = 60',
          '✓ 60 − 47 = 13',
        ]],
        ['Common mistakes', [
          'Not putting the numbers in order before finding the median.',
        ]],
      ],
      figs: [
        ['', 'm-averages', ''],
      ],
      tip: 'Combined mean: work out the totals, add them, then divide by the total number.',
    },
    'Averages from frequency tables': {
      s: 'Averages when data is in a table.',
      steps: [
        'Mean: Σ(value × frequency) ÷ Σfrequency',
        'Grouped data: use the midpoint of each class (it is an estimate)',
        'Median: find the class containing the middle value using running totals',
        'Modal class: the class with the highest frequency',
      ],
      facts: [
        'It is an estimate because the exact values within each group are unknown.',
      ],
      more: [
        ['Worked example', [
          'Grouped data: use midpoints; estimated mean = Σ(f × midpoint) ÷ Σf.',
          'The modal class has the highest frequency; the median is in the class containing the (n + 1)/2 th value.',
        ]],
        ['Exam-style question', [
          'Times: 0 < t ≤ 10 (frequency 4), 10 < t ≤ 20 (frequency 9), 20 < t ≤ 30 (frequency 7). Estimate the mean time. [3 marks]',
          '✓ Midpoints 5, 15, 25',
          '✓ Σfx = 20 + 135 + 175 = 330',
          '✓ 330 ÷ 20 = 16.5',
        ]],
        ['Common mistakes', [
          'Dividing by the number of classes instead of the total frequency.',
        ]],
      ],
      figs: [
        ['', 'm-averages', ''],
      ],
      tip: 'Divide by the total FREQUENCY, not the number of rows.',
    },
    'Scatter graphs and correlation': {
      s: 'Showing the relationship between two variables.',
      steps: [
        'Positive, negative or no correlation',
        'Line of best fit: follow the trend, balance the points',
        'Use the line to estimate values',
      ],
      facts: [
        'Interpolation (inside the data) is reliable; extrapolation (outside) is not',
        'Positive, negative or no correlation; correlation doesn’t prove causation.',
        'Draw a line of best fit through the middle of the points; use it to estimate within the data range (interpolation) — extrapolating beyond it is unreliable.',
      ],
      more: [
        ['Exam-style question', [
          'A scatter graph shows ice-cream sales against temperature for 10 °C to 28 °C. (a) Describe the correlation. (b) Why might a line of best fit be unreliable for estimating sales at 40 °C? [2 marks]',
          '✓ (a) Positive correlation',
          '✓ (b) 40 °C is outside the range of the data (extrapolation)',
        ]],
        ['Common mistakes', [
          'Saying correlation proves one thing causes the other.',
        ]],
      ],
      figs: [
        ['', 'm-scatter', ''],
      ],
      tip: 'Correlation does not prove that one thing causes the other.',
    },
    'Pie charts and other charts': {
      s: 'Displaying data visually.',
      steps: [
        'Pie chart angle = frequency ÷ total × 360°',
        'Reading back: angle ÷ 360 × total',
        'Time series: look for trend and seasonal patterns',
      ],
      more: [
        ['Worked example', [
          'Pie chart: 360 ÷ total frequency = degrees per item. 45 out of 120 → 45 × 3 = 135°.',
          'Frequency polygons: plot at the midpoints of the classes and join with straight lines.',
          'Time series: plot against time to show trends and seasonal patterns.',
        ]],
        ['Exam-style question', [
          '72 people were surveyed and 20 chose tea. Work out the angle for tea on a pie chart. [2 marks]',
          '✓ 360 ÷ 72 = 5° per person',
          '✓ 20 × 5 = 100°',
        ]],
        ['Common mistakes', [
          'Comparing pie charts by angle when they show different totals.',
        ]],
      ],
      tip: 'You can’t compare two pie charts of different-sized groups by angle alone.',
    },
    'Cumulative frequency': {
      s: 'A running total, used to find the median and quartiles.',
      steps: [
        'Add up the frequencies as you go',
        'Plot at the UPPER class boundary',
        'Join with a smooth curve',
        'Median at n ÷ 2; quartiles at n ÷ 4 and 3n ÷ 4',
        'IQR = upper quartile − lower quartile',
      ],
      facts: [
        'Plot at the upper class boundaries; join with a smooth curve.',
        'Median at n/2; quartiles at n/4 and 3n/4; IQR = UQ − LQ.',
      ],
      more: [
        ['Exam-style question', [
          'Use the cumulative frequency graph above (80 people) to estimate the median and the interquartile range. [3 marks]',
          '✓ Median: read at 40 → about 30 minutes',
          '✓ LQ at 20 → about 22, UQ at 60 → about 38',
          '✓ IQR ≈ 38 − 22 = 16 minutes',
        ]],
        ['Common mistakes', [
          'Plotting at the midpoint of each class: plot at the upper end.',
        ]],
      ],
      figs: [
        ['', 'm-cum-freq', ''],
      ],
      tip: 'Draw your reading lines on the graph: they earn method marks.',
    },
    'Box plots': {
      s: 'A summary of minimum, quartiles, median and maximum.',
      steps: [
        'Find the five values',
        'Draw the box from Q1 to Q3 with a line at the median',
        'Whiskers to the minimum and maximum',
      ],
      facts: [
        'Compare distributions using a measure of average (median) and a measure of spread (IQR or range), in context: “On average the boys were faster, and their times were more consistent.”',
      ],
      more: [
        ['Exam-style question', [
          'Class A: median 62, IQR 18. Class B: median 55, IQR 30. Compare the two classes’ scores. [2 marks]',
          '✓ Class A has a higher median, so scored better on average',
          '✓ Class A has a smaller IQR, so its scores were more consistent',
        ]],
        ['Common mistakes', [
          'Comparing without context: say what the numbers mean for the data.',
        ]],
      ],
      figs: [
        ['', 'm-box-plot', ''],
      ],
      tip: 'Comparing: compare the medians (average) AND the IQRs (consistency), in context.',
    },
    'Histograms': {
      s: 'Bar charts for grouped data with unequal class widths.',
      steps: [
        'Frequency density = frequency ÷ class width',
        'Plot frequency density on the y-axis',
        'Area of each bar = frequency',
        'To estimate part of a class, use the fraction of its width',
      ],
      more: [
        ['Worked example', [
          'Frequency density = frequency ÷ class width. A class 20 < t ≤ 30 with frequency 15 has density 1.5.',
          'Frequency = frequency density × class width (the area of the bar).',
        ]],
        ['Exam-style question', [
          '(a) The class 20 < m ≤ 30 has frequency 24. Work out its frequency density. (b) The class 30 < m ≤ 50 has frequency density 1.5. Work out its frequency. [2 marks]',
          '✓ (a) 24 ÷ 10 = 2.4',
          '✓ (b) 1.5 × 20 = 30',
        ]],
        ['Common mistakes', [
          'Plotting frequency instead of frequency density when class widths are unequal.',
          'Plotting frequency instead of frequency density on the vertical axis.',
        ]],
      ],
      figs: [
        ['', 'm-histogram', ''],
      ],
      tip: 'Find the scale first: use one complete bar to work out what one square represents.',
    },
    'Sampling and capture-recapture': {
      s: 'Collecting data from part of a population.',
      steps: [
        'Random sample: everyone has an equal chance',
        'Stratified: each group in proportion to its size',
        'Capture-recapture: N ≈ (first catch × second catch) ÷ number tagged in second catch',
      ],
      facts: [
        'A biased sample does not represent the population',
      ],
      more: [
        ['Worked example', [
          'Capture-recapture: 40 fish tagged; later 50 caught, 8 tagged. Population ≈ 40 × 50 ÷ 8 = 250.',
          'Assumptions: the population doesn’t change, tags aren’t lost, tagged fish mix randomly.',
          'Stratified sampling: sample in proportion to group sizes.',
        ]],
        ['Exam-style question', [
          '40 fish are caught, marked and released. Later 50 fish are caught and 8 are marked. Estimate the number of fish in the lake, and give one assumption. [3 marks]',
          '✓ 8/50 = 40/N',
          '✓ N = 40 × 50 ÷ 8 = 250',
          '✓ Assumption: e.g. the population does not change between samples, or marks do not come off',
        ]],
        ['Common mistakes', [
          'Setting up the proportion upside down.',
        ]],
      ],
      tip: 'Know the assumptions: the population doesn’t change, and tagged animals mix evenly.',
    },
  });

  add('mexam', {
    'How the papers work': {
      s: 'Three papers, equal weighting, all at Higher tier.',
      steps: [
        'Paper 1: non-calculator, 1 hour 30 minutes, 80 marks',
        'Paper 2: calculator, 1 hour 30 minutes, 80 marks',
        'Paper 3: calculator, 1 hour 30 minutes, 80 marks',
        'Any topic can appear on any paper',
      ],
      facts: [
        'Total: 240 marks',
        'Questions usually start easier and get harder through each paper',
        'June 2026 Higher grade boundaries (out of 240): 9 = 219, 8 = 192, 7 = 166, 6 = 131, 5 = 97, 4 = 63. They change slightly every year.',
      ],
      tip: 'A grade 7 needs about 70%: you can drop marks on the hardest questions and still get top grades.',
    },
    'The formula sheet': {
      s: 'A formula sheet is given in every paper for 2026 and 2027.',
      steps: [
        'Area of a trapezium: ½(a + b)h',
        'Volume of a prism: area of cross-section × length',
        'Circumference πd = 2πr; area πr²',
        'Quadratic formula',
        'Pythagoras and the trig ratios (sin, cos, tan)',
        'Sine rule, cosine rule and ½ab sin C',
        'Compound interest P(1 + r/100)ⁿ',
        'P(A or B) = P(A) + P(B) − P(A and B); P(A and B) = P(A given B) × P(B)',
      ],
      figs: [
        ['', 'm-formula-sheet', 'From AQA’s Higher tier formulae sheet insert (8300).'],
      ],
      tip: 'Having a formula isn’t knowing when to use it. Practise choosing the formula as well as using it.',
    },
    'Formulas to learn': {
      s: 'Formulas that are not on the sheet but come up often.',
      steps: [
        'Area: rectangle, triangle (½bh), parallelogram, circle',
        'Volume: cuboid, pyramid (⅓ × base × h)',
        'Sphere: V = ⁴⁄₃πr³, A = 4πr² (often given in the question)',
        'Cone: V = ⅓πr²h, curved surface πrl (often given in the question)',
        'Speed = distance ÷ time; density = mass ÷ volume; pressure = force ÷ area',
        'Percentage change = change ÷ original × 100',
        'Gradient = change in y ÷ change in x',
        'Exact trig values for 0°, 30°, 45°, 60°, 90°',
        'Circle equation x² + y² = r²',
      ],
      figs: [
        ['', 'm-formula-sheet', ''],
        ['', 'm-area-table', ''],
      ],
      tip: 'Check your teacher’s copy of the formula sheet so you know exactly what you’ll be given.',
    },
    'Calculator skills': {
      s: 'Getting the most from your calculator on Papers 2 and 3.',
      steps: [
        'Use the fraction key for fractions: answers stay exact',
        'Use brackets for whole numerators and denominators',
        'S⇔D switches between fraction and decimal',
        'ANS reuses the last answer (essential for iteration)',
        'Check DEG mode for trigonometry',
      ],
      tip: 'Write down the full calculator display before rounding: it can earn a mark if you round wrongly.',
    },
    'Exam technique': {
      s: 'How to pick up every mark you can.',
      steps: [
        'Read the question twice; underline what it asks for',
        'Show every step of working: method marks are most of the marks',
        'Check the units and accuracy asked for',
        '“Show that” questions: show every line, end with the given value',
        'Spend about 1 minute per mark',
        'Skip and come back if stuck: later questions may be easier for you',
      ],
      tip: 'Never leave a blank. A correct first step often earns a mark.',
    },
    'Common mistakes': {
      s: 'Errors examiners see every year.',
      steps: [
        'Rounding too early: keep full values until the end',
        'Reverse percentages: dividing, not subtracting',
        'Forgetting the ± when square rooting',
        'Calculator in radians, not degrees',
        'Not simplifying fully (fractions, surds, factorising)',
        'Mixing units (cm and m, minutes and hours)',
        'Misreading scales on graphs',
      ],
      more: [
        ['From AQA examiner reports', [
          'Not showing working: method marks can’t be given for an answer alone.',
          'Premature rounding in multi-step questions.',
          'Not giving units, or not answering the actual question (e.g. finding a value but not saying “yes, it is enough”).',
          'Using a ruler-free sketch for construction questions; not leaving construction arcs.',
          'Copying numbers wrongly from the question.',
        ]],
      ],
      tip: 'Make your own list of your repeated mistakes and check it before every paper.',
    },
    'How to revise maths': {
      s: 'Evidence-based ways to get better at maths.',
      steps: [
        'Do questions, don’t just read: active practice beats rereading',
        'Use the ladders: start easy and keep going until it gets hard',
        'Space it out: revisit topics after a few days',
        'Mix topics (interleaving), as in the paper maker',
        'Mark honestly and redo the ones you got wrong',
        'Use full past papers under timed conditions',
      ],
      tip: 'Rate each subtopic red, amber or green, then let the paper maker target your reds and ambers.',
    },
  });
})();
