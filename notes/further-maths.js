/* The Orchard: deeper Further Maths notes (AQA Level 2 Certificate in Further Mathematics 8365).
   Merged into Further Maths' method notes (MXN) by applyExtraNotes() — `maths: true`.
   Content that overlaps GCSE Maths (index laws, sequences, trig graphs…) is in the Maths notes. */
(function () {
  const add = (topic, notes, groups) => (window.ORCHARD_NOTES = window.ORCHARD_NOTES || []).push({ topic, notes, groups, maths: true });
  const sec = (h, pts) => [h, pts];

  add('fnum', {
    'Product rule for counting': { more: [sec('Worked example', ['How many 4-digit numbers have all digits odd? 5 × 5 × 5 × 5 = 625.', 'How many even 3-digit numbers can be made from 1–6 without repeats? Last digit: 3 choices; then 5 × 4 → 3 × 5 × 4 = 60.']), sec('Common mistakes', ['Not starting with the most restricted position.'])] },
    'Rationalising harder denominators': { more: [sec('Worked example', ['(3 + √2)/(1 − √2) = (3 + √2)(1 + √2)/(1 − 2) = (3 + 3√2 + √2 + 2)/(−1) = −5 − 4√2.']), sec('Common mistakes', ['Sign errors when the denominator becomes negative.'])] },
    'Surds in algebra': { more: [sec('Worked example', ['Solve x√3 + 2 = x + 5: x(√3 − 1) = 3 → x = 3/(√3 − 1) = 3(√3 + 1)/2.'])] },
  });
  add('falg', {
    'Binomial expansion': { more: [sec('Worked example', ['(2 + x)⁴ using Pascal’s triangle 1 4 6 4 1: 16 + 32x + 24x² + 8x³ + x⁴.', 'Coefficient of x³ in (1 − 3x)⁵: 10 × (−3)³ = −270.']), sec('Common mistakes', ['Not applying the power to the number inside the term: (2x)³ = 8x³.'])] },
    'Factor theorem': { more: [sec('Worked example', ['Show (x − 2) is a factor of f(x) = x³ − 3x² − 4x + 12: f(2) = 8 − 12 − 8 + 12 = 0, so it is.', 'If (x + 1) is a factor of x³ + ax² − 5x + 2, then f(−1) = −1 + a + 5 + 2 = 0 → a = −6.'])] },
    'Algebraic division': { more: [sec('Worked example', ['(x³ − 3x² − 4x + 12) ÷ (x − 2) = x² − x − 6, which factorises to (x − 3)(x + 2).'])] },
    'Solving cubic equations': { more: [sec('Worked example', ['x³ − 3x² − 4x + 12 = 0: (x − 2)(x − 3)(x + 2) = 0 → x = 2, 3, −2.', 'Try factors of the constant term (±1, ±2, ±3…) to find the first root.'])] },
    'Equations with indices': { more: [sec('Worked example', ['Solve 4ˣ = 8: 2²ˣ = 2³ → x = 1.5.', 'Solve 9ˣ − 4 × 3ˣ + 3 = 0: let y = 3ˣ: y² − 4y + 3 = 0 → y = 1 or 3 → x = 0 or 1.'])] },
    'Completing the square with ax²': { more: [sec('Worked example', ['3x² + 12x + 5 = 3(x² + 4x) + 5 = 3[(x + 2)² − 4] + 5 = 3(x + 2)² − 7. Minimum point (−2, −7).'])] },
  });
  add('ffun', {
    'Function notation': { more: [sec('Worked example', ['f(x) = x² − 4: solve f(x) = 12 → x² = 16 → x = ±4. f(2a) = 4a² − 4.'])] },
    'Domain and range': { more: [sec('Worked example', ['f(x) = x² + 1 for −2 ≤ x ≤ 3: range 1 ≤ f(x) ≤ 10 (the minimum is at x = 0, not at an end).', 'f(x) = √(x − 3): domain x ≥ 3; range f(x) ≥ 0.', 'f(x) = 1/(x − 2): x ≠ 2.']), sec('Common mistakes', ['Only checking the endpoints when the graph has a turning point inside the domain.'])] },
    'Piecewise functions': { more: [sec('Worked example', ['f(x) = 2x for 0 ≤ x < 2; 4 for 2 ≤ x < 5; 14 − 2x for 5 ≤ x ≤ 7. Sketch each part on its interval; check where pieces join.', 'Find the area under it by splitting into triangles and rectangles.'])] },
    'Sketching polynomials': { more: [sec('Worked example', ['y = (x + 1)(x − 2)²: crosses at x = −1, touches at x = 2 (repeated root), y-intercept 4, positive cubic shape.']), sec('Facts', ['A repeated root means the curve touches the axis; the sign of the highest power decides the end behaviour.'])] },
  });
  add('feqn', {
    'Three unknowns': { more: [sec('Worked example', ['x + y + z = 6, 2x − y + z = 3, x + 2y − z = 3. Add equations 1 and 3: 2x + 3y = 9. Add 2 and 3: 3x + y = 6. Solve: x = 1, y = 3, z = 2.'])] },
    'Quadratic inequalities with ax²': { more: [sec('Worked example', ['2x² − 5x − 3 ≤ 0 → (2x + 1)(x − 3) ≤ 0 → −½ ≤ x ≤ 3.'])] },
    'Limiting value of a sequence': { more: [sec('Worked example', ['nth term (3n + 1)/(n + 2): divide by n → (3 + 1/n)/(1 + 2/n) → 3 as n → ∞.'])] },
  });
  add('fcoord', {
    'Dividing a line in a ratio': { more: [sec('Worked example', ['A(1, 2), B(10, 8); P divides AB in the ratio 1 : 2: P = A + ⅓(B − A) = (1 + 3, 2 + 2) = (4, 4).'])] },
    'Perpendicular bisectors': { more: [sec('Worked example', ['A(2, 1), B(6, 9): midpoint (4, 5); gradient AB = 2, so perpendicular gradient −½; y − 5 = −½(x − 4) → y = −½x + 7.'])] },
    'Equation of a circle': { more: [sec('Facts', ['(x − a)² + (y − b)² = r²: centre (a, b), radius r.', 'A point lies on the circle if it satisfies the equation; inside if the left side is less than r².'])] },
    'Finding centre and radius': { more: [sec('Worked example', ['x² + y² − 6x + 4y − 12 = 0 → (x − 3)² − 9 + (y + 2)² − 4 = 12 → (x − 3)² + (y + 2)² = 25. Centre (3, −2), radius 5.', 'Given a diameter AB, the centre is the midpoint and the radius is half AB.'])] },
    'Tangents to a circle': { more: [sec('Worked example', ['Circle (x − 1)² + (y − 2)² = 25, point (4, 6) on it. Radius gradient = 4/3, so tangent gradient −3/4; y − 6 = −¾(x − 4) → 4y + 3x = 36.'])] },
  });
  add('fcalc', {
    'The gradient function': { more: [sec('Facts', ['dy/dx is the rate of change of y with respect to x, and gives the gradient of the tangent at any point on the curve.'])] },
    'Differentiating powers of x': { more: [sec('Worked example', ['y = 4x³ − 2x² + 7x − 5: dy/dx = 12x² − 4x + 7.', 'y = 3/x² = 3x⁻²: dy/dx = −6x⁻³ = −6/x³.', 'y = (x + 3)(x − 1) = x² + 2x − 3: dy/dx = 2x + 2 (expand first).']), sec('Common mistakes', ['Differentiating a product without expanding it first.'])] },
    'Tangents and normals': { more: [sec('Worked example', ['y = x² − 3x at x = 4: y = 4; dy/dx = 2x − 3 = 5. Tangent: y − 4 = 5(x − 4) → y = 5x − 16. Normal gradient −⅕: y − 4 = −⅕(x − 4).'])] },
    'Increasing and decreasing functions': { more: [sec('Worked example', ['y = x³ − 12x: dy/dx = 3x² − 12 > 0 when x < −2 or x > 2 (increasing); decreasing for −2 < x < 2.'])] },
    'Stationary points': { more: [sec('Worked example', ['y = 2x³ − 3x² − 12x + 4: dy/dx = 6x² − 6x − 12 = 6(x − 2)(x + 1) = 0 → x = 2 or −1. Points (2, −16) and (−1, 11).', 'd²y/dx² = 12x − 6: at x = 2 it is 18 > 0 (minimum); at x = −1 it is −18 < 0 (maximum).']), sec('Problem solving', ['Maximise the volume of an open box made from a 12 cm square by cutting squares of side x: V = x(12 − 2x)²; dV/dx = 0 → x = 2, V = 128 cm³.'])] },
    'The second derivative': { more: [sec('Facts', ['d²y/dx² > 0: minimum; < 0: maximum; = 0: test further (e.g. gradient either side).'])] },
  });
  add('fmat', {
    'Multiplying matrices': { more: [sec('Worked example', ['(2 1; 3 4)(1 0; −2 5) = (2×1 + 1×−2, 2×0 + 1×5; 3×1 + 4×−2, 3×0 + 4×5) = (0 5; −5 20).']), sec('Common mistakes', ['Matrix multiplication isn’t commutative: AB ≠ BA in general.'])] },
    'The identity matrix': { more: [sec('Facts', ['I = (1 0; 0 1); AI = IA = A. It represents a transformation that leaves points unchanged.'])] },
    'Transforming the unit square': { more: [sec('Facts', ['The images of (1, 0) and (0, 1) are the columns of the matrix.', 'Reflection in y = x: (0 1; 1 0). Rotation 90° anticlockwise about O: (0 −1; 1 0). Enlargement scale factor k: (k 0; 0 k).'])] },
    'Finding a transformation matrix': { more: [sec('Worked example', ['A transformation maps (1, 0) to (0, −1) and (0, 1) to (1, 0): matrix (0 1; −1 0), a rotation of 90° clockwise about the origin.'])] },
    'Combining transformations': { more: [sec('Worked example', ['Transformation A then B is represented by the matrix BA (apply the right-hand one first).'])] },
  });
  add('ftrig', {
    'Ambiguous case of the sine rule': { more: [sec('Worked example', ['a = 7, b = 9, A = 40°: sin B = 9 sin 40 / 7 = 0.826 → B = 55.7° or 124.3°. Both work because 40 + 124.3 < 180, so there are two triangles.'])] },
    'Angles between planes': { more: [sec('Worked example', ['Cuboid 6 × 8 × 5: angle between the space diagonal and the base: base diagonal 10, tan θ = 5/10, θ = 26.6°.', 'Identify the right-angled triangle containing the angle, find two sides, then use trigonometry.'])] },
    'Trig identities': { more: [sec('Worked example', ['Prove (1 − cos²θ)/sin θ ≡ sin θ: 1 − cos²θ = sin²θ, so sin²θ/sin θ = sin θ.', 'Prove tan θ cos θ ≡ sin θ: tan θ = sin θ/cos θ.'])] },
    'Trig equations from 0° to 360°': { more: [sec('Worked example', ['2 sin x = −1 → sin x = −½ → x = 210° or 330°.', 'tan x = √3 → x = 60° or 240°.', '2cos²x − cos x − 1 = 0 → (2cos x + 1)(cos x − 1) = 0 → cos x = −½ (x = 120°, 240°) or cos x = 1 (x = 0°, 360°).'])] },
  });
  add('fproof', {
    'Writing a geometric proof': { more: [sec('How to score full marks', ['State each fact with its reason (e.g. “angles in a triangle add up to 180°”); work logically towards the result; finish with a clear conclusion.', 'Circle theorems and congruence conditions are allowed as reasons.'])] },
  });
  add('fexam', {
    'Common mistakes': { more: [sec('From AQA examiner reports', ['Not showing that a point lies on a curve or that a factor works (show the substitution).', 'Losing marks by not using the second derivative or a gradient test to justify the nature of a stationary point.', 'Matrix order errors in combined transformations.', 'Giving only one solution to a trig equation in the interval.'])] },
  });
})();
