# Erdős #168: discrepancy and infinite density variants

**Scope.** The irrationality of the finite-interval extremal limit
$\rho$ is not proved here. We prove unbounded three-color imbalance, and
resolve the exact infinite natural, lower-natural, logarithmic and upper-
natural extremal density variants with rigidity at the maximum lower
natural density. The infinite variants are mentioned on
[the problem page](https://www.erdosproblems.com/168). We use established
upstream results only where explicitly noted.

Sources: J. Li, S. Li and X. Yang,
[arXiv:2612.11149v1](https://arxiv.org/pdf/2612.11149v1), pp. 1–4, 24–26;
their named [Lean v1.0 release, commit 4e5caec](https://github.com/daizisheng/erdos-168/tree/4e5caec)
formalizes the full $\tau=g$ formula and convergence through
$\texttt{Erdos168.erdos168_part_i}$, covering Part I; they state the proof
and formalization were substantially AI-assisted. We cite this exact
upstream formalized scope and do not claim a local replay. The classical
[GSW77 paper](https://mathweb.ucsd.edu/~ronspubs/77_05_extremal_density.pdf),
§4, proves the original limit exists and the smooth-number series formula.
The finite-interval exact value $\rho=0.80096575500655\ldots$ is distinct
from the infinite natural/logarithmic answer below. Li–Li–Yang expressly
leave irrationality open. Their numerical remark is that
$-2\le\tau(v_k)-k/3\le0$ for $k\le5000$, not an all-$k$ theorem.
[Chung–Erdős–Graham 2002](https://cseweb.ucsd.edu/~fan/research/papers/linear.pdf),
§4, studies Lebesgue measure in [0,1] and ordinary finite intervals;
these are not upper logarithmic density of sets of integers.
[Chapman, Acta Arithmetica 196 (2020), §3](https://arxiv.org/html/1902.01149v3#S3), uses multiplicatively {1,2,3}-syndetic terminology to restate the
known lower natural density bound for the complement, not the upper
logarithmic result or the lower natural density rigidity here.
[Veselinov, arXiv:2604.15515](https://arxiv.org/abs/2604.15515), §6,
studies finite step counts, tails and incompatible finite prefix optima.
[Klotz, Acta Arithmetica 32 (1977), 15–26](https://matwbn.icm.edu.pl/ksiazki/aa/aa32/aa3213.pdf), Theorems 1 and 3, already relates finite count and upper natural density to one another, and gives the general weighted-fiber variational principle for logarithmic density and the supremum of lower natural density in these finite-basis systems. The exact weighted evaluation for this pattern and rigidity are separate; we do not claim the general reduction or upper natural extremum as new. Targeted searches have not located the rigidity below; absence of a
located prior proof is not proof of novelty.

## 1. Color imbalance is unbounded

Let $D_t=\{(a,b)\in\mathbb N_0^2:2^a3^b\le t\}$,
$K(t)=|D_t|$, $N_c(t)$ the number of points of color
$a+2b\equiv c\pmod3$, and $\omega=e^{2\pi i/3}$.
Let $\alpha=\log_2 3$ and $B=\lfloor\log_3 t\rfloor$. For $t\ge1$,
write $\log_2 t=B\alpha+u$, $u\in[0,\alpha)$. A geometric
sum on each row, followed by the substitution $k=B-b$, gives
$$
 (1-\omega)\sum_c\omega^c N_c(t)
 =\sum_{b=0}^B\omega^{2b}
   -\omega^{2B+1}\sum_{k=0}^B\omega^{\lfloor u+(\alpha-2)k\rfloor}.
$$
The first sum is bounded. For $t=3^B$, $u=0$. Put
$\beta=(\alpha-2)/3$, which is irrational because $2^r=3^s$
is impossible with positive integers $r,s$.
The second sum counts the three intervals of length $1/3$ along
the rotation by $\beta$ with initial point zero, with respective
coefficients $1,\omega,\omega^2$.

Suppose $\min_c(N_c(3^B)-K(3^B)/3)$ were bounded below for all B.
The sum of the three real deviations is zero, so a lower bound
$-C$ on all of them also gives an upper bound $2C$ on all.
Consequently the complex weighted sum is bounded. Conversely for
three real numbers of total zero their complex $(1,\omega,\omega^2)$
sum controls each real number (Fourier inversion). Hence all three
interval discrepancies would be bounded in both directions on this
one orbit. In particular the centered indicator
$f(x)=1_{[0,1/3)}(x)-1/3$ would have bounded partial sums
$S_N(0)=\sum_{k<N}f(k\beta)$ for every N.

If $|S_N(0)|\le C'$, the identity
$S_N(j\beta)=S_{N+j}(0)-S_j(0)$ bounds the sums by $2C'$ on
the positive dense orbit for all j and N. For each fixed
N, the function $S_N$ is locally constant off finitely many jumps,
so the same bound holds at every continuity point, hence a.e.
Intersect these full-measure conditions over N and translates by the
rotation, and set $h(x)=\limsup_N S_N(x)$, a bounded measurable
function a.e. It satisfies $h(x+\beta)-h(x)=-f(x)$, so
$H=e^{2\pi i h}$ is an $L^2$ eigenfunction of rotation by
$\beta$ with eigenvalue $e^{2\pi i/3}$.
At least one Fourier coefficient of $H$ is nonzero since
$|H|=1$ a.e. That coefficient's frequency m would imply
$m\beta\equiv1/3\pmod1$, impossible for irrational $\beta$.
This contradiction proves that the **minimum over the colors** has
an unbounded negative deviation along $t=3^B$. No claim of
one-sided unboundedness for a single fixed-color discrepancy is used.

Each color class is a cover, so $\tau(t)\le\min_c N_c(t)$ and
$$
   \liminf_{B\to\infty}\bigl(\tau(3^B)-|D_{3^B}|/3\bigr)=-\infty.
$$
In addition uniform equidistribution for irrational rotation gives
each centered interval sum $o(B)$, uniformly in $u$, for this
fixed three-interval partition. For example approximate each
interval from above and below by trigonometric polynomials and use
the finite geometric sum estimate frequency by frequency.
The established $\tau=\min_c(N_c-\gamma_c)$, with $0\le\gamma_c\le1$,
now gives $\tau(t)=K(t)/3+o(\log t)=K(t)/3+o(\sqrt{K(t)})$,
since $K(t)\asymp(\log t)^2$.
For each residue class $k\bmod3$ the negative deviation along the
ordered list $v_k$ of 3-smooth numbers remains unbounded: move at
most two steps to the desired class and use
$\tau(v_{k+1})-\tau(v_k)\in\{0,1\}$.
Thus the old $1+\lfloor2k/3\rfloor$ admissible-size guess is wrong
by unbounded amounts in both of its claimed residue classes, not only
at a finite isolated counterexample. This does not assert a sign
or rate for the weighted series representing $\rho$.

## 2. Exact weighted infinite cover and its unique minimizer

Write $w_{a,b}=2^{-a}3^{-b}$ and $K(a,b)=\{(a,b),(a+1,b),(a,b+1)\}$.
Every integral cover of all corners of the infinite quadrant has
weight at least $3/4$. Indeed put nonnegative weight
$\lambda_{a,b}=2^{-a}3^{-b-1}$ on each corner starting at even
$b$, and zero otherwise. On an odd row a point's incidence load
is precisely its own weight, as a top point. On an even row a
point with $a\ge1$ has load $w_{a,b}/3+2w_{a,b}/3=w_{a,b}$
from its principal and preceding corners. At $a=0,b$ even its
load is only $w_{0,b}/3$.
Thus summing the constraints proves the lower bound
$\sum_{a,b}\lambda_{a,b}=2(1/3)/(1-1/9)=3/4$.
The cover $C^0$ containing all odd-row points attains it.

It is uniquely optimal among integral covers. At equality each
even-row corner is hit **exactly once**, and no point at
$(0,b)$ with b even is selected. If an even-row point $(a,b)$
with $a>0$ were selected, the two even corners starting at
$(a-1,b)$ and $(a,b)$ would force their odd-row points
$(a-1,b+1),(a,b+1)$ to be absent. Their odd-row corner then
forces $(a-1,b+2)$ to be selected. Iterating forces a forbidden
point at $a=0$. Thus all even rows are empty, and every odd
point is compulsory.

Consequently for each fixed point p there is $\epsilon_p>0$
such that any cover whose indicator at p differs from that in
$C^0$ has excess weight at least $\epsilon_p$.
This follows either from compactness of closed covers in the
product space and uniform convergence of the weight sum, or directly:
a chosen even point propagates towards $a=0$, and either a double
hit in a positively weighted even corner or a left-boundary slack
appears within at most a steps. For an absent odd point, its even
predecessor corner forces selection of one of its even-row points.
Only finitely many possible positive dual defects are relevant
for this single p. We will apply this gap **only to integral covers
or to averages of them**, not to arbitrary fractional covers.

## 3. Infinite extremal densities

For an admissible set $A\subset\mathbb N$ let $C=\mathbb N\setminus A$.
For each $(r,6)=1$ its fiber $C_r$ on $r\,2^a3^b$ is an
integral corner cover. Write $E_r=\sum_p w_p1_{C_r}(p)-3/4\ge0$.
Summing over r with weight $1/r$ gives the harmonic identity
$$
 \sum_{\substack{m\le x\\m\in C}}\frac1m
 =\frac14\log x+
   \sum_{\substack{r\le x\\\gcd(r,6)=1}}\frac{E_r}{r}+O(1).
$$
To see the error is $O(1)$, augment each truncated fiber to its
full reciprocal sum. The total discarded tail over all r is at
most $\sum_s s^{-1}\sum_{x/s<r\le x}r^{-1}
 \ll\sum_s (1+\log s)/s<\infty$, with $s$ 3-smooth.
Also $\sum_{r\le x,(r,6)=1}1/r=(1/3)\log x+O(1)$.

Hence the upper logarithmic density of any admissible A, and its
lower ordinary asymptotic density, are at most $3/4$.
The canonical $A^0=\{m:v_3(m)\text{ even}\}$ has ordinary
density $3/4$ and is admissible. These bounds are sharp even
where a full density is required. The identity also gives exact
qualitative rigidity in logarithmic density: if A's logarithmic
density equals $3/4$, then the logarithmic density of
$A\triangle A^0$ is zero. Indeed the weighted average of E_r
tends to zero, so the $\epsilon_p$ gap settles every fixed p;
sum over finitely many p and use the geometric reciprocal tail.
Conversely, logarithmic-zero symmetric difference implies equality.
If only the limsup logarithmic density is $3/4$, the argument implies
logarithmic-zero symmetric difference along each horizon subsequence
on which the logarithmic density tends to $3/4$, not necessarily
along the full sequence.

The largest attainable **upper natural (limsup) density** is
$\rho$. The upper bound is by A's finite restrictions. To attain it,
even with logarithmic density $3/4$, start with $A^0$ and choose
widely separated integers $X_i\to\infty$, and cutoffs
$B_i=X_i/T_i$ with $T_i\to\infty$, $B_i>X_{i-1}$.
On the previously unassigned fibers $B_i<r\le X_i$, replace the
restriction up to $X_i$ by an optimal $D_{X_i/r}$
admissible set; extend that fiber with no elements of A past $X_i$,
which cannot create a new forbidden triple. On all other fibers
keep $A^0$. The number of integers ≤$X_i$ on the discarded
old fibers $r\le B_i$ is bounded by
$X_i T_i^{-1}\#\{s\le T_i:s\text{ 3-smooth}\}
 +X_i\sum_{s>T_i}1/s=o(X_i)$.
Thus the upper density is $\rho$ by the known finite limit.
The entire harmonic symmetric difference in stage i is at most
$3\sum_{B_i<r\le X_i}1/r=O(1+\log T_i)$.
Choose $X_i$ sufficiently fast that
$\sum_{j\le i}(1+\log T_j)=o(\log B_i)$; then this is negligible
at every intermediate horizon, so the logarithmic density is
simultaneously $3/4$.

The same direct density bound extends to any $\{n,kn,\ell n\}$ with
coprime $2\le k<\ell$, or to $\{n,a_1n,\ldots,a_sn,\ell n\}$ with
each $a_j$ coprime to $\ell$ and $1+\sum a_j\le\ell$:
assign weight $1/(\ell n)$ when $\nu_\ell(n)$ is even to each
integer configuration. A point on an odd $\ell$-valuation layer
receives only its full weight $1/m$ from the last term; an even
point receives at most $(1+\sum a_j)/(\ell m)\le1/m$.
Since the $\ell$-adic-even valuation set has density
$\ell/(\ell+1)$, the complement of any avoiding set has lower
logarithmic density at least $1/(\ell+1)$. The $\ell$-valuation
even avoiding set attains $\ell/(\ell+1)$ for natural density too.
No equality-case uniqueness is asserted here for the multi-arm
generalization.

## 4. Strong ordinary rigidity at maximal lower natural density

If an admissible A has **lower natural density** $3/4$, then in
fact the ordinary density of $A\triangle A^0$ is zero. Thus it
cannot also reach upper natural density $\rho>3/4$.

For any candidate divergent sequence $X_j\to\infty$, and each
grid point $p$, put
$$
 f_{p,j}(s)=\frac{3}{X_je^s}
 \sum_{\substack{r\le X_je^s\\\gcd(r,6)=1}}
 (1_{C_r}(p)-1_{C^0}(p)).
$$
Always $|f_{p,j}|\le3$, with fixed sign for each p. Passing to a
common subsequence, these functions converge locally uniformly
to $f_p$: the numerators normalized by $3/X_j$ have uniformly
bounded increments in compact t-intervals $t=e^s>0$ up to a
uniform $O(1/X_j)$ rounding error, and are uniformly bounded
there. A diagonal on rational t, followed by this increment
bound, proves the claim without a measure-selection issue.
By summability of weights,
$E(s)=\sum_p w_p f_p(s)\ge0$, and the uniform per-fiber gap
passes to the limit as
$$
 |f_p(s)|\le E(s)/\epsilon_p
$$
(the fixed sign allows the absolute value to be pulled through
the sum over r).

The assumption on A implies $\limsup_{x\to\infty}|C\cap[1,x]|/x\le1/4$.
The scaled difference with $C^0$ therefore gives for all real s
$$
  F(s):=\sum_p w_p f_p(s+\log w_p)\le0 .
$$
Indeed, before taking the common subsequence limit the left-hand
side is exactly three times the difference of the two complement
counts below $X_je^s$, divided by $X_je^s$: the fiber $p$
extends to $r\le X_je^s w_p$. Dominated convergence is allowed
by $3\sum_p w_p<\infty$.

On $[-T,T]$, the integral of E is at most that of $E-F$.
A translation of the integration interval for each p bounds the
absolute contribution to $\int(E-F)$ by $6w_p|\log w_p|$.
This series is finite. Since E is nonnegative, it is integrable
on the whole real line, hence each $f_p$ is integrable by its
$\epsilon_p$-bound. The p-th translation-boundary difference
now tends to zero as $T\to\infty$; the same finite majorant
allows summing limits and yields $\int E=0$. Thus all $f_p$
are zero (even everywhere, because the limits are continuous).

For each fixed p the scaled ordinary count of disagreements in
its fiber on $[1,X_j]$ is $w_p|f_{p,j}(\log w_p)|/3\to0$.
The residual contribution from any omitted p is at most
$\sum w_p$ over the tail (using $\lfloor X_j w_p\rfloor$).
It can be made arbitrarily small. Therefore every sequence
admitting a positive limiting ordinary symmetric difference
contradicts the above subsequence argument.

## 5. Current irrationality route, not claimed closed

[Kruer and Kohlmeyer](https://hexagonmath.org/pdf/2611.00774v1) prove irrationality of a
different fork-free density using two one-dimensional step-function
rotation series, bounded exceptional sites near rational returns,
and an S-unit Subspace-Theorem argument. Their output is not a
theorem about our two-dimensional coefficient array. At arrival
$t=2^a3^b$, reversing the colors yields a useful exact coloring
identity:
$$
 (1-\omega)\omega^{-(a+2b)}\sum_c\omega^cN_c(t)
 =\omega^{-(a+2b)}\sum_{j=0}^{B}\omega^{2j}
  -\omega\sum_{k=-\lfloor a/\alpha\rfloor}^{b}
    \omega^{\lfloor(\alpha-2)k\rfloor},\quad
 B=b+\lfloor a/\alpha\rfloor.
$$
The latter separates into positive and negative one-dimensional
prefix sums. However g takes the minimum of the three counts
with a local correction. Sparse changes in the raw rotation word
can persist through entire prefix sums; one cannot simply insert
this step function into the fork-free sparse-error theorem.
Current open direction: find a truly sparse cancellation or
enough exact bivariate structure to control this minimum; do not
treat the above identity or the rational forest-density arguments
as an irrationality proof.
