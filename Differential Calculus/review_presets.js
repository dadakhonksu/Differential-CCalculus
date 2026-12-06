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
  }
};
