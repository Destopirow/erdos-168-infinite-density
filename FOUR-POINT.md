# Natural and logarithmic extremal density for the four-point coprime fork

## 1. The result and what it does not say

Let $2\le p<q<\ell$ be pairwise coprime integers. Forbid every
$\{n,pn,qn,\ell n\}$ in a set of positive integers. Then the
maximum natural, lower natural, and upper/lower/full logarithmic
density are all equal to
$$
   d_*=\frac{\ell}{\ell+1}
       +\frac{(1+p+q-\ell)_+}{(\ell+1)(p+1)(q+1)} .
$$
In particular the forbidden pattern $\{n,2n,3n,5n\}$ has
density $61/72$ in these senses, not the $5/6$ from using
only the parity of the exponent of 5. These are statements about
**one infinite set across all cutoffs**, not the limiting finite
maximum, which is strictly larger (Section 5).

The classical extremal-density references are
[Graham–Spencer–Witsenhausen (1977)](https://mathweb.ucsd.edu/~ronspubs/77_05_extremal_density.pdf),
[Klotz (1977), Theorems 1 and 3](https://matwbn.icm.edu.pl/ksiazki/aa/aa32/aa3213.pdf#page=1),
and for the three-prime **finite** prefix problem
[Veselinov, arXiv:2604.15515v1](https://arxiv.org/abs/2604.15515),
Theorem 1.1 and Corollaries 1.2–1.3. Their finite count/reciprocal
variational formulas are not claimed here. Veselinov does not
evaluate the infinite natural/logarithmic constant stated here.
[Chung–Erdős–Graham (2002)](https://cseweb.ucsd.edu/~fan/research/papers/linear.pdf),
§4 considers Lebesgue measure and finite ordinary counts, not this
problem about infinite integer sets. Targeted searches for the
explicit four-point constant or the squared-parity optimizer
did not locate prior work giving this evaluation.

## 2. Pairing two successive levels

Every integer has a unique form $r p^a q^b\ell^c$ with
$p\nmid r,q\nmid r,\ell\nmid r$. This uses only pairwise
coprimality; divisibility exponents need not be prime valuations.
The density of r is
$k=(1-1/p)(1-1/q)(1-1/\ell)$. The reciprocal weight of an
exponent position is $p^{-a}q^{-b}\ell^{-c}$.
Write $w(a,b)=p^{-a}q^{-b}$, let $\mu(B)=\sum_{x\in B}w(x)$,
and write $V=\mu(\mathbb N_0^2)$.

A cover hitting every corner uses some set B on an even level
$c$ and B' on the following odd level. For $x=(a,b)$, let
$$
 R(x)=\{x\}\cup\{x-e_i:x-e_i\in\mathbb N_0^2,\ i=1,2\},
 \qquad R(B)=\bigcup_{x\in B}R(x).
$$
A source not in $R(B)$ has no selected vertex on the even level,
so its corresponding point must belong to B'. Therefore
$$
 \mu(B)+\frac{\mu(B')}{\ell}
 \ \ge\ \frac{V-P(B)}{\ell},
 \qquad P(B)=\mu(R(B))-\ell\mu(B).
$$
We maximize this profit exactly.

Put $s=1+p+q$ and $\beta=s-\ell$. The entire reverse corner
of an interior point x has weight $s w(x)$. At a boundary
point its available weight is at most $(1+q)w(x)\le\ell w(x)$.
Deleting a chosen boundary point does not lower profit. If two
reverse corners meet at z, choose a selected point x from these
two with $x\ne z$. Then $w(z)\ge p w(x)$, so the uniquely
covered weight lost on deleting x is at most
$(s-p)w(x)=(1+q)w(x)\le\ell w(x)$. This deletion also
does not lower profit. For finite B repeatedly delete until all
points are interior and all reverse corners are disjoint.
For an infinite B use finite exhaustions: both $\mu(B)$ and
$\mu(R(B))$ are limits of the corresponding finite sums.
The remaining profit is $\beta$ times the total weight
of the remaining chosen points. In particular when $\beta\le0$
the profit maximum is 0, attained by the empty B.

## 3. Exact weighted packing of reverse corners

Disjoint reverse corners on interior positions are equivalent
to independence in the triangular grid with edge directions
$e_1,e_2,e_1-e_2$ and their negatives. Shift the interior by
$-(1,1)$ to the full quadrant; the shift multiplies all
weights by the same factor. In the full quadrant the unique
maximum-weight independent set is the even-even grid I.

Here is a direct charging certificate. For any independent set
J, assign each chosen non-I point's weight to adjacent members
of I as follows:
- odd-even gives all its weight to the west anchor;
- even-odd gives all its weight to the south anchor;
- odd-odd gives the fraction $z=1-2/(pq)$ to the southeast
  anchor and the fraction $1-z$ to the northwest anchor.

Every relevant anchor is in the quadrant and absent from J.
Relative to an anchor of weight one, its possibly incoming
weights from east, north, northwest, southeast are respectively
$$
  1/p,\quad 1/q,\quad p/q-2/q^2,\quad 2/p^2 .
$$
The other two neighbors send nothing. The six neighbors induce
a 6-cycle, so among those four nonzero directions the maximal
allowed combinations of incoming charges are bounded by
$$
  K=\max\Big\{1/p+p/q-2/q^2,\,
               1/q+2/p^2,\,
               p/q-2/q^2+2/p^2\Big\}<1.
$$
For completeness $p/q-2/q^2$ is decreasing for $q\ge p+1$
because $pq>4$. At $q=p+1$ the first expression is
$1-(p-1)/(p(p+1)^2)$; the second is at most $5/6$;
the third is less than 1 since
$p^3+p^2-4p-2>0$ for every integer $p\ge2$.
Thus $\mu(J\setminus I)\le K\mu(I\setminus J)$, proving
strict uniqueness unless $J=I$, and a quantitative weight gap.

In the original quadrant, the best interior packing is therefore
$B^*=\{\text{odd-odd}\}$, of weight
$\nu=V/((p+1)(q+1))$. When $\beta>0$ this gives
$P^*=\beta\nu$. Put this $B^*$ on every even $\ell$-level
and put the even-even grid on every odd level. The uncovered
sources of $B^*$ are exactly the even-even grid, while the
uncovered sources of the even-even grid are exactly the
odd-odd grid. Both directions between successive levels thus
satisfy every cover constraint. When $\beta\le0$, instead use
empty and full levels alternately. Hence each pair attains its
minimum simultaneously. The least weighted full-fibre cover cost
is
$$
 W=\frac{V-\beta_+\nu}{\ell(1-\ell^{-2})}.
$$
Multiplying by $k$ gives ordinary complement density
$$
 kW=\frac{1-\beta_+/((p+1)(q+1))}{\ell+1}.
$$

## 4. From weighted covers to the integer densities and stability

Repeat a minimizing cover on all r-fibres; CRT periodicity of r
and summable reciprocal weights show that its ordinary density
is $kW$. For any avoiding set, the complement has total
reciprocal weight in each complete r-fibre at least W, before
division by r. Truncating up to x costs total at most
$$
  \sum_{s\in\langle p,q,\ell\rangle}
  \frac{1}{s}\sum_{x/s<r\le x}\frac1r
  \ \ll\ \sum_{s\in\langle p,q,\ell\rangle}\frac{1+\log s}{s}
  <\infty .
$$
Also the allowed r have harmonic total $k\log x+O(1)$.
Thus the maximal upper logarithmic density of avoiding sets
is $1-kW$; this also bounds their maximal lower natural density
by partial summation. The ordinary-density construction attains
all the stated maxima.

**Unique optimizer and linear weighted stability.**
In the active range $q<\ell<1+p+q$ and in the strictly inactive
range $\ell>1+p+q$, the stated full-fibre optimizer is unique.
At $\ell=1+p+q$ the two displayed constructions are both optimal.
More quantitatively, in the unique ranges there is a constant
depending only on the three multipliers such that
$$
  \sum_{a,b,c}p^{-a}q^{-b}\ell^{-c}
    |1_{C}(a,b,c)-1_{C^*}(a,b,c)|
  \ \ll\ \sum_{a,b,c}p^{-a}q^{-b}\ell^{-c}1_C(a,b,c)-W
$$
for every full-fibre cover C.

To verify this, let $U(B)=\mathbb N_0^2\setminus R(B)$.
The exact pair excess is
$$
   \ell^{-1}\big(P^*-P(B)+\mu(B'\setminus U(B))\big).
$$
Write $E=P^*-P(B)$. In the active range, clean a finite B
to an interior disjoint packing $J\subset B$ with
$P(J)\ge P(B)$. The charging lemma bounds
$\mu(B^*\setminus J)$ by a constant times
$\mu(B^*)-\mu(J)\le E/\beta$. In particular
$\mu(B^*\setminus B)\ll E$. To bound extra points, start
with $B^*$ and add any point $x\notin B^*$. If its two
parities are even-odd, odd-even or even-even, respectively,
the predecessors that are missing at the boundary or already
in $R(B^*)$ account for at least
$1+p,\ 1+q,\ p+q$ times its own weight. In the first case
these are x and $x-e_1$ (when the predecessor exists);
in the second they are x and $x-e_2$; in the third they
are $x-e_1,x-e_2$. Thus every added point's marginal
newly covered weight is at most $q w(x)$, also when
there are other added points. It follows that
$$
 P(B\cup B^*)\le P^*-(\ell-q)\mu(B\setminus B^*),\qquad
 P(B)-P(B\cup B^*)\le\ell\mu(B^*\setminus B).
$$
Combining gives $\mu(B\setminus B^*)\ll E$ as well.
Finite exhaustion extends this to arbitrary B. This argument
covers $\ell=q+1$ too, even though some cleanup steps themselves
can preserve profit exactly. In the strictly inactive range
use $P(B)\le-(\ell-s)\mu(B)$ and $B^*=\varnothing$.
Finally $\mu(U(B)\triangle U(B^*))\le s\mu(B\triangle B^*)$,
as only the reverse corners of differing points can be affected.
This controls the odd level as well. Sum the pair bounds over
even c with factor $\ell^{-c}$.

In particular, **in the two unique ranges** ($\beta\ne0$), maximal
full logarithmic density forces
logarithmic-zero symmetric difference from the stated
valuation-parity set; for equality merely as an upper
logarithmic density, this assertion is along the maximizing
subsequences. The constants are uniform over fibres because
their shape and weights do not depend on r. At $\beta=0$, the two
covers above need not even agree modulo a zero-density set: for
$(p,q,\ell)=(3,7,11)$ their avoiding complements both have natural and
logarithmic density $11/12$, with symmetric difference of density $11/192$.

**Ordinary quantitative rigidity.** In the same unique ranges,
for every $0<\gamma<1$, an avoiding set with lower natural
density at least $d_*-\eta$ has upper natural density of its
symmetric difference from the canonical set $O_{\gamma,p,q,\ell}
(\eta^\gamma)$. Use the spatial rescaling in the Erdős #168
rigidity argument: along any divergent sequence extract signed
fibre profiles $f_x(s)$ after dividing the cumulative core
counts by $kX e^s$. Each has fixed sign, is bounded, and
$e^s|f_x(s)|$ is nondecreasing. Let $w_x=p^{-a}q^{-b}\ell^{-c}$
and $L_x=-\log w_x$. The weighted linear estimate gives
$\sum_x w_x|f_x(s)|\ll E(s)=\sum_x w_x f_x(s)$.
The ordinary density assumption gives
$F(s)=\sum_x w_xf_x(s-L_x)\le\eta/k$.
For $t=e^s$ in a compact interval of $(0,\infty)$, the normalized
count increment between $t$ and $u$ is $O(|t-u|+1/X)$.
This and geometric domination justify the limits as in the #168 argument.

For any $\theta\in(0,1)$ and $T$ sufficiently large depending
only on $\theta$, Hölder in x gives
$$
 \sum_x w_x L_xe^{L_x/T}|f_x(s)|
 \le \left(\sum_x w_x|f_x(s)|\right)^\theta
 \left(\sum_x w_x(L_xe^{L_x/T})^{1/(1-\theta)}|f_x(s)|\right)^{1-\theta}
 \ll_\theta E(s)^\theta .
$$
The coefficient for the second factor is summable if
$1/(T(1-\theta))\le 1/2$. Put $\chi(s)=e^{-|s|/T}$
and $H=\int\chi E$. Translate the cutoff in $\int\chi F$
and use this bound plus Hölder in s to obtain
$H\ll\eta T+T^{-\theta}H^\theta$. Thus $H\ll\eta^\theta$ for
$T\asymp\eta^{-(1-\theta)}$, with the $\eta=0$ case by
$T\to\infty$. For each x, the individual bound
$|f_x(s)|\ll w_x^{-1}E(s)$, its uniform boundedness, and the
monotonicity of $e^s|f_x(s)|$ on $[-L_x,-L_x+1]$ give
$$
 \sum_x w_x|f_x(-L_x)|
 \ll H^\theta\sum_x w_x^{1-\theta}e^{\theta(L_x+1)/T}
 \ll H^\theta .
$$
Choose $T$ large enough that the series converges. The left
side is the rescaled ordinary symmetric-difference density at
the center. Taking a sequence attaining the upper density
and selecting $\theta$ with $\theta^2\ge\gamma$ proves the
claim. No optimal exponent is asserted.

## 5. Strictly larger finite/upper ordinary constant

Let $\rho_{p,q,\ell}$ be the limiting finite avoidance
proportion, equal to the maximal upper natural density by the
classical fibre argument of Klotz Theorem 1 and Lemma 1.
The minimum whole-fibre reciprocal cover weight is W.
For the finite prefix $D_t=\langle p,q,\ell\rangle\cap[1,t]$,
write $\tau(t)$ for the minimum cover count. For any whole
cover C,
$$
 \sum_{x\in C}1/x-\int_1^\infty \tau(t)t^{-2}\,dt
   =\int_1^\infty(|C\cap D_t|-\tau(t))t^{-2}\,dt\ge0 .
$$
The integral on the left, multiplied by k, is
$1-\rho_{p,q,\ell}$ by summing finite cover increments.
Put $w=\min(q,p^2)>p$. Below $\ell$ there is no corner.
At $t\in[p\ell,w\ell)$, there are only the two corners based
at 1 and p. Their unique common point is p (by pairwise
coprimality and the strict order).
If C contains p, there is excess at least one on $[p,\ell)$.
Otherwise there is excess at least one on $[p\ell,w\ell)$.
The latter interval has smaller $dt/t^2$ weight, since
$\ell-p\ge1>1-p/w$. Consequently
$$
 \rho_{p,q,\ell}-d_*\ \ge\
       \frac{k}{\ell}\Big(\frac1p-\frac1w\Big)>0 .
$$
For $p,q,\ell=2,3,5$ this yields $\rho_{2,3,5}\ge1541/1800$.
The finite constant is not evaluated by this paper.

Run `node verify-four-point.js` for exact arithmetic examples: local charging inequalities, admissible valuation parity states, and literal two-layer optimization on three 4-by-4 grids. The general theorem is proved above, not inferred from the finite checks.
