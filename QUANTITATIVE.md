# Erdős #168: quantitative ordinary rigidity

This independently readable supplement uses the quadrant cover and spatial
blow-up in Sections 2 and 4 of the [companion paper](PAPER.md). No numerical
or upstream Lean assumptions enter the estimate. The exponent is not
claimed optimal.

**Theorem.** Let $A\subset\mathbb N$ contain no $\{n,2n,3n\}$,
and put $A^0=\{m:v_3(m)\text{ is even}\}$. With an absolute constant,
for $0\le\eta\le1$ we have
$$
 \underline d(A)\ge 3/4-\eta\quad\Longrightarrow\quad
 \overline d(A\triangle A^0)\ll \eta^{9/100}.
$$

**Explicit fibre gap.** The excess of a cover over weight $3/4$
is the sum of all nonnegative dual defects: a corner based at
even $b$ has multiplier $\lambda_{a,b}=2^{-a}3^{-b-1}$
times the number of hits minus one; a selected $(0,b)$ on an even
row contributes slack $2\cdot3^{-b}/3$. Start with a selected even
point $p=(a,b)$. Unless one of these defects occurs, the two
corners at $(a,b),(a-1,b)$ force their odd upper points to be
unselected and the odd corner then forces $(a-1,b+2)$.
At step $i\le a-1$ the smaller of the even corner multipliers
is $2^{-a}3^{-b-1}(2/9)^i$, at least $3^{-b-2a}/3$.
At the last possible point $(0,b+2a)$ the slack is larger.
If instead $b$ is odd and $p$ is unselected, an even point
$(a,b-1)$ or $(a+1,b-1)$ is selected. Thus every cover whose
indicator at $p$ differs from the canonical odd-row cover has
excess at least
$$
  \epsilon_p=\tfrac19\,3^{-b-2a}.
$$

**Blow-up and exponential averaging.** In the spatial limit of a
subsequence $X_j\to\infty$, let $f_p(s)$ be the limit of
$$
 \frac{3}{X_j e^s}
 \sum_{\substack{r\le X_j e^s\\\gcd(r,6)=1}}
       (1_{C_r}(p)-1_{C^0}(p)).
$$
The existence along a common subsequence follows from the local
uniform equicontinuity up to $O(1/X_j)$ and a diagonal argument
on rational values of $e^s$. Each $f_p$ has constant sign,
$|f_p|\le3$, and $e^s|f_p(s)|$ is nondecreasing.
With $w_p=2^{-a}3^{-b}$ and $L_p=-\log w_p$, set
$$
 E(s)=\sum_p w_p f_p(s)\ge0,\qquad
 F(s)=\sum_p w_p f_p(s-L_p)\le3\eta.
$$
The first inequality is the fibre excess. The second is the
hypothesis on the lower density of A, because F is three times
the limiting normalized ordinary excess of its complement
over $C^0=\mathbb N\setminus A^0$. For each $p$,
$|f_p|\le E/\epsilon_p$ by averaging the fibre gap and using
the fixed sign. In particular, for $\theta=3/10$,
$$
    |f_p(s)|\le 3^{1-\theta}\epsilon_p^{-\theta} E(s)^\theta.
$$

For $T\ge25$ put $\chi(s)=e^{-|s|/T}$ and $H=\int_{\mathbb R}\chi E$.
The triangle inequality yields
$$
 |\chi(s+L)-\chi(s)|
 \le\chi(s)(e^{L/T}-1)\le T^{-1}\chi(s)L e^{L/T}.
$$
The coefficient
$$
  \sum_p w_p L_p e^{L_p/25}\epsilon_p^{-\theta}<\infty
$$
by geometric summation; in the $a$ direction the base is
$3^{2\theta}/2^{24/25}<1$, in the $b$ direction it is
$3^{\theta-24/25}<1$. Fubini is justified by
$|f_p|\le3$, $\sum w_p<\infty$, and integrable $\chi$.
Comparing the translates in $\int\chi F$ and using Hölder,
$$
 H\le6\eta T+\frac{C}{T}\int\chi E^\theta
   \le6\eta T+C' T^{-\theta}H^\theta.
$$
Hence $H\ll \eta T+T^{-\theta/(1-\theta)}$, by considering
whether $H\le12\eta T$. If $\eta>0$ choose
$T=25\eta^{-(1-\theta)}$ to obtain $H\ll\eta^\theta$.
For $\eta=0$ retain the bound as $T\to\infty$.

By monotonicity of $e^s|f_p(s)|$, integration on
$I_p=[-L_p,-L_p+1]$ bounds $|f_p(-L_p)|$ by
$(1-e^{-1})^{-1}\int_{I_p}|f_p(s)|\,ds$. On $I_p$,
$\chi\ge e^{-(L_p+1)/T}$, so the last display of the prior
paragraph and Hölder on the unit interval give
$$
 \sum_p w_p |f_p(-L_p)|
 \ll H^\theta \sum_p w_p\epsilon_p^{-\theta}e^{\theta(L_p+1)/T}
 \ll H^\theta.
$$
The new coefficient series is finite by the same geometric test.
The left side is three times the limiting ordinary symmetric
difference along $X_j$, for the fixed signs and the geometric
tail justify taking the limit. Taking the sequence $X_j$ to
approach the upper density proves the theorem, since
$\theta^2=9/100$.

**Consequences.** A positive excess $\Delta=\overline d(A)-3/4$
forces a positive lower density loss:
$3/4-\underline d(A)\gg \Delta^{100/9}$, because
$\Delta\le\overline d(A\triangle A^0)$. This explains why the
sparse construction attaining $\rho$ and full log density $3/4$
cannot approach $3/4$ from below in lower natural density.

**Classical scope.** Klotz, Acta Arithmetica 32 (1977), pp. 15–26,
[Theorems 1 and 3](https://matwbn.icm.edu.pl/ksiazki/aa/aa32/aa3213.pdf#page=1),
already establish the underlying finite ordinary and logarithmic variational
formulas for finitely many coprime bases, including the finite/upper-natural
identification for the present pattern. Neither the quantitative defect
nor this ordinary stability argument is imported from Klotz.
