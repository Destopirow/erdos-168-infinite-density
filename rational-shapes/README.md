# Fixed rational-ratio forbidden shapes: exact extremal densities

This companion to [the Erdős 168 note](../PAPER.md) studies finitely many patterns of the form
`{u^e v^(L-e) : e in E}`, up to integer dilation. Here `u/v > 1` is reduced, the finite shape `E` includes `0` and `L`, and `L` can vary with the shape.

- The maximum upper natural density, the maximum natural density, and the logarithmic optimum are **rational and exactly computable**.
- For these normalized shapes, the upper natural optimum depends on the numerator `u` but not the denominator `v`. The natural/logarithmic optimum can depend on both.
- A finite computation decides whether the upper natural and natural optima agree.

For the exponent shape `{0,1,3}`, ratios `5/3` and `5/4` have the same largest upper natural density `3879/3905`, but different maximum natural densities: `775/781` and `198457/199936`, respectively.

[Full proof and earlier work](PAPER.md) · `node verify-rational-shapes.js` verifies eight exact worked examples · `node verify-enclosures.js` independently checks exact arithmetic enclosures.

中文摘要：对同一约分公比的有限种指数禁形，几种极值密度都能精确算成分数。规范化后，最大上自然密度只由公比分子与指数形状决定；最大自然密度可以随分母变化。任意公共倍数、无限多禁形或多个独立公比不在这条分子不变性定理的范围内。

Keywords: extremal density, forbidden multiplicative patterns, rational ratio, geometric progression, finite-state covering, discounted Bellman recurrence, ultimately periodic.

## Arbitrary integer prefactors

[Scaled-shape extension](SCALED.md) proves rationality and an equality decision for **every finite family** of multiplicative patterns supported on powers of one common reduced rational ratio, including arbitrary integer prefactors and singleton patterns. Numerator-only dependence does not extend to arbitrary prefactors. `node verify-scaled.js` independently checks the worked `19/26` example.
