# Ch 4 — the workshop

Book file: `book/part1/convergence/index.md`. Shape: `overview.md`. The
label is a content shorthand, not a title.

The section list and the items below are decided. The full purpose
discussion (opening question, order of the story, remembered example,
prelude) has not been held (`conv-1`).

## Thesis

**Using completeness to understand limits** (Steve). Ch 2 made numbers
exist (sups); Ch 3 defined arrival, and its machinery never touched the
axiom. The two meet for the first time in **MCT, a translation theorem**:
a Ch 2 fact (this set has a sup) becomes a Ch 3 fact (this sequence
converges — to that sup). Every technique in the chapter is a way of
routing a sequence into position where the translation applies.

*Certification is creation*: each section is a technique revealing hidden
monotone structure, and **every section ends with a number that now
exists**. MCT is the star but not the only thing (Steve): splitting and
contraction matter too.

## The doctrine this chapter delivers

**Every convergence test in Part I is MCT in a costume.** There is no
series theory and no product theory — there is sequence theory applied to
partial sums and partial products.

| test | what it really is |
|---|---|
| nonneg series criterion | partial sums increase — MCT |
| comparison | bounds the partial sums — MCT |
| ratio / root (bound form) | comparison against geometric — MCT |
| alternating | odd sums up, even sums down, gap → 0 — MCT twice + splitting |
| infinite products | partial products increase; the two inequalities bound them by a series — MCT |
| telescoping / contraction | difference series with a geometric bound — MCT |

**Products reduce to series by INEQUALITY, not by logarithm**: Π(1+uₙ)
with uₙ ≥ 0 converges iff Σuₙ does, straight from the two product
inequalities. That is the Part I-legal bridge, and why products need no
separate theory.

Consequence for the craft: "revealing hidden monotone structure" is
usually **changing notation until the structure shows** (Ch 1's notation
observation, cashed). Consequence for the border with Ch 5: this is the
MCT chapter; Ch 5 is what you do when there is nothing to grip.

## The toolkit

Four moves, one recurring pattern.

1. **See the monotonicity directly** — Babylonian, nested radicals, e via
   the binomial, positive-term series (criterion; Σ1/n², Σ1/n!).
2. **Split into monotone strands** — side-and-diagonal numbers, alternating
   series with two-sided error, Wallis's product, divergence via two
   strands.
3. **Borrow structure by comparison** — tests, positive parts, ratio/root
   in bound form, infinite products.
4. **Shrinking steps** — golden ratio, Newton, periodic CF tails, rates.

**The recurring pattern — the PAIRED TRAP**: increasing + decreasing with
vanishing gap. It appears at the chapter's best moments: e's guided
exercise, alternating error bounds, the circle finale. Structural reason:
**MCT certifies without computing**; every other tool here (nested
intervals, alternating bounds, contraction, geometric comparison) hands
over an error estimate. One-sided monotonicity proves existence; two-sided
trapping computes.

## Borders

- Certificates here demand *handles*: monotonicity found, a partner
  produced, a constant computed. Ch 5's tools need boundedness or nothing.
- No Cauchy criterion (Ch 5). The proof routes that make this possible
  are in `overview.md` (design rules).
- Ratio and root tests in BOUND form only (no auxiliary limits); the
  limsup forms are Ch 5's.
- Wallis: convergence only. The value is deferred to Part II's Pi chapter
  (it needs integration).

## Section plan

1. **MCT and direct certifications** (visible monotone structure).
   - MCT from the ε-characterization of sup.
   - The Babylonian iteration re-proved without the Pell closed form —
     the lesson: this generalizes when no name is available (third visit).
   - **e — main text, named at capture** (below).
   - Nested radicals, first visit (convergence; rate comes in §4 — a
     deliberate progress marker).
   - The nonnegative series criterion; Σ1/n². Harmonic divergence is
     Ch 3's, cited here as the p-series boundary case.
2. **Splitting.** Subsequence defined here (the promotion rule; the
   theory is Ch 5's); inheritance; the gluing theorem; divergence via two
   subsequential limits; alternating series with the two-sided error
   bound; √2's continued-fraction convergents (the side-and-diagonal
   numbers return: two interleaved monotone halves, MCT on each); Wallis
   converges.
3. **Comparison.** The tests; absolute convergence via positive parts;
   ratio and root in bound form; infinite products via the two
   Bernoulli-style product inequalities (Viète; Euler's sine product,
   convergence only).
4. **Telescoping → contraction.** The difference-series principle; rates;
   the golden ratio (a non-monotone ratio sequence, no splitting needed);
   nested radicals (second visit: rate); Newton; periodic CF
   tails. The full fixed-point theorem (below).
5. **★ Continued fractions, general theory.** Content not yet planned
   (`conv-5`); Ch 6 and Part II's Pi chapter rely on it.
6. **Measurement of the Circle** — the climax. The Aug 18 §4.5 moves
   intact, verified machinery-free. Source of truth:
   `../../2026-outline/04-convergence/05-archimedes-pi.md` and its chapter
   file (shared block ids). Needs the half-angle identities (`comp-8`).
   Names the program, not the person (thesis naming principle).

## e — named at capture

- **Route: the binomial expansion**, because it does three jobs at once:

      (1 + 1/n)ⁿ = Σ_{k=0}^{n} (1/k!)·(1−1/n)(1−2/n)···(1−(k−1)/n)

  - *monotone*: each factor increases with n, and there are more terms;
  - *bounded*: every product of factors is ≤ 1, so the sum is
    ≤ Σ1/k! ≤ 1 + 1 + ½ + ¼ + ⋯ = 3 — Ch 3's Bernoulli bound recovered as
    a *consequence of structure* rather than a lucky estimate;
  - MCT closes it.

  AM-GM on n copies of (1+1/n) and one copy of 1 gives monotonicity alone
  in three lines — cheaper if only the hypothesis is wanted. The binomial
  earns its length by producing the bound and the series too.
- **The expansion is Euler's *Introductio* §116 done legally**: he wrote
  (j−1)/j = 1 for infinite j; here (1 − 1/n) stays finite and is watched
  climbing. Ch 6 licenses his version. ⚠ `V-conv-3`.
- **The constant is named here, with its historical origins.** Euler's
  §122 shows the ceremony was never about the name — the *selection*
  (k = 1) is the ceremony, and it belongs to Part II. Historically the
  name came in 1690 (Leibniz's b) and the selection in 1748: two separate
  events, and the book has both.
- **Ch 4 finishes the x = 1 identity, e = Σ1/k!.** The reverse
  inequality: fix m ≤ n, keep the first m+1 terms, let n → ∞ by the limit
  laws on a FINITE sum, get e ≥ Σ_{k≤m} 1/k! for every m; order survives
  limits (Ch 3). Nothing exceeds Ch 3's laws plus MCT, so deferring it
  would be an artificial hold-back.
- **Two reasons it belongs here**:
  - the section rule — a number computable to one digit barely "now
    exists," and the chapter's other constant arrives computable
    (223/71 < π < 22/7);
  - **the rate contrast** — the paired trap ((1+1/n)ⁿ below,
    (1+1/n)^(n+1) above) has gap ≈ e/n, so three digits needs n ≈ 1000,
    while the series gives eighteen digits in twenty terms. Same number,
    two processes, wildly different rates: "sup says where, not how fast"
    is the deficit Ch 3 opened with.
- **Invent-then-name fires here**: the reverse inequality lets n → ∞ with
  m fixed, then m → ∞ — a two-limits swap performed under concrete
  pressure with no name for it. Ch 6 names it.
- Consequence: Ch 6's exponential climax is at general x.

## Contraction — the full theorem

LEAN (working plan; Steve pleased): **state and prove the full
fixed-point theorem here.** It survives at full strength without Cauchy:
the standard proof's geometric-tail estimate is the difference-series
argument, with the same rates. The proof composes the chapter's own tools
— induction on the steps, telescoping (§4's principle), comparison
against geometric (§3, MCT-powered), the limit laws. The fixed-point
property and uniqueness come from the contraction inequality alone (no
continuity concept needed); the rate cⁿ/(1−c) is free. Hypotheses: a
closed interval mapped into itself.

Downstream clients call the theorem, not the proof: CF tails and the
golden ratio (in-chapter), Newton's method (Part II Differentiation — the
real client), the MVT remark, the ODE remark, Part III. The reversal flips
one relationship favorably: contraction was an application of Cauchy; it
is now the motivation for it (Ch 5 names the move).

## Viète closes

**Viète is Archimedes' doubling in multiplicative notation.** Viète's
method is a variation on the polygon approximation, so the products
section and the Measurement of the Circle are one computation written two
ways — worth making explicit, since the reader met the formula in Ch 1
and watched its symbols start denoting in Ch 2. Fourth and final visit:
it closes here at 2/π. ⚠ `V-conv-1`.

## Ledger

- **Imports**: Ch 1 (AM-GM, binomial, Bernoulli, the notation
  observation, Viète, side-and-diagonal); Ch 2 (sup, nested intervals);
  Ch 3 (limit laws, geometric series, harmonic divergence, compounding's
  bounds, the parabola-vs-π question); the half-angle identities
  (`comp-8`).
- **Cashes**: compounding (first pages); π (last section); Viète's value;
  the Babylonian third visit.
- **Opens / hands forward**: ratio/root limsup forms → Ch 5 (`part1-1`);
  the two-limits swap → Ch 6 names it; contraction → Ch 5 (Cauchy as its
  name), Part II (Newton); Wallis's value → Part II Pi; e's selection
  ceremony → Part II Elementary Functions.
- **Deliberate repetitions**: nested radicals twice within the chapter
  (convergence in §1, rate in §4).

## Declined

- The anonymity plan for e (capture without naming) — dropped; nothing
  is lost, since the ceremony is the selection, not the naming.
- Cauchy-based proofs of absolute convergence, contraction and products
  (the inversion).
- Condensation as a separate test (see `part1-4`).

## Open

`conv-1` purpose discussion: opening question, story order, remembered
example, prelude · `conv-2` Briggs's form (⚠ `V-conv-2`): guided exercise or main text ·
`conv-3` Gauss's AGM as a paired-trap example · `conv-4` exports/skills
list · `conv-5` content of the ★ continued-fraction section (review U4) ·
see also `part1-1`, `part1-4`.
