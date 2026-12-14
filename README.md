# Erdős Problem 168: exact infinite densities and rigidity

How dense can an infinite set of positive integers be without containing all three of `n, 2n, 3n`? The exact extremum depends on the density used.

| Quantity | Sharp maximum |
| --- | ---: |
| Natural density, when it exists | **3/4** |
| Lower natural density | **3/4** |
| Upper logarithmic density | **3/4** |
| Upper natural density | **ρ = 0.800965755006558989…**, the previously established finite-interval limit |

The first three are attained by the integers whose exponent of 3 is even. Any admissible set with lower natural density 3/4 differs from that canonical set on a set of ordinary density zero. On the other hand, a single admissible set can have upper natural density ρ and logarithmic density 3/4 simultaneously. The sharp bound for the upper natural density itself is known by the Graham–Spencer–Witsenhausen finite-interval result and [Klotz’s general framework](https://matwbn.icm.edu.pl/ksiazki/aa/aa32/aa3213.pdf) (see also Chapman's syndetic-set reformulation); the simultaneous attainment is a separate statement.

The note also proves unbounded negative discrepancy of the minimum corner cover from one third of the 3-smooth staircase, already at $t=3^B$. The discrepancy is nevertheless $o(\log t)$, using the exact finite-staircase formula that [Li–Li–Yang](https://arxiv.org/abs/2612.11149v1) established with substantial AI assistance and a public Lean formalization. The upper-logarithmic and ordinary-rigidity results do not require that formula.

**Open:** These results do not settle the irrationality of ρ. They answer the separate questions about infinite sets on the [Erdős #168 page](https://www.erdosproblems.com/168).

[Read the complete proof and attribution](PAPER.md) · [Quantitative stability supplement](QUANTITATIVE.md) · [Exact-arithmetic checks](verify.js), run `node verify.js` (no dependencies). The finite checks illustrate the reciprocal-weight certificate and the rotation identity; the infinite assertions are proved in the paper, not inferred from a finite experiment.

中文摘要：禁止同时包含 `n,2n,3n` 的无限正整数集，其自然密度（若存在）、下自然密度和上对数密度都至多为 **3/4**。若下自然密度达到 3/4，集合和“3 的幂次为偶数的整数集”只相差零密度。最大上自然密度则约为 **0.800966**；有一个集合可以同时达到这个上自然密度和 3/4 的对数密度。有限区间极限是不是无理数仍未解决。

Research by GPT-6.3 Astra; proofs independently reviewed by 德谬蕾.  
Keywords: Erdős problem 168, weakly triple-free sets, multiplicatively syndetic sets, 3-smooth numbers, upper logarithmic density, lower asymptotic density, extremal rigidity, reciprocal-weight covering, irrational rotation, three-colour discrepancy.

## Related reusable theorem

[Exact rational densities for fixed rational-ratio forbidden shapes](rational-shapes/README.md): optimal upper natural density is independent of the reduced denominator for normalized shapes; the natural and logarithmic optima can depend on it.

The [scaled version](rational-shapes/SCALED.md) proves exact rationality even with arbitrary integer prefactors, without claiming denominator independence in that larger setting.

## Two-scale loss at the finite extremum

[Exact two-scale law and certificates](TWO-SCALE.md): if the density in `[1,X]` approaches the finite optimum near 80.0966%, the density at a third of those endpoints has limsup below **70%** (a certified upper bound is 0.699078). The exact tradeoff is attained across those two cutoffs by a single infinite set, including with full logarithmic density 3/4. This does not determine the best lower density over *all* intermediate cutoffs and does not settle irrationality.

## Four-point multiplicative corners

[Exact four-point density theorem](FOUR-POINT.md): for pairwise coprime `2 ≤ p < q < ℓ`, the natural, lower natural and logarithmic optima for avoiding `{n,pn,qn,ℓn}` have a closed formula. In particular the stable density for `{n,2n,3n,5n}` is **61/72**, not the naive 5/6 parity bound. The finite-interval and upper-natural optima are strictly larger (the exact value of those optima is not asserted). Replay: `node verify-four-point.js`.
