// Past finals data, part 3: three mock finals in the 1447 template. Loaded after past_finals_data2.js.
const MOCK_SUB = 'Written for you in the exact 1447 format: 50 marks, 3 hours. Not a real paper.';

// =====================================================================================
PAPERS.push({
  id: 'mockA', order: 6.1, short: '★ Mock A', pick: 'Mock final, new numbers', marksPrinted: true, predicted: true,
  title: 'Mock Final A · 1447 template', sub: MOCK_SUB,
  intro: `<div class="note"><b>Mock A.</b> Same six questions as the real paper, new numbers. Do it timed on Thursday 10 December.</div>`,
  qs: [
    { n: 1, marks: 4, head: 'Choose the only correct answer.', parts: [
      { id: '1', tag: 'ch1', q: R`The solution set of \(|2x-1|\lt 5\) is:`, opts: [R`\((-3,2)\)`, R`\([-2,3]\)`, R`\((-2,3)\)`, R`\((-\infty,3)\)`], ans: 2,
        sol: R`\[-5\lt 2x-1\lt 5\Rightarrow-4\lt 2x\lt 6\Rightarrow-2\lt x\lt 3\]<p>Strict inequality, so round brackets.</p>${ans('(c)')}` },
      { id: '2', tag: 'ch1', q: R`If \(f(x)=\sqrt{x-1}\) and \(g(x)=x^2+1\), then \((f\circ g)(x)=\)`, opts: [R`\(x\)`, R`\(|x|\)`, R`\(x^2\)`, R`\(\sqrt{x^2+2}\)`], ans: 1,
        sol: R`\[f(g(x))=\sqrt{x^2+1-1}=\sqrt{x^2}=|x|\]<p class="muted">Trap: \(\sqrt{x^2}\) is \(|x|\), not \(x\).</p>${ans('(b)')}` },
      { id: '3', tag: 'lim', q: R`\(\displaystyle\lim_{x\to0}\frac{\sin5x}{\sin2x}=\)`, opts: [R`\(\frac25\)`, R`\(1\)`, R`\(0\)`, R`\(\frac52\)`], ans: 3,
        sol: R`\[\frac{\frac{\sin5x}{x}}{\frac{\sin2x}{x}}\to\frac52\]${ans('(d)')}` },
      { id: '4', tag: 'deriv', q: R`If \(y=x\sin x\), then \(y''=\)`, opts: [R`\(-x\sin x\)`, R`\(2\cos x-x\sin x\)`, R`\(\cos x-x\sin x\)`, R`\(2\cos x+x\sin x\)`], ans: 1,
        sol: R`\[y'=\sin x+x\cos x,\qquad y''=\cos x+\cos x-x\sin x\]${ans('(b)')}` },
      { id: '5', tag: 'lim', q: R`The horizontal asymptote of \(f(x)=\dfrac{3x^2+1}{x^2-4}\) is:`, opts: [R`\(y=3\)`, R`\(y=0\)`, R`\(x=\pm2\)`, 'There is none'], ans: 0,
        sol: R`<p>Equal degrees: ratio of leading coefficients \(\frac31\). (\(x=\pm2\) are the <i>vertical</i> asymptotes.)</p>${ans('(a)')}` },
      { id: '6', tag: 'ext', q: R`The critical number(s) of \(f(x)=x^{2/3}\):`, opts: ['There are none', R`\(x=\pm1\)`, R`\(x=0\)`, R`\(x=1\)`], ans: 2,
        sol: R`\[f'(x)=\frac{2}{3\sqrt[3]x}\]<p>Never 0, but undefined at \(x=0\), which <b>is</b> in the domain. So 0 is a critical number.</p>${ans('(c)')}` },
      { id: '7', tag: 'ext', q: R`The absolute maximum of \(f(x)=x^3-3x\) on \([0,2]\) is:`, opts: [R`\(8\)`, R`\(0\)`, R`\(-2\)`, R`\(2\)`], ans: 3,
        sol: R`<p>\(f'=3x^2-3=0\Rightarrow x=1\) (\(-1\) is outside). \(f(0)=0,\ f(1)=-2,\ f(2)=2\).</p>${ans('(d)')}` },
      { id: '8', tag: 'deriv', q: R`If \(y=\tan^{-1}(x^2)\), then \(\frac{dy}{dx}=\)`, opts: [R`\(\frac{2x}{1+x^4}\)`, R`\(\frac{1}{1+x^4}\)`, R`\(\frac{2x}{1+x^2}\)`, R`\(\frac{2x}{\sqrt{1-x^4}}\)`], ans: 0,
        sol: R`\[\frac{u'}{1+u^2}=\frac{2x}{1+(x^2)^2}\]${ans('(a)')}` }
    ] },
    { n: 2, marks: 6, parts: [
      { id: 'A', tag: 'ch1', q: R`Given that \(f(x)=\dfrac{2x+3}{x-1}\) is one-to-one, find \(f^{-1}(x)\).`,
        sol: R`\[y(x-1)=2x+3\Rightarrow yx-2x=y+3\Rightarrow x(y-2)=y+3\Rightarrow x=\frac{y+3}{y-2}\]${ans(R`\(f^{-1}(x)=\frac{x+3}{x-2},\ x\neq2\)`)}` },
      { id: 'B', tag: 'ch1', q: R`If \(\sin x=\frac35\) and \(x\in[\frac\pi2,\pi]\), find \(\sin(2x)\) and \(\cos(2x)\).`,
        sol: R`<p>Quadrant II ⇒ \(\cos x=-\frac45\).</p>\[\sin2x=2\cdot\tfrac35\cdot\left(-\tfrac45\right)=-\tfrac{24}{25},\qquad\cos2x=1-2\sin^2x=1-\tfrac{18}{25}=\tfrac7{25}\]${ans(R`\(\sin2x=-\frac{24}{25},\ \cos2x=\frac{7}{25}\)`)}` },
      { id: 'C', tag: 'cont', q: R`Use the IVT to show that the equation \(\cos x=x\) has a solution in \([0,\frac\pi2]\).`,
        sol: R`<p>Let \(f(x)=\cos x-x\): continuous on \([0,\frac\pi2]\) (difference of continuous functions). \(f(0)=1>0\) and \(f(\frac\pi2)=-\frac\pi2\lt 0\). So by the IVT there is \(c\in(0,\frac\pi2)\) with \(f(c)=0\), i.e. \(\cos c=c\).</p><p class="muted">Rewrite the equation as "something = 0" first.</p>` }
    ] },
    { n: 3, marks: 12, head: 'Evaluate each of the following limits (if they exist).', parts: [
      { id: '1', tag: 'lim', q: R`\[\lim_{x\to-3}\frac{x^2+2x-3}{x^2-9}\]`, sol: R`\[\frac{(x+3)(x-1)}{(x+3)(x-3)}=\frac{x-1}{x-3}\to\frac{-4}{-6}\]${ans(R`\(\frac23\)`)}` },
      { id: '2', tag: 'lim', q: R`\[\lim_{x\to2}\frac{x-2}{\sqrt{x+7}-3}\]`, sol: R`\[\frac{(x-2)(\sqrt{x+7}+3)}{x+7-9}=\sqrt{x+7}+3\to6\]${ans('6')}` },
      { id: '3', tag: 'lim', q: R`\[\lim_{x\to0}\frac{1-\cos2x}{x\sin x}\]`, sol: R`<p>\(1-\cos2x=2\sin^2x\):</p>\[\frac{2\sin^2x}{x\sin x}=\frac{2\sin x}{x}\to2\]${ans('2')}` },
      { id: '4', tag: 'lim', q: R`\[\lim_{x\to\infty}\left(\sqrt{9x^2+1}-3x\right)\]`, sol: R`\[\frac{(9x^2+1)-9x^2}{\sqrt{9x^2+1}+3x}=\frac{1}{\sqrt{9x^2+1}+3x}\to0\]${ans('0')}` },
      { id: '5', tag: 'lim', q: R`\[\lim_{x\to\infty}\frac{2+\sin x}{x}\]`, sol: R`<p>\(1\le2+\sin x\le3\), and \(x>0\):</p>\[\frac1x\le\frac{2+\sin x}{x}\le\frac3x,\quad\text{both}\to0\]${ans('0 (squeeze)')}` },
      { id: '6', tag: 'lim', q: R`\[\lim_{x\to4}\frac{|x-4|}{x-4}\]`, sol: R`\[\lim_{x\to4^+}\frac{x-4}{x-4}=1,\qquad\lim_{x\to4^-}\frac{-(x-4)}{x-4}=-1\]${ans('Does not exist')}` }
    ] },
    { n: 4, marks: 8, parts: [
      { id: 'A', tag: 'cont', q: R`Find \(a\) and \(b\) so that \(f(x)=\begin{cases}ax^2+1, & x\le1\\ bx-1, & x>1\end{cases}\) is differentiable at \(x=1\).`,
        sol: R`<p><b>Continuous:</b> \(a+1=b-1\). <b>Same slope:</b> \(2ax\big|_{1}=b\Rightarrow2a=b\).</p>\[a+1=2a-1\Rightarrow a=2,\quad b=4\]${ans(R`\(a=2,\ b=4\)`)}` },
      { id: 'B', tag: 'tan', q: R`Find the equation of the tangent line of \(y=\dfrac{x}{x+1}\) at \(x=1\).`,
        sol: R`\[y(1)=\tfrac12,\quad y'=\frac{(x+1)-x}{(x+1)^2}=\frac1{(x+1)^2}\Rightarrow m=\tfrac14\]\[y-\tfrac12=\tfrac14(x-1)\]${ans(R`\(y=\frac14x+\frac14\)`)}` },
      { id: 'C1', tag: 'tan', q: R`\(s(t)=t^3-3t^2+4\) (meters, seconds). Velocity after 3 seconds?`, sol: R`\[v=3t^2-6t\Rightarrow v(3)=27-18\]${ans('9 m/s')}` },
      { id: 'C2', tag: 'tan', q: R`(Same particle.) Acceleration after 2 seconds?`, sol: R`\[a=6t-6\Rightarrow a(2)=6\]${ans('6 m/s²')}` }
    ] },
    { n: 5, marks: 12, parts: [
      { id: 'A', tag: 'mvt', q: R`Show that \(f(x)=x^2-4x+1\) satisfies the conditions of Rolle's Theorem on \([0,4]\), then find \(c\).`,
        sol: R`<p>Polynomial ⇒ continuous on \([0,4]\), differentiable on \((0,4)\). \(f(0)=1=f(4)\).</p>\[f'(c)=2c-4=0\Rightarrow c=2\in(0,4)\]${ans(R`\(c=2\)`)}` },
      { id: 'B1', tag: 'deriv', q: R`Find \(\frac{dy}{dx}\): \(y=5x^3-\dfrac4{\sqrt x}+\pi^2\)`, sol: R`<p>\(y=5x^3-4x^{-1/2}+\pi^2\):</p>${ans(R`\(15x^2+2x^{-3/2}=15x^2+\frac{2}{x\sqrt x}\)`)}` },
      { id: 'B2', tag: 'deriv', q: R`Find \(\frac{dy}{dx}\): \(y=\sin^3(2x)\)`, sol: R`\[3\sin^2(2x)\cdot\cos(2x)\cdot2\]${ans(R`\(6\sin^2(2x)\cos(2x)\)`)}` },
      { id: 'B3', tag: 'deriv', q: R`Find \(\frac{dy}{dx}\): \(y=x^2\tan^{-1}x\)`, sol: ans(R`\(2x\tan^{-1}x+\frac{x^2}{1+x^2}\)`) },
      { id: 'B4', tag: 'deriv', q: R`Find \(\frac{dy}{dx}\): \(x^3+y^3=6xy\)`,
        sol: R`\[3x^2+3y^2y'=6y+6xy'\Rightarrow y'(3y^2-6x)=6y-3x^2\]${ans(R`\(\frac{dy}{dx}=\frac{2y-x^2}{y^2-2x}\)`)}` },
      { id: 'C', tag: 'deriv', q: R`If \(x^2+y^2=4\), find \(y''\).`,
        sol: R`\[2x+2yy'=0\Rightarrow y'=-\frac xy\]\[y''=-\frac{y-xy'}{y^2}=-\frac{y+\frac{x^2}{y}}{y^2}=-\frac{y^2+x^2}{y^3}\]<p>Use the equation: \(x^2+y^2=4\).</p>${ans(R`\(y''=-\frac{4}{y^3}\)`)}` }
    ] },
    { n: 6, marks: 8, head: R`For the function \(f(x)=\dfrac{x^2-4}{x^2-1}\), find the following (if any). Domain: \(x\neq\pm1\).`, parts: [
      { id: '1', tag: 'sketch', q: R`\(x\)-intercept(s) and \(y\)-intercept(s)`, sol: R`<p>\(x^2-4=0\Rightarrow x=\pm2\). \(f(0)=\frac{-4}{-1}=4\).</p>${ans(R`\(x\)-intercepts \((-2,0),(2,0)\); \(y\)-intercept \((0,4)\)`)}` },
      { id: '2', tag: 'sketch', q: R`Horizontal and vertical asymptote(s)`, sol: R`<p>Equal degrees ⇒ HA \(y=1\). \(x^2-1=0\) and the top is \(-3\neq0\) there.</p>${ans(R`HA \(y=1\); VA \(x=-1\) and \(x=1\)`)}` },
      { id: '3', tag: 'sketch', q: R`The critical numbers of \(f\).`, sol: R`\[f'(x)=\frac{2x(x^2-1)-(x^2-4)2x}{(x^2-1)^2}=\frac{6x}{(x^2-1)^2}=0\Rightarrow x=0\]${ans(R`\(x=0\)`)}` },
      { id: '4', tag: 'sketch', q: R`The interval(s) on which \(f\) is increasing and decreasing.`, sol: R`${sc(R`(-\infty,-1)|(-1,0)|(0,1)|(1,\infty)`, R`f'(x)|-|-|+|+`, 'f|dec|dec|inc|inc')}${ans(R`Decreasing on \((-\infty,-1)\), \((-1,0]\); increasing on \([0,1)\), \((1,\infty)\)`)}` },
      { id: '5', tag: 'sketch', q: R`The local extrema of \(f\).`, sol: ans(R`Local min \(f(0)=4\)`) },
      { id: '6', tag: 'sketch', q: R`The interval(s) on which \(f\) is concave upward or downward.`,
        sol: R`\[f''(x)=\frac{6(x^2-1)^2-6x\cdot2(x^2-1)\cdot2x}{(x^2-1)^4}=\frac{6(x^2-1)-24x^2}{(x^2-1)^3}=\frac{-6(3x^2+1)}{(x^2-1)^3}\]${sc(R`(-\infty,-1)|(-1,1)|(1,\infty)`, R`f''(x)|-|+|-`, 'f|cd|cu|cd')}${ans(R`Up on \((-1,1)\); down on \((-\infty,-1)\), \((1,\infty)\)`)}` },
      { id: '7', tag: 'sketch', q: R`The inflection points.`, sol: R`<p>Concavity changes only at \(x=\pm1\), which are not in the domain.</p>${ans('No inflection points')}` },
      { id: '8', tag: 'sketch', q: R`Sketch the curve of \(f\).`, sol: plotHTML('mA') }
    ] }
  ]
});

// =====================================================================================
PAPERS.push({
  id: 'mockB', order: 6.2, short: '★ Mock B', pick: 'Mock final, new numbers', marksPrinted: true, predicted: true,
  title: 'Mock Final B · 1447 template', sub: MOCK_SUB,
  intro: `<div class="note"><b>Mock B.</b> A little harder than the real papers on purpose. Do it timed on Saturday 12 December.</div>`,
  qs: [
    { n: 1, marks: 4, head: 'Choose the only correct answer.', parts: [
      { id: '1', tag: 'ch1', q: R`The domain of \(f(x)=\sqrt{4-x^2}\) is:`, opts: [R`\((-2,2)\)`, R`\([-2,2]\)`, R`\((-\infty,-2]\cup[2,\infty)\)`, R`\([0,2]\)`], ans: 1,
        sol: R`\[4-x^2\ge0\Rightarrow x^2\le4\Rightarrow-2\le x\le2\]${ans('(b)')}` },
      { id: '2', tag: 'ch1', q: R`If \(f(x)=\dfrac{x-1}{x+2}\), then \(f^{-1}\!\left(\frac12\right)=\)`, opts: [R`\(0\)`, R`\(-4\)`, R`\(4\)`, R`\(\frac14\)`], ans: 2,
        sol: R`<p>\(f^{-1}(\frac12)\) is the \(a\) with \(f(a)=\frac12\):</p>\[2(a-1)=a+2\Rightarrow a=4\]${ans('(c)')}` },
      { id: '3', tag: 'lim', q: R`\(\displaystyle\lim_{x\to0}\frac{\tan3x}{x}=\)`, opts: [R`\(1\)`, R`\(3\)`, R`\(\frac13\)`, R`\(0\)`], ans: 1,
        sol: R`\[\frac{\tan3x}{x}=3\cdot\frac{\tan3x}{3x}\to3\]${ans('(b)')}` },
      { id: '4', tag: 'deriv', q: R`If \(f(x)=\cos(x^2)\), then \(f'(x)=\)`, opts: [R`\(-\sin(x^2)\)`, R`\(-2x\sin(x^2)\)`, R`\(2x\sin(x^2)\)`, R`\(-2x\cos(x^2)\)`], ans: 1,
        sol: R`\[-\sin(x^2)\cdot2x\]${ans('(b)')}` },
      { id: '5', tag: 'deriv', q: R`The slope of the tangent to \(x^2+xy+y^2=3\) at \((1,1)\) is:`, opts: [R`\(1\)`, R`\(0\)`, R`\(-3\)`, R`\(-1\)`], ans: 3,
        sol: R`\[2x+y+xy'+2yy'=0\Rightarrow y'=-\frac{2x+y}{x+2y}=-\frac33\]${ans('(d)')}` },
      { id: '6', tag: 'cont', q: R`At \(x=1\), the function \(f(x)=\dfrac{x^2-1}{x-1}\) has:`, opts: ['a removable discontinuity', 'a vertical asymptote', 'a jump discontinuity', 'no discontinuity'], ans: 0,
        sol: R`<p>\(f(1)\) is undefined, but \(\lim_{x\to1}f=\lim(x+1)=2\) exists. A hole, not an asymptote.</p>${ans('(a)')}` },
      { id: '7', tag: 'ext', q: R`\(f(x)=x^4-2x^2\) is decreasing on:`, opts: [R`\((-1,0)\cup(1,\infty)\)`, R`\((-1,1)\)`, R`\((-\infty,-1)\cup(0,1)\)`, R`\((0,\infty)\)`], ans: 2,
        sol: R`\[f'(x)=4x^3-4x=4x(x-1)(x+1)\]${sc(R`(-\infty,-1)|(-1,0)|(0,1)|(1,\infty)`, R`f'(x)|-|+|-|+`)}${ans('(c)')}` },
      { id: '8', tag: 'deriv', q: R`If \(y=\sin^{-1}(\sqrt x)\), then \(\frac{dy}{dx}=\)`, opts: [R`\(\frac{1}{\sqrt{1-x}}\)`, R`\(\frac{1}{2\sqrt x\,\sqrt{1-x}}\)`, R`\(\frac{1}{2\sqrt{1-x}}\)`, R`\(\frac{\sqrt x}{\sqrt{1-x}}\)`], ans: 1,
        sol: R`\[\frac{u'}{\sqrt{1-u^2}}=\frac{\frac{1}{2\sqrt x}}{\sqrt{1-x}}\]${ans('(b)')}` }
    ] },
    { n: 2, marks: 6, parts: [
      { id: 'A', tag: 'ch1', q: R`Determine whether \(f(x)=x^2-4x\) is one-to-one or not.`,
        sol: R`<p>\(f(0)=0\) and \(f(4)=16-16=0\), but \(0\neq4\).</p>${ans('Not one-to-one')}<p class="muted">To show "not one-to-one", one counterexample is enough.</p>` },
      { id: 'B', tag: 'ch1', q: R`If \(\tan x=2\) and \(x\in(0,\frac\pi2)\), find \(\sin(2x)\) and \(\cos(2x)\).`,
        sol: R`<p>Right triangle with opposite 2, adjacent 1, hypotenuse \(\sqrt5\): \(\sin x=\frac2{\sqrt5},\ \cos x=\frac1{\sqrt5}\).</p>\[\sin2x=2\cdot\tfrac2{\sqrt5}\cdot\tfrac1{\sqrt5}=\tfrac45,\qquad\cos2x=\cos^2x-\sin^2x=\tfrac15-\tfrac45=-\tfrac35\]${ans(R`\(\sin2x=\frac45,\ \cos2x=-\frac35\)`)}` },
      { id: 'C', tag: 'mvt', q: R`Show that \(f(x)=\sqrt x\) satisfies the conditions of the MVT on \([1,4]\), then find \(c\).`,
        sol: R`<p>\(\sqrt x\) is continuous on \([1,4]\) and differentiable on \((1,4)\) (it is only not differentiable at 0).</p>\[\frac{f(4)-f(1)}{4-1}=\frac{2-1}{3}=\frac13,\qquad f'(c)=\frac1{2\sqrt c}=\frac13\Rightarrow\sqrt c=\frac32\]${ans(R`\(c=\frac94\in(1,4)\)`)}` }
    ] },
    { n: 3, marks: 12, head: 'Evaluate each of the following limits (if they exist).', parts: [
      { id: '1', tag: 'lim', q: R`\[\lim_{x\to1}\frac{x^3-1}{x^2-1}\]`, sol: R`\[\frac{(x-1)(x^2+x+1)}{(x-1)(x+1)}\to\frac32\]${ans(R`\(\frac32\)`)}` },
      { id: '2', tag: 'lim', q: R`\[\lim_{x\to0}\frac{\sqrt{1+x}-\sqrt{1-x}}{x}\]`, sol: R`\[\frac{(1+x)-(1-x)}{x\left(\sqrt{1+x}+\sqrt{1-x}\right)}=\frac{2}{\sqrt{1+x}+\sqrt{1-x}}\to\frac22\]${ans('1')}` },
      { id: '3', tag: 'lim', q: R`\[\lim_{x\to0}\frac{x^2+\sin^2x}{x\tan x}\]`, sol: R`<p>Divide top and bottom by \(x^2\):</p>\[\frac{1+\left(\frac{\sin x}{x}\right)^2}{\frac{\tan x}{x}}\to\frac{1+1}{1}\]${ans('2')}` },
      { id: '4', tag: 'lim', q: R`\[\lim_{x\to-\infty}\frac{\sqrt{4x^2+x}}{3x-2}\]`,
        sol: R`<p>For \(x\lt 0\): \(\sqrt{4x^2+x}=|x|\sqrt{4+\frac1x}=-x\sqrt{4+\frac1x}\).</p>\[\frac{-x\sqrt{4+\frac1x}}{x\left(3-\frac2x\right)}\to\frac{-2}{3}\]${ans(R`\(-\frac23\)`)}` },
      { id: '5', tag: 'lim', q: R`\[\lim_{x\to0}x^2\sin\!\left(\frac1x\right)\]`, sol: R`<p>\(-1\le\sin\frac1x\le1\Rightarrow-x^2\le x^2\sin\frac1x\le x^2\). Both sides \(\to0\).</p>${ans('0 (squeeze)')}` },
      { id: '6', tag: 'lim', q: R`\[\lim_{x\to2}\frac{x^2-4}{|x-2|}\]`, sol: R`\[\lim_{x\to2^+}\frac{(x-2)(x+2)}{x-2}=4,\qquad\lim_{x\to2^-}\frac{(x-2)(x+2)}{-(x-2)}=-4\]${ans('Does not exist')}` }
    ] },
    { n: 4, marks: 8, parts: [
      { id: 'A', tag: 'deriv', q: R`Use the definition of the derivative to find \(f'(x)\), where \(f(x)=x^2-3x\).`,
        sol: R`\[f'(x)=\lim_{h\to0}\frac{(x+h)^2-3(x+h)-(x^2-3x)}{h}=\lim_{h\to0}\frac{2xh+h^2-3h}{h}=\lim_{h\to0}(2x+h-3)\]${ans(R`\(f'(x)=2x-3\)`)}` },
      { id: 'B', tag: 'tan', q: R`Find the points on \(y=x^3-3x\) where the tangent line is horizontal.`,
        sol: R`\[y'=3x^2-3=0\Rightarrow x=\pm1\]<p>\(y(1)=-2\), \(y(-1)=2\).</p>${ans(R`\((1,-2)\) and \((-1,2)\)`)}` },
      { id: 'C1', tag: 'tan', q: R`\(s(t)=t^3-9t^2+24t\), \(t\ge0\) (meters, seconds). When is the particle at rest?`,
        sol: R`\[v=3t^2-18t+24=3(t-2)(t-4)=0\]${ans(R`\(t=2\) s and \(t=4\) s`)}` },
      { id: 'C2', tag: 'tan', q: R`(Same particle.) Acceleration after 4 seconds?`, sol: R`\[a=6t-18\Rightarrow a(4)=6\]${ans('6 m/s²')}` }
    ] },
    { n: 5, marks: 12, parts: [
      { id: 'A', tag: 'mvt', q: R`Show that \(f(x)=\sin x\) satisfies the conditions of Rolle's Theorem on \([0,\pi]\), then find \(c\).`,
        sol: R`<p>\(\sin x\) is continuous and differentiable everywhere. \(f(0)=0=f(\pi)\).</p>\[f'(c)=\cos c=0\Rightarrow c=\tfrac\pi2\in(0,\pi)\]${ans(R`\(c=\frac\pi2\)`)}` },
      { id: 'B1', tag: 'deriv', q: R`Find \(\frac{dy}{dx}\): \(y=(3x^2+1)^4\)`, sol: R`\[4(3x^2+1)^3\cdot6x\]${ans(R`\(24x(3x^2+1)^3\)`)}` },
      { id: 'B2', tag: 'deriv', q: R`Find \(\frac{dy}{dx}\): \(y=\dfrac{x}{\sqrt{x^2+1}}\)`,
        sol: R`\[y'=\frac{\sqrt{x^2+1}-x\cdot\frac{x}{\sqrt{x^2+1}}}{x^2+1}=\frac{(x^2+1)-x^2}{(x^2+1)^{3/2}}\]${ans(R`\(\frac{1}{(x^2+1)^{3/2}}\)`)}` },
      { id: 'B3', tag: 'deriv', q: R`Find \(\frac{dy}{dx}\): \(y=\cos^{-1}(3x)\)`, sol: ans(R`\(-\frac{3}{\sqrt{1-9x^2}}\)`) },
      { id: 'B4', tag: 'deriv', q: R`Find \(\frac{dy}{dx}\): \(y=\tan x\sec x\)`, sol: R`\[\sec^2x\cdot\sec x+\tan x\cdot\sec x\tan x\]${ans(R`\(\sec^3x+\sec x\tan^2x\)`)}` },
      { id: 'C', tag: 'deriv', q: R`If \(y=x\cos x\), show that \(y''+y=-2\sin x\).`,
        sol: R`\[y'=\cos x-x\sin x,\quad y''=-\sin x-\sin x-x\cos x=-2\sin x-x\cos x\]\[y''+y=-2\sin x-x\cos x+x\cos x=-2\sin x\ \checkmark\]` }
    ] },
    { n: 6, marks: 8, head: R`For the function \(f(x)=x^4-4x^3\), find the following (if any).`, parts: [
      { id: '1', tag: 'sketch', q: R`\(x\)-intercept(s) and \(y\)-intercept(s)`, sol: R`<p>\(x^3(x-4)=0\).</p>${ans(R`\(x\)-intercepts \((0,0),(4,0)\); \(y\)-intercept \((0,0)\)`)}` },
      { id: '2', tag: 'sketch', q: R`Horizontal and vertical asymptote(s)`, sol: R`<p>A polynomial: no asymptotes.</p>${ans('None')}` },
      { id: '3', tag: 'sketch', q: R`The critical numbers of \(f\).`, sol: R`\[f'(x)=4x^3-12x^2=4x^2(x-3)=0\]${ans(R`\(x=0,\ x=3\)`)}` },
      { id: '4', tag: 'sketch', q: R`The interval(s) on which \(f\) is increasing and decreasing.`, sol: R`${sc(R`(-\infty,0)|(0,3)|(3,\infty)`, R`f'(x)|-|-|+`, 'f|dec|dec|inc')}${ans(R`Decreasing on \((-\infty,3]\); increasing on \([3,\infty)\)`)}` },
      { id: '5', tag: 'sketch', q: R`The local extrema of \(f\).`, sol: R`<p>At \(x=0\) the sign of \(f'\) does not change, so it is <b>not</b> an extremum (trap!).</p>${ans(R`Local min \(f(3)=-27\) only`)}` },
      { id: '6', tag: 'sketch', q: R`The interval(s) on which \(f\) is concave upward or downward.`, sol: R`\[f''(x)=12x^2-24x=12x(x-2)\]${sc(R`(-\infty,0)|(0,2)|(2,\infty)`, R`f''(x)|+|-|+`, 'f|cu|cd|cu')}${ans(R`Up on \((-\infty,0)\), \((2,\infty)\); down on \((0,2)\)`)}` },
      { id: '7', tag: 'sketch', q: R`The inflection points.`, sol: ans(R`\((0,0)\) and \((2,-16)\)`) },
      { id: '8', tag: 'sketch', q: R`Sketch the curve of \(f\).`, sol: plotHTML('mB') }
    ] }
  ]
});

// =====================================================================================
PAPERS.push({
  id: 'mockC', order: 6.3, short: '★ Mock C', pick: 'Mock final, with a graph', marksPrinted: true, predicted: true,
  title: 'Mock Final C · 1447 template', sub: MOCK_SUB,
  intro: `<div class="note"><b>Mock C.</b> Has a graph-reading question, like 1447 T2 and both 1445 papers. Do it timed on Sunday 13 December.</div>`,
  qs: [
    { n: 1, marks: 4, head: 'Choose the only correct answer.', parts: [
      { id: '1', tag: 'ch1', q: R`The solution set of \(x^2-x-6>0\) is:`, opts: [R`\((-2,3)\)`, R`\((-\infty,-2)\cup(3,\infty)\)`, R`\((-\infty,-3)\cup(2,\infty)\)`, R`\([-2,3]\)`], ans: 1,
        sol: R`\[(x-3)(x+2)>0\]${sc(R`(-\infty,-2)|(-2,3)|(3,\infty)`, R`(x-3)(x+2)|+|-|+`)}${ans('(b)')}` },
      { id: '2', tag: 'ch1', q: R`If \(\sec\theta=2\) and \(\theta\) is in the first quadrant, then \(\sin\theta=\)`, opts: [R`\(\frac12\)`, R`\(\sqrt3\)`, R`\(\frac{2}{\sqrt3}\)`, R`\(\frac{\sqrt3}{2}\)`], ans: 3,
        sol: R`\[\cos\theta=\tfrac12\Rightarrow\sin\theta=\sqrt{1-\tfrac14}=\tfrac{\sqrt3}2\]${ans('(d)')}` },
      { id: '3', tag: 'lim', q: R`\(\displaystyle\lim_{x\to\infty}\frac{2x-1}{\sqrt{x^2+3}}=\)`, opts: [R`\(\infty\)`, R`\(1\)`, R`\(-2\)`, R`\(2\)`], ans: 3,
        sol: R`<p>For \(x>0\), \(\sqrt{x^2+3}=x\sqrt{1+\frac3{x^2}}\):</p>\[\frac{x(2-\frac1x)}{x\sqrt{1+\frac3{x^2}}}\to2\]${ans('(d)')}` },
      { id: '4', tag: 'deriv', q: R`If \(f(x)=\dfrac1x\), then \(f'''(x)=\)`, opts: [R`\(\frac6{x^4}\)`, R`\(-\frac6{x^4}\)`, R`\(-\frac2{x^3}\)`, R`\(\frac2{x^3}\)`], ans: 1,
        sol: R`\[f'=-x^{-2},\quad f''=2x^{-3},\quad f'''=-6x^{-4}\]${ans('(b)')}` },
      { id: '5', tag: 'cont', q: R`At \(x=0\), the function \(f(x)=|x|\) is:`, opts: ['differentiable', 'continuous but not differentiable', 'not continuous', 'undefined'], ans: 1,
        sol: R`<p>\(\lim_{x\to0}|x|=0=f(0)\), so continuous. One-sided derivatives are \(-1\) and \(1\): a corner.</p>${ans('(b)')}` },
      { id: '6', tag: 'mvt', q: R`The number \(c\) from the MVT for \(f(x)=x^2\) on \([0,2]\) is:`, opts: [R`\(1\)`, R`\(2\)`, R`\(\frac12\)`, R`\(\sqrt2\)`], ans: 0,
        sol: R`\[\frac{4-0}{2-0}=2=f'(c)=2c\Rightarrow c=1\]${ans('(a)')}` },
      { id: '7', tag: 'ext', q: R`The local minimum value of \(f(x)=x^2-6x+5\) is:`, opts: [R`\(5\)`, R`\(3\)`, R`\(-9\)`, R`\(-4\)`], ans: 3,
        sol: R`<p>\(f'=2x-6=0\Rightarrow x=3\). The <b>value</b> is \(f(3)=9-18+5=-4\) (3 is where it happens).</p>${ans('(d)')}` },
      { id: '8', tag: 'deriv', q: R`If \(y=\cos^{-1}\!\left(\frac x2\right)\), then \(\frac{dy}{dx}=\)`, opts: [R`\(-\frac{1}{\sqrt{4-x^2}}\)`, R`\(\frac{1}{\sqrt{4-x^2}}\)`, R`\(-\frac{1}{2\sqrt{1-x^2}}\)`, R`\(-\frac{2}{\sqrt{4-x^2}}\)`], ans: 0,
        sol: R`\[-\frac{\frac12}{\sqrt{1-\frac{x^2}4}}=-\frac{\frac12}{\frac12\sqrt{4-x^2}}\]${ans('(a)')}` }
    ] },
    { n: 2, marks: 6, parts: [
      { id: 'A', tag: 'ch1', q: R`Show that \(f(x)=1+\sqrt[3]{x+2}\) is one-to-one, then find \(f^{-1}(x)\).`,
        sol: R`<p>\(f(x_1)=f(x_2)\Rightarrow\sqrt[3]{x_1+2}=\sqrt[3]{x_2+2}\Rightarrow x_1+2=x_2+2\Rightarrow x_1=x_2\).</p>\[y-1=\sqrt[3]{x+2}\Rightarrow x=(y-1)^3-2\]${ans(R`\(f^{-1}(x)=(x-1)^3-2\)`)}` },
      { id: 'B', tag: 'ch1', q: R`If \(\cos x=\frac13\) and \(x\in[\frac{3\pi}2,2\pi]\), find \(\sin(2x)\).`,
        sol: R`<p>Quadrant IV ⇒ \(\sin x\lt 0\): \(\sin x=-\sqrt{1-\frac19}=-\frac{2\sqrt2}{3}\).</p>\[\sin2x=2\cdot\left(-\tfrac{2\sqrt2}3\right)\cdot\tfrac13\]${ans(R`\(-\frac{4\sqrt2}{9}\)`)}` },
      { id: 'C', tag: 'lim', q: R`Use the Squeeze Theorem to find \(\displaystyle\lim_{x\to0}x^4\cos\!\left(\frac2x\right)\).`,
        sol: R`<p>\(-1\le\cos\frac2x\le1\) and \(x^4\ge0\), so \(-x^4\le x^4\cos\frac2x\le x^4\). Both sides \(\to0\).</p>${ans('0')}` }
    ] },
    { n: 3, marks: 12, head: 'Evaluate each of the following limits (if they exist).', parts: [
      { id: '1', tag: 'lim', q: R`\[\lim_{x\to-1}\frac{x^2-1}{x^2+3x+2}\]`, sol: R`\[\frac{(x-1)(x+1)}{(x+1)(x+2)}=\frac{x-1}{x+2}\to\frac{-2}{1}\]${ans('−2')}` },
      { id: '2', tag: 'lim', q: R`\[\lim_{h\to0}\frac{(2+h)^3-8}{h}\]`, sol: R`\[\frac{8+12h+6h^2+h^3-8}{h}=12+6h+h^2\to12\]${ans('12')}` },
      { id: '3', tag: 'lim', q: R`\[\lim_{x\to0}\frac{2x-\sin3x}{x+\tan x}\]`, sol: R`<p>Divide by \(x\):</p>\[\frac{2-\frac{\sin3x}{x}}{1+\frac{\tan x}{x}}\to\frac{2-3}{1+1}\]${ans(R`\(-\frac12\)`)}` },
      { id: '4', tag: 'lim', q: R`\[\lim_{x\to0}\frac{\sqrt{x+9}-3}{\sqrt{x+4}-2}\]`,
        sol: R`<p>Conjugate on top <b>and</b> bottom: \(\sqrt{x+9}-3=\frac{x}{\sqrt{x+9}+3}\), \(\sqrt{x+4}-2=\frac{x}{\sqrt{x+4}+2}\).</p>\[\frac{\sqrt{x+4}+2}{\sqrt{x+9}+3}\to\frac46\]${ans(R`\(\frac23\)`)}` },
      { id: '5', tag: 'lim', q: R`\[\lim_{x\to\infty}\frac{x^3-2x}{4-x^2}\]`, sol: R`<p>Top degree 3 &gt; bottom degree 2, so no finite limit. Leading terms: \(\frac{x^3}{-x^2}=-x\to-\infty\).</p>${ans(R`\(-\infty\)`)}` },
      { id: '6', tag: 'lim', q: R`\[\lim_{x\to0}\frac{x+|x|}{x}\]`, sol: R`\[\lim_{x\to0^+}\frac{2x}{x}=2,\qquad\lim_{x\to0^-}\frac{x-x}{x}=0\]${ans('Does not exist')}` }
    ] },
    { n: 4, marks: 8, parts: [
      { id: 'A1', tag: 'graph', q: R`Use the graph of \(f\) on \([-4,4]\) below.${graphSVG('gmockC')}Find \(\displaystyle\lim_{x\to-1^-}f(x)\), \(\displaystyle\lim_{x\to-1^+}f(x)\) and \(f(-1)\). Does \(\displaystyle\lim_{x\to-1}f(x)\) exist?`,
        sol: R`<p>From the left the line climbs to the open circle at height 3. From the right the parabola starts at the filled dot \((-1,1)\).</p>${ans(R`\(3\), \(1\), \(f(-1)=1\). The limit does not exist (3 ≠ 1)`)}` },
      { id: 'A2', tag: 'graph', q: R`(Same graph.) Find the \(x\)-values in \((-4,4)\) where \(f\) is not continuous, and where \(f\) is not differentiable.`,
        sol: R`<ul><li>\(x=-1\): jump, so not continuous (and not differentiable).</li><li>\(x=2\): continuous, but a corner (slope 4 on the left, \(-2\) on the right).</li></ul>${ans(R`Not continuous: \(x=-1\). Not differentiable: \(x=-1\) and \(x=2\)`)}` },
      { id: 'A3', tag: 'graph', q: R`(Same graph.) Find the absolute maximum and absolute minimum values of \(f\) on \([-4,4]\).`,
        sol: R`<p>The highest point reached is \((2,4)\). Height 3 at \(x=-1\) is an open circle, never reached. The lowest height is 0.</p>${ans(R`Absolute max \(4\) (at \(x=2\)); absolute min \(0\) (at \(x=-4,\,0,\,4\))`)}` },
      { id: 'B', tag: 'tan', q: R`Find the equation of the tangent line of \(y=2\sin x+\cos x\) at \(x=0\).`,
        sol: R`\[y(0)=1,\quad y'=2\cos x-\sin x\Rightarrow m=2\]${ans(R`\(y=2x+1\)`)}` },
      { id: 'C1', tag: 'tan', q: R`\(s(t)=2t^3-15t^2+36t\) (meters, seconds). Velocity after 1 second?`, sol: R`\[v=6t^2-30t+36\Rightarrow v(1)=6-30+36\]${ans('12 m/s')}` },
      { id: 'C2', tag: 'tan', q: R`(Same particle.) Acceleration after 2 seconds?`, sol: R`\[a=12t-30\Rightarrow a(2)=-6\]${ans('−6 m/s²')}` }
    ] },
    { n: 5, marks: 12, parts: [
      { id: 'A', tag: 'mvt', q: R`Show that \(f(x)=x^3-x\) satisfies the conditions of the MVT on \([0,2]\), then find \(c\).`,
        sol: R`<p>Polynomial ⇒ continuous on \([0,2]\), differentiable on \((0,2)\).</p>\[\frac{f(2)-f(0)}{2-0}=\frac{6-0}{2}=3,\qquad f'(c)=3c^2-1=3\Rightarrow c^2=\tfrac43\]<p>\(c=-\frac{2}{\sqrt3}\) is outside \((0,2)\), so reject it.</p>${ans(R`\(c=\frac{2}{\sqrt3}=\frac{2\sqrt3}{3}\)`)}` },
      { id: 'B1', tag: 'deriv', q: R`Find \(\frac{dy}{dx}\): \(y=\sqrt x\,(x^2-1)\)`, sol: R`<p>Expand first: \(y=x^{5/2}-x^{1/2}\).</p>\[y'=\tfrac52x^{3/2}-\tfrac12x^{-1/2}\]${ans(R`\(\frac{5x^2-1}{2\sqrt x}\)`)}` },
      { id: 'B2', tag: 'deriv', q: R`Find \(\frac{dy}{dx}\): \(y=\cot(x^2)\)`, sol: ans(R`\(-2x\csc^2(x^2)\)`) },
      { id: 'B3', tag: 'deriv', q: R`Find \(\frac{dy}{dx}\): \(y=\sin^{-1}x+\cos^{-1}x\)`, sol: R`\[\frac{1}{\sqrt{1-x^2}}-\frac{1}{\sqrt{1-x^2}}=0\]${ans(R`\(0\)`)}<p class="muted">Because \(\sin^{-1}x+\cos^{-1}x=\frac\pi2\), a constant.</p>` },
      { id: 'B4', tag: 'deriv', q: R`Find \(\frac{dy}{dx}\): \(y\cos x=x^2+y^2\)`,
        sol: R`\[y'\cos x-y\sin x=2x+2yy'\Rightarrow y'(\cos x-2y)=2x+y\sin x\]${ans(R`\(\frac{dy}{dx}=\frac{2x+y\sin x}{\cos x-2y}\)`)}` },
      { id: 'C', tag: 'deriv', q: R`If \(y=\dfrac1{1+x}\), find \(y'''\).`, sol: R`\[y=(1+x)^{-1},\quad y'=-(1+x)^{-2},\quad y''=2(1+x)^{-3},\quad y'''=-6(1+x)^{-4}\]${ans(R`\(y'''=-\frac{6}{(1+x)^4}\)`)}` }
    ] },
    { n: 6, marks: 8, head: R`For the function \(f(x)=\dfrac{x}{x^2+1}\), find the following (if any). Domain: \(\mathbb R\).`, parts: [
      { id: '1', tag: 'sketch', q: R`\(x\)-intercept(s) and \(y\)-intercept(s)`, sol: ans(R`Both are \((0,0)\)`) },
      { id: '2', tag: 'sketch', q: R`Horizontal and vertical asymptote(s)`, sol: R`<p>Top degree 1 &lt; bottom degree 2 ⇒ HA \(y=0\). \(x^2+1\) is never 0 ⇒ no VA.</p>${ans(R`HA \(y=0\); no vertical asymptote`)}` },
      { id: '3', tag: 'sketch', q: R`The critical numbers of \(f\).`, sol: R`\[f'(x)=\frac{(x^2+1)-x\cdot2x}{(x^2+1)^2}=\frac{1-x^2}{(x^2+1)^2}=0\]${ans(R`\(x=-1,\ x=1\)`)}` },
      { id: '4', tag: 'sketch', q: R`The interval(s) on which \(f\) is increasing and decreasing.`, sol: R`${sc(R`(-\infty,-1)|(-1,1)|(1,\infty)`, R`f'(x)|-|+|-`, 'f|dec|inc|dec')}${ans(R`Increasing on \([-1,1]\); decreasing on \((-\infty,-1]\), \([1,\infty)\)`)}` },
      { id: '5', tag: 'sketch', q: R`The local extrema of \(f\).`, sol: ans(R`Local min \(f(-1)=-\frac12\); local max \(f(1)=\frac12\)`) },
      { id: '6', tag: 'sketch', q: R`The interval(s) on which \(f\) is concave upward or downward.`,
        sol: R`\[f''(x)=\frac{-2x(x^2+1)^2-(1-x^2)\cdot2(x^2+1)\cdot2x}{(x^2+1)^4}=\frac{-2x(x^2+1)-4x(1-x^2)}{(x^2+1)^3}=\frac{2x(x^2-3)}{(x^2+1)^3}\]${sc(R`(-\infty,-\sqrt3)|(-\sqrt3,0)|(0,\sqrt3)|(\sqrt3,\infty)`, R`f''(x)|-|+|-|+`, 'f|cd|cu|cd|cu')}${ans(R`Up on \((-\sqrt3,0)\), \((\sqrt3,\infty)\); down on \((-\infty,-\sqrt3)\), \((0,\sqrt3)\)`)}` },
      { id: '7', tag: 'sketch', q: R`The inflection points.`, sol: R`<p>\(f(\pm\sqrt3)=\frac{\pm\sqrt3}{4}\).</p>${ans(R`\((-\sqrt3,-\frac{\sqrt3}4)\), \((0,0)\), \((\sqrt3,\frac{\sqrt3}4)\)`)}` },
      { id: '8', tag: 'sketch', q: R`Sketch the curve of \(f\).`, sol: plotHTML('mC') }
    ] }
  ]
});

PAPERS.sort((a, b) => a.order - b.order);
