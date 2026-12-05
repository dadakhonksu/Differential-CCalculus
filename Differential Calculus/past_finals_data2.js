// Past finals data, part 2: 1446H, 1445H and the predicted paper. Loaded after past_finals_data.js.
const OLD_SUB = 'Marks per question were not printed on this copy, so your score is scaled to 50 (every part weighs the same)';

// =====================================================================================
PAPERS.push({
  id: 'p1446-1', order: 3, short: '1446 T1', pick: 'First term 1446',
  title: 'Final Exam 1446H · First Semester', sub: OLD_SUB,
  qs: [
    { n: 1, parts: [
      { id: 'A', tag: 'ch1', q: R`Determine whether the following functions are the same or not: \(f(x)=\sqrt{x+1}\,\sqrt{x-2}\) and \(g(x)=\sqrt{(x+1)(x-2)}\).`,
        sol: R`<p>\(D_f\): need \(x+1\ge0\) <b>and</b> \(x-2\ge0\), so \(D_f=[2,\infty)\).</p><p>\(D_g\): need \((x+1)(x-2)\ge0\):</p>
          ${sc(R`(-\infty,-1)|(-1,2)|(2,\infty)`, R`(x+1)(x-2)|+|-|+`)}<p>So \(D_g=(-\infty,-1]\cup[2,\infty)\neq D_f\). (E.g. \(g(-2)=2\) but \(f(-2)\) is undefined.)</p>${ans('Not the same function (different domains)')}` },
      { id: 'B', tag: 'ch1', q: R`Determine whether the function is one-to-one or not: \(f(x)=3-(5+x)^{1/7}\).`,
        sol: R`\[f(x_1)=f(x_2)\Rightarrow3-(5+x_1)^{1/7}=3-(5+x_2)^{1/7}\Rightarrow(5+x_1)^{1/7}=(5+x_2)^{1/7}\Rightarrow5+x_1=5+x_2\Rightarrow x_1=x_2\]${ans('One-to-one')}` },
      { id: 'C', tag: 'lim', q: R`Use the Sandwich (Squeeze) Theorem to find \(\displaystyle\lim_{x\to\infty}\frac{\cos x+x^2}{1+2x^3}\).`,
        sol: R`<p>\(-1\le\cos x\le1\Rightarrow x^2-1\le\cos x+x^2\le x^2+1\). Divide by \(1+2x^3>0\):</p>
          \[\frac{x^2-1}{1+2x^3}\le\frac{\cos x+x^2}{1+2x^3}\le\frac{x^2+1}{1+2x^3}\]<p>Both outer limits are 0 (degree 2 &lt; 3), so:</p>${ans('0')}` }
    ] },
    { n: 2, head: 'Evaluate each of the following limits (if they exist).', parts: [
      { id: 'A', tag: 'lim', q: R`\[\lim_{x\to1}\frac{x^2-1}{x^2+x-2}\]`, sol: R`\[\frac{(x-1)(x+1)}{(x-1)(x+2)}=\frac{x+1}{x+2}\to\frac23\]${ans(R`\(\frac23\)`)}` },
      { id: 'B', tag: 'lim', q: R`\[\lim_{x\to-\infty}(5-x^2-3x^5)\]`, sol: R`<p>The leading term wins: \(-3x^5\to-3(-\infty)=+\infty\).</p>${ans(R`\(\infty\)`)}` },
      { id: 'C', tag: 'lim', q: R`\[\lim_{x\to0}\frac{|x|}{\sin x}\]`,
        sol: R`\[\lim_{x\to0^+}\frac{x}{\sin x}=1,\qquad\lim_{x\to0^-}\frac{-x}{\sin x}=-1\]<p>The one-sided limits are different.</p>${ans('Does not exist')}` },
      { id: 'D', tag: 'lim', q: R`\[\lim_{x\to9}\frac{x-9}{\sqrt x-3}\]`, sol: R`\[\frac{(\sqrt x-3)(\sqrt x+3)}{\sqrt x-3}=\sqrt x+3\to6\]${ans('6')}` },
      { id: 'E', tag: 'lim', q: R`\[\lim_{x\to0}\frac{1+\sin(5x)-\cos x}{7x}\]`, sol: R`\[\frac17\left[\frac{1-\cos x}{x}+\frac{\sin5x}{x}\right]\to\frac17(0+5)=\frac57\]${ans(R`\(\frac57\)`)}` },
      { id: 'F', tag: 'lim', q: R`\[\lim_{x\to-2}\frac{x^2+2x}{x+2}\]`, sol: R`\[\frac{x(x+2)}{x+2}=x\to-2\]${ans('−2')}` }
    ] },
    { n: 3, parts: [
      { id: 'A i', tag: 'tan', q: R`A particle's position is \(s(t)=2t^4+3t^3+2\) (\(s\) in meters, \(t\) in seconds). What is the velocity after 1 second?`, sol: R`\[v=s'=8t^3+9t^2\Rightarrow v(1)=17\]${ans('17 m/s')}` },
      { id: 'A ii', tag: 'tan', q: R`(Same particle.) What is the acceleration after 3 seconds?`, sol: R`\[a=v'=24t^2+18t\Rightarrow a(3)=216+54=270\]${ans('270 m/s²')}` },
      { id: 'B', tag: 'tan', q: R`Find the equation of the tangent line of \(y=\dfrac1{x+1}\) at \(x=3\).`,
        sol: R`\[y(3)=\tfrac14,\quad y'=-\frac1{(x+1)^2}\Rightarrow m=-\tfrac1{16}\]\[y-\tfrac14=-\tfrac1{16}(x-3)\Rightarrow y=-\tfrac1{16}x+\tfrac7{16}\]${ans(R`\(y=-\frac{1}{16}x+\frac{7}{16}\)`)}` },
      { id: 'C', tag: 'cont', q: R`Let \(f(x)=\begin{cases}ax+b, & x<1\\ 4, & x=1\\ 2ax-b, & x>1\end{cases}\). Find \(a\) and \(b\) that make \(f\) continuous on \((-\infty,\infty)\).`,
        sol: R`<p>Each piece is a line, so only \(x=1\) matters: both one-sided limits must equal \(f(1)=4\).</p>\[a+b=4,\qquad 2a-b=4\]<p>Add: \(3a=8\Rightarrow a=\frac83\), then \(b=\frac43\).</p>${ans(R`\(a=\frac83,\ b=\frac43\)`)}` }
    ] },
    { n: 4, parts: [
      { id: 'A i', tag: 'deriv', q: R`Find \(\dfrac{dy}{dx}\): \(y=x^3+\dfrac2{x^2}+\sin^2\pi+x^{-4}\)`,
        sol: R`<p>\(\sin^2\pi=0\) is a constant. \(y=x^3+2x^{-2}+x^{-4}\):</p>${ans(R`\(3x^2-\frac4{x^3}-\frac4{x^5}\)`)}` },
      { id: 'A ii', tag: 'deriv', q: R`Find \(\dfrac{dy}{dx}\): \(y=\sqrt{x^2+1}\)`, sol: R`\[y'=\frac{2x}{2\sqrt{x^2+1}}\]${ans(R`\(\frac{x}{\sqrt{x^2+1}}\)`)}` },
      { id: 'A iii', tag: 'deriv', q: R`Find \(\dfrac{dy}{dx}\): \(y=x^2\cos^{-1}(x)\)`, sol: R`\[y'=2x\cos^{-1}x+x^2\cdot\frac{-1}{\sqrt{1-x^2}}\]${ans(R`\(2x\cos^{-1}x-\frac{x^2}{\sqrt{1-x^2}}\)`)}` },
      { id: 'A iv', tag: 'deriv', q: R`Find \(\dfrac{dy}{dx}\): \(x^2y^3+x^3y^2=\sin x\)`,
        sol: R`\[2xy^3+3x^2y^2y'+3x^2y^2+2x^3y\,y'=\cos x\]\[y'(3x^2y^2+2x^3y)=\cos x-2xy^3-3x^2y^2\]${ans(R`\(\frac{dy}{dx}=\frac{\cos x-2xy^3-3x^2y^2}{3x^2y^2+2x^3y}\)`)}` },
      { id: 'B', tag: 'deriv', q: R`If \(y=x^4\), show that \(x^2y''-12y=0\).`, sol: R`\[y'=4x^3,\quad y''=12x^2\Rightarrow x^2(12x^2)-12x^4=0\ \checkmark\]` },
      { id: 'C', tag: 'deriv', q: R`If \(f(x)=\tan(x^2)\), find \(f''(x)\).`,
        sol: R`\[f'(x)=2x\sec^2(x^2)\]\[f''(x)=2\sec^2(x^2)+2x\cdot2\sec(x^2)\cdot\sec(x^2)\tan(x^2)\cdot2x=2\sec^2(x^2)+8x^2\sec^2(x^2)\tan(x^2)\]${ans(R`\(2\sec^2(x^2)\big(1+4x^2\tan(x^2)\big)\)`)}` }
    ] },
    { n: 5, parts: [
      { id: 'A', tag: 'deriv', q: R`Use the definition of the derivative to find \(f'\), where \(f(x)=3x-3\).`,
        sol: R`\[f'(x)=\lim_{h\to0}\frac{3(x+h)-3-(3x-3)}{h}=\lim_{h\to0}\frac{3h}{h}=3\]${ans(R`\(f'(x)=3\)`)}` },
      { id: 'B', tag: 'cont', q: R`Use the IVT to show that \(f(x)=x^5+x^2-3x-4\) has a zero in \([1,2]\).`,
        sol: R`<p>Polynomial ⇒ continuous on \([1,2]\). \(f(1)=1+1-3-4=-5<0\), \(f(2)=32+4-6-4=26>0\). \(0\) is between them, so by the IVT there is \(c\in(1,2)\) with \(f(c)=0\).</p>` },
      { id: 'C', tag: 'mvt', q: R`Show that \(f(x)=x^2-3x+4\) satisfies the conditions of Rolle's Theorem on \([0,3]\), then find \(c\).`,
        sol: R`<p>Polynomial ⇒ continuous on \([0,3]\), differentiable on \((0,3)\). \(f(0)=4=f(3)\).</p>\[f'(c)=2c-3=0\Rightarrow c=\tfrac32\in(0,3)\]${ans(R`\(c=\frac32\)`)}` }
    ] },
    { n: 6, head: R`For the function \(f(x)=x^3+3x^2+3x\), find the following (if any).`, parts: [
      { id: 'A', tag: 'sketch', q: R`\(x\)-intercept(s) and \(y\)-intercept(s)`,
        sol: R`<p>\(x(x^2+3x+3)=0\); \(x^2+3x+3\) has discriminant \(9-12<0\), so only \(x=0\).</p>${ans(R`Both are \((0,0)\)`)}` },
      { id: 'B', tag: 'sketch', q: R`The critical numbers of \(f\).`, sol: R`\[f'(x)=3x^2+6x+3=3(x+1)^2=0\Rightarrow x=-1\]${ans(R`\(x=-1\)`)}` },
      { id: 'C', tag: 'sketch', q: R`The interval(s) on which \(f\) is increasing and decreasing.`, sol: R`${sc(R`(-\infty,-1)|(-1,\infty)`, R`f'(x)|+|+`, 'f|inc|inc')}${ans(R`Increasing on \((-\infty,\infty)\); never decreasing`)}` },
      { id: 'D', tag: 'sketch', q: R`The local extrema of \(f\).`, sol: R`<p>\(f'\) does not change sign at \(-1\).</p>${ans('No local extrema')}` },
      { id: 'E', tag: 'sketch', q: R`The interval(s) on which \(f\) is concave upward or downward (and inflection points).`,
        sol: R`\[f''(x)=6x+6=0\Rightarrow x=-1\]${sc(R`(-\infty,-1)|(-1,\infty)`, R`f''(x)|-|+`, 'f|cd|cu')}${ans(R`Concave down on \((-\infty,-1)\), up on \((-1,\infty)\); inflection point \((-1,-1)\)`)}` },
      { id: 'F', tag: 'sketch', q: R`Sketch the curve of \(f\).`, sol: plotHTML('k1446a') }
    ] }
  ]
});

// =====================================================================================
PAPERS.push({
  id: 'p1446-2', order: 4, short: '1446 T2', pick: 'Second term 1446',
  title: 'Final Exam 1446H · Second Semester', sub: OLD_SUB,
  qs: [
    { n: 1, parts: [
      { id: 'A', tag: 'ch1', q: R`Solve the inequality and write the answer in interval notation: \(\sqrt{6x-5}\le x\).`,
        sol: R`<p><b>Domain:</b> \(6x-5\ge0\Rightarrow x\ge\frac56\) (so \(x>0\) and both sides are \(\ge0\); squaring is safe).</p>
          \[6x-5\le x^2\Rightarrow x^2-6x+5\ge0\Rightarrow(x-1)(x-5)\ge0\Rightarrow x\le1\ \text{or}\ x\ge5\]<p>Intersect with \(x\ge\frac56\):</p>${ans(R`\([\tfrac56,1]\cup[5,\infty)\)`)}` },
      { id: 'B', tag: 'ch1', q: R`Determine whether \(f(x)=\cos x\) is one-to-one or not.`,
        sol: R`<p>\(\cos0=\cos2\pi=1\) but \(0\neq2\pi\) (it fails the horizontal line test).</p>${ans('Not one-to-one')}` },
      { id: 'C', tag: 'lim', q: R`Use the table technique to estimate \(\displaystyle\lim_{x\to-\infty}\frac{x^2}{2x^2-1}\).`,
        sol: R`<div class="table-scroll"><table class="t"><tr><th>\(x\)</th><td>\(-10\)</td><td>\(-100\)</td><td>\(-1000\)</td></tr><tr><th>\(f(x)\)</th><td>0.50251</td><td>0.500025</td><td>0.50000025</td></tr></table></div>${ans(R`\(\frac12\)`)}` }
    ] },
    { n: 2, head: 'Evaluate each of the following limits (if they exist).', parts: [
      { id: 'A', tag: 'lim', q: R`\[\lim_{x\to\frac\pi2}\frac{1-\cos x}{x}\]`, sol: R`<p>Not \(\frac00\): just substitute.</p>\[\frac{1-0}{\pi/2}=\frac2\pi\]${ans(R`\(\frac2\pi\)`)}` },
      { id: 'B', tag: 'lim', q: R`\[\lim_{x\to\infty}\frac{x+1-\cos x}{x}\]`,
        sol: R`\[\frac{x+1-\cos x}{x}=1+\frac{1-\cos x}{x},\qquad0\le\frac{1-\cos x}{x}\le\frac2x\to0\]${ans('1')}` },
      { id: 'C', tag: 'lim', q: R`\[\lim_{x\to1}\frac{x^4-1}{x-1}\]`, sol: R`\[\frac{(x-1)(x+1)(x^2+1)}{x-1}\to2\cdot2=4\]${ans('4')}` },
      { id: 'D', tag: 'lim', q: R`\[\lim_{x\to0}\frac{x^3-x^2}{x}\]`, sol: R`\[x^2-x\to0\]${ans('0')}` },
      { id: 'E', tag: 'lim', q: R`\[\lim_{x\to0}\frac{5x+3-3\cos(2x)}{\tan(4x)}\]`,
        sol: R`<p>Divide top and bottom by \(x\):</p>\[\frac{5+3\cdot\frac{1-\cos2x}{x}}{\frac{\tan4x}{x}}\to\frac{5+0}{4}\]${ans(R`\(\frac54\)`)}` },
      { id: 'F', tag: 'lim', q: R`\[\lim_{x\to6}\frac{\sqrt{x+3}-3}{x-6}\]`, sol: R`\[\frac{x+3-9}{(x-6)(\sqrt{x+3}+3)}=\frac1{\sqrt{x+3}+3}\to\frac16\]${ans(R`\(\frac16\)`)}` }
    ] },
    { n: 3, parts: [
      { id: 'A i', tag: 'tan', q: R`\(s(t)=t^5-4t^3+t\) (meters, seconds). Velocity after 2 seconds?`, sol: R`\[v=5t^4-12t^2+1\Rightarrow v(2)=80-48+1=33\]${ans('33 m/s')}` },
      { id: 'A ii', tag: 'tan', q: R`(Same particle.) Acceleration after 2 seconds?`, sol: R`\[a=20t^3-24t\Rightarrow a(2)=160-48=112\]${ans('112 m/s²')}` },
      { id: 'B', tag: 'tan', q: R`Find the equation of the tangent line of \(y=(2x+1)^5\) at \(x=0\).`, sol: R`\[y(0)=1,\quad y'=10(2x+1)^4\Rightarrow m=10\]${ans(R`\(y=10x+1\)`)}` },
      { id: 'C', tag: 'tan', q: R`Find \(a\) and \(b\) if the tangent line to \(y=ax^2+bx\) at \((1,5)\) has slope 8.`,
        sol: R`<p>The point is on the curve: \(a+b=5\). The slope: \(y'=2ax+b\Rightarrow2a+b=8\). Subtract: \(a=3\), \(b=2\).</p>${ans(R`\(a=3,\ b=2\)`)}` }
    ] },
    { n: 4, head: R`Find \(\dfrac{dy}{dx}\). Write your answer in the simplest form.`, parts: [
      { id: 'i', tag: 'deriv', q: R`\(y=x^5-3x^4+2x+7\pi\)`, sol: ans(R`\(5x^4-12x^3+2\)`) },
      { id: 'ii', tag: 'deriv', q: R`\(y=\dfrac{x^2-1}{x^3+1}\)`, sol: R`\[y'=\frac{2x(x^3+1)-(x^2-1)3x^2}{(x^3+1)^2}=\frac{2x^4+2x-3x^4+3x^2}{(x^3+1)^2}\]${ans(R`\(\frac{-x^4+3x^2+2x}{(x^3+1)^2}\)`)}` },
      { id: 'iii', tag: 'deriv', q: R`\(y=\sin x\,\sin^{-1}(x)\)`, sol: ans(R`\(\cos x\,\sin^{-1}x+\frac{\sin x}{\sqrt{1-x^2}}\)`) },
      { id: 'iv', tag: 'deriv', q: R`\(y=\sqrt[3]{x^3+1}\)`, sol: R`\[y'=\tfrac13(x^3+1)^{-2/3}\cdot3x^2\]${ans(R`\(\frac{x^2}{\sqrt[3]{(x^3+1)^2}}\)`)}` },
      { id: 'v', tag: 'deriv', q: R`\(y=\sec^4(\sqrt x)\)`, sol: R`\[y'=4\sec^3(\sqrt x)\cdot\sec(\sqrt x)\tan(\sqrt x)\cdot\frac1{2\sqrt x}\]${ans(R`\(\frac{2\sec^4(\sqrt x)\tan(\sqrt x)}{\sqrt x}\)`)}` },
      { id: 'vi', tag: 'deriv', q: R`\(xy^2+\cos x=3y\)`, sol: R`\[y^2+2xy\,y'-\sin x=3y'\Rightarrow y'(2xy-3)=\sin x-y^2\]${ans(R`\(\frac{dy}{dx}=\frac{\sin x-y^2}{2xy-3}\)`)}` }
    ] },
    { n: 5, parts: [
      { id: 'A', tag: 'deriv', q: R`Use the definition of the derivative to find \(f'\), where \(f(x)=\sqrt{2-x}\).`,
        sol: R`\[f'(x)=\lim_{h\to0}\frac{\sqrt{2-x-h}-\sqrt{2-x}}{h}\cdot\frac{\sqrt{2-x-h}+\sqrt{2-x}}{\sqrt{2-x-h}+\sqrt{2-x}}=\lim_{h\to0}\frac{-h}{h\left(\sqrt{2-x-h}+\sqrt{2-x}\right)}\]${ans(R`\(f'(x)=-\frac{1}{2\sqrt{2-x}}\)`)}` },
      { id: 'B', tag: 'mvt', q: R`Show that \(f(x)=x^2+2x\) satisfies the conditions of the Mean Value Theorem on \([-4,4]\), then find \(c\).`,
        sol: R`<p>Polynomial ⇒ continuous on \([-4,4]\), differentiable on \((-4,4)\).</p>\[\frac{f(4)-f(-4)}{8}=\frac{24-8}{8}=2,\qquad f'(c)=2c+2=2\Rightarrow c=0\]${ans(R`\(c=0\)`)}` },
      { id: 'C', tag: 'ext', q: R`Find the critical number(s), if they exist, of \(f(x)=\dfrac{x+1}{1-x}\).`,
        sol: R`\[f'(x)=\frac{(1-x)+(x+1)}{(1-x)^2}=\frac{2}{(1-x)^2}\]<p>Never 0, and undefined only at \(x=1\), which is not in the domain.</p>${ans('No critical numbers')}` }
    ] },
    { n: 6, head: R`For the function \(f(x)=x^3-3x^2\), find the following (if any).`, parts: [
      { id: 'a', tag: 'sketch', q: R`\(x\)-intercept(s) and \(y\)-intercept(s)`, sol: R`<p>\(x^2(x-3)=0\).</p>${ans(R`\(x\)-intercepts \((0,0),(3,0)\); \(y\)-intercept \((0,0)\)`)}` },
      { id: 'b', tag: 'sketch', q: R`The critical numbers of \(f\).`, sol: R`\[f'(x)=3x^2-6x=3x(x-2)=0\]${ans(R`\(x=0,\ x=2\)`)}` },
      { id: 'c', tag: 'sketch', q: R`The interval(s) on which \(f\) is increasing and decreasing.`, sol: R`${sc(R`(-\infty,0)|(0,2)|(2,\infty)`, R`f'(x)|+|-|+`, 'f|inc|dec|inc')}${ans(R`Increasing on \((-\infty,0]\), \([2,\infty)\); decreasing on \([0,2]\)`)}` },
      { id: 'd', tag: 'sketch', q: R`The local extrema of \(f\).`, sol: ans(R`Local max \(f(0)=0\); local min \(f(2)=-4\)`) },
      { id: 'e', tag: 'sketch', q: R`The interval(s) on which \(f\) is concave upward or downward.`, sol: R`\[f''(x)=6x-6\]${sc(R`(-\infty,1)|(1,\infty)`, R`f''(x)|-|+`, 'f|cd|cu')}${ans(R`Concave down on \((-\infty,1)\), up on \((1,\infty)\); inflection point \((1,-2)\)`)}` },
      { id: 'f', tag: 'sketch', q: R`Sketch the curve of \(f\).`, sol: plotHTML('k1446b') }
    ] }
  ]
});

// =====================================================================================
PAPERS.push({
  id: 'p1445-1', order: 1, short: '1445 T1', pick: 'Start here (untimed)',
  title: 'Final Exam 1445H · First Semester', sub: OLD_SUB,
  intro: `<div class="tip"><b>Day 1 (Sat 5 Dec).</b> Do it timed, on paper. It's your starting point, so don't worry about the score. Then mark yourself honestly and redo every ✗ tonight.</div>`,
  qs: [
    { n: 1, parts: [
      { id: 'A', tag: 'ch1', q: R`Show that \(f(x)=3x+1\) is a one-to-one function.`, sol: R`\[f(x_1)=f(x_2)\Rightarrow3x_1+1=3x_2+1\Rightarrow x_1=x_2\]${ans('One-to-one')}` },
      { id: 'B', tag: 'ch1', q: R`If \(\sin x=\frac15\) and \(x\in[\frac\pi2,\pi]\), find \(\sin(2x)\).`,
        sol: R`<p>\(x\) is in quadrant II, so \(\cos x<0\):</p>\[\cos x=-\sqrt{1-\tfrac1{25}}=-\tfrac{2\sqrt6}{5}\]\[\sin2x=2\sin x\cos x=2\cdot\tfrac15\cdot\left(-\tfrac{2\sqrt6}5\right)\]${ans(R`\(-\frac{4\sqrt6}{25}\)`)}` },
      { id: 'C i', tag: 'graph', q: R`Use the curve of \(f\) below to find \(\displaystyle\lim_{x\to2}(f\circ f)(x)\).${graphSVG('g1445a')}`,
        sol: R`<p>\(f\) is continuous at 2 with \(f(2)=2\) (the peak), so \(\lim_{x\to2}f(f(x))=f(f(2))=f(2)=2\).</p>${ans('2')}` },
      { id: 'C ii', tag: 'graph', q: R`(Same curve.) The vertical asymptote(s).`, sol: R`<p>\(\lim_{x\to0^+}f(x)=-\infty\).</p>${ans(R`\(x=0\)`)}` },
      { id: 'C iii', tag: 'graph', q: R`(Same curve.) The horizontal asymptote(s).`, sol: R`<p>\(\lim_{x\to\infty}f(x)=0\); on the left \(f\to-\infty\), so no HA there.</p>${ans(R`\(y=0\)`)}` },
      { id: 'C iv', tag: 'graph', q: R`(Same curve.) The \(x\)-coordinate(s) at which \(f\) is not differentiable.`,
        sol: R`<ul><li>\(x=-4\): \(f(-4)=3\) but the limit is 2 (discontinuous).</li><li>\(x=-3\): corner.</li><li>\(x=-1\): jump.</li><li>\(x=0\): discontinuous (\(f(0)=2\), right side \(\to-\infty\)).</li></ul>${ans(R`\(x=-4,\ -3,\ -1,\ 0\)`)}` },
      { id: 'C v', tag: 'mvt', q: R`(Same curve.) Verify the conditions of Rolle's Theorem on \([1,3]\), and find \(c\).`,
        sol: R`<p>On \([1,3]\) the curve is unbroken (continuous) and smooth (differentiable on \((1,3)\)), and \(f(1)=1=f(3)\). The tangent is horizontal at the peak:</p>${ans(R`\(c=2\)`)}<p class="muted">The interval is not clear on this copy; the model answer uses \([1,3]\).</p>` }
    ] },
    { n: 2, head: 'Evaluate each of the following limits (if they exist).', parts: [
      { id: 'A', tag: 'lim', q: R`\[\lim_{x\to\infty}(x^2+x+2)\]`, sol: ans(R`\(\infty\)`) },
      { id: 'B', tag: 'lim', q: R`\[\lim_{x\to0}\frac{x\sin x}{x\sin x-x}\]`, sol: R`\[\frac{x\sin x}{x(\sin x-1)}=\frac{\sin x}{\sin x-1}\to\frac0{-1}=0\]${ans('0')}` },
      { id: 'C', tag: 'lim', q: R`\[\lim_{x\to2}\frac{x^2-2x}{x^2-4}\]`, sol: R`\[\frac{x(x-2)}{(x-2)(x+2)}=\frac x{x+2}\to\frac12\]${ans(R`\(\frac12\)`)}` },
      { id: 'D', tag: 'lim', q: R`\[\lim_{x\to4}\frac{\sqrt{x+12}-4}{x-4}\]`, sol: R`\[\frac{x+12-16}{(x-4)(\sqrt{x+12}+4)}=\frac1{\sqrt{x+12}+4}\to\frac1{4+4}\]${ans(R`\(\frac18\)`)}` }
    ] },
    { n: 3, parts: [
      { id: 'A i', tag: 'tan', q: R`\(s(t)=2t^4-3t^3+5\) (meters, seconds). Velocity after 2 seconds?`, sol: R`\[v=8t^3-9t^2\Rightarrow v(2)=64-36=28\]${ans('28 m/s')}` },
      { id: 'A ii', tag: 'tan', q: R`(Same particle.) Acceleration after 4 seconds?`, sol: R`\[a=24t^2-18t\Rightarrow a(4)=384-72=312\]${ans('312 m/s²')}` },
      { id: 'B', tag: 'tan', q: R`Find the equation of the tangent line of \(y=x^3\) at \(x=1\).`, sol: R`\[y(1)=1,\ m=3x^2|_{1}=3\Rightarrow y-1=3(x-1)\]${ans(R`\(y=3x-2\)`)}` },
      { id: 'C', tag: 'cont', q: R`Discuss the continuity of \(f(x)=\begin{cases}x^2+2x+2, & x\le0\\ \dfrac{\sin x}{x}, & x>0\end{cases}\) on \(\mathbb R\).`,
        sol: R`<p>For \(x<0\): polynomial ⇒ continuous. For \(x>0\): quotient of continuous functions with \(x\neq0\) ⇒ continuous.</p>
          <p>At \(x=0\): \(f(0)=2\), \(\lim_{x\to0^-}f=2\), \(\lim_{x\to0^+}\frac{\sin x}x=1\). The one-sided limits differ, so \(f\) is discontinuous at 0.</p>${ans(R`Continuous on \((-\infty,0)\cup(0,\infty)\)`)}` }
    ] },
    { n: 4, head: R`Find \(\dfrac{dy}{dx}\). Write your answer in the simplest form.`, parts: [
      { id: 'i', tag: 'deriv', q: R`\(y=3x^5+2x^3+x+\tan x\)`, sol: ans(R`\(15x^4+6x^2+1+\sec^2x\)`) },
      { id: 'ii', tag: 'deriv', q: R`\(y=(x^3+1)^{1/4}\)`, sol: R`\[y'=\tfrac14(x^3+1)^{-3/4}\cdot3x^2\]${ans(R`\(\frac{3x^2}{4(x^3+1)^{3/4}}\)`)}` },
      { id: 'iii', tag: 'deriv', q: R`\(y=(x+1)\cos x\)`, sol: ans(R`\(\cos x-(x+1)\sin x\)`) },
      { id: 'iv', tag: 'deriv', q: R`\(y=\dfrac{x^2-4}{x+2}\)`, sol: R`<p>Simplify first: \(y=\frac{(x-2)(x+2)}{x+2}=x-2\) (\(x\neq-2\)).</p>${ans(R`\(y'=1\)`)}` },
      { id: 'v', tag: 'deriv', q: R`\(y=\cot^{-1}\!\left(\dfrac1x\right)\)`, sol: R`\[y'=-\frac{\left(-\frac1{x^2}\right)}{1+\frac1{x^2}}=\frac{\frac1{x^2}}{\frac{x^2+1}{x^2}}\]${ans(R`\(\frac{1}{1+x^2}\)`)}` },
      { id: 'vi', tag: 'deriv', q: R`\(xy+\sin y=x^2\)`, sol: R`\[y+xy'+\cos y\,y'=2x\Rightarrow y'(x+\cos y)=2x-y\]${ans(R`\(\frac{dy}{dx}=\frac{2x-y}{x+\cos y}\)`)}` }
    ] },
    { n: 5, parts: [
      { id: 'A', tag: 'deriv', q: R`Use the definition of the derivative to find \(f'\), where \(f(x)=4x+1\).`, sol: R`\[\lim_{h\to0}\frac{4(x+h)+1-(4x+1)}{h}=\lim_{h\to0}\frac{4h}h=4\]${ans(R`\(f'(x)=4\)`)}` },
      { id: 'B', tag: 'ext', q: R`Find the absolute extrema of \(f(x)=x^3-12x-4\) on \([-3,0]\).`,
        sol: R`<p>\(f'(x)=3x^2-12=0\Rightarrow x=\pm2\); only \(-2\in[-3,0]\).</p>\[f(-3)=-27+36-4=5,\quad f(-2)=-8+24-4=12,\quad f(0)=-4\]${ans(R`Absolute max \(12\) at \(x=-2\); absolute min \(-4\) at \(x=0\)`)}` },
      { id: 'C', tag: 'cont', q: R`Use the IVT to prove that \(f(x)=x^3+3x^2-9x-13\) has a zero.`,
        sol: R`<p>Polynomial ⇒ continuous everywhere. Pick an interval where the sign changes: \(f(2)=8+12-18-13=-11<0\), \(f(3)=27+27-27-13=14>0\). So by the IVT there is \(c\in(2,3)\) with \(f(c)=0\).</p>` }
    ] },
    { n: 6, head: R`For the function \(f(x)=\dfrac{x}{x^2-4}\), find the following (if any). Domain: \(x\neq\pm2\).`, parts: [
      { id: 'a', tag: 'sketch', q: R`The critical numbers of \(f\).`,
        sol: R`\[f'(x)=\frac{(x^2-4)-x\cdot2x}{(x^2-4)^2}=\frac{-(x^2+4)}{(x^2-4)^2}\]<p>Never 0 (\(x^2+4>0\)); undefined only at \(\pm2\notin D_f\).</p>${ans('No critical numbers')}` },
      { id: 'b', tag: 'sketch', q: R`The interval(s) on which \(f\) is increasing and decreasing.`, sol: R`${sc(R`(-\infty,-2)|(-2,2)|(2,\infty)`, R`f'(x)|-|-|-`, 'f|dec|dec|dec')}${ans(R`Decreasing on \((-\infty,-2)\), \((-2,2)\), \((2,\infty)\)`)}` },
      { id: 'c', tag: 'sketch', q: R`The local extrema of \(f\).`, sol: ans('No local extrema') },
      { id: 'd', tag: 'sketch', q: R`The interval(s) on which \(f\) is concave upward or downward.`,
        sol: R`\[f''(x)=\frac{2x(x^2+12)}{(x^2-4)^3}\]${sc(R`(-\infty,-2)|(-2,0)|(0,2)|(2,\infty)`, R`f''(x)|-|+|-|+`, 'f|cd|cu|cd|cu')}${ans(R`Up on \((-2,0)\), \((2,\infty)\); down on \((-\infty,-2)\), \((0,2)\); inflection point \((0,0)\)`)}` },
      { id: 'e', tag: 'sketch', q: R`The horizontal asymptote(s).`, sol: R`<p>Degree 1 on top &lt; degree 2 on the bottom.</p>${ans(R`\(y=0\)`)}` },
      { id: 'f', tag: 'sketch', q: R`The vertical asymptote(s).`, sol: R`<p>\(x^2-4=0\) and the numerator is \(\pm2\neq0\) there.</p>${ans(R`\(x=-2\) and \(x=2\)`)}` },
      { id: 'g', tag: 'sketch', q: R`Sketch the curve of \(f\).`, sol: plotHTML('k1445a') }
    ] }
  ]
});

// =====================================================================================
PAPERS.push({
  id: 'p1445-2', order: 2, short: '1445 T2', pick: 'Second term 1445',
  title: 'Final Exam 1445H · Second Semester', sub: OLD_SUB,
  qs: [
    { n: 1, parts: [
      { id: 'A', tag: 'ch1', q: R`Solve the inequality and write the answer in interval notation: \(x^2\le1\).`, sol: R`\[(x-1)(x+1)\le0\]${sc(R`(-\infty,-1)|(-1,1)|(1,\infty)`, R`(x-1)(x+1)|+|-|+`)}${ans(R`\([-1,1]\)`)}` },
      { id: 'B', tag: 'ch1', q: R`Given that \(f(x)=\dfrac{x-2}{x+1}\) is one-to-one, find \(f^{-1}(x)\).`,
        sol: R`\[y(x+1)=x-2\Rightarrow yx-x=-y-2\Rightarrow x(y-1)=-(y+2)\Rightarrow x=\frac{y+2}{1-y}\]${ans(R`\(f^{-1}(x)=\frac{x+2}{1-x},\ x\neq1\)`)}` },
      { id: 'C', tag: 'lim', q: R`Use the Squeeze Theorem to find \(\displaystyle\lim_{x\to\infty}\frac{x+\sin x}{x}\).`,
        sol: R`<p>\(-1\le\sin x\le1\Rightarrow\frac{x-1}{x}\le\frac{x+\sin x}{x}\le\frac{x+1}{x}\) for \(x>0\). Both sides \(\to1\).</p>${ans('1')}` }
    ] },
    { n: 2, head: 'Evaluate each of the following limits (if they exist).', parts: [
      { id: 'A', tag: 'lim', q: R`\[\lim_{x\to1}\frac{x^2-1}{x-2}\]`, sol: R`<p>Substitute: \(\frac{0}{-1}=0\).</p>${ans('0')}` },
      { id: 'B', tag: 'lim', q: R`\[\lim_{x\to2}\frac{x^2-2x}{x^2-x-2}\]`, sol: R`\[\frac{x(x-2)}{(x-2)(x+1)}=\frac x{x+1}\to\frac23\]${ans(R`\(\frac23\)`)}` },
      { id: 'C', tag: 'lim', q: R`\[\lim_{x\to0}\frac{\sin(7x)+3x}{\tan(5x)}\]`, sol: R`\[\frac{\frac{\sin7x}x+3}{\frac{\tan5x}x}\to\frac{7+3}5=2\]${ans('2')}` },
      { id: 'D', tag: 'lim', q: R`\[\lim_{x\to4}\frac{\sqrt{2x+1}-3}{x^2-16}\]`, sol: R`\[\frac{2x+1-9}{(x-4)(x+4)(\sqrt{2x+1}+3)}=\frac{2}{(x+4)(\sqrt{2x+1}+3)}\to\frac2{8\cdot6}\]${ans(R`\(\frac1{24}\)`)}` },
      { id: 'E', tag: 'lim', q: R`\[\lim_{x\to0}\frac{\sin(2+x)-\sin(2-x)}{x}\]`,
        sol: R`<p>Expand both: \(\sin2\cos x+\cos2\sin x-(\sin2\cos x-\cos2\sin x)=2\cos2\sin x\).</p>\[\lim_{x\to0}\frac{2\cos2\,\sin x}{x}=2\cos2\]${ans(R`\(2\cos2\)`)}` },
      { id: 'F', tag: 'lim', q: R`\[\lim_{x\to\infty}\left(\sqrt{x^2+1}-x\right)\]`, sol: R`\[\frac{(x^2+1)-x^2}{\sqrt{x^2+1}+x}=\frac1{\sqrt{x^2+1}+x}\to0\]${ans('0')}` }
    ] },
    { n: 3, parts: [
      { id: 'A i', tag: 'tan', q: R`\(s(t)=t^3+7t^2+2t\) (meters, seconds). Velocity after 3 seconds?`, sol: R`\[v=3t^2+14t+2\Rightarrow v(3)=27+42+2=71\]${ans('71 m/s')}` },
      { id: 'A ii', tag: 'tan', q: R`(Same particle.) Acceleration after 2 seconds?`, sol: R`\[a=6t+14\Rightarrow a(2)=26\]${ans('26 m/s²')}` },
      { id: 'B', tag: 'tan', q: R`Find the equation of the tangent line of \(y=\dfrac1{x^2}\) at \(x=2\).`, sol: R`\[y(2)=\tfrac14,\quad y'=-\frac2{x^3}\Rightarrow m=-\tfrac14\Rightarrow y-\tfrac14=-\tfrac14(x-2)\]${ans(R`\(y=-\frac14x+\frac34\)`)}` },
      { id: 'C', tag: 'cont', q: R`Use the IVT to show that \(f(x)=x^5-2x^3-2\) has a zero in \([0,2]\).`, sol: R`<p>Polynomial ⇒ continuous on \([0,2]\). \(f(0)=-2<0<14=f(2)\), so there is \(c\in(0,2)\) with \(f(c)=0\).</p>` }
    ] },
    { n: 4, head: R`Find \(\dfrac{dy}{dx}\). Write your answer in the simplest form.`, parts: [
      { id: 'i', tag: 'deriv', q: R`\(y=\pi^5+4x^4-3x^3+\sec x\)`, sol: ans(R`\(16x^3-9x^2+\sec x\tan x\)`) },
      { id: 'ii', tag: 'deriv', q: R`\(y=(x^6-8)^9\)`, sol: R`\[9(x^6-8)^8\cdot6x^5\]${ans(R`\(54x^5(x^6-8)^8\)`)}` },
      { id: 'iii', tag: 'deriv', q: R`\(y=\cot x\cdot\sec x\cdot\sin x\)`, sol: R`<p>Simplify first: \(\frac{\cos x}{\sin x}\cdot\frac1{\cos x}\cdot\sin x=1\).</p>${ans(R`\(y'=0\)`)}` },
      { id: 'iv', tag: 'deriv', q: R`\(y=\dfrac{4x}{x^3+1}\)`, sol: R`\[\frac{4(x^3+1)-4x\cdot3x^2}{(x^3+1)^2}\]${ans(R`\(\frac{4-8x^3}{(x^3+1)^2}\)`)}` },
      { id: 'v', tag: 'deriv', q: R`\(y=\csc^{-1}\!\left(\dfrac1x\right)\)`,
        sol: R`<p>\(\frac{d}{dx}\csc^{-1}u=\frac{-u'}{u\sqrt{u^2-1}}\) with \(u=\frac1x\), \(u'=-\frac1{x^2}\):</p>\[y'=\frac{\frac1{x^2}}{\frac1x\sqrt{\frac1{x^2}-1}}=\frac{1}{x\sqrt{\frac{1-x^2}{x^2}}}=\frac{1}{\sqrt{1-x^2}}\quad(0&lt;x&lt;1)\]${ans(R`\(\frac1{\sqrt{1-x^2}}\)`)}<p class="muted">Check: \(\csc^{-1}(1/x)=\sin^{-1}x\).</p>` },
      { id: 'vi', tag: 'deriv', q: R`\(x^2+xy^3=\cos(4y)\)`, sol: R`\[2x+y^3+3xy^2y'=-4\sin(4y)\,y'\Rightarrow y'(3xy^2+4\sin4y)=-(2x+y^3)\]${ans(R`\(\frac{dy}{dx}=-\frac{2x+y^3}{3xy^2+4\sin(4y)}\)`)}` }
    ] },
    { n: 5, parts: [
      { id: 'A', tag: 'cont', q: R`Discuss the differentiability of \(f(x)=|x-7|\) at \(x=7\).`,
        sol: R`\[f(x)=\begin{cases}x-7,&x\ge7\\7-x,&x<7\end{cases}\qquad f'_+(7)=1,\quad f'_-(7)=-1\]<p>The one-sided derivatives differ (corner).</p>${ans(R`Not differentiable at \(x=7\)`)}` },
      { id: 'B', tag: 'ext', q: R`If \(f(x)=x^2-ax+b\), find \(a\) and \(b\) such that \(f(1)=3\) is an extreme value of \(f\) on \([0,2]\).`,
        sol: R`<p>\(x=1\) is inside \((0,2)\), so it is a critical number: \(f'(1)=2-a=0\Rightarrow a=2\). Then \(f(1)=1-2+b=3\Rightarrow b=4\).</p>${ans(R`\(a=2,\ b=4\)`)}` },
      { id: 'C', tag: 'mvt', q: R`Determine whether Rolle's Theorem can be applied to \(f(x)=\dfrac1{x^2}\) on \([-2,2]\).`,
        sol: R`<p>\(f\) is undefined at \(x=0\in[-2,2]\), so it is not continuous on \([-2,2]\). The first condition fails.</p>${ans('No, Rolle cannot be applied')}` }
    ] },
    { n: 6, parts: [
      { id: 'A i', tag: 'graph', q: R`The curve of \(f\) is \(f(x)=3\) on \([-4,4]\):${graphSVG('g1445b')}Find the local extrema of \(f\).`,
        sol: R`${ans('The model answer: f has no local extrema')}<p class="muted">Some books say every interior point of a constant function is both a local max and a local min. Write the version your instructor uses.</p>` },
      { id: 'A ii', tag: 'graph', q: R`(Same curve.) Find the absolute extrema of \(f\).`, sol: ans(R`Absolute max = absolute min = \(3\), at every \(x\in[-4,4]\)`) },
      { id: 'B i', tag: 'ext', q: R`For \(f(x)=x(4-x)^3\), find the critical numbers.`,
        sol: R`\[f'(x)=(4-x)^3-3x(4-x)^2=(4-x)^2(4-x-3x)=4(4-x)^2(1-x)\]${ans(R`\(x=1,\ x=4\)`)}` },
      { id: 'B ii', tag: 'ext', q: R`(Same \(f\).) The interval(s) on which \(f\) is increasing and decreasing.`, sol: R`${sc(R`(-\infty,1)|(1,4)|(4,\infty)`, R`f'(x)|+|-|-`, 'f|inc|dec|dec')}${ans(R`Increasing on \((-\infty,1]\); decreasing on \([1,\infty)\)`)}` },
      { id: 'C i', tag: 'sketch', q: R`If \(f(x)=x^4-4x^3+12\), find the interval(s) on which \(f\) is concave upward or downward.`,
        sol: R`\[f''(x)=12x^2-24x=12x(x-2)\]${sc(R`(-\infty,0)|(0,2)|(2,\infty)`, R`f''(x)|+|-|+`, 'f|cu|cd|cu')}${ans(R`Up on \((-\infty,0)\), \((2,\infty)\); down on \((0,2)\)`)}` },
      { id: 'C ii', tag: 'sketch', q: R`(Same \(f\).) Find the inflection point(s).`, sol: ans(R`\((0,12)\) and \((2,-4)\)`) }
    ] }
  ]
});

// =====================================================================================
PAPERS.push({
  id: 'pred', order: 6, short: '★ Predicted', pick: 'My version, same template', marksPrinted: true, predicted: true,
  title: 'Predicted Final · same template, new questions', sub: 'Written for you in the exact 1447 format: 50 marks, 3 hours. Not a real paper.',
  intro: `<div class="note"><b>How this was built.</b> Every question type below appeared on at least two of the six past papers, with new numbers. Do it timed on Friday 11 December.</div>`,
  qs: [
    { n: 1, marks: 4, head: 'Choose the only correct answer.', parts: [
      { id: '1', tag: 'ch1', q: R`The solution set of \(3-2x\ge7\) is:`, opts: [R`\([-2,\infty)\)`, R`\((-\infty,-2]\)`, R`\(x\ge2\)`, R`\((-\infty,2)\)`], ans: 1,
        sol: R`\[-2x\ge4\Rightarrow x\le-2\] <p>Dividing by a negative flips the sign.</p>${ans('(b)')}` },
      { id: '2', tag: 'ch1', q: R`If \(f(x)=2x-1\) and \(g(x)=x^2+1\), then \((f\circ g)(2)=\)`, opts: ['\\(9\\)', '\\(7\\)', '\\(5\\)', '\\(10\\)'], ans: 0,
        sol: R`\[g(2)=5,\quad f(5)=9\]${ans('(a)')}` },
      { id: '3', tag: 'lim', q: R`If \(\displaystyle\lim_{x\to2}\frac{x^2+ax-6}{x-2}=b\), then:`, opts: [R`\(a=1,\ b=5\)`, R`\(a=-1,\ b=1\)`, R`\(a=3,\ b=5\)`, R`\(a=1,\ b=3\)`], ans: 0,
        sol: R`<p>Numerator must be 0 at \(x=2\): \(4+2a-6=0\Rightarrow a=1\). Then \(\frac{x^2+x-6}{x-2}=\frac{(x-2)(x+3)}{x-2}\to5\).</p>${ans('(a)')}` },
      { id: '4', tag: 'deriv', q: R`If \(x^2+y^2=25\), then \(\frac{dy}{dx}\) at \((3,4)\) is:`, opts: [R`\(-\frac34\)`, R`\(\frac34\)`, R`\(-\frac43\)`, R`\(\frac43\)`], ans: 0,
        sol: R`\[2x+2yy'=0\Rightarrow y'=-\frac xy=-\frac34\]${ans('(a)')}` },
      { id: '5', tag: 'deriv', q: R`If \(y=\cos2x\), then \(y''=\)`, opts: [R`\(-4\cos2x\)`, R`\(4\cos2x\)`, R`\(-2\sin2x\)`, R`\(2\cos2x\)`], ans: 0,
        sol: R`\[y'=-2\sin2x,\quad y''=-4\cos2x\]${ans('(a)')}` },
      { id: '6', tag: 'ext', q: R`How many critical numbers does \(f(x)=x^3-12x+1\) have?`, opts: ['\\(0\\)', '\\(1\\)', '\\(2\\)', '\\(3\\)'], ans: 2,
        sol: R`\[3x^2-12=0\Rightarrow x=\pm2\]${ans('(c)')}` },
      { id: '7', tag: 'ext', q: R`The absolute minimum of \(f(x)=x^2-4x\) on \([0,3]\) is:`, opts: ['\\(-4\\)', '\\(-3\\)', '\\(0\\)', '\\(4\\)'], ans: 0,
        sol: R`<p>\(f'=2x-4=0\Rightarrow x=2\). \(f(0)=0,\ f(2)=-4,\ f(3)=-3\).</p>${ans('(a)')}` },
      { id: '8', tag: 'deriv', q: R`If \(y=\tan^{-1}(3x)\), then \(\frac{dy}{dx}=\)`, opts: [R`\(\frac3{1+9x^2}\)`, R`\(\frac1{1+9x^2}\)`, R`\(\frac3{1+3x^2}\)`, R`\(\frac3{\sqrt{1-9x^2}}\)`], ans: 0,
        sol: R`\[\frac{u'}{1+u^2}=\frac{3}{1+9x^2}\]${ans('(a)')}` }
    ] },
    { n: 2, marks: 6, parts: [
      { id: 'A', tag: 'ch1', q: R`Show that \(f(x)=4-(x+3)^{1/5}\) is one-to-one, then find \(f^{-1}(x)\).`,
        sol: R`<p>\(f(x_1)=f(x_2)\Rightarrow(x_1+3)^{1/5}=(x_2+3)^{1/5}\Rightarrow x_1=x_2\), so it is one-to-one.</p>\[y=4-(x+3)^{1/5}\Rightarrow(x+3)^{1/5}=4-y\Rightarrow x=(4-y)^5-3\]${ans(R`\(f^{-1}(x)=(4-x)^5-3\)`)}` },
      { id: 'B', tag: 'ch1', q: R`If \(\cos x=-\frac35\) and \(x\in[\frac\pi2,\pi]\), find \(\tan(2x)\).`,
        sol: R`<p>Quadrant II ⇒ \(\sin x=\frac45\), \(\tan x=-\frac43\).</p>\[\tan2x=\frac{2\tan x}{1-\tan^2x}=\frac{-\frac83}{1-\frac{16}9}=\frac{-\frac83}{-\frac79}=\frac{24}7\]${ans(R`\(\frac{24}{7}\)`)}` },
      { id: 'C', tag: 'cont', q: R`Use the IVT to show that \(f(x)=x^3+x-1\) has a zero in \([0,1]\).`,
        sol: R`<p>Polynomial ⇒ continuous on \([0,1]\). \(f(0)=-1<0<1=f(1)\), so there is \(c\in(0,1)\) with \(f(c)=0\).</p>` }
    ] },
    { n: 3, marks: 12, head: 'Evaluate each of the following limits (if they exist).', parts: [
      { id: '1', tag: 'lim', q: R`\[\lim_{x\to3}\frac{x^2-9}{x^2-2x-3}\]`, sol: R`\[\frac{(x-3)(x+3)}{(x-3)(x+1)}\to\frac64\]${ans(R`\(\frac32\)`)}` },
      { id: '2', tag: 'lim', q: R`\[\lim_{x\to0}\frac{\sqrt{x+4}-2}{x}\]`, sol: R`\[\frac{x}{x(\sqrt{x+4}+2)}\to\frac14\]${ans(R`\(\frac14\)`)}` },
      { id: '3', tag: 'lim', q: R`\[\lim_{x\to0}\frac{\sin3x}{x+\tan2x}\]`, sol: R`\[\frac{\frac{\sin3x}{x}}{1+\frac{\tan2x}x}\to\frac3{1+2}\]${ans('1')}` },
      { id: '4', tag: 'lim', q: R`\[\lim_{x\to\infty}\frac{3x^3-x+2}{5-2x^3}\]`, sol: R`<p>Same degree: ratio of leading coefficients.</p>${ans(R`\(-\frac32\)`)}` },
      { id: '5', tag: 'lim', q: R`\[\lim_{x\to-\infty}\frac{\sqrt{x^2+1}}{2x-1}\]`,
        sol: R`<p>For \(x<0\): \(\sqrt{x^2+1}=|x|\sqrt{1+\frac1{x^2}}=-x\sqrt{1+\frac1{x^2}}\).</p>\[\frac{-x\sqrt{1+\frac1{x^2}}}{x\left(2-\frac1x\right)}\to\frac{-1}{2}\]${ans(R`\(-\frac12\)`)}<p class="muted">Trap: \(\sqrt{x^2}=|x|=-x\) when \(x\to-\infty\).</p>` },
      { id: '6', tag: 'lim', q: R`\[\lim_{x\to0}\frac{|x|}{x^2+x}\]`,
        sol: R`\[\lim_{x\to0^+}\frac{x}{x(x+1)}=1,\qquad\lim_{x\to0^-}\frac{-x}{x(x+1)}=-1\]${ans('Does not exist')}` }
    ] },
    { n: 4, marks: 8, parts: [
      { id: 'A', tag: 'cont', q: R`Find \(a\) and \(b\) so that \(f(x)=\begin{cases}x^2+a, & x<1\\ bx+3, & x\ge1\end{cases}\) is differentiable at \(x=1\).`,
        sol: R`<p>Slopes: \(2x\to2\) and \(b\), so \(b=2\). Continuity: \(1+a=b+3=5\Rightarrow a=4\).</p>${ans(R`\(a=4,\ b=2\)`)}` },
      { id: 'B', tag: 'tan', q: R`Find the equation of the tangent line of \(y=\sqrt{x+3}\) at \(x=1\).`,
        sol: R`\[y(1)=2,\quad y'=\frac1{2\sqrt{x+3}}\Rightarrow m=\tfrac14\Rightarrow y-2=\tfrac14(x-1)\]${ans(R`\(y=\frac14x+\frac74\)`)}` },
      { id: 'C1', tag: 'tan', q: R`\(s(t)=t^3-6t^2+9t\) (meters, seconds). Velocity after 4 seconds?`, sol: R`\[v=3t^2-12t+9\Rightarrow v(4)=48-48+9=9\]${ans('9 m/s')}` },
      { id: 'C2', tag: 'tan', q: R`(Same particle.) Acceleration after 1 second?`, sol: R`\[a=6t-12\Rightarrow a(1)=-6\]${ans('−6 m/s²')}` }
    ] },
    { n: 5, marks: 12, parts: [
      { id: 'A', tag: 'mvt', q: R`Show that \(f(x)=x^2-2x\) satisfies the conditions of the MVT on \([0,3]\), then find \(c\).`,
        sol: R`<p>Polynomial ⇒ continuous on \([0,3]\), differentiable on \((0,3)\).</p>\[\frac{f(3)-f(0)}{3-0}=\frac{3-0}3=1,\qquad f'(c)=2c-2=1\Rightarrow c=\tfrac32\]${ans(R`\(c=\frac32\)`)}` },
      { id: 'B1', tag: 'deriv', q: R`Find \(\frac{dy}{dx}\): \(y=3x^4-\dfrac2x+\pi^3\)`, sol: ans(R`\(12x^3+\frac2{x^2}\)`) },
      { id: 'B2', tag: 'deriv', q: R`Find \(\frac{dy}{dx}\): \(y=\dfrac{2x+1}{x^2+1}\)`, sol: R`\[\frac{2(x^2+1)-(2x+1)2x}{(x^2+1)^2}=\frac{2-2x-2x^2}{(x^2+1)^2}\]${ans(R`\(\frac{2(1-x-x^2)}{(x^2+1)^2}\)`)}` },
      { id: 'B3', tag: 'deriv', q: R`Find \(\frac{dy}{dx}\): \(y=x\cos^{-1}(2x)\)`, sol: ans(R`\(\cos^{-1}(2x)-\frac{2x}{\sqrt{1-4x^2}}\)`) },
      { id: 'B4', tag: 'deriv', q: R`Find \(\frac{dy}{dx}\): \(x^2y+y^3=\sin(xy)\)`,
        sol: R`\[2xy+x^2y'+3y^2y'=\cos(xy)(y+xy')\]${ans(R`\(\frac{dy}{dx}=\frac{y\cos(xy)-2xy}{x^2+3y^2-x\cos(xy)}\)`)}` },
      { id: 'C', tag: 'deriv', q: R`If \(y=\sin2x\), show that \(y''+4y=0\).`, sol: R`\[y'=2\cos2x,\quad y''=-4\sin2x\Rightarrow-4\sin2x+4\sin2x=0\ \checkmark\]` }
    ] },
    { n: 6, marks: 8, head: R`For the function \(f(x)=\dfrac{x^2}{x^2-1}\), find the following (if any). Domain: \(x\neq\pm1\).`, parts: [
      { id: '1', tag: 'sketch', q: R`\(x\)-intercept(s) and \(y\)-intercept(s)`, sol: ans(R`Both are \((0,0)\)`) },
      { id: '2', tag: 'sketch', q: R`Horizontal and vertical asymptote(s)`, sol: ans(R`HA \(y=1\); VA \(x=-1\) and \(x=1\)`) },
      { id: '3', tag: 'sketch', q: R`The critical numbers of \(f\).`, sol: R`\[f'(x)=\frac{2x(x^2-1)-x^2\cdot2x}{(x^2-1)^2}=\frac{-2x}{(x^2-1)^2}=0\Rightarrow x=0\]${ans(R`\(x=0\)`)}` },
      { id: '4', tag: 'sketch', q: R`The interval(s) on which \(f\) is increasing and decreasing.`, sol: R`${sc(R`(-\infty,-1)|(-1,0)|(0,1)|(1,\infty)`, R`f'(x)|+|+|-|-`, 'f|inc|inc|dec|dec')}${ans(R`Increasing on \((-\infty,-1)\), \((-1,0]\); decreasing on \([0,1)\), \((1,\infty)\)`)}` },
      { id: '5', tag: 'sketch', q: R`The local extrema of \(f\).`, sol: ans(R`Local max \(f(0)=0\)`) },
      { id: '6', tag: 'sketch', q: R`The interval(s) on which \(f\) is concave upward or downward.`, sol: R`\[f''(x)=\frac{6x^2+2}{(x^2-1)^3}\]${sc(R`(-\infty,-1)|(-1,1)|(1,\infty)`, R`f''(x)|+|-|+`, 'f|cu|cd|cu')}${ans(R`Up on \((-\infty,-1)\), \((1,\infty)\); down on \((-1,1)\)`)}` },
      { id: '7', tag: 'sketch', q: R`The inflection points.`, sol: R`<p>Concavity only changes at \(x=\pm1\), which are not in the domain.</p>${ans('No inflection points')}` },
      { id: '8', tag: 'sketch', q: R`Sketch the curve of \(f\).`, sol: plotHTML('kpred') }
    ] }
  ]
});

PAPERS.sort((a, b) => a.order - b.order);
