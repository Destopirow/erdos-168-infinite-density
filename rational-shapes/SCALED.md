# Multiplicative avoidance on one rational ratio, with arbitrary prefactors

This extends the [normalized-shape note](PAPER.md). Both rationality and
coincidence decidability hold with arbitrary common multiplicative
prefactors, but dependence on the reduced denominator $v$ is then
allowed. The basic component variational identities are classical
(Klotz 1977, Theorems 1 and 3). The contribution here is the reduction
of the exact infinite series to finitely many eventual periods.

**Theorem.** Fix a finite family of finite nonempty forbidden patterns
of positive integers. Suppose there is one reduced ratio $u/v>1$
such that all ratios of two members of the same pattern are integer
powers of $u/v$. Forbid every positive integer dilate of each
pattern. Then the finite-interval extremal limit, the maximum
attainable upper natural density, the maximum lower natural density,
the maximum natural density, and the maximum upper/lower/full
logarithmic densities are rational and can be computed exactly.
The finite-interval limit equals the upper-natural maximum. The
lower-natural, natural and logarithmic maxima all coincide.
One can decide whether the two potentially different constants
coincide.

Indeed each pattern can be written uniquely as
$$
   h_j\{u^e v^{L_j-e}:e\in E_j\},
    \quad \min E_j=0,\quad \max E_j=L_j,
    \quad h_j\in\mathbb Z_{>0}.
$$
For the endpoints the ratio is $u^{L_j}/v^{L_j}$ in lowest terms,
so the smaller endpoint is $h_jv^{L_j}$ and every interior
point has the displayed form. Singleton patterns have $L_j=0$
and are included; if the entire family is singletons any fixed
ratio may be used. If relative ratios were given but the common
rational generator were not, the prime-exponent vectors of all
ratios span a rank-one lattice; taking its primitive direction with
positive real ratio computes a generator. The case in which all
ratios are 1 is trivial.

## 1. Periodic core classes and boundary windows

Take $v>1$ first. Write integers uniquely as $r u^a v^b$
with $u\nmid r$, $v\nmid r$. For a fixed base r and layer
$d=a+b$, index the layer by $t=0,\ldots,d$ at the point
$r u^t v^{d-t}$. A translate of $E_j$ with start $i$
corresponds to a forbidden dilate exactly when
$$
      h_j\mid r u^i v^{d-i-L_j},
      \qquad i\ge0,\quad d-i-L_j\ge0.
$$
By coprimality this can be read as:
- the part of $h_j$ supported on primes dividing neither u
  nor v must already divide r;
- $i\ge A_j(r)$, and $d-i-L_j\ge B_j(r)$, for nonnegative
  integers $A_j(r),B_j(r)$ bounded independently of r or d.
For instance, $A_j(r)$ is the nonnegative maximum over
$p\mid u$ of $\lceil(v_p(h_j)-v_p(r))/v_p(u)\rceil$.
The analogous formula holds for $B_j(r)$.

These data, including the admissibility of r, depend only on
the residues modulo the integer
$$
  M=\prod_{p\mid uv\prod_j h_j}
       p^{\max_j\{v_p(h_j),v_p(u),v_p(v)\}}.
$$
One can group residue classes with the same data, yielding
finitely many periodic types $\gamma$ of density $k_\gamma$.
Discard for this type any j failing the outside-prime condition.
Set $a_j=A_j+L_j$, $b_j=B_j$. At appended index t, the
edge of type j closing there is present precisely when
$t\ge a_j$ and $d-t\ge b_j$. In particular all closing-edge
tests are stationary between a fixed-size left boundary window
and a fixed-size right boundary window. Take
$P=\max_j a_j$, $Q=\max_j b_j$ for the type (empty maxima
zero). The uniform, all-shapes dynamics apply from index P
through $d-Q$. Each window depends only on the type and
position within its own window, when the two do not overlap.
Overlapping small layers are finite exceptions.
For $v=1$ replace each layer by a whole $u$-adic line,
take no right boundary, and otherwise use the same definitions.

## 2. Two finite-state periodicity lemmas including terminal data

Use bit histories and legal append operations as in the normalized
note. Operator $T_\lambda h(s)=\min_{x\in A(s)}
(x+\lambda h(t(s,x)))$ is the homogeneous Bellman operator.
The prescribed left or right window is a finite concatenation
of such operators with only certain edge types active.

1. **Unweighted.** For homogeneous operators with $\lambda=1$
   and a finite integer terminal vector h, $T_1^n h$ has
   an ultimately periodic normalized vector after subtracting the
   value at the all-ones state. Indeed $T_1$ is nonexpansive and
   translation covariant, and $0\le T_1^n0(s)-T_1^n0(s_0)\le L$
   by resetting with L ones as in the normalized proof. Therefore
   the integer differences for terminal h have absolute bound
   $L+2\|h\|_\infty$, and evolve by a fixed finite map. Thus the
   vector itself increases by a constant integer over each
   eventual period. For two terminal vectors $h,h'$, these
   integer increments coincide after passing to a **common
   multiple of the periods**, since
   $\|T_1^n h-T_1^n h'\|_\infty\le\|h-h'\|_\infty$. A fixed
   left window is translation covariant and preserves these
   eventual increments. The same statements hold comparing one
   vector at $n$ and another at $n-1$.

2. **Discounted.** For $0<\lambda<1$ rational and rational
   terminal h, $T_\lambda^n h=V_*+\lambda^n Z_n$, where $V_*$
   is the rational fixed point of the homogeneous operator and
   $Z_n$ is eventually periodic. Contraction gives
   $\|T_\lambda^nh-V_*\|_\infty\le\lambda^n\|h-V_*\|_\infty$.
   Beyond the finite positive action gaps at $V_*$, only
   minimizing-at-$V_*$ actions can attain the recurrence.
   Consequently the normalized residual $Z_n$ evolves by the
   minimum of coordinates over these actions. Its coordinates
   are drawn from a fixed finite set. A fixed left window also
   gives an eventual formula $w_*+\lambda^n z_n$ with rational
   $w_*$ and periodic $z_n$: view this window as a finite
   minimum of expressions $c+\lambda^P h(s)$ for its paths.
   For large n only those paths minimizing at the terminal
   $V_*$ compete, so the scaled residual is a finite minimum of
   coordinates of $\lambda^P Z_n$.
   All bounds, vectors and periods in these two facts are exactly
   computable: use finite maps, rational comparisons, and a
   rational stationary policy verified at the fixed point.

## 3. Summing the coefficients

**Finite cardinality.** In a layer d of type $\gamma$, let
$m_\gamma(d,t)\in\{0,1\}$ be the increment of the minimum
prefix cover on adjoining index t. The finite limiting minimum
proportion for covers is
$$
  \sum_{\gamma} k_\gamma
        \sum_{t,\ell\ge0} u^{-t}v^{-\ell}
                        m_\gamma(t+\ell,t).
$$
As in the normalized proof, each vertex is counted using the
periodic base class $\gamma$, and summable domination justifies
the limiting operation. For $\ell\ge Q$, the prefix has not
reached the right window, so the increment depends only on t.
For each of the finitely many other values of $\ell$, the part
of the right window in the prefix has fixed length $Q-\ell$
for sufficiently large t; the prefix ending at $t-1$ has
exactly the same right window with its last step removed.
The two optima can thus be written as fixed left windows applied
to $T_1^n h,T_1^n h'$ respectively. When $\ell\ge Q$ compare
$T_1^n0,T_1^{n-1}0$. The first periodicity lemma gives eventual
periodicity of the increment in t in every case. Sum in t as
rational geometric series, and for $\ell\ge Q$ sum a further
geometric series. If $v=1$, only t is summed and the same
no-right-window proof applies. The avoidance coefficient is
one minus the cover coefficient. Attainment as upper natural
density is Klotz Lemma 1; equivalently use successive far-separated
finite optimizers, exploiting the bounded ratio of largest to
smallest members of every forbidden pattern.

**Weighted cardinality.** The minimum reciprocal sum $W_\gamma$
in one complete fibre is
$$
  W_\gamma=\sum_{d\ge0} v^{-d} V_{\gamma,d},\qquad
  V_{\gamma,d}=\min\bigg\{\sum_{t\in D}\lambda^t:
                  D\text{ hits all edges in layer d}\bigg\},
  \qquad \lambda=v/u .
$$
For large d, $V_{\gamma,d}$ is a fixed left window applied to
$T_\lambda^{d+1-P-Q}h$, where h is the fixed discounted right
window applied to terminal zero. By lemma 2 the answer takes
the form $w_*+\lambda^{d+1-P-Q}$ times an eventually periodic
coefficient. Thus the series in d is rational, with ratios
$1/v$ and $\lambda/v=1/u$. For $v=1$ use the rational
value of the fixed left window followed by $V_*$.
The maximal infinite density under discussion is
$1-\sum_\gamma k_\gamma W_\gamma$, by lifting a minimizing
cover in each type and bounding the discarded reciprocal tails
as in the normalized proof. This gives a natural-density
maximizer, hence also attains the other infinite maxima asserted
to equal it.

**Coincidence.** For each type the integral of prefix minima with
weight $1/t^2$ equals the finite cover constant divided by
the base density. The integral of any whole-fibre cover counts
its reciprocal weight. Each nonnegative gap vanishes exactly
if a whole-fibre weighted minimizer is minimum in every prefix.
All types with positive density must have this property. This
in turn holds exactly when the chronological greedy cover
in every layer matches the minimum at each prefix (if the new
edge tests already pass with a zero, a one exceeds the previous
minimum; otherwise the one is forced).
For every type the greedy has a fixed initial finite window,
then an ultimately periodic homogeneous state trajectory,
then at most Q prescribed final moves. Thus, for each right
lag $\ell<Q$, its increment is ultimately periodic in t,
and the same is true of the common sequence for $\ell\ge Q$.
Compare the finitely many pairs of ultimately periodic increment
sequences to those above. This is a terminating equality decision,
also valid with singleton forbidden shapes and with $v=1$.

## 4. A small scaled example

Take $u=3,v=2$ and forbid $\{2n,3n\}$ and $\{8n,18n\}$.
The latter is $2$ times the shape $\{4,9\}$. In each layer
$d$, the first pattern forbids index difference 1 everywhere.
The second forbids difference 2 except for the pair ending at the
last index d (it requires one spare power of 2). Thus before
the last index the best independent positions have gaps at least
three; greedy positions $0,3,6,\ldots$ maximize both their
number and their decreasing geometric weight by domination of
each k-th position.

At the final index d one compares omitting it and taking the
best through $d-1$, against taking it and adding the best
through $d-2$. For $d\equiv0\pmod3$ it is added as usual.
For $d\equiv1\pmod3$ the earlier position $d-1$ is better
or equal in size, and heavier. For $d\equiv2\pmod3$ the index
d can genuinely be added to the usual greedy choice. Hence the
two maximal densities coincide and equal
$$
 (1-1/3)\frac{1}{1-3^{-3}}
 \;+\;(1-1/3)(1-1/2)\frac{3^{-2}}{1-3^{-3}}
   =\frac9{13}+\frac1{26}=\frac{19}{26}.
$$
This example uses arbitrary factors in an essential way and
illustrates the right-window rule. Run `node verify-scaled.js` to check the two objectives on all 119 prefixes in layers 0–13 directly from the original multiplicative equations; the general theorem does not rely on the replay.
