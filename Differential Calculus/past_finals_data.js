// Past finals data, part 1: 1447H (both terms). Loaded by past_finals.html.
// Uses helpers defined there: R (String.raw), ans(), sc(), graphSVG(), plotHTML().
const PAPERS = [];

// =====================================================================================
PAPERS.push({
  id: 'p1447-1', order: 7, short: '1447 T1', pick: 'Official paper · dress rehearsal', marksPrinted: true,
  title: 'Final Exam 1447H · First Semester', sub: 'The official KSU paper · 50 marks · 3 hours',
  intro: `<div class="note"><b>Save this one.</b> It is the real paper from your notes. Do it last, on Monday 14 December, as a full 3-hour dress rehearsal.</div>`,
  qs: [
    { n: 1, marks: 4, head: 'Choose the only correct answer from the following.', parts: [
      { id: '1', tag: 'ch1', q: R`The solution set of the inequality \(4x+3<11\) is:`,
        opts: [R`\(x<11\)`, R`\((-\infty,2)\)`, R`\([2,\infty)\)`, R`\(x>4\)`], ans: 1,
        sol: R`\[4x+3<11\Rightarrow 4x<8\Rightarrow x<2\] so the solution set is \((-\infty,2)\). ${ans('(b)')}` },
      { id: '2', tag: 'ch1', q: R`Given \(f(x)=4x+10\) and \(g(x)=\sqrt{x+2}\), what is the value of \(a\) for which \(f(g(a))=10\)?`,
        opts: ['\\(8\\)', '\\(4\\)', '\\(0\\)', '\\(-2\\)'], ans: 3,
        sol: R`\[f(g(a))=4\sqrt{a+2}+10=10\Rightarrow\sqrt{a+2}=0\Rightarrow a=-2\] ${ans('(d)')}` },
      { id: '3', tag: 'lim', q: R`Given that \(\displaystyle\lim_{x\to1}\frac{ax^2+bx-5}{x-1}=7\), the values of the constants \(a\) and \(b\) are:`,
        opts: [R`\(a=1,\ b=6\)`, R`\(a=4,\ b=-2\)`, R`\(a=2,\ b=3\)`, R`\(a=7,\ b=0\)`], ans: 2,
        sol: R`<p>The denominator \(\to0\), so for a finite limit the numerator must \(\to0\) too: \(a+b-5=0\), so \(b=5-a\).</p>
          \[ax^2+(5-a)x-5=(x-1)(ax+5)\Rightarrow\lim_{x\to1}(ax+5)=a+5=7\Rightarrow a=2,\ b=3\]
          <p class="muted">Shortcut: only option (c) has \(a+b=5\).</p>${ans('(c)')}` },
      { id: '4', tag: 'deriv', q: R`If \(\sin(xy)=\frac12\), then \(\dfrac{dx}{dy}\) is:`,
        opts: [R`\(-\frac{y}{x}\)`, R`\(\frac{y}{x}\)`, R`\(-\frac{x}{y}\)`, R`\(\frac{x}{y}\)`], ans: 2,
        sol: R`<p>Differentiate with respect to \(y\) (so \(x\) is the function):</p>
          \[\cos(xy)\Big(\frac{dx}{dy}\,y+x\Big)=0\]
          <p>\(\cos(xy)\neq0\) (because \(\sin(xy)=\frac12\)), so \(\frac{dx}{dy}=-\frac{x}{y}\).</p>
          <p class="muted">Trap: \(-\frac yx\) is \(\frac{dy}{dx}\), not \(\frac{dx}{dy}\).</p>${ans('(c)')}` },
      { id: '5', tag: 'deriv', q: R`If \(y=-\dfrac{1}{2x}\), then \(y''\) is:`,
        opts: [R`\(-\frac{1}{x^2}\)`, R`\(\frac{1}{x^3}\)`, R`\(\frac{1}{x^2}\)`, R`\(-\frac{1}{x^3}\)`], ans: 3,
        sol: R`\[y=-\tfrac12x^{-1},\quad y'=\tfrac12x^{-2},\quad y''=-x^{-3}=-\frac1{x^3}\] ${ans('(d)')}` },
      { id: '6', tag: 'ext', q: R`Let \(f(x)=x^3-3x\). How many critical numbers of \(f\) are there?`,
        opts: ['\\(-1\\)', '\\(3\\)', '\\(2\\)', '\\(1\\)'], ans: 2,
        sol: R`\[f'(x)=3x^2-3=0\Rightarrow x=\pm1\] Two critical numbers. ${ans('(c)')}` },
      { id: '7', tag: 'ext', q: R`The absolute maximum of \(f(x)=x^2+2\) on the interval \([-1,2]\) is:`,
        opts: ['\\(6\\)', '\\(2\\)', '\\(-3\\)', '\\(4\\)'], ans: 0,
        sol: R`<p>\(f'(x)=2x=0\Rightarrow x=0\). Check the critical number and both endpoints:</p>
          \[f(-1)=3,\quad f(0)=2,\quad f(2)=6\] The largest is \(6\). ${ans('(a)')}` },
      { id: '8', tag: 'deriv', q: R`If \(y=\sin^{-1}(2x)\), then \(\dfrac{dy}{dx}\) is:`,
        opts: [R`\(\frac{1}{1+2x^2}\)`, R`\(\frac{2}{\sqrt{1-4x^2}}\)`, R`\(\frac{2}{1+4x^2}\)`, R`\(\frac{1}{\sqrt{1-x^2}}\)`], ans: 1,
        sol: R`\[\frac{d}{dx}\sin^{-1}u=\frac{u'}{\sqrt{1-u^2}}=\frac{2}{\sqrt{1-(2x)^2}}=\frac{2}{\sqrt{1-4x^2}}\] ${ans('(b)')}` }
    ] },
    { n: 2, marks: 6, parts: [
      { id: 'A', tag: 'ch1', q: R`Determine whether the function \(f(x)=5+(2-x)^{1/7}\) is one-to-one or not.`,
        sol: R`<p>Let \(x_1,x_2\) be in the domain with \(f(x_1)=f(x_2)\):</p>
          \[5+(2-x_1)^{1/7}=5+(2-x_2)^{1/7}\Rightarrow(2-x_1)^{1/7}=(2-x_2)^{1/7}\]
          <p>Raise both sides to the 7th power: \(2-x_1=2-x_2\Rightarrow x_1=x_2\).</p>${ans(R`\(f\) is one-to-one`)}` },
      { id: 'B', tag: 'ch1', q: R`Let \(\tan68^\circ=\frac52\). Find the value of \(\tan23^\circ\).`,
        sol: R`<p>\(23^\circ=68^\circ-45^\circ\) and \(\tan45^\circ=1\):</p>
          \[\tan23^\circ=\frac{\tan68^\circ-\tan45^\circ}{1+\tan68^\circ\tan45^\circ}=\frac{\frac52-1}{1+\frac52}=\frac{\frac32}{\frac72}=\frac37\]${ans(R`\(\tan23^\circ=\frac37\)`)}` },
      { id: 'C', tag: 'cont', q: R`Use the Intermediate Value Theorem to show that \(f(x)=x^3-5x+2\) has a zero in the interval \([0,1]\).`,
        sol: R`<p>\(f\) is a polynomial, so it is continuous on \([0,1]\).</p>
          \[f(0)=2>0,\qquad f(1)=1-5+2=-2<0\]
          <p>Since \(0\) lies between \(f(1)\) and \(f(0)\), the IVT gives a number \(c\in(0,1)\) with \(f(c)=0\).</p>${ans('f has a zero in (0, 1)')}` }
    ] },
    { n: 3, marks: 12, head: 'Evaluate each of the following limits (if they exist).', parts: [
      { id: '1', tag: 'lim', q: R`\[\lim_{x\to0}\frac{1-\cos\pi}{\pi}\]`,
        sol: R`<p>Trap: there is no \(x\) in it. It is a constant.</p>\[\frac{1-\cos\pi}{\pi}=\frac{1-(-1)}{\pi}=\frac2\pi\]${ans(R`\(\frac{2}{\pi}\)`)}` },
      { id: '2', tag: 'lim', q: R`\[\lim_{x\to0}\frac{(3+x)^2-9}{x}\]`,
        sol: R`\[\frac{9+6x+x^2-9}{x}=\frac{x(6+x)}{x}=6+x\to6\]${ans('6')}` },
      { id: '3', tag: 'lim', q: R`\[\lim_{x\to1}\frac{1-x}{\sqrt x-1}\]`,
        sol: R`<p>\(\frac00\). Write \(1-x=-(x-1)=-(\sqrt x-1)(\sqrt x+1)\):</p>\[\lim_{x\to1}\frac{-(\sqrt x-1)(\sqrt x+1)}{\sqrt x-1}=\lim_{x\to1}-(\sqrt x+1)=-2\]${ans('−2')}` },
      { id: '4', tag: 'lim', q: R`\[\lim_{x\to0}\frac{x-\cos x+1}{2x+\sin x}\]`,
        sol: R`<p>\(\frac00\). Divide the top and bottom by \(x\):</p>\[\lim_{x\to0}\frac{1+\frac{1-\cos x}{x}}{2+\frac{\sin x}{x}}=\frac{1+0}{2+1}=\frac13\]${ans(R`\(\frac13\)`)}` },
      { id: '5', tag: 'lim', q: R`\[\lim_{x\to\infty}\frac{x^4-2x^5+x-1}{x^4-3x+x^5-2}\]`,
        sol: R`<p>Highest power is \(x^5\) on top and bottom: the limit is the ratio of the leading coefficients.</p>\[\lim_{x\to\infty}\frac{\frac1x-2+\frac1{x^4}-\frac1{x^5}}{\frac1x-\frac3{x^4}+1-\frac2{x^5}}=\frac{-2}{1}=-2\]${ans('−2')}` },
      { id: '6', tag: 'lim', q: R`\[\lim_{x\to\infty}\frac{\sin(x^2+1)}{x^2}\]`,
        sol: R`<p>Squeeze: \(-1\le\sin(x^2+1)\le1\), and \(x^2>0\), so</p>\[-\frac1{x^2}\le\frac{\sin(x^2+1)}{x^2}\le\frac1{x^2}\]<p>Both sides \(\to0\), so by the Squeeze Theorem the limit is \(0\).</p>${ans('0')}` }
    ] },
    { n: 4, marks: 8, parts: [
      { id: 'A', tag: 'cont', q: R`Find the values of \(a\) and \(b\) such that the function \[f(x)=\begin{cases}ax^3, & x\le2\\ x^2+b, & x>2\end{cases}\] is differentiable at \(x=2\).`,
        sol: R`<p><b>1. Continuous at 2</b> (differentiable ⇒ continuous): \(a(2)^3=2^2+b\Rightarrow 8a=4+b\).</p>
          <p><b>2. Slopes match at 2:</b> left \((ax^3)'=3ax^2\to12a\); right \((x^2+b)'=2x\to4\).</p>
          \[12a=4\Rightarrow a=\tfrac13,\qquad b=8a-4=\tfrac83-4=-\tfrac43\]${ans(R`\(a=\frac13,\ b=-\frac43\)`)}` },
      { id: 'B', tag: 'tan', q: R`Find the equation of the tangent line of \(y=2x^2-x\) at \(x=1\).`,
        sol: R`\[y(1)=2-1=1,\qquad y'=4x-1\Rightarrow m=y'(1)=3\]\[y-1=3(x-1)\Rightarrow y=3x-2\]${ans(R`\(y=3x-2\)`)}` },
      { id: 'C1', tag: 'tan', q: R`A particle moves in a straight line according to \(s(t)=2t^4-3t^2+2\) (\(t\) in seconds, \(s\) in feet). What is the velocity of the particle after 2 seconds?`,
        sol: R`\[v(t)=s'(t)=8t^3-6t\Rightarrow v(2)=64-12=52\]${ans('52 ft/s')}` },
      { id: 'C2', tag: 'tan', q: R`(Same particle, \(s(t)=2t^4-3t^2+2\).) What is the acceleration of the particle after 3 seconds?`,
        sol: R`\[a(t)=v'(t)=24t^2-6\Rightarrow a(3)=216-6=210\]${ans('210 ft/s²')}` }
    ] },
    { n: 5, marks: 12, parts: [
      { id: 'A', tag: 'mvt', q: R`Show that \(f(x)=x+\dfrac4x\) satisfies the conditions of Rolle's Theorem on the interval \([1,4]\), then find the number \(c\) that satisfies \(f'(c)=0\).`,
        sol: R`<p><b>1. Continuous on \([1,4]\):</b> \(f\) is rational and only undefined at \(x=0\notin[1,4]\).</p>
          <p><b>2. Differentiable on \((1,4)\):</b> \(f'(x)=1-\frac4{x^2}\) exists there.</p>
          <p><b>3. Equal end values:</b> \(f(1)=1+4=5\), \(f(4)=4+1=5\).</p>
          <p>So there is \(c\in(1,4)\) with \(f'(c)=0\): \(1-\frac4{c^2}=0\Rightarrow c^2=4\Rightarrow c=2\) (reject \(-2\notin(1,4)\)).</p>${ans(R`\(c=2\)`)}` },
      { id: 'B1', tag: 'deriv', q: R`Find \(\dfrac{dy}{dx}\): \(y=4x^5+8x+\sqrt5\)`,
        sol: R`<p>\(\sqrt5\) is a constant, so its derivative is 0.</p>\[y'=20x^4+8\]${ans(R`\(20x^4+8\)`)}` },
      { id: 'B2', tag: 'deriv', q: R`Find \(\dfrac{dy}{dx}\): \(\dfrac1y+\dfrac1x=6\)`,
        sol: R`\[-\frac{1}{y^2}\,y'-\frac{1}{x^2}=0\Rightarrow y'=-\frac{y^2}{x^2}\]${ans(R`\(\frac{dy}{dx}=-\frac{y^2}{x^2}\)`)}` },
      { id: 'B3', tag: 'deriv', q: R`Find \(\dfrac{dy}{dx}\): \(y=\sqrt[3]{x+x^2}\)`,
        sol: R`\[y=(x+x^2)^{1/3}\Rightarrow y'=\tfrac13(x+x^2)^{-2/3}(1+2x)=\frac{1+2x}{3\sqrt[3]{(x+x^2)^2}}\]${ans(R`\(\frac{1+2x}{3\sqrt[3]{(x+x^2)^2}}\)`)}` },
      { id: 'B4', tag: 'deriv', q: R`Find \(\dfrac{dy}{dx}\): \(y=\cos(x\sin x)\)`,
        sol: R`<p>Chain rule, then the product rule for \(x\sin x\):</p>\[y'=-\sin(x\sin x)\cdot(\sin x+x\cos x)\]${ans(R`\(-(\sin x+x\cos x)\sin(x\sin x)\)`)}` },
      { id: 'C', tag: 'deriv', q: R`Given that \(2\cos^2(xy)=1\), find \(y''\).`,
        sol: R`<p>Differentiate implicitly:</p>\[4\cos(xy)\cdot(-\sin(xy))\cdot(y+xy')=0\]
          <p>From \(2\cos^2(xy)=1\): \(\cos(xy)=\pm\frac1{\sqrt2}\) and \(\sin(xy)=\pm\frac1{\sqrt2}\), neither is 0. So \(y+xy'=0\Rightarrow y'=-\frac yx\).</p>
          \[y''=-\frac{x\,y'-y}{x^2}=-\frac{x\left(-\frac yx\right)-y}{x^2}=\frac{2y}{x^2}\]${ans(R`\(y''=\frac{2y}{x^2}\)`)}` }
    ] },
    { n: 6, marks: 8, head: R`For the function \(f(x)=\dfrac{x+1}{x+2}\), find the following (if any). Domain: \(x\neq-2\).`, parts: [
      { id: '1', tag: 'sketch', q: R`\(x\)-intercept(s) and \(y\)-intercept(s)`,
        sol: R`<p>\(y=0\Rightarrow x+1=0\Rightarrow x=-1\). \(\;x=0\Rightarrow y=\frac12\).</p>${ans(R`\((-1,0)\) and \((0,\tfrac12)\)`)}` },
      { id: '2', tag: 'sketch', q: R`Horizontal and vertical asymptote(s)`,
        sol: R`<p>HA: same degree on top and bottom, \(\lim_{x\to\pm\infty}f(x)=\frac11=1\).</p><p>VA: \(x+2=0\Rightarrow x=-2\) (numerator \(=-1\neq0\) there).</p>${ans(R`HA \(y=1\); VA \(x=-2\)`)}` },
      { id: '3', tag: 'sketch', q: R`The critical numbers of \(f\).`,
        sol: R`\[f'(x)=\frac{(1)(x+2)-(x+1)(1)}{(x+2)^2}=\frac{1}{(x+2)^2}\]<p>\(f'\) is never 0, and it is undefined only at \(x=-2\), which is not in the domain.</p>${ans('No critical numbers')}` },
      { id: '4', tag: 'sketch', q: R`The interval(s) on which \(f\) is increasing and decreasing.`,
        sol: R`${sc(R`(-\infty,-2)|(-2,\infty)`, R`f'(x)|+|+`, 'f|inc|inc')}${ans(R`Increasing on \((-\infty,-2)\) and \((-2,\infty)\); never decreasing`)}` },
      { id: '5', tag: 'sketch', q: R`The local extrema of \(f\).`,
        sol: R`<p>No critical numbers and \(f'\) never changes sign.</p>${ans('No local extrema')}` },
      { id: '6', tag: 'sketch', q: R`The interval(s) on which \(f\) is concave upward or downward.`,
        sol: R`\[f'(x)=(x+2)^{-2}\Rightarrow f''(x)=-2(x+2)^{-3}=\frac{-2}{(x+2)^3}\]${sc(R`(-\infty,-2)|(-2,\infty)`, R`f''(x)|+|-`, 'f|cu|cd')}${ans(R`Concave up on \((-\infty,-2)\); concave down on \((-2,\infty)\)`)}` },
      { id: '7', tag: 'sketch', q: R`The inflection points.`,
        sol: R`<p>Concavity changes only at \(x=-2\), which is not in the domain (it is the vertical asymptote).</p>${ans('No inflection points')}` },
      { id: '8', tag: 'sketch', q: R`Sketch the curve of \(f\).`,
        sol: R`<p>Use the asymptotes \(x=-2\), \(y=1\), the intercepts, "always increasing", and the concavity.</p>${plotHTML('k1447a')}` }
    ] }
  ]
});

// =====================================================================================
PAPERS.push({
  id: 'p1447-2', order: 5, short: '1447 T2', pick: 'Second term 1447', marksPrinted: true,
  title: 'Final Exam 1447H · Second Semester', sub: '50 marks · 3 hours (same mark split as Term 1)',
  intro: `<div class="note"><b>Your teacher sent this paper.</b> It's the newest real final. Do it on the printed copy, with a pen, timed, before your teacher goes over it in class. Don't open these solutions first.</div>`,
  qs: [
    { n: 1, marks: 4, head: 'Choose the correct answer.', parts: [
      { id: '1', tag: 'ch1', q: R`The solution set of the inequality \(2x+3\le5\) is:`,
        opts: [R`\(x>1\)`, R`\((-\infty,1]\)`, R`\([1,\infty)\)`, R`\(x<-1\)`], ans: 1,
        sol: R`\[2x\le2\Rightarrow x\le1\Rightarrow(-\infty,1]\]${ans('(b)')}` },
      { id: '2', tag: 'tan', q: R`The slope of the tangent line to \(y=\dfrac4x\) at \(x=2\) is:`,
        opts: ['\\(-1\\)', '\\(1\\)', '\\(2\\)', '\\(-2\\)'], ans: 0,
        sol: R`\[y'=-\frac4{x^2}\Rightarrow y'(2)=-\frac44=-1\]${ans('(a)')}` },
      { id: '3', tag: 'lim', q: 'Which of the following functions has no horizontal asymptote?',
        opts: [R`\(f(x)=\frac{x^2}{x^2-1}\)`, R`\(g(x)=\frac{x^2}{x^3-1}\)`, R`\(h(x)=\frac{x^3}{x^2-1}\)`, R`\(r(x)=\frac{x^3}{1+x^3}\)`], ans: 2,
        sol: R`<p>No HA when the degree on top is bigger than on the bottom: only \(h\) (3 &gt; 2). (\(f\to1\), \(g\to0\), \(r\to1\).)</p>${ans('(c)')}` },
      { id: '4', tag: 'deriv', q: R`If \(y=\sin^2x\), then \(\dfrac{dy}{dx}\) is equal to:`,
        opts: [R`\(\cos2x\)`, R`\(\sin2x\)`, R`\(2\cos x\)`, R`\(-2\sin x\cos x\)`], ans: 1,
        sol: R`\[y'=2\sin x\cos x=\sin2x\]${ans('(b)')}` },
      { id: '5', tag: 'deriv', q: R`If \(f(x)=\tan^2\!\left(\cos\frac\pi2\right)\), then \(f'(x)\) is:`,
        opts: [R`\(2\tan(\sin\frac\pi2)\)`, R`\(1\)`, R`\(0\)`, R`\(2\sec^2(\sin\frac\pi2)\)`], ans: 2,
        sol: R`<p>Trap: there is no \(x\). \(\cos\frac\pi2=0\), so \(f(x)=\tan^2 0=0\), a constant.</p>${ans('(c) 0')}` },
      { id: '6', tag: 'cont', q: R`The function \(f(x)=\dfrac{x-1}{x^2-2x-3}\) is discontinuous at \(x=\)`,
        opts: [R`\(1,-3\)`, R`\(1,-2\)`, R`\(-1,2\)`, R`\(-1,3\)`], ans: 3,
        sol: R`\[x^2-2x-3=(x-3)(x+1)=0\Rightarrow x=-1,\ 3\]${ans('(d)')}` },
      { id: '7', tag: 'lim', q: R`If \(\lim\limits_{x\to\infty}(xf(x))=8\) and \(f(x)\) is defined for all \(x>0\), then \(\lim\limits_{x\to\infty}f(x)\) is equal to:`,
        opts: ['\\(8\\)', '\\(1\\)', '\\(0\\)', '\\(\\infty\\)'], ans: 2,
        sol: R`\[f(x)=xf(x)\cdot\frac1x\Rightarrow\lim_{x\to\infty}f(x)=8\cdot0=0\]${ans('(c)')}` },
      { id: '8', tag: 'ext', q: R`The absolute maximum of \(f(x)=\dfrac1{x^2}\) on the interval \([1,4]\) is:`,
        opts: ['\\(16\\)', '\\(4\\)', '\\(8\\)', '\\(1\\)'], ans: 3,
        sol: R`<p>\(f'(x)=-\frac2{x^3}<0\) on \([1,4]\), so \(f\) is decreasing and the max is at the left end: \(f(1)=1\). (\(f(4)=\frac1{16}\).)</p>${ans('(d)')}` }
    ] },
    { n: 2, marks: 6, parts: [
      { id: 'A', tag: 'ch1', q: R`Given that \(f(x)=\dfrac{x+1}{x-1}\) is a one-to-one function, find \(f^{-1}(x)\).`,
        sol: R`\[y=\frac{x+1}{x-1}\Rightarrow yx-y=x+1\Rightarrow x(y-1)=y+1\Rightarrow x=\frac{y+1}{y-1}\]<p>Swap \(x\) and \(y\):</p>${ans(R`\(f^{-1}(x)=\frac{x+1}{x-1},\ x\neq1\)`)}<p class="muted">\(f\) is its own inverse.</p>` },
      { id: 'B', tag: 'ch1', q: R`If \(\sin A+\cos A=\frac43\), find the value of \(\tan A+\cot A\).`,
        sol: R`<p>Square both sides:</p>\[\sin^2A+2\sin A\cos A+\cos^2A=\tfrac{16}9\Rightarrow1+2\sin A\cos A=\tfrac{16}9\Rightarrow\sin A\cos A=\tfrac7{18}\]
          \[\tan A+\cot A=\frac{\sin A}{\cos A}+\frac{\cos A}{\sin A}=\frac{\sin^2A+\cos^2A}{\sin A\cos A}=\frac{1}{7/18}=\frac{18}7\]${ans(R`\(\frac{18}{7}\)`)}` },
      { id: 'C', tag: 'mvt', q: R`Show that \(f(x)=\frac13(x^3+x-4)\) satisfies the conditions of the Mean Value Theorem on \([-1,3]\), then find a number \(c\) that satisfies the conclusion.`,
        sol: R`<p>\(f\) is a polynomial, so it is continuous on \([-1,3]\) and differentiable on \((-1,3)\).</p>
          \[f(3)=\tfrac{27+3-4}{3}=\tfrac{26}3,\quad f(-1)=\tfrac{-1-1-4}3=-2,\quad\frac{f(3)-f(-1)}{3-(-1)}=\frac{\frac{26}3+2}{4}=\frac83\]
          \[f'(x)=x^2+\tfrac13=\tfrac83\Rightarrow c^2=\tfrac73\Rightarrow c=\pm\sqrt{\tfrac73}\]
          <p>Only \(c=\sqrt{7/3}\approx1.53\) is in \((-1,3)\).</p>${ans(R`\(c=\sqrt{\tfrac73}=\tfrac{\sqrt{21}}3\)`)}` }
    ] },
    { n: 3, marks: 12, head: 'Evaluate each of the following limits (if they exist).', parts: [
      { id: '1', tag: 'lim', q: R`\[\lim_{x\to-1}\frac{x^2+x}{x^2+1}\]`, sol: R`<p>Direct substitution works (bottom \(\neq0\)):</p>\[\frac{1-1}{1+1}=0\]${ans('0')}` },
      { id: '2', tag: 'lim', q: R`\[\lim_{x\to-2}\frac{-2x^2+8}{x^3+2x^2}\]`,
        sol: R`\[\frac{-2(x-2)(x+2)}{x^2(x+2)}=\frac{-2(x-2)}{x^2}\to\frac{-2(-4)}{4}=2\]${ans('2')}` },
      { id: '3', tag: 'lim', q: R`\[\lim_{x\to\infty}\frac{\sin x+\cos x}{x^2}\]`,
        sol: R`<p>\(-2\le\sin x+\cos x\le2\), so \(-\frac2{x^2}\le\frac{\sin x+\cos x}{x^2}\le\frac2{x^2}\). Both sides \(\to0\), so by the Squeeze Theorem:</p>${ans('0')}` },
      { id: '4', tag: 'lim', q: R`\[\lim_{x\to\infty}\frac{5x^4+5}{(x^2-1)(2x^3+3)}\]`,
        sol: R`<p>The bottom has degree 5, the top degree 4. Divide by \(x^5\):</p>\[\frac{\frac5x+\frac5{x^5}}{\left(1-\frac1{x^2}\right)\left(2+\frac3{x^3}\right)}\to\frac{0}{2}=0\]${ans('0')}` },
      { id: '5', tag: 'lim', q: R`\[\lim_{x\to0}\left(\frac{1}{x\sqrt{1+x}}-\frac1x\right)\]`,
        sol: R`\[\frac{1-\sqrt{1+x}}{x\sqrt{1+x}}\cdot\frac{1+\sqrt{1+x}}{1+\sqrt{1+x}}=\frac{-x}{x\sqrt{1+x}\,(1+\sqrt{1+x})}=\frac{-1}{\sqrt{1+x}\,(1+\sqrt{1+x})}\to\frac{-1}{1\cdot2}\]${ans(R`\(-\frac12\)`)}` },
      { id: '6', tag: 'lim', q: R`\[\lim_{x\to\frac\pi4}\frac{x-\frac\pi4}{\tan x-1}\]`,
        sol: R`<p>\(\tan x-1=\frac{\sin x-\cos x}{\cos x}\) and \(\sin x-\cos x=\sqrt2\sin\!\left(x-\frac\pi4\right)\). Let \(u=x-\frac\pi4\to0\):</p>
          \[\frac{x-\frac\pi4}{\tan x-1}=\frac{u}{\sin u}\cdot\frac{\cos x}{\sqrt2}\to1\cdot\frac{\sqrt2/2}{\sqrt2}=\frac12\]${ans(R`\(\frac12\)`)}` }
    ] },
    { n: 4, marks: 8, parts: [
      { id: 'A1', tag: 'graph', q: R`Use the graph of \(f(x)\) below.${graphSVG('g1447b')}Find the domain of \(f(x)\). Express your answer in interval notation.`,
        sol: R`<p>\(f\) is defined everywhere except at the vertical asymptote \(x=6\) (there is a dot at \(x=-2\) and at \(x=1\), so those are in the domain).</p>${ans(R`\((-\infty,6)\cup(6,\infty)\)`)}` },
      { id: 'A2', tag: 'graph', q: R`(Same graph.) Determine the interval(s) on which \(f(x)\) is continuous and differentiable.`,
        sol: R`<ul><li>\(x=-2\): jump (left side \(\to4\), \(f(-2)=1\)) ⇒ not continuous.</li><li>\(x=1\): hole at \((1,4)\) but \(f(1)=-4\) ⇒ not continuous.</li><li>\(x=6\): vertical asymptote.</li><li>\(x=4\): sharp corner ⇒ continuous but not differentiable.</li></ul>${ans(R`\((-\infty,-2)\cup(-2,1)\cup(1,4)\cup(4,6)\cup(6,\infty)\)`)}` },
      { id: 'A3', tag: 'graph', q: R`(Same graph.) List all \(x\)-values where \(f(x)\) is continuous but not differentiable.`,
        sol: R`<p>\(\lim_{x\to4^-}f=\lim_{x\to4^+}f=f(4)=1\), so \(f\) is continuous at 4, but the graph has a corner there.</p>${ans(R`\(x=4\)`)}` },
      { id: 'B', tag: 'tan', q: R`Find the equation of the tangent line of \(y=x^2-x-2\) at \(x=2\).`,
        sol: R`\[y(2)=4-2-2=0,\quad y'=2x-1\Rightarrow m=3\]\[y-0=3(x-2)\Rightarrow y=3x-6\]${ans(R`\(y=3x-6\)`)}` },
      { id: 'C1', tag: 'tan', q: R`A particle moves according to \(s(t)=t(t-4)^2,\ t\ge0\) (\(t\) in seconds, \(s\) in feet). What is the velocity after 2 seconds?`,
        sol: R`\[v(t)=(t-4)^2+2t(t-4)=(t-4)(3t-4)=3t^2-16t+16\]\[v(2)=(-2)(2)=-4\]${ans('−4 ft/s (moving backwards)')}` },
      { id: 'C2', tag: 'tan', q: R`(Same particle.) What is the acceleration after 3 seconds?`,
        sol: R`\[a(t)=v'(t)=6t-16\Rightarrow a(3)=2\]${ans('2 ft/s²')}` }
    ] },
    { n: 5, marks: 12, head: R`Find \(\dfrac{dy}{dx}\) for each of the following. Write your answer in the simplest form.`, parts: [
      { id: '1', tag: 'deriv', q: R`\(y=4x^4-x^2+8x+\pi^2\)`, sol: R`<p>\(\pi^2\) is a constant.</p>${ans(R`\(16x^3-2x+8\)`)}` },
      { id: '2', tag: 'deriv', q: R`\(y=(x^3+4)(x^2-5x)\)`,
        sol: R`\[y'=3x^2(x^2-5x)+(x^3+4)(2x-5)=3x^4-15x^3+2x^4-5x^3+8x-20\]${ans(R`\(5x^4-20x^3+8x-20\)`)}` },
      { id: '3', tag: 'deriv', q: R`\(y=\tan^{-1}\!\left(\dfrac x2\right)\)`,
        sol: R`\[y'=\frac{\frac12}{1+\frac{x^2}4}=\frac{\frac12}{\frac{4+x^2}{4}}=\frac{2}{4+x^2}\]${ans(R`\(\frac{2}{x^2+4}\)`)}` },
      { id: '4', tag: 'deriv', q: R`\(y=\dfrac{\sin\pi x}{\cos\pi x+\sin\pi x}\)`,
        sol: R`\[y'=\frac{\pi\cos\pi x(\cos\pi x+\sin\pi x)-\sin\pi x(-\pi\sin\pi x+\pi\cos\pi x)}{(\cos\pi x+\sin\pi x)^2}=\frac{\pi(\cos^2\pi x+\sin^2\pi x)}{(\cos\pi x+\sin\pi x)^2}\]<p>and \((\cos\pi x+\sin\pi x)^2=1+\sin2\pi x\).</p>${ans(R`\(\frac{\pi}{(\cos\pi x+\sin\pi x)^2}=\frac{\pi}{1+\sin2\pi x}\)`)}` },
      { id: '5', tag: 'deriv', q: R`\(y=\sec^2x+\tan^2x\)`,
        sol: R`\[y'=2\sec x\cdot\sec x\tan x+2\tan x\cdot\sec^2x=4\sec^2x\tan x\]${ans(R`\(4\sec^2x\tan x\)`)}` },
      { id: '6', tag: 'deriv', q: R`\(y^5+x^2y^3=2+x^2y\)`,
        sol: R`\[5y^4y'+2xy^3+3x^2y^2y'=2xy+x^2y'\]\[y'(5y^4+3x^2y^2-x^2)=2xy-2xy^3\]${ans(R`\(\frac{dy}{dx}=\frac{2xy-2xy^3}{5y^4+3x^2y^2-x^2}\)`)}` }
    ] },
    { n: 6, marks: 8, head: R`For the function \(f(x)=\dfrac{x-2}{x-3}\), find the following (if any). Domain: \(x\neq3\).`, parts: [
      { id: '1', tag: 'sketch', q: R`\(x\)-intercept(s) and \(y\)-intercept(s)`, sol: R`<p>\(y=0\Rightarrow x=2\). \(x=0\Rightarrow y=\frac{-2}{-3}=\frac23\).</p>${ans(R`\((2,0)\) and \((0,\tfrac23)\)`)}` },
      { id: '2', tag: 'sketch', q: R`Horizontal and vertical asymptote(s)`, sol: R`<p>HA: equal degrees, ratio \(\frac11\). VA: \(x-3=0\) with numerator \(1\neq0\).</p>${ans(R`HA \(y=1\); VA \(x=3\)`)}` },
      { id: '3', tag: 'sketch', q: R`The critical numbers of \(f\).`,
        sol: R`\[f'(x)=\frac{(x-3)-(x-2)}{(x-3)^2}=\frac{-1}{(x-3)^2}\]<p>Never 0; undefined only at \(x=3\notin D_f\).</p>${ans('No critical numbers')}` },
      { id: '4', tag: 'sketch', q: R`The interval(s) on which \(f\) is increasing and decreasing.`, sol: R`${sc(R`(-\infty,3)|(3,\infty)`, R`f'(x)|-|-`, 'f|dec|dec')}${ans(R`Decreasing on \((-\infty,3)\) and \((3,\infty)\); never increasing`)}` },
      { id: '5', tag: 'sketch', q: R`The local extrema of \(f\).`, sol: ans('No local extrema') },
      { id: '6', tag: 'sketch', q: R`The interval(s) on which \(f\) is concave upward or downward, and any inflection points.`,
        sol: R`\[f''(x)=\frac{2}{(x-3)^3}\]${sc(R`(-\infty,3)|(3,\infty)`, R`f''(x)|-|+`, 'f|cd|cu')}${ans(R`Concave down on \((-\infty,3)\), up on \((3,\infty)\); no inflection point (\(3\notin D_f\))`)}` },
      { id: '7', tag: 'sketch', q: R`Sketch the curve of \(f\).`, sol: plotHTML('k1447b') }
    ] }
  ]
});
