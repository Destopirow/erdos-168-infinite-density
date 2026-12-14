# Erdős #168: exact two-scale law at the finite extremum

## Statement

Let $A\subset\mathbb N$ contain no triple $\{n,2n,3n\}$,
and let $\rho$ be the limiting maximum proportion of such
sets in $[1,X]$, as in
[Graham–Spencer–Witsenhausen 1977, §4](https://mathweb.ucsd.edu/~ronspubs/77_05_extremal_density.pdf)
and [Li–Li–Yang, arXiv:2612.11149v1](https://arxiv.org/abs/2612.11149v1).
If at a sequence $X_j\to\infty$ the proportion approaches $\rho$,
then
$$
  \limsup_j\frac{|A\cap[1,X_j/3]|}{X_j/3}
       \le \rho-D(1/3)< 7/10 .
$$
Here $D(1/3)$ is an explicit nonnegative, effectively convergent
series of finite optimization losses, defined below. The first
bound is *sharp as a two-scale statement*: there exists one
admissible sequence A attaining $\rho$ at $X_j$ and
$\rho-D(1/3)$ at $X_j/3$, while retaining full logarithmic
density $3/4$. It does **not** identify the maximum possible
lower natural density among those A with upper natural density
$\rho$, since other intermediate cutoffs can have a smaller
proportion.

In particular any A with upper natural density $\rho$ has
lower natural density bounded away from $3/4$, in fact below
$7/10$. The elementary, computer-free bound is
$\rho-7/72$. The strict $7/10$ comparison can be certified by
a short exact integer/rational computation without using the
recent exact formula for $\tau$.

## 1. The two-scale functional, any ratio

Write $S=\{2^a3^b:a,b\ge0\}$ and $D_t=S\cap[1,t]$.
Let $\tau(t)$ be the minimum number of vertices in a cover of
all corners entirely in $D_t$. For $0<\lambda\le1$, let
$$
 \ell_\lambda(t)=
 \min\left\{|C\cap D_{\lambda t}|:
 C\text{ covers corners in }D_t,\quad |C|=\tau(t)\right\},
 \qquad d_\lambda(t)=\ell_\lambda(t)-\tau(\lambda t)\ge0 .
$$
Thus the lexicographic cover preserves the full-prefix optimum
and then minimizes the number of deleted points on the smaller
prefix. Define the exact loss
$$
  D(\lambda)=\frac{1}{3\lambda}
         \int_1^\infty d_\lambda(t)\,\frac{dt}{t^2}.
$$
The integral converges and has computable tail since
$d_\lambda(t)\le |D_t|=O((1+\log t)^2)$. For $\lambda=1/3$,
both prefixes change only when t crosses a 3-smooth value.
If $s_i$ are the increasing smooth values, this gives
$$
 D(1/3)=\sum_{i\ge1}d_{1/3}(s_i)
                       \left(\frac1{s_i}-\frac1{s_{i+1}}\right).
$$
For general $\lambda$, use the two step sets $s_i,s_i/\lambda$.

At each finite horizon X, write every integer uniquely as $rp$
with $(r,6)=1$ and $p\in S$. The forks remain within one r.
Let $F(X)$ be the maximum avoiding size, and $M_\lambda(X)$
the maximum smaller-prefix size among sets with full size $F(X)$.
Independence of the fibres gives the exact finite identities
$$
 F(\lambda X)-M_\lambda(X)
     =\sum_{\substack{r\le X\\\gcd(r,6)=1}}d_\lambda(X/r),\qquad
 \frac{M_\lambda(X)}{\lambda X}\longrightarrow \rho-D(\lambda).
$$
For the limit, discard $r\le X/T$ and Riemann-sum the finitely
many step intervals over $r/X\in[1/T,1]$; the admissible
cores r have density $1/3$. Uniformly in X the discarded
contribution divided by X is at most
$$
  |D_T|/T+\sum_{s>T,\ s\in S}s^{-1},
$$
which tends to zero by geometric summation. In the integral
make the change of variable $t=X/r$ after scaling.

Now allow an almost-optimal A. If its deficit
$\Delta_X=F(X)-|A\cap[1,X]|$ is $o(X)$, then the number of
bad fibres (those not attaining $\tau(X/r)$) is at most
$\Delta_X$. The bad fibres with $r>X/T$ can change the
smaller-prefix count relative to $M_\lambda(X)$ by at most
$|D_T|\Delta_X$. The rest cost the same uniform tail above.
First send X to infinity along the sequence of near-extremizers,
then T to infinity. This proves the sharp upper bound
$\rho-D(\lambda)$ along every such sequence.

**Sharpness simultaneously with logarithmic optimality.** For
each of very sparse $X_j$, choose a finite lexicographic
extremizer for the fixed $\lambda$. Set
$Y_j=X_j e^{-\sqrt{\log X_j}}$, and start with
$A^0=\{n:v_3(n)\text{ even}\}$. In the protective band
$[Y_j/3,3X_j]$, keep exactly the finite extremizer restricted
to $[Y_j,X_j]$. Choose the bands disjoint. Any fork touching
a retained piece is entirely in its band since all pairwise
ratios in a fork are at most 3, and any fork entirely outside
the bands would lie in $A^0$. The count at $X_j$ and at
$\lambda X_j$ changes by at most $Y_j=o(X_j)$ from the finite
extremizer. The harmonic weight of each band is
$O(1+\sqrt{\log X_j})$; choosing the $X_j$ sufficiently fast
makes the cumulative harmonic symmetric difference $o(\log x)$
at every horizon, not merely at $X_j$. Thus full logarithmic
density remains $3/4$, with both local asymptotic proportions
attaining their bounds.

## 2. A small hand certificate and the exact cutoff certificate

If $t\in[6,9)$, its only corners have bases 1 and 2, forcing
the singleton cover $\{2\}$; there are no corners at $t/3$,
so the loss is 1. If $t\in[12,18)$, the corners have bases
1,2,3,4, and their only 2-cover is $\{3,4\}$.
Indeed, any pair hitting the first three and the last must take
4 from the last: taking 8 or 12 would require a common point
of the first three, which do not have one. Then the common
point of corners 1 and 3 is 3. Both chosen points are at most
$t/3$ whereas the smaller prefix optimum is 1. The loss
is again 1.

On $[24,27)$, the disjoint corners at bases 1,6,8 force a
3-cover to choose one from each. The base-4 corner forces the
choice 8 in the last one, since otherwise the base-6 choice
would have to be 12 and the first choice would have to hit
both earlier bases 2,3 at incompatible points. Bases 2,3
then force the choice 6 in the middle one. Thus all three
selected vertices are at most 8 and the smaller prefix has
optimum 1, giving loss 2. On $[48,54)$, the disjoint
corners at 1,9,12,16 force one choice each. The corners at
2,3,4,8 successively force the choices 2,9,12,16 respectively.
This 4-cover works on all corners. All four choices are in the
smaller prefix of optimum 2. Hence
$$
 D(1/3)\ge (1/6-1/9)+(1/12-1/18)
     +2(1/24-1/27)+2(1/48-1/54)=7/72 .
$$

The standalone exact replay `node verify-two-scale.js` computes
the minimum covers on each smooth cutoff through 4096 and the
lexicographic loss cells through 1024. A row $b$ of $D_t$
has the allowable exponents $0\le a<w_b$. With chosen current
mask m, the row above must contain, among its vertices, every
index a for which bits $a,a+1$ of m are both zero. This is
precisely the corner condition, since the upper row width is
less than the current row width. For each mask, the row DP
adds its weight to the minimum over required supersets in
the upper row. Assign each chosen vertex integer weight B
plus 1 if in the smaller prefix, with $B=1+|D_t|$, to
encode the lexicographic comparison exactly.

The replay uses integer DP and rational BigInt, reporting
$$
 D(1/3)\ge\frac{75683}{746496},\qquad
 \rho \le 1-\frac13\sum_{s_i\le4096}
        \frac{\tau(s_i)-\tau(s_{i-1})}{s_i}
      =\frac{336479}{419904}.
$$
The second bound follows independently by summing the finite
cover increments over the periodic base r and omitting their
nonnegative reciprocal tail. The exact difference is
$4702517/6718464<0.7$. The script uses 56 smooth cutoffs total
and the checked run takes about 34 ms in the local JS isolate.

## 3. A robust linear loss tradeoff

Write $\overline d(A)=U,\underline d(A)=L$. In every cell used
by the exact $1024$ certificate, the loss $d_{1/3}(t)$ is at
most 2. On any fibre let e be its full-prefix cover excess above
$\tau(t)$, and $e'$ its small-prefix excess above $\tau(t/3)$.
If $e=0$, then $e'\ge d_{1/3}(t)$. If $e\ge1$, then
$2e+e'\ge2\ge d_{1/3}(t)$ on those cells. Outside the
cells use $e,e'\ge0$. Sum this inequality over r.
After dividing by $X/3$, taking X along the upper-density
subsequence, and lower bounding the smaller-cutoff proportion
by L, this proves the rigorous general half-plane
$$
   L+6U \le 7\rho-\frac{75683}{746496}.
$$
In particular, $\overline d(A)=\rho$ rules out lower density
above the exact fraction shown, without assuming existence of
ordinary density or of logarithmic density. We make no claim
that the half-plane is the full attainable density spectrum.

## Prior-art status

The fibre decomposition and one-horizon counting are classical.
The minimum corner-cover formula of Li–Li–Yang, which is used for other
parts of the project, is not used in this two-scale theorem.
[Veselinov, arXiv:2604.15515](https://arxiv.org/abs/2604.15515),
§6 already studies incompatible optimal finite prefixes. This
is consistent with and motivates the nonzero two-scale loss.
The claims here are the exact scale-dependent asymptotic loss
formula, its attainability along both prescribed cutoffs in one
set, and the stated quantitative universal bounds.

## Independent larger cutoff

`node verify-two-scale-extended.js` uses independently written integer row-mask recurrences. Taking both cutoffs at 32768 gives the exact enclosure

$\rho\le 3587759/4478976,\qquad D(1/3)\ge65751625/644972544,$

and therefore $\rho-D(1/3)\le450885671/644972544<0.699078$. The replay also checks $d_{1/3}(t)\le2$ on all retained cells, allowing the same linear tradeoff with the following larger loss term: $L+6U\le7\rho-65751625/644972544$.

