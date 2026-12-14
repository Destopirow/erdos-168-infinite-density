# Exact rational extremal densities for finite shape families on one rational ratio

## Scope and prior work

Fix coprime integers $u>v\ge1$, and a finite, nonempty family of
finite **normalized** exponent shapes $E\subset\mathbb Z_{\ge0}$.
For each shape separately assume $\min E=0$ and write $L_E=\max E$.
Forbid every integer dilate of
$$
   B_E=\{u^e v^{L_E-e}:e\in E\}.
$$
If a shape is a singleton, it is $\{0\}$, and all integers
are forbidden, so the densities are all zero. Arbitrary prefactors or unnormalized shapes missing either declared endpoint are not part of the numerator-independence assertion.

Both the limiting finite-interval maximum (equivalently the largest
attainable upper natural density) and the largest lower natural,
natural, or logarithmic density are exactly computable **rational
numbers**. The first number is independent of $v$ when $u$
and the family of normalized exponent shapes are fixed.
The second number can depend on $v$. For example, for
$E=\{0,1,3\}$ and $u=5$, the first is $3879/3905$
for both $v=3,4$; the second is $775/781$ at $v=3$
and $198457/199936$ at $v=4$.

This uses the component variational principle of
[Klotz, Acta Arith. 32 (1977), Theorems 1 and 3 and Lemma 1](https://matwbn.icm.edu.pl/ksiazki/aa/aa32/aa3213.pdf#page=1),
with the classical role of [Graham–Spencer–Witsenhausen 1977](https://mathweb.ucsd.edu/~ronspubs/77_05_extremal_density.pdf)
for finite systems. Klotz also proved the weighted greedy optimum
for one integer generator and proved strict density gaps in explicit
examples. We do not claim a new general variational principle.
The endpoint pair $E=\{0,1\}$ is the $u/(u+1)$ theorem in
[Wakeham–Wood, arXiv:1107.1073v2](https://arxiv.org/abs/1107.1073).
The unweighted exponent problem is integer covering by translates:
see e.g. [Bollobás–Janson–Riordan, *On covering by translates of a set*](https://arxiv.org/abs/0910.3815),
Section 6 for unweighted asymptotic periodic coverings. That is
not the same as the exact weighted finite-prefix optima below.
The infinite Bellman fixed-point step and eventual exclusion of suboptimal actions (the discounted turnpike property) are standard; see [Feinberg–He](https://arxiv.org/abs/2502.05375). We use deterministic transitions to turn that property into exact periodic finite-horizon errors and sum the layer series. [Nathanson–O'Bryant](https://arxiv.org/abs/1307.8135) forbid geometric progressions with ratios among all powers of one base, an infinite shape family to which our finite-state result does not apply. A
bounded search has not located the general rationality or the
numerator-only finite-density formula stated here.

## 1. Component factorization

Let $\mu_n$ be the minimum number of covered vertices on
indices $0,\ldots,n-1$ hitting all translates of exponents
completely contained in those indices. Put $\mu_0=0$.
Let $V_n$ be the same minimum with vertex $i$ having
weight $\lambda^i$, for $\lambda=v/u$.
The increments $m_i=\mu_{i+1}-\mu_i$ lie in $\{0,1\}$:
truncation proves monotonicity and appending a selected last
vertex proves the upper bound on the increment.

If $v>1$, there is a unique representation $r u^a v^b$ for
each integer, $u\nmid r$, $v\nmid r$, $a,b\ge0$. This
continues to hold with composite $u,v$, by coprimality. An
edge lies inside a layer with fixed $r$ and $d=a+b$. Index this
layer in increasing order by $i=0,\ldots,d$ at
$r u^i v^{d-i}$. A dilate of $B_E$ inside the layer corresponds
to an integer translate $E+j$, $0\le j\le d-L_E$, and all
such translates occur. When $v=1$ use infinite $u$-adic lines
and the same increasing index i.

The density of the allowed r is $k=(1-1/u)(1-1/v)$ when
$v>1$, $k=1-1/u$ when $v=1$, by periodicity. The known
component variational formulas also follow directly. At each
vertex $u^i v^b$ newly included in its layer the finite minimum
cover increments by $m_i$, independent of $b$. Thus for
$v>1$ the limiting finite minimum cover proportion is
$$
 k\sum_{i,b\ge0}m_i u^{-i}v^{-b}
    =(1-1/u)\sum_{i\ge0}m_i u^{-i}.
$$
For $v=1$ the same expression follows from the single index i.
To justify taking the limit, write the number of eligible r up to
$x/(u^i v^b)$, divide by x, and dominate by $u^{-i}v^{-b}$.
By Klotz Lemma 1 the resulting complementary avoidance limit is
attained as upper natural density (the family of generators
is finite). One can also see attainment by taking a sequence of disjoint bands $[M_j,X_j]$ with $M_j/X_j$ tending to zero and each next band starting above the preceding endpoint by more than the largest within-shape ratio. Keep the restriction of a finite optimizer within each band. No forbidden configuration crosses bands, and the lost count at $X_j$ is at most $M_j$.

For the natural or logarithmic problem, the least reciprocal
weight in a full smooth fibre is
$$
 W=\sum_{d\ge0}v^{-d}V_{d+1}\quad(v>1),\qquad
 W=V_\infty\quad(v=1).
$$
Indeed layers are independent and their weights scale by $v^{-d}$.
The maximum density in question is $1-kW$. For completeness,
pick a minimizing cover in each layer (for the infinite line use
compactness and uniform convergence of reciprocal weights). Repeat
the resulting choice in every r-fibre. The resulting ordinary
density is $1-kW$ by the same summable domination using the
density k of r. Conversely the complement in each r-fibre must
have reciprocal weight at least W. On truncating at x the total
discard over $r\le x$ is bounded by
$$
  \sum_{s\in U}s^{-1}\sum_{x/s<r\le x}r^{-1}
       \ll \sum_{s\in U}(1+\log s)/s<\infty.
$$
Here $U=\langle u,v\rangle$ or $\langle u\rangle$ as
appropriate, and summability is by the finite product of
geometric series and its first moments. Thus the lower log density
of the complement is at least $kW$. Partial summation bounds
the maximal lower natural avoidance density by its maximal upper
logarithmic density, proving the required equality.

## 2. Finite-state exact rational evaluation

Let $L=\max_E L_E$. Use all $2^L$ bit histories of length L as
states, with initial state $s_0=11\cdots1$. A bit one means
the vertex is in the cover. Appending $x=0,1$ is legal if
no translate ending at that appended position consists entirely of
zeros. Appending one is always legal. The initial ones represent
indices below zero: every edge with a negative starting point has
a negative minimum index and is automatically met.
This checks each translate exactly on the step at which its maximum
is appended. Let $A(s)$ be the legal bits, and $t(s,x)$ the
new state.

### Unweighted

Let $D_n(s)$ be the minimum unweighted cost of n moves from s.
Then $D_0=0$ and $D_{n+1}(s)=\min_{x\in A(s)}(x+
D_n(t(s,x)))$. We have $0\le D_n(s)-D_n(s_0)\le L$.
The lower bound follows because initial ones only relax constraints.
For n at least L, prepend L ones, resetting the history to $s_0$,
then take an optimal path of length $n-L$, costing at most
$L+D_n(s_0)$; for shorter n choose all ones.
Thus the normalized integer vector takes finitely many states,
and its next vector is given by a fixed map: apply the recurrence
and subtract its value at $s_0$. In particular the increments
$m_i$ are ultimately periodic. Evaluating their series at $1/u$
is an exact finite sum of rational geometric series.

### Discounted finite horizons

Let $V_n(s)$ be the minimum discounted cost of n moves from s:
$V_0(s)=0$, and
$$
 V_{n+1}(s)=\min_{x\in A(s)}\big(x+\lambda V_n(t(s,x))\big).
$$
Write $V_*(s)$ for its bounded fixed point. The recurrence
is a contraction with ratio $\lambda$ in the supremum norm,
and $\|V_n-V_*\|_\infty\le\lambda^n/(1-\lambda)$.
Choose a minimizing action at each state in the fixed-point
formula. This produces a deterministic stationary policy; from
every state, the action stream is eventually periodic. Its
discounted cost is exactly $V_*(s)$ by unwinding the fixed-point
identity, so $V_*$ is rational, with an elementary finite
computation by searching stationary policies and checking Bellman
inequalities. For $v=1$ this alone computes $W=V_*(s_0)$.

For $v>1$, rationality of each $V_n$ individually does not
suffice to sum the layer series. At $V_*$, every non-minimizing
action has a strictly positive gap; the minimum such gap is
positive when the finite set is nonempty. For all sufficiently
large n, therefore, every minimizing action in the recurrence
for $V_{n+1}$ belongs to the set $A_*(s)$ of actions minimizing
at $V_*$. An effective sufficient bound takes
$2\lambda^{n+1}/(1-\lambda)$ strictly smaller than that gap. Here all costs are nonnegative, so $0\le V_*-V_n$ coordinatewise; the verifier uses this one-sided bound to omit the factor two.
Put
$$
  Z_n(s)=\lambda^{-n}(V_n(s)-V_*(s)).
$$
After that bound the recurrence is exactly
$$
  Z_{n+1}(s)=\min_{x\in A_*(s)} Z_n(t(s,x)).
$$
Each future coordinate is one of the finitely many coordinates
at the initial index of this recurrence. It follows that the full
vector is ultimately periodic. Consequently the weighted fibre
series $W=\sum_{d\ge0}v^{-d}V_{d+1}(s_0)$ is rational:
one term uses the constant $V_*(s_0)$ with ratio $1/v$;
the other uses the ultimately periodic $Z_{d+1}(s_0)$ and
ratio $\lambda/v=1/u$. The proof describes a terminating exact
algorithm and no numerical convergence is used as a certificate.

## 3. Coincidence criterion and examples

Let $s_1<s_2<\cdots$ be the multiplicative vertex set $U$;
write $\nu(t)$ for the minimum cover size on $U\cap[1,t]$.
For an integral infinite cover D of U,
$$
 \sum_{p\in D}\frac1p=\int_1^\infty |D\cap[1,t]|\,\frac{dt}{t^2}
         \ge\int_1^\infty \nu(t)\,\frac{dt}{t^2}.
$$
The right side is the finite minimum density divided by k.
The minima coincide exactly when an infinite cover is optimal on
every prefix, by weighted compact attainment and the strictly
positive integral measure of every prefix interval. More generally
this identity works for any finite-prime-support shape family,
not just the rank-one class here. A finite obstruction where no
cover is optimum at every $s_i$ through $s_j$ proves a
density gap at least $k\min_{i\le j}(s_i^{-1}-s_{i+1}^{-1})$.
This compares the two classical variational formulas rather than
claiming them anew. Klotz Examples 2 and 4 had already exhibited
particular strict gaps.

In the normalized rank-one setting, all-prefix optimum is
equivalent to that property on the exponent line, since every
initial segment of that line occurs as a complete layer. If a smooth-fibre cover is optimal at every integer cutoff, each constituent layer restriction must then be optimal at every prefix cutoff. Conversely, an optimal prefix chain on the line supplies such a cover independently in each layer. Any
all-prefix cover must add precisely when a new constraint is not
hit: an unnecessary bit would already exceed the previous minimum,
and a necessary bit is forced. Thus the uniquely forced candidate
appends zero if legal, otherwise one. Its state trajectory is
ultimately periodic. Comparing its increments to the $m_i$ above
decides equality from finite data, independently of $u,v$.

Exact arithmetic example rows (first number is upper natural /
finite, second is lower natural / natural / logarithmic):
$$
\begin{array}{c|c|c|c}
E & (u,v) & \text{first} & \text{second}\\
\{0,1,3\}& (2,1)&57/62&28/31\\
\{0,1,3\}& (3,2)&353/363&117/121\\
\{0,1,3\}& (5,3)&3879/3905&775/781\\
\{0,1,3\}& (5,4)&3879/3905&198457/199936\\
\{0,1,3\}& (7,6)&19557/19607&3620353/3630096\\
\{0,1,2\}& (5,4)&30/31&30/31\\
\{0,1,4,5\}& (5,4)&3755/3756&3755/3756
\end{array}
$$
Replay `node verify-rational-shapes.js`. The verifier uses exact
rational BigInt throughout, and independently enumerates literal
subsets of exponent prefixes of lengths zero through 14 for
each of eight worked instances to check unweighted and weighted horizons against the stationary/periodic certificates. The eighth row uses both shapes {0,1,2} and {0,2,4} with ratio 3/2; both densities are 12/13. Independently, `node verify-enclosures.js` builds the first 60 horizons in the forward direction using integer costs, and checks the reported fractions against exact bounded-tail intervals; it does not use the policies or periods. No computation is a premise of the general theorem.
