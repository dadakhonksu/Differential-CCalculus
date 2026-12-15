# Math 101 Midterm — Formulas & Trap Sheet

> [!TIP]
> Designed specifically for your KSU Math 101 Midterm tomorrow at **8:00 AM**. Read every **TRAP** carefully—most lost marks come from sign flips, excluded endpoints, and inverse-trig ranges.

---

## 1. Number Classification ($\mathbb{Q}$ vs. $\mathbb{I}$)

- **Rational ($\mathbb{Q}$):** Integers, terminating decimals, repeating decimals ($0.\overline{3} = \frac{1}{3}$), $\sqrt{\text{perfect square}}$, $\ln(1)=0$, $\log_{10}(100)=2$.
- **Irrational ($\mathbb{I}$):** $\pi, e, \sqrt{2}, \sqrt{3}, \dots$ (non-perfect squares), non-terminating non-repeating decimals.
- **Closure:**
  - $\text{Rational} \pm \text{Rational} = \text{Rational}$
  - $\text{Rational} + \text{Irrational} = \text{Irrational}$
  - $(\text{Non-zero Rational}) \times \text{Irrational} = \text{Irrational}$

> [!WARNING]
> **Traps:**
> - $0 \times \pi = 0$ is **Rational**!
> - $\text{Irrational} + \text{Irrational}$ or $\text{Irrational} \times \text{Irrational}$ **can be Rational**! Example: $(2 + \sqrt{3}) + (2 - \sqrt{3}) = 4$, and $\sqrt{2} \cdot \sqrt{8} = \sqrt{16} = 4$.
> - $\sqrt{x^2} = |x|$ (not $x$).

---

## 2. Inequalities & Absolute Value (1.1)

- **Flip the inequality sign** when multiplying/dividing by a **negative** number, or taking reciprocals of same-sign terms.
- **Absolute Value Splitting:**
  - $|u| < a \iff -a < u < a$ (bounded interval)
  - $|u| > a \iff u < -a \;\text{ or }\; u > a$ (two rays)
- **Rational Inequalities $\frac{P(x)}{Q(x)} \ge 0$:**
  1. Move everything to one side and combine into **one fraction** $\frac{P(x)}{Q(x)} \lesseqgtr 0$.
  2. Find zeros of $P(x)$ and $Q(x)$, then make a **sign chart**.
  3. **Numerator roots:** include `[ ]` for $\le, \ge$; exclude `( )` for $<, >$.
  4. **Denominator roots:** **ALWAYS exclude `( )`**, even for $\le$ or $\ge$!

> [!WARNING]
> **Traps:**
> - **NEVER cross-multiply** by a variable expression $Q(x)$—you don't know if $Q(x)$ is positive or negative!
> - **Zero/Negative RHS:**
>   - $|u| < 0 \implies \emptyset$
>   - $|u| \le 0 \implies u = 0$ (a single number, NOT $\emptyset$!)
>   - $|u| \ge -3 \implies (-\infty, \infty)$ (always true!)
>   - $|u| < -3 \implies \emptyset$
> - **Even-power factors** like $(x - 2)^2$: never change sign! At $x = 2$ it equals $0$—check separately whether $x = 2$ is allowed (numerator) or forbidden (denominator).

---

## 3. Functions, Domains, Compositions & Symmetry (1.2)

- **Domain Rules:**
  - Denominator $\neq 0$
  - Even root $\sqrt[\text{even}]{u} \implies u \ge 0$ (if in denominator: $u > 0$ strictly)
  - Odd root $\sqrt[3]{u} \implies$ all $\mathbb{R}$ (only avoid denominator $= 0$)
  - $\ln(u)$ or $\log(u) \implies u > 0$
- **Combined Operations:** $\text{Dom}(f \pm g) = \text{Dom}(f \cdot g) = \text{Dom}(f) \cap \text{Dom}(g)$, and $\text{Dom}(f/g) = \text{Dom}(f) \cap \text{Dom}(g) \cap \{x \mid g(x) \neq 0\}$.
  *(Trap: if $f(x) = \sqrt{x}$, then $(f \cdot f)(x) = x$, but its domain is STILL $[0, \infty)$, NOT $\mathbb{R}$!)*
- **Composition:** $(f \circ g)(x) = f(g(x))$
  $$\text{Dom}(f \circ g) = \{ x \in \text{Dom}(g) \mid g(x) \in \text{Dom}(f) \}$$
- **Even vs. Odd:**
  - **Even:** $f(-x) = f(x)$ (symmetric about $y$-axis)
  - **Odd:** $f(-x) = -f(x)$ (symmetric about origin; if $0 \in \text{Dom}(f)$, then $f(0) = 0$)
  - $\text{Even} \cdot \text{Even} = \text{Even}$, $\;\text{Odd} \cdot \text{Odd} = \text{Even}$, $\;\text{Even} \cdot \text{Odd} = \text{Odd}$.

> [!WARNING]
> **Trap:** Never simplify $(f \circ g)(x)$ *before* finding its domain!
> Example: If $f(x) = x^2$ and $g(x) = \sqrt{x}$, then $f(g(x)) = (\sqrt{x})^2 = x$, but $\text{Dom}(f \circ g) = [0, \infty)$, NOT $\mathbb{R}$.

---

## 4. One-to-One Functions & Inverses (1.3)

- **Horizontal Line Test:** $f$ is 1-to-1 $\iff f(a) = f(b) \implies a = b$ (or $f$ is strictly increasing/decreasing on its domain).
- **Finding $f^{-1}(x)$:** Set $y = f(x) \to$ solve for $x$ in terms of $y \to$ swap $x$ and $y$.
- **Domain / Range Swap:**
  $$\text{Dom}(f^{-1}) = \text{Range}(f), \qquad \text{Range}(f^{-1}) = \text{Dom}(f)$$
- **Cancellation:**
  - $f^{-1}(f(x)) = x$ for $x \in \text{Dom}(f)$
  - $f(f^{-1}(x)) = x$ for $x \in \text{Dom}(f^{-1})$

> [!WARNING]
> **Trap:** $f^{-1}(x)$ is the **inverse function**, NOT the reciprocal $\frac{1}{f(x)} = [f(x)]^{-1}$.

---

## 5. Trigonometry & Inverse Trigonometry (1.4)

### Quadrantal Angles ("The Quarters": $0, \frac{\pi}{2}, \pi, \frac{3\pi}{2}, 2\pi$)
Think of the unit circle coordinates $(\cos\theta, \sin\theta)$:

| Angle | Degrees | Point $(\cos\theta, \sin\theta)$ | $\cos\theta$ | $\sin\theta$ | $\tan\theta = \frac{\sin}{\cos}$ |
| :--- | :---: | :---: | :---: | :---: | :---: |
| $0$ or $2\pi$ | $0^\circ$ / $360^\circ$ | $(1, 0)$ | $1$ | $0$ | $0$ |
| $\frac{\pi}{2}$ | $90^\circ$ | $(0, 1)$ | $0$ | $1$ | undef. |
| $\pi$ | $180^\circ$ | $(-1, 0)$ | $-1$ | $0$ | $0$ |
| $\frac{3\pi}{2}$ | $270^\circ$ | $(0, -1)$ | $0$ | $-1$ | undef. |

### Q1 Exact Values (The $\frac{\sqrt{0..4}}{2}$ Memorization Trick)
Count $0, 1, 2, 3, 4$ inside $\frac{\sqrt{\;\;}}{2}$ for $\sin$, and reverse it for $\cos$:

| $\theta$ | $0$ ($0^\circ$) | $\frac{\pi}{6}$ ($30^\circ$) | $\frac{\pi}{4}$ ($45^\circ$) | $\frac{\pi}{3}$ ($60^\circ$) | $\frac{\pi}{2}$ ($90^\circ$) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| $\sin\theta$ | $\frac{\sqrt{0}}{2} = 0$ | $\frac{\sqrt{1}}{2} = \frac{1}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{\sqrt{3}}{2}$ | $\frac{\sqrt{4}}{2} = 1$ |
| $\cos\theta$ | $\frac{\sqrt{4}}{2} = 1$ | $\frac{\sqrt{3}}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{\sqrt{1}}{2} = \frac{1}{2}$ | $\frac{\sqrt{0}}{2} = 0$ |
| $\tan\theta$ | $0$ | $\frac{1}{\sqrt{3}} = \frac{\sqrt{3}}{3}$ | $1$ | $\sqrt{3}$ | undef. |

### All 4 Quadrants (Reference Angles + ASTC)
- **ASTC (All Students Take Calculus):** Q1: All $+$, Q2: $\sin/\csc +$, Q3: $\tan/\cot +$, Q4: $\cos/\sec +$.
- **Reference Angle $\theta_{\text{ref}}$:**
  - **Q2** ($\frac{\pi}{2} < \theta < \pi$): $\theta_{\text{ref}} = \pi - \theta$ (e.g., $120^\circ \to 60^\circ$, $135^\circ \to 45^\circ$, $150^\circ \to 30^\circ$)
  - **Q3** ($\pi < \theta < \frac{3\pi}{2}$): $\theta_{\text{ref}} = \theta - \pi$ (e.g., $210^\circ \to 30^\circ$, $225^\circ \to 45^\circ$, $240^\circ \to 60^\circ$)
  - **Q4** ($\frac{3\pi}{2} < \theta < 2\pi$): $\theta_{\text{ref}} = 2\pi - \theta$ (e.g., $300^\circ \to 60^\circ$, $315^\circ \to 45^\circ$, $330^\circ \to 30^\circ$)
- **Negative Angles (Even/Odd):** $\cos(-\theta) = \cos\theta$ (even), $\;\sin(-\theta) = -\sin\theta$ (odd), $\;\tan(-\theta) = -\tan\theta$ (odd).
- **Periodicity:** Add/subtract $2\pi$ ($360^\circ$) for $\sin, \cos$; add/subtract $\pi$ ($180^\circ$) for $\tan$.

### Key Identities
- $\sin^2\theta + \cos^2\theta = 1$, $\quad 1 + \tan^2\theta = \sec^2\theta$, $\quad 1 + \cot^2\theta = \csc^2\theta$
- $\sin(\alpha \pm \beta) = \sin\alpha\cos\beta \pm \cos\alpha\sin\beta$
- $\cos(\alpha \pm \beta) = \cos\alpha\cos\beta \mp \sin\alpha\sin\beta$ *(note the flipped sign!)*
- $\sin(2\theta) = 2\sin\theta\cos\theta$
- $\cos(2\theta) = \cos^2\theta - \sin^2\theta = 1 - 2\sin^2\theta = 2\cos^2\theta - 1$
- **Power-Reduction & Half-Angle:**
  - $\sin^2\theta = \dfrac{1 - \cos 2\theta}{2}$, $\qquad \cos^2\theta = \dfrac{1 + \cos 2\theta}{2}$
  - $\dfrac{1 - \cos x}{\sin x} = \dfrac{\sin x}{1 + \cos x} = \tan\!\left(\dfrac{x}{2}\right)$ *(multiply top & bottom by $1 + \cos x$)*

### Principal Ranges of Inverse Trig
| Function | Domain | Principal Range | Quadrants |
| :--- | :---: | :---: | :---: |
| $\sin^{-1}(x)$ | $[-1, 1]$ | $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ | Q1 ($+$), Q4 ($-$) |
| $\cos^{-1}(x)$ | $[-1, 1]$ | $[0, \pi]$ | Q1 ($+$), Q2 ($-$) |
| $\tan^{-1}(x)$ | $(-\infty, \infty)$ | $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ | Q1 ($+$), Q4 ($-$) |

- **Triangle Identities:** $\sin(\cos^{-1} x) = \sqrt{1 - x^2}$, $\;\cos(\sin^{-1} x) = \sqrt{1 - x^2}$, $\;\sec(\tan^{-1} x) = \sqrt{1 + x^2}$.

> [!WARNING]
> **Traps:**
> - **Out-of-range cancellation:** $\sin^{-1}\!\left(\sin\frac{5\pi}{6}\right) \neq \frac{5\pi}{6}$! Because $\frac{5\pi}{6} \notin \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, rewrite $\sin\frac{5\pi}{6} = \sin\frac{\pi}{6} \implies \frac{\pi}{6}$.
> - **Negative inputs:** $\cos^{-1}(-\frac{1}{2}) = \frac{2\pi}{3}$ (Q2, positive angle!), whereas $\sin^{-1}(-\frac{1}{2}) = -\frac{\pi}{6}$ and $\tan^{-1}(-1) = -\frac{\pi}{4}$ (Q4, negative angle!).
> - For compound expressions like $\cos(\tan^{-1}(-1) - \cos^{-1}(2/5))$, name $\alpha = \tan^{-1}(-1)$ (Q4) and $\beta = \cos^{-1}(2/5)$ (Q1), draw right triangles to get $\sin, \cos$ of each, then apply $\cos(\alpha - \beta)$.

---

## 6. Finite Limits & Trig Limits (2.1 – 2.2)

- **Always try direct substitution first!** Only factor, rationalize (conjugate), or use trig identities if you get $\frac{0}{0}$.
- **Existence:** $\lim_{x\to a} f(x) = L \iff \lim_{x\to a^-} f(x) = \lim_{x\to a^+} f(x) = L$.
- **Trig Limits (as $u \to 0$):**
  $$\lim_{u\to 0}\frac{\sin u}{u} = 1, \qquad \lim_{u\to 0}\frac{\tan u}{u} = 1, \qquad \lim_{u\to 0}\frac{1 - \cos u}{u} = 0, \qquad \lim_{u\to 0}\frac{1 - \cos u}{u^2} = \frac{1}{2}$$
  *(Classic KSU problem: $\lim_{x\to 0}\frac{\tan x - \sin x}{x^3} = \lim_{x\to 0}\frac{\sin x}{x}\cdot\frac{1-\cos x}{x^2}\cdot\frac{1}{\cos x} = 1\cdot\frac{1}{2}\cdot 1 = \frac{1}{2}$.)*
- **Squeeze Theorem:** If $g(x) \le f(x) \le h(x)$ near $a$ and $\lim_{x\to a} g(x) = \lim_{x\to a} h(x) = L$, then $\lim_{x\to a} f(x) = L$.
  - Useful bounds: $-1 \le \sin(\cdot) \le 1$, $\;-1 \le \cos(\cdot) \le 1$, $\;0 \le \cos^2(\cdot) \le 1$.

> [!WARNING]
> **Traps:**
> - **Absolute value limit:** $\lim_{x\to a} \frac{|x-a|}{x-a}$ **DNE** (left $= -1$, right $= +1$).
> - **Table & Graph Limits:** $\lim_{x\to a} f(x)$ depends **only** on what $f(x)$ approaches from the left and right—ignore a filled dot at $f(a)$ or a hole at $x = a$.
> - **Floor function $\lfloor x \rfloor$:** At any integer $n$, $\lim_{x\to n^-} \lfloor x \rfloor = n - 1$, while $\lim_{x\to n^+} \lfloor x \rfloor = n$.
> - **Sum/Product of piecewise functions:** $\lim (f + g)$ **can exist** even if $\lim f$ and $\lim g$ both DNE! Always evaluate left and right limits of the *combined* expression.

---

## 7. Limits at Infinity & Asymptotes (2.3)

- **Polynomial ratio** $\lim_{x\to\pm\infty}\frac{a_n x^n + \dots}{b_m x^m + \dots}$:
  - $n < m \implies 0$
  - $n = m \implies \frac{a_n}{b_m}$
  - $n > m \implies \pm\infty$ (check leading term signs)
- **Horizontal Asymptote (HA):** $y = L$ if $\lim_{x\to +\infty} f(x) = L$ or $\lim_{x\to -\infty} f(x) = L$.
- **Vertical Asymptote (VA):** $x = a$ where $\lim_{x\to a^\pm} f(x) = \pm\infty$.

> [!WARNING]
> **Traps:**
> - **THE #1 SIGN TRAP ($\sqrt{x^2} = |x|$):**
>   - As $x \to +\infty$: $\sqrt{x^2} = +x$
>   - As $x \to -\infty$: $\sqrt{x^2} = \mathbf{-x}$!
>   When dividing numerator & denominator by $x$ as $x \to -\infty$, write $x = -\sqrt{x^2}$ before bringing it inside a square root!
> - **Hole vs. VA:** If $(x - a)$ cancels out completely (giving $\frac{0}{0}$), $x = a$ is a **hole** (removable discontinuity), NOT a vertical asymptote!

---

## 8. Continuity & Intermediate Value Theorem (2.4)

- **$f$ is continuous at $x = a$** iff all 3 conditions hold:
  1. $f(a)$ is defined
  2. $\lim_{x\to a} f(x)$ exists ($\lim_{x\to a^-} f(x) = \lim_{x\to a^+} f(x)$)
  3. $\lim_{x\to a} f(x) = f(a)$
- **Solving for constants $a, b$:** At each split point, set $\text{Left Limit} = \text{Right Limit} = f(\text{point})$ to form a linear system.
- **Removable discontinuity:** $\lim_{x\to c} f(x) = L$ exists, but $f(c)$ is undefined or $f(c) \neq L$. Fix by setting $f(c) = L$.
- **Intermediate Value Theorem (IVT):** If $f$ is **continuous on $[a, b]$** and $f(a) \cdot f(b) < 0$ (opposite signs), then there is at least one root $c \in (a, b)$ with $f(c) = 0$.

> [!WARNING]
> **Trap:** IVT **requires continuity on the entire closed interval $[a, b]$**! If $f$ has a vertical asymptote or jump inside $(a, b)$ (e.g., $\frac{1}{x}$ on $[-1, 1]$), $f(-1)$ and $f(1)$ have opposite signs, yet there is NO root!

---

## 9. Chapter 3: Derivatives & Differentiation Rules

- **Limit Definition:**
  $$f'(x) = \lim_{h\to 0} \frac{f(x+h) - f(x)}{h}, \qquad f'(a) = \lim_{x\to a} \frac{f(x) - f(a)}{x - a}$$
- **Core Rules:**
  - Power: $\frac{d}{dx}(x^n) = n x^{n-1}$
  - Product: $(fg)' = f'g + fg'$
  - Quotient: $\left(\frac{f}{g}\right)' = \frac{f'g - fg'}{g^2}$
  - Chain: $\frac{d}{dx}[f(g(x))] = f'(g(x)) \cdot g'(x)$
- **Trig Derivatives (co-functions have minus signs!):**
  - $(\sin x)' = \cos x$, $\quad (\cos x)' = -\sin x$
  - $(\tan x)' = \sec^2 x$, $\quad (\cot x)' = -\csc^2 x$
  - $(\sec x)' = \sec x \tan x$, $\quad (\csc x)' = -\csc x \cot x$
- **Exp, Log & Inverse Trig Derivatives:**
  - $(e^x)' = e^x$, $\quad (a^x)' = a^x \ln a$, $\quad (\ln x)' = \frac{1}{x}$, $\quad (\log_a x)' = \frac{1}{x \ln a}$
  - $(\sin^{-1} x)' = \frac{1}{\sqrt{1 - x^2}}$, $\quad (\cos^{-1} x)' = -\frac{1}{\sqrt{1 - x^2}}$
  - $(\tan^{-1} x)' = \frac{1}{1 + x^2}$, $\quad (\sec^{-1} x)' = \frac{1}{|x|\sqrt{x^2 - 1}}$
- **Implicit Differentiation:** Differentiate both sides w.r.t. $x$, multiply every $y$-term derivative by $\frac{dy}{dx}$, then solve for $\frac{dy}{dx}$.
- **Logarithmic Differentiation (for $f(x)^{g(x)}$):** Take $\ln$ of both sides ($\ln y = g(x)\ln f(x)$), differentiate implicitly, multiply by $y$.

> [!WARNING]
> **Traps:**
> - **Differentiable $\implies$ Continuous**, but **Continuous $\not\implies$ Differentiable** (corners like $|x|$, cusps like $x^{2/3}$, vertical tangents like $x^{1/3}$).
> - **Constants:** $\frac{d}{dx}(\pi^2) = 0$ and $\frac{d}{dx}(e^3) = 0$! Don't apply the power rule to constants.
> - **Variable base AND exponent:** $(x^x)' \neq x \cdot x^{x-1}$ and $\neq x^x \ln x$ — you MUST use **logarithmic differentiation** ($x^x(1 + \ln x)$).
> - **Chain Rule:** Never forget to multiply by $g'(x)$ at the end! E.g. $\frac{d}{dx}\sin(3x^2) = 6x\cos(3x^2)$.

---

## 10. Chapter 4: Applications of Derivatives

- **Critical Number:** $c \in \text{Dom}(f)$ where $f'(c) = 0$ or $f'(c)$ DNE.
- **Absolute Extrema on $[a, b]$ (Closed Interval Method):** Evaluate $f$ at all **critical numbers in $(a, b)$** AND at endpoints $a, b$. Largest = abs. max, smallest = abs. min.
- **Mean Value Theorem (MVT):** If $f$ is continuous on $[a, b]$ and differentiable on $(a, b)$, then $\exists c \in (a, b)$ such that:
  $$f'(c) = \frac{f(b) - f(a)}{b - a}$$
  *(Rolle's Theorem is the special case $f(a) = f(b) \implies f'(c) = 0$.)*
- **First & Second Derivative Tests:**
  - $f' > 0 \implies$ increasing; $f' < 0 \implies$ decreasing.
  - $f'' > 0 \implies$ concave up ($\cup$, local min if $f'=0$); $f'' < 0 \implies$ concave down ($\cap$, local max if $f'=0$).
  - **Inflection Point:** Point in $\text{Dom}(f)$ where **concavity changes** ($f''$ changes sign).
- **L'Hôpital's Rule:** Only for indeterminate forms $\frac{0}{0}$ or $\frac{\infty}{\infty}$:
  $$\lim_{x\to a} \frac{f(x)}{g(x)} = \lim_{x\to a} \frac{f'(x)}{g'(x)}$$
  *(For $0\cdot\infty$ or $\infty - \infty$, rewrite as a fraction first; for $1^\infty, 0^0, \infty^0$, take $\ln$ first.)*

> [!WARNING]
> **Traps:**
> - **Critical number must be in $\text{Dom}(f)$!** If $f'(c)$ DNE because $c$ is a vertical asymptote (not in $\text{Dom}(f)$), $c$ is NOT a critical number (though you still put it on your sign chart!).
> - **$f''(c) = 0$ is NOT automatically an inflection point** (e.g. $f(x) = x^4$ at $x=0$ has $f''(0)=0$ but stays concave up!). $f''$ must **change sign**.
> - **L'Hôpital's Rule Trap:** NEVER use L'Hôpital if the limit is NOT $\frac{0}{0}$ or $\frac{\infty}{\infty}$ (e.g. $\frac{2}{0}$ or $\frac{0}{5}$), and do NOT use the quotient rule—differentiate top and bottom **separately**!

---

## 11. The Big 4 Theorems (IVT, Bolzano's, Rolle's, MVT)

| Theorem | Required Hypotheses | Conclusion ($\exists c \in (a, b)$) | Geometric Meaning |
| :--- | :--- | :--- | :--- |
| **Intermediate Value Theorem (IVT)** | $f$ continuous on $[a, b]$, and $N$ is between $f(a)$ and $f(b)$ | $f(c) = N$ | Graph crosses every horizontal line $y = N$ between $f(a)$ and $f(b)$ |
| **Bolzano's Theorem** *(root case of IVT)* | $f$ continuous on $[a, b]$, and $f(a) \cdot f(b) < 0$ (opposite signs) | $f(c) = 0$ | Graph crosses the $x$-axis at least once in $(a, b)$ |
| **Rolle's Theorem** *(horizontal case of MVT)* | 1. $f$ continuous on $[a, b]$<br>2. $f$ differentiable on $(a, b)$<br>3. $f(a) = f(b)$ | $f'(c) = 0$ | At least one horizontal tangent line in $(a, b)$ |
| **Mean Value Theorem (MVT)** | 1. $f$ continuous on $[a, b]$<br>2. $f$ differentiable on $(a, b)$ | $f'(c) = \dfrac{f(b) - f(a)}{b - a}$ | At least one tangent line parallel to the secant line through $(a, f(a))$ and $(b, f(b))$ |

> [!WARNING]
> **Theorem Traps:**
> - **Bracket Trap:** Continuity is on the **closed** interval $[a, b]$; differentiability is only needed on the **open** interval $(a, b)$!
> - **IVT / Bolzano's Trap:** $f$ MUST be continuous on all of $[a, b]$! Example: $f(x) = \frac{1}{x}$ on $[-1, 1]$ has $f(-1) = -1 < 0$ and $f(1) = 1 > 0$, yet there is **NO root** because $f$ is discontinuous at $0$.
> - **Rolle's / MVT Trap:** $f$ MUST be differentiable at every point in $(a, b)$! Example: $f(x) = |x|$ on $[-1, 1]$ is continuous on $[-1, 1]$ and $f(-1) = f(1) = 1$, yet there is **NO $c$** with $f'(c) = 0$ because $|x|$ has a sharp corner at $x = 0 \in (-1, 1)$.
> - **How to prove "at least one root":** Use **Bolzano's / IVT**. **How to prove "at most one root" (exact uniqueness):** Combine **Bolzano's** (at least one) + **Rolle's Theorem** by contradiction (if 2 roots existed, $f'(c)=0$ somewhere between them; show $f'(x) \neq 0$!).

---

## 12. High-Yield Extras & Exam-Day Checklist

- **Tangent & Normal Lines at $x = a$:**
  - Tangent: $y - f(a) = f'(a)(x - a)$
  - Normal (perpendicular): $y - f(a) = -\frac{1}{f'(a)}(x - a)$ *(if $f'(a) \neq 0$)*
  - **Horizontal tangent:** solve $f'(x) = 0$. **Vertical tangent:** denominator of $f'(x) = 0$ where $f$ is continuous.
- **Linearization & Differentials:**
  - $L(x) = f(a) + f'(a)(x - a)$, $\qquad dy = f'(x)\,dx$
- **Related Rates:**
  1. Draw a sketch and write an equation relating the variables.
  2. Differentiate both sides **w.r.t. $t$** (every variable gets $\frac{d(\cdot)}{dt}$).
  3. **Plug in known values AFTER differentiating—NEVER before!**
- **Hyperbolic Derivatives (if on your syllabus):**
  - $(\sinh x)' = \cosh x$, $\quad (\cosh x)' = \sinh x$ *(no minus sign!)*, $\quad (\tanh x)' = \operatorname{sech}^2 x$

> [!TIP]
> **5-Second Sanity Check Before Turning In Your Paper:**
> 1. **Inequalities:** Did I exclude all denominator roots `(` `)` even for $\le$ or $\ge$?
> 2. **Limits as $x \to -\infty$:** Did I use $\sqrt{x^2} = -x$?
> 3. **Inverse trig:** Is my final angle inside the principal range?
> 4. **Wordings:** Did the question ask for the **$x$-value**, the **maximum/minimum value** ($y$), or the **point** $(x, y)$?
> 5. **Sleep tonight:** Set two alarms for 8:00 AM—a rested brain catches sign traps way faster than a 3 AM cram!
