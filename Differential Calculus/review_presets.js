// Marked papers that can be added to "My review" in one click: past_finals.html?import=<id>
// items: [part key, first-try value (0 / 0.5), note: what went wrong, why ('looked' = right only after looking it up)]
window.REVIEW_PRESETS = {
  '1446t1': {
    title: '1446 T1 (marked 6 Dec)',
    items: [
      ['p1446-1:1:A', 0, 'Same function? = same rule AND same domain. D_f = [2, ∞) but D_g = (−∞, −1] ∪ [2, ∞), so NOT the same. This is not a one-to-one question: don’t use f(x₁) = f(x₂).'],
      ['p1446-1:1:C', 0.5, 'Squeeze: add x² to all three parts: x² − 1 ≤ cos x + x² ≤ x² + 1. I wrote 1 − x² on the right. The answer 0 was right, the inequality was not.'],
      ['p1446-1:3:C', 0, 'Continuous at x = 1 means left limit = right limit = f(1) = 4. So a + b = 4 and 2a − b = 4, which gives a = 8/3, b = 4/3. I never used f(1) = 4, and I used derivatives when only continuity was asked.'],
      ['p1446-1:4:A iii', 0.5, 'Looked it up: (cos⁻¹u)′ = −u′ / √(1 − u²). Learn all six inverse trig derivatives (formula box).', 'looked'],
      ['p1446-1:4:A iv', 0.5, 'Implicit: after differentiating, move EVERY term without y′ to the right. I moved 2xy³ but forgot 3x²y². Answer: (cos x − 2xy³ − 3x²y²) / (3x²y² + 2x³y).'],
      ['p1446-1:4:C', 0.5, 'Looked it up: (tan u)′ = sec²u · u′ and (sec u)′ = sec u tan u · u′. f″ = product rule + chain rule.', 'looked'],
      ['p1446-1:5:B', 0.5, 'Looked up the IVT. Say all 3 things: (1) polynomial, so continuous on [1, 2]; (2) f(1) = −5 < 0 and f(2) = 26 > 0; (3) so there is c in (1, 2), an OPEN interval, with f(c) = 0.', 'looked'],
      ['p1446-1:5:C', 0.5, 'Looked up the point of Rolle: the conclusion is f′(c) = 0. Solve f′(c) = 0 for c, then check that c is inside (0, 3).', 'looked'],
      ['p1446-1:6:B', 0, 'The derivative of 3x² is 6x, not 9x. f′ = 3x² + 6x + 3 = 3(x + 1)², so the critical number is x = −1. This one slip cost parts C, D and E too. Re-check f′ before every sign chart.'],
      ['p1446-1:6:C', 0.5, 'Sign-chart method was right, but it used the wrong f′. f′ = 3(x + 1)² ≥ 0, so f is increasing on (−∞, ∞) and never decreasing.'],
      ['p1446-1:6:D', 0, 'f′ = 3(x + 1)² does not change sign at x = −1, so there are NO local extrema. A critical number is not automatically a max or min.'],
      ['p1446-1:6:E', 0.5, 'f″ = 6x + 6 = 0 gives x = −1: concave down on (−∞, −1), up on (−1, ∞), inflection point (−1, −1). Also compute f at the point carefully: I wrote f(−3/2) = 0, but it is −9/8.'],
      ['p1446-1:6:F', 0, 'Never leave the sketch blank. Plot (0, 0) and the inflection point (−1, −1), then draw an always-increasing S-shape: concave down on the left of −1, concave up on the right.']
    ]
  },
  '1445t2': {
    title: '1445 T2 (marked 7 Dec)',
    items: [
      ['p1445-2:2:F', 0.5, 'The answer 0 was right but the method was wrong: ∞ · 0 is NOT 0, it is indeterminate (like 0/0). For √(…) − x, multiply by the conjugate: (√(x² + 1) − x)(√(x² + 1) + x) / (√(x² + 1) + x) = 1 / (√(x² + 1) + x) → 1/∞ = 0.'],
      ['p1445-2:3:C', 0.5, 'IVT: always finish with the conclusion line: “0 is between f(0) = −2 and f(2) = 14, so by the IVT there is c in (0, 2) with f(c) = 0.” I stated the theorem but never said f(c) = 0.'],
      ['p1445-2:4:ii', 0.5, 'Chain rule slip: the inner derivative (x⁶ − 8)′ is 6x⁵, not 6x. Answer: 54x⁵(x⁶ − 8)⁸. Write the inner derivative on its own line first, then multiply.'],
      ['p1445-2:4:v', 0, 'Wrong formula (I used the cos⁻¹ one). (csc⁻¹u)′ = −u′ / (|u|√(u² − 1)). With u = 1/x: y′ = 1/√(1 − x²). Shortcut: csc⁻¹(1/x) = sin⁻¹x. Learn all six inverse trig derivatives.'],
      ['p1445-2:4:vi', 0.5, 'Implicit slip: (cos 4y)′ = −sin(4y) · 4y′. I dropped the 4 at the end. Answer: −(2x + y³) / (3xy² + 4 sin 4y). Circle every constant the chain rule brings out.'],
      ['p1445-2:5:A', 0.5, 'Looked it up. |x − 7|: split where the INSIDE is 0 (x ≥ 7 / x < 7), not x > 0 / x < 0. Left piece 7 − x has slope −1, right piece x − 7 has slope +1. −1 ≠ 1, so NOT differentiable at 7 (a corner).', 'looked'],
      ['p1445-2:5:B', 0.5, 'Looked it up. “f(1) = 3 is an extreme value on [0, 2]” = two equations: f(1) = 3, and f′(1) = 0 because 1 is inside (0, 2). f′(1) = 2 − a = 0 gives a = 2; 1 − 2 + b = 3 gives b = 4.', 'looked']
    ]
  },
  '1446t2': {
    title: '1446 T2 (marked 8 Dec)',
    items: [
      ['p1446-2:1:A', 0.5, 'Square-root inequality: FIRST write the domain 6x − 5 ≥ 0, so x ≥ 5/6. Squaring and the sign chart were right, but the answer must be intersected with the domain: [5/6, 1] ∪ [5, ∞), not (−∞, 1] ∪ [5, ∞). Check: x = −1 is not allowed because √(−11) does not exist.'],
      ['p1446-2:1:B', 0.5, 'Say the verdict first, then ONE counterexample: “Not one-to-one, because cos 0 = cos 2π = 1 but 0 ≠ 2π.” (cos x is only one-to-one on the restricted interval [0, π].)'],
      ['p1446-2:4:ii', 0.5, 'Sum of cubes: x³ + 1 = (x + 1)(x² − x + 1), with a MINUS in the middle (I wrote x² + x + 1). a³ + b³ = (a + b)(a² − ab + b²), a³ − b³ = (a − b)(a² + ab + b²). Safer: skip simplifying and use the quotient rule straight away: (−x⁴ + 3x² + 2x)/(x³ + 1)².'],
      ['p1446-2:5:C', 0.5, 'Quotient-rule slip: the top is (x + 1)′·(1 − x) − (x + 1)·(1 − x)′ = (1 − x) + (x + 1) = 2. I wrote 1 instead of 1·(1 − x). f′ = 2/(1 − x)² is never 0, and x = 1 is not in the domain, so: NO critical numbers.'],
      ['p1446-2:6:b', 0.5, 'Factoring slip that cost 4 parts: 3x² − 6x = 3x(x − 2), not 3x(x − 6). Multiply back to check every factorisation (5 seconds). Critical numbers 0 and 2; max (0, 0), min (2, −4). Red flag I missed: f “decreasing” from f(0) = 0 to f(6) = 108 is impossible.'],
      ['p1446-2:2:B', 0, 'x → ∞ with cos x: split the fraction into 1 + 1/x − (cos x)/x. cos x has no limit, but it stays between −1 and 1, so −1/x ≤ (cos x)/x ≤ 1/x and both sides → 0 (Squeeze). Answer: 1 + 0 − 0 = 1.'],
      ['p1446-2:3:C', 0, 'Two unknowns need two equations. The point is ON the curve: y(1) = 5 gives a + b = 5. The slope there is 8: y′ = 2ax + b, so y′(1) = 2a + b = 8. Subtract: a = 3, b = 2.'],
      ['p1446-2:4:iii', 0, 'sin x · sin⁻¹x is a PRODUCT (two things multiplied), not sin(sin⁻¹x). Only sin(sin⁻¹x) = x. Product rule: cos x · sin⁻¹x + sin x · 1/√(1 − x²).'],
      ['p1446-2:5:B', 0.5, 'Looked it up. MVT: (1) continuous on [a, b] and (2) differentiable on (a, b): a polynomial is both. Then f′(c) = (f(b) − f(a)) / (b − a). Here (24 − 8)/8 = 2, and 2c + 2 = 2 gives c = 0, which is inside (−4, 4).', 'looked'],
      ['p1446-2:6:f', 0.5, 'Looked up the 4 shapes. Each shape is HALF of ∪ or HALF of ∩: f″ + means ∪ (holds water), f″ − means ∩. f′ + means take the half that goes UP from left to right, f′ − the half that goes DOWN. Picture: sketch_guide.html#shapes', 'looked']
    ]
  },
  '1447t2': {
    title: '1447 T2 (marked 8 Dec)',
    items: [
      ['p1447-2:1:4', 0, 'Slip: (sin²x)′ = 2 sin x cos x = sin 2x, NOT cos 2x. sin 2x = 2 sin x cos x; cos 2x = cos²x − sin²x. Answer (b).'],
      ['p1447-2:1:7', 0, 'Write f(x) = [x·f(x)] · (1/x) → 8 · 0 = 0. MCQ weapon: invent a function that fits: f(x) = 8/x gives x·f(x) = 8 and f(x) → 0. Answer (c) 0.'],
      ['p1447-2:2:C', 0.5, 'MVT has 4 lines: conditions, slope = (f(b) − f(a))/(b − a) = 8/3, then SOLVE f′(c) = 8/3: c² + ⅓ = 8/3, c = ±√(7/3); keep the one inside (−1, 3): c = √(7/3). I wrote c = 8/3 (that is the slope, not c).'],
      ['p1447-2:3:6', 0, 'Derivative-definition trick: tan(π/4) = 1, so this is (x − π/4)/(tan x − tan(π/4)) = 1 / [(tan)′(π/4)] = 1/sec²(π/4) = 1/2. Also: cos(π/4) = √2/2, not √3/2. Getting 0/0 means NOT done.'],
      ['p1447-2:4:A1', 0.5, 'Domain = does f(a) have a value? A filled dot counts even if there is a jump. Only the VA x = 6 is out: (−∞, 6) ∪ (6, ∞). See graph_guide.html.'],
      ['p1447-2:4:A2', 0.5, 'Continuity was right. Differentiable = continuity list MINUS corners: (−∞, −2) ∪ (−2, 1) ∪ (1, 4) ∪ (4, 6) ∪ (6, ∞). Only the corner at x = 4 is added.'],
      ['p1447-2:4:A3', 0, 'They ask for x-VALUES, not an interval. Continuous but not differentiable = a corner: x = 4.'],
      ['p1447-2:5:5', 0.5, 'Never leave two answers. My first method was right (4 sin x / cos³x = 4 sec²x tan x). The second forgot the power-rule 2: (sec²x)′ = 2 sec x · sec x tan x.'],
      ['p1447-2:5:6', 0.5, 'Copy slip: the question is y⁵ + x²y³ = 2 + x²y (I wrote 2x²y). Re-read after copying. Answer: (2xy − 2xy³)/(5y⁴ + 3x²y² − x²).'],
      ['p1447-2:6:2', 0.5, 'VA comes from the BOTTOM: x − 3 = 0, so x = 3 (x = 2 is the x-intercept, from the top). HA y = 1 was right.'],
      ['p1447-2:6:7', 0, 'f = 1 + 1/(x − 3): the 1/x graph moved 3 right, 1 up. Two branches, never crossing x = 3. Left: falling, ∩, through (0, ⅔) and (2, 0), to −∞. Right: from +∞, falling, ∪, onto y = 1.']
    ]
  },
  'mockA': {
    title: 'Mock A (marked 10 Dec)',
    items: [
      ['mockA:5:B4', 0.5, 'Copy slip in the final line: the working had y² − 2x on the bottom, the boxed answer lost the square. Answer: (2y − x²)/(y² − 2x). Check the final line against the line above it.'],
      ['mockA:6:8', 0.5, 'The shape table and the blue curve were right. But leave ONE clean curve: erase or cross out every test line. Middle branch: ∪ with min (0, 4), up to +∞ at both VAs. Outer branches: from −∞ at the VA, through (±2, 0), flattening under y = 1.']
    ]
  },
  '1447t1': {
    title: '1447 T1 (marked 12 Dec)',
    items: [
      ['p1447-1:3:1', 0, 'Trap: no x in it, so it is just a number. cos π = −1, so (1 − cos π)/π = (1 + 1)/π = 2/π. (I wrote π.) Always write the trig value on its own line: cos π = −1.'],
      ['p1447-1:3:4', 0.5, 'Method perfect (divide top and bottom by x), arithmetic slip: 2x/x = 2, not 1. So (0 + 1)/(2 + 1) = 1/3.'],
      ['p1447-1:5:B2', 0.5, '(1/x)′ = −1/x², not −x/x². With that: −y′/y² − 1/x² = 0, so y′ = −y²/x².'],
      ['p1447-1:5:C', 0.5, 'Right answer 2y/x², but I also boxed 2π/(4x³). Never two answers. Implicit y″: leave it in x and y unless they give a point.'],
      ['p1447-1:1:4', 0.5, 'dx/dy is NOT y′: dx/dy = 1/(dy/dx). Here dy/dx = −y/x, so dx/dy = −x/y (c).', 'looked'],
      ['p1447-1:2:C', 0.5, 'IVT uses the endpoints of the GIVEN interval: f(0) = 2 and f(1) = −2, not f(−1). Then: so there is c in (0, 1) with f(c) = 0.', 'looked']
    ]
  }
};
