// Formulas and theorems shown under each part in "My review" (past_finals.html#review).
// Each card: tags = topics it belongs to; re = only show it when the question/solution text matches
// (no re = the core card for that topic, always shown). Bodies use KaTeX \( \) / \[ \].
const FR = String.raw;
// Implicit if some formula in the question still has a y after removing "y =", "y'' =" and dy/dx.
function isImplicit(q) {
  if (/implicit/i.test(q)) return true;
  const segs = q.match(/\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/g) || [];
  return segs.some(m => /y/.test(m.slice(2, -2).replace(/\\[a-zA-Z]+/g, '').replace(/d\^?\{?2?\}?y/g, '').replace(/^\s*y\s*('|\^\{?\\?prime)*\s*(=|$)/, '')));
}
const FORMULAS = [
  // ------------------------------------------------------------------ Chapter 1
  { id: 'onetoone', tags: ['ch1'], re: /one-to-one|inverse|f\^\{-1\}/i, title: 'One-to-one and inverse functions', body: FR`
    <ul>
      <li><b>One-to-one:</b> \(f(x_1)=f(x_2)\Rightarrow x_1=x_2\). Graph: passes the <b>horizontal line test</b>.</li>
      <li>If \(f'(x)>0\) everywhere (or \(f'(x)\lt 0\) everywhere), \(f\) is one-to-one.</li>
      <li><b>Finding \(f^{-1}\):</b> write \(y=f(x)\), solve for \(x\), then swap \(x\) and \(y\).</li>
      <li>\(D_{f^{-1}}=R_f\) and \(R_{f^{-1}}=D_f\). Check: \(f(f^{-1}(x))=x\).</li>
    </ul>` },
  { id: 'samefn', tags: ['ch1'], re: /same/i, title: 'Are two functions the same?', body: FR`
    <ul>
      <li>\(f\) and \(g\) are the same only if they have the <b>same rule</b> <b>and</b> the <b>same domain</b>.</li>
      <li>Find both domains. \(\sqrt{A}\,\sqrt{B}\) needs \(A\ge0\) <b>and</b> \(B\ge0\); \(\sqrt{AB}\) only needs \(AB\ge0\) (sign chart), so its domain can be bigger.</li>
      <li>Answer with a reason: “not the same, because \(D_f\ne D_g\)”, plus one \(x\) that is in one domain but not the other.</li>
      <li>This is <b>not</b> a one-to-one question: don’t use \(f(x_1)=f(x_2)\).</li>
    </ul>` },
  { id: 'ineq', tags: ['ch1'], re: /inequalit|solution set|\|x/i, title: 'Inequalities', body: FR`
    <ul>
      <li>\(|x-a|\lt r \iff a-r\lt x\lt a+r\)</li>
      <li>\(|x-a|>r \iff x\lt a-r\) or \(x>a+r\)</li>
      <li>Multiply or divide by a <b>negative</b> number: flip the sign.</li>
      <li><b>Rational or quadratic:</b> move everything to one side, factor, make a sign chart. Zeros of the denominator are always open (never included).</li>
    </ul>` },
  { id: 'trigid', tags: ['ch1'], re: /\\sin|\\cos|\\tan|\\cot|\\sec|\\csc/, title: 'Trig identities', body: FR`
    <ul>
      <li>\(\sin^2x+\cos^2x=1\), \(\;1+\tan^2x=\sec^2x\), \(\;1+\cot^2x=\csc^2x\)</li>
      <li>\(\sin2x=2\sin x\cos x\), \(\;\cos2x=\cos^2x-\sin^2x=1-2\sin^2x=2\cos^2x-1\)</li>
      <li>\(\sin(A\pm B)=\sin A\cos B\pm\cos A\sin B\), \(\;\cos(A\pm B)=\cos A\cos B\mp\sin A\sin B\)</li>
      <li>\(\tan(A\pm B)=\dfrac{\tan A\pm\tan B}{1\mp\tan A\tan B}\)</li>
      <li>\(\tan A+\cot A=\dfrac{1}{\sin A\cos A}\). If you know \(\sin A+\cos A\), square it to get \(\sin A\cos A\).</li>
      <li>Values: \(\sin\frac\pi6=\frac12,\ \sin\frac\pi4=\frac{\sqrt2}2,\ \sin\frac\pi3=\frac{\sqrt3}2,\ \tan\frac\pi4=1\)</li>
    </ul>` },
  { id: 'compose', tags: ['ch1'], re: /\\circ|f\(g\(|g\(f\(/, title: 'Composition', body: FR`
    <ul>
      <li>\((f\circ g)(x)=f(g(x))\): work from the <b>inside out</b>.</li>
      <li>Domain of \(f\circ g\): \(x\) in \(D_g\) <b>and</b> \(g(x)\) in \(D_f\).</li>
    </ul>` },

  // ------------------------------------------------------------------ Limits
  { id: 'limcore', tags: ['lim'], title: 'Limit toolbox: what to do with 0/0', body: FR`
    <ol>
      <li><b>Substitute first.</b> A number means you’re done.</li>
      <li>\(\frac00\) with polynomials: <b>factor</b> and cancel.</li>
      <li>\(\frac00\) with a root: multiply by the <b>conjugate</b>.</li>
      <li>\(\frac00\) with fractions: take a <b>common denominator</b>.</li>
      <li>\(\frac{k}{0}\) with \(k\ne0\): the answer is \(\pm\infty\). Check each side’s sign.</li>
      <li>The limit exists \(\iff\) left limit \(=\) right limit.</li>
    </ol>` },
  { id: 'limtrig', tags: ['lim'], re: /\\sin|\\cos|\\tan/, title: 'Trig limits', body: FR`
    <ul>
      <li>\(\displaystyle\lim_{x\to0}\frac{\sin x}{x}=1\), \(\;\displaystyle\lim_{x\to0}\frac{\tan x}{x}=1\), \(\;\displaystyle\lim_{x\to0}\frac{1-\cos x}{x}=0\)</li>
      <li>\(\displaystyle\lim_{x\to0}\frac{\sin ax}{bx}=\frac ab\), \(\;\displaystyle\lim_{x\to0}\frac{\sin ax}{\sin bx}=\frac ab\)</li>
      <li>\(1-\cos x\): multiply by \(1+\cos x\) to get \(\sin^2x\).</li>
      <li>If \(x\to a\ne0\), substitute \(u=x-a\) so that \(u\to0\).</li>
    </ul>` },
  { id: 'liminf', tags: ['lim', 'sketch'], re: /\\infty/, title: 'Limits at infinity', body: FR`
    <ul>
      <li>Divide top and bottom by the <b>highest power of \(x\) in the denominator</b>. Then \(\frac{c}{x^n}\to0\).</li>
      <li>Degree rule: top \(\lt\) bottom gives \(0\); equal degrees give the ratio of leading coefficients; top \(>\) bottom gives \(\pm\infty\).</li>
      <li>\(\sqrt{x^2}=|x|\): it equals \(x\) when \(x\to+\infty\) and \(-x\) when \(x\to-\infty\). Do the two sides <b>separately</b>.</li>
      <li>\(\infty-\infty\) with a root: multiply by the conjugate.</li>
    </ul>` },
  { id: 'squeeze', tags: ['lim', 'cont'], re: /squeeze|sandwich|\\sin\s*\\?\(?\\?(left\()?\\frac\s*\{?1|\\cos\s*\\?\(?\\?(left\()?\\frac\s*\{?1|bounded/i, title: 'Squeeze theorem', body: FR`
    <ul>
      <li>If \(g(x)\le f(x)\le h(x)\) near \(a\) and \(\lim g=\lim h=L\), then \(\lim f=L\).</li>
      <li>Start from \(-1\le\sin(\text{anything})\le1\) or \(-1\le\cos(\cdot)\le1\), then multiply by the factor (e.g. \(x^2\ge0\)).</li>
      <li>\(-2\le\sin x+\cos x\le2\), \(\;0\le\sin^2x\le1\).</li>
      <li>Write the three-part inequality and both outer limits. That’s where the marks are.</li>
    </ul>` },
  { id: 'limabs', tags: ['lim', 'cont'], re: /\|/, title: 'Absolute value limits', body: FR`
    <ul>
      <li>\(|x-a|=x-a\) when \(x>a\), and \(-(x-a)\) when \(x\lt a\).</li>
      <li>Find the <b>left</b> and <b>right</b> limits separately. If they differ, the limit does not exist.</li>
    </ul>` },

  // ------------------------------------------------------------------ Continuity / IVT
  { id: 'contdef', tags: ['cont', 'graph'], title: 'Continuity and differentiability at a point', body: FR`
    <ul>
      <li><b>Continuous at \(a\):</b> (1) \(f(a)\) is defined, (2) \(\lim_{x\to a}f(x)\) exists, (3) \(\lim_{x\to a}f(x)=f(a)\).</li>
      <li><b>Piecewise, find \(a,b\):</b> left limit \(=\) right limit \(=\) value at the break point. That gives one equation per break.</li>
      <li><b>Differentiable at \(a\):</b> continuous <b>and</b> left derivative \(=\) right derivative.</li>
      <li>Differentiable \(\Rightarrow\) continuous, but not the other way (e.g. \(|x|\) at \(0\)).</li>
    </ul>` },
  { id: 'ivt', tags: ['cont', 'ch1'], re: /IVT|intermediate|root|has a solution|equation .* solution/i, title: 'Intermediate Value Theorem (IVT)', body: FR`
    <ul>
      <li>If \(f\) is <b>continuous on \([a,b]\)</b> and \(N\) is between \(f(a)\) and \(f(b)\), then there is a \(c\in(a,b)\) with \(f(c)=N\).</li>
      <li><b>Root version:</b> make the equation \(f(x)=0\). If \(f(a)\) and \(f(b)\) have opposite signs, there is a root in \((a,b)\).</li>
      <li>Write all three things: continuous (and why), the two values with opposite signs, and the conclusion.</li>
    </ul>` },

  // ------------------------------------------------------------------ Graph reading
  { id: 'graph', tags: ['graph', 'mvt'], re: /graph|figure|shown|same curve/i, title: 'Reading a graph', body: FR`
    <ul>
      <li><b>Not continuous at:</b> jumps, holes, vertical asymptotes, and a dot away from the curve.</li>
      <li><b>Not differentiable at:</b> every discontinuity, <b>plus</b> corners, cusps and vertical tangents.</li>
      <li>\(\lim_{x\to a^-}\) and \(\lim_{x\to a^+}\): the height the curve approaches from each side. The dot doesn’t matter.</li>
      <li>\(f'(c)=0\): flat tangent, at the tops of hills and bottoms of valleys. \(f'>0\) where the curve rises.</li>
      <li>Filled dot means the point is included; open circle means it is not.</li>
      <li><a href="graph_guide.html" target="_blank">📈 Illustrated: how to read a graph (every trap, step by step)</a></li>
    </ul>` },

  // ------------------------------------------------------------------ Tangent lines and motion
  { id: 'tanline', tags: ['tan'], re: /tangent|normal|slope/i, title: 'Tangent and normal lines', body: FR`
    <ul>
      <li>Slope \(m=f'(a)\). Tangent line: \(y-f(a)=f'(a)(x-a)\).</li>
      <li>Normal line: slope \(-\dfrac{1}{f'(a)}\).</li>
      <li>Horizontal tangent: \(f'(x)=0\). Vertical tangent: \(f'\) is undefined (denominator \(0\)).</li>
      <li>Parallel to a line means equal slopes. Perpendicular means slopes multiply to \(-1\).</li>
      <li>Implicit curve: get \(\frac{dy}{dx}\) and plug in <b>both</b> \(x\) and \(y\).</li>
    </ul>` },
  { id: 'motion', tags: ['tan'], re: /particle|velocity|acceleration|s\(t\)|position|moving/i, title: 'Particle motion', body: FR`
    <ul>
      <li>Velocity \(v(t)=s'(t)\). Acceleration \(a(t)=v'(t)=s''(t)\).</li>
      <li>At rest: \(v=0\). Moving forward: \(v>0\). Moving backward: \(v\lt0\) (a negative answer is fine).</li>
      <li>Speeding up when \(v\) and \(a\) have the same sign. Speed \(=|v|\).</li>
    </ul>` },

  // ------------------------------------------------------------------ Derivatives
  { id: 'drules', tags: ['deriv', 'tan', 'ext', 'sketch', 'mvt'], re: null, title: 'Derivative rules', body: FR`
    <ul>
      <li>\((x^n)'=nx^{n-1}\), \(\;(c)'=0\), \(\;(\sqrt u)'=\dfrac{u'}{2\sqrt u}\)</li>
      <li>Product: \((fg)'=f'g+fg'\)</li>
      <li>Quotient: \(\left(\dfrac fg\right)'=\dfrac{f'g-fg'}{g^2}\) (“low d-high minus high d-low, over low squared”)</li>
      <li>Chain: \(\big(f(g(x))\big)'=f'(g(x))\cdot g'(x)\). Differentiate the outside, keep the inside, times the derivative of the inside.</li>
    </ul>` },
  { id: 'dtrig', tags: ['deriv', 'tan'], re: /\\sin|\\cos|\\tan|\\cot|\\sec|\\csc/, title: 'Derivatives of trig functions', body: FR`
    <ul>
      <li>\((\sin u)'=\cos u\cdot u'\), \(\;(\cos u)'=-\sin u\cdot u'\)</li>
      <li>\((\tan u)'=\sec^2u\cdot u'\), \(\;(\cot u)'=-\csc^2u\cdot u'\)</li>
      <li>\((\sec u)'=\sec u\tan u\cdot u'\), \(\;(\csc u)'=-\csc u\cot u\cdot u'\)</li>
      <li>A constant like \(\tan^2(\cos\frac\pi2)\) has derivative \(0\).</li>
    </ul>` },
  { id: 'dinvtrig', tags: ['deriv', 'tan'], re: /\^\{-1\}|\\arc|arc(sin|cos|tan)/, title: 'Derivatives of inverse trig functions', body: FR`
    <ul>
      <li>\((\sin^{-1}u)'=\dfrac{u'}{\sqrt{1-u^2}}\), \(\;(\cos^{-1}u)'=-\dfrac{u'}{\sqrt{1-u^2}}\)</li>
      <li>\((\tan^{-1}u)'=\dfrac{u'}{1+u^2}\), \(\;(\cot^{-1}u)'=-\dfrac{u'}{1+u^2}\)</li>
      <li>\((\sec^{-1}u)'=\dfrac{u'}{|u|\sqrt{u^2-1}}\), \(\;(\csc^{-1}u)'=-\dfrac{u'}{|u|\sqrt{u^2-1}}\)</li>
    </ul>` },
  { id: 'implicit', tags: ['deriv', 'tan'], qfn: isImplicit, title: 'Implicit differentiation', body: FR`
    <ol>
      <li>Differentiate <b>both sides</b> with respect to \(x\).</li>
      <li>Every time you differentiate something with \(y\), multiply by \(y'\). For example \((y^2)'=2y\,y'\) and \((xy)'=y+xy'\).</li>
      <li>Move the \(y'\) terms to one side, factor out \(y'\), divide.</li>
      <li>For \(y''\), differentiate \(y'\) again and substitute \(y'\) back in.</li>
    </ol>` },
  { id: 'ddef', tags: ['deriv', 'tan'], re: /definition|first principles|\\lim_\{h/i, title: 'Definition of the derivative', body: FR`
    <ul>
      <li>\(f'(x)=\displaystyle\lim_{h\to0}\frac{f(x+h)-f(x)}{h}\) or \(f'(a)=\displaystyle\lim_{x\to a}\frac{f(x)-f(a)}{x-a}\).</li>
      <li>Expand, cancel the terms without \(h\), factor out \(h\), cancel it, then let \(h\to0\). Don’t use the rules: the question asks for the limit.</li>
    </ul>` },
  { id: 'dhigher', tags: ['deriv'], re: /y''|y\^\{\\prime\\prime\}|second derivative|\\frac\{d\^2|f''/i, title: 'Higher derivatives', body: FR`
    <ul>
      <li>\(y''=(y')'\). Simplify \(y'\) first; it saves time.</li>
      <li>For a pattern (\(y^{(n)}\)), find \(y',y'',y''',y^{(4)}\) and spot the cycle (e.g. \(\sin\): period 4).</li>
    </ul>` },

  // ------------------------------------------------------------------ Rolle / MVT
  { id: 'rolle', tags: ['mvt'], re: /rolle/i, title: 'Rolle’s Theorem', body: FR`
    <p>If (1) \(f\) is <b>continuous on \([a,b]\)</b>, (2) <b>differentiable on \((a,b)\)</b>, and (3) \(f(a)=f(b)\), then there is a \(c\in(a,b)\) with \(\boxed{f'(c)=0}\).</p>
    <ul>
      <li>Polynomials are continuous and differentiable everywhere. Say so.</li>
      <li>Solve \(f'(c)=0\) and <b>keep only the \(c\) inside \((a,b)\)</b>.</li>
      <li>On a graph: \(c\) is where the tangent is flat.</li>
    </ul>` },
  { id: 'mvt', tags: ['mvt'], re: /mean value|MVT/i, title: 'Mean Value Theorem (MVT)', body: FR`
    <p>If (1) \(f\) is <b>continuous on \([a,b]\)</b> and (2) <b>differentiable on \((a,b)\)</b>, then there is a \(c\in(a,b)\) with \(\boxed{f'(c)=\dfrac{f(b)-f(a)}{b-a}}\).</p>
    <ul>
      <li>Compute the right side (the slope of the secant) first, then solve \(f'(c)=\) that number.</li>
      <li><b>Reject</b> any \(c\) outside \((a,b)\), e.g. \(c=\pm\sqrt{7/3}\): keep only the one inside.</li>
      <li>On a graph: \(c\) is where the tangent is parallel to the secant line.</li>
    </ul>` },

  // ------------------------------------------------------------------ Extrema
  { id: 'crit', tags: ['ext', 'sketch'], re: null, title: 'Critical numbers and extrema', body: FR`
    <ul>
      <li><b>Critical number:</b> \(c\) <b>in the domain</b> with \(f'(c)=0\) or \(f'(c)\) undefined.</li>
      <li><b>First derivative test:</b> \(f'\) changes \(+\to-\) gives a local max; \(-\to+\) gives a local min; no change means no extremum.</li>
      <li><b>Second derivative test:</b> \(f'(c)=0\) and \(f''(c)\lt0\) gives a local max; \(f''(c)>0\) gives a local min; \(f''(c)=0\) means the test fails.</li>
    </ul>` },
  { id: 'closed', tags: ['ext'], re: /absolute|closed|\[\s*-?\d/i, title: 'Absolute max and min on [a, b] (closed interval method)', body: FR`
    <ol>
      <li>Find the critical numbers <b>inside</b> \((a,b)\).</li>
      <li>Evaluate \(f\) at those critical numbers <b>and at both endpoints</b> \(a\), \(b\).</li>
      <li>Largest value: absolute max. Smallest value: absolute min. Write the value <b>and</b> where it happens.</li>
    </ol>` },

  // ------------------------------------------------------------------ Curve sketching
  { id: 'sketchcore', tags: ['sketch'], re: null, title: 'Curve sketching checklist', body: FR`
    <ol>
      <li><b>Domain</b>, then \(x\)- and \(y\)-intercepts.</li>
      <li><b>Asymptotes</b> (VA, HA, slant).</li>
      <li>\(f'\): critical numbers, then a sign chart giving increasing/decreasing and local max/min.</li>
      <li>\(f''\): a sign chart giving concave up (\(f''>0\)) or down (\(f''\lt0\)) and inflection points.</li>
      <li>Sketch using all of it.</li>
    </ol>
    <ul>
      <li>Split the sign chart at critical numbers <b>and</b> at points not in the domain (like the VA). Use round brackets there.</li>
      <li>Don’t join two intervals across an asymptote: write them separately.</li>
      <li>An inflection point must be <b>in the domain</b> and \(f''\) must <b>change sign</b> there.</li>
      <li>“None” is a valid answer. Write it with the reason (e.g. \(f'\ne0\) for all \(x\)).</li>
      <li><b>Re-check \(f'\) and \(f''\) before the sign charts.</b> One slip there ruins every part after it. Factor \(f'\) if you can (e.g. \(3(x+1)^2\)).</li>
      <li>A critical number is <b>not</b> automatically a max or min: \(f'\) must change sign.</li>
      <li><b>The sketch:</b> plot the intercepts, extrema and inflection points, draw the asymptotes, then join them following the inc/dec and concavity charts. Even a rough correct shape earns marks; a blank axis earns none.</li>
      <li><a href="sketch_guide.html" target="_blank">✎ Illustrated step-by-step: how to sketch the curve</a></li>
      <li><a href="sketch_guide.html#shapes" target="_blank">◡ The 4 shapes picture (f′ and f″ signs → which shape)</a></li>
    </ul>` },
  { id: 'asym', tags: ['sketch', 'lim', 'graph'], re: /asymptot/i, title: 'Asymptotes', body: FR`
    <ul>
      <li><b>VA \(x=a\):</b> the denominator is \(0\) and the numerator is not (after cancelling). Justify: \(\lim_{x\to a^{\pm}}f(x)=\pm\infty\). If both are \(0\), it’s a <b>hole</b>, not a VA.</li>
      <li><b>HA \(y=L\):</b> \(\lim_{x\to\pm\infty}f(x)=L\). Top degree \(\lt\) bottom: \(y=0\). Equal: ratio of leading coefficients. Top \(>\) bottom: no HA.</li>
      <li><b>Slant:</b> only when the top degree \(=\) bottom degree \(+1\). Long division gives \(f=mx+b+\frac{r}{\dots}\), so \(y=mx+b\).</li>
      <li>With \(\sqrt{\ }\), check \(+\infty\) and \(-\infty\) separately: there can be two different HAs.</li>
      <li>Any number of VAs. At most one HA or slant per end (\(+\infty\), \(-\infty\)).</li>
    </ul>` }
];

// Cards for one part: topic cards whose re matches the text (qfn: tested on the part's own question only),
// plus the topic's core cards.
function formulasFor(tag, text, qtext) {
  return FORMULAS.filter(c => c.tags.includes(tag) && (c.qfn ? c.qfn(qtext || '') : (!c.re || c.re.test(text))));
}
