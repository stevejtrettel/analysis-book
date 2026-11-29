# Ch 6 — the arithmetic of the infinite

Book file: `book/part1/arithmetic-of-the-infinite/index.md`. Shape:
`overview.md`. The label is a content shorthand (and the current
`book.yml` heading), not a settled title.

The story and the five-section plan are decided (Steve: "these are all
good recommendations"). The machinery is April's Ch 5, essentially
unchanged; everything new is payoff.

## Thesis

**How do we compute when we can't grasp the numbers?** (Steve). After
Ch 4–5 the reader owns numbers reachable only through their stages;
calculating with such a number means doing arithmetic on the finite
stages and asking whether the result can be trusted at infinity. Each law
of finite arithmetic becomes conditional out there — true with a license,
false without:

- commutativity = rearrangement (unlicensed: a conditionally convergent
  series reordered to any value);
- associativity/grouping = double sums (grids where row sums ≠ column
  sums);
- distributivity = the Cauchy product (unlicensed products of convergent
  series can diverge);
- the master question — when does a limit pass through an infinite
  operation, i.e. when can two limits be swapped — = dominated
  convergence.

The unifying answer: the license is essentially always the same,
absolute convergence / domination. The taxonomy is the backbone, never
the subject.

**A number chapter to the end**: the part opened unable to say what a
number is; it closes calculating with numbers no finite expression can
write down.

## Goals

- Exports: dominated convergence as the tool Part II runs on (continuity
  of power series, term-by-term differentiation, Takagi's continuity);
  series machinery per the Part I exit contract.
- The chapter answers Ch 5's "what do we do with that?" by **certifying
  the historical computations of Newton and Euler** (Steve: "bring back
  actual computational things of Newton and Euler that we want to
  justify").
- Skills, strands, meta-lesson, exit state: not yet written (`arith-6`).

## Story

- **Euler presides as the hero** (thesis guardrail): the man who computed
  as though every license were already granted and was nearly always
  right. The chapter *certifies* his instincts and never corrects them.
- Newton's series arithmetic is the other presiding practice. The line
  attributed to him about infinite series being "the decimals of algebra"
  is UNSOURCED — find the actual sentence in *De analysi* or the *Method
  of Fluxions*, or drop it (⚠ `V-arith-5`).
- **Governing rule**: each section opens with a computation someone
  actually performed, and the law is what is needed to license it —
  practice → language, the book's rhythm at section scale.
- **Story-shape note**: the chapter's four narrative items are
  deliberately different shapes. Newton and Euler are four-beat
  certification stories; rearrangement is the **monster** (practice that
  does not work — the revelation beat); e's irrationality is a
  **bookend**. Four identical arcs would be worse.
- **Don't dress up the machinery**: the grouping counterexample, Tannery,
  Mertens and the √(n+1) failure are tools and demonstrations. They do
  not get stories.
- Opening question and prelude brief: not yet written (`arith-6`).

## Section plan

1. **Commutativity — rearrangement.** Opens with *why it always worked*:
   the reader has done infinite arithmetic since age ten and it never
   failed, because **a decimal is always absolutely convergent**. They
   have held the license their whole life without seeing it. Then the
   scandal, with **no value needed**:

       S    = 1 − 1/2 + 1/3 − 1/4 + 1/5 − 1/6 + …
       S/2  = 0 + 1/2 +  0  − 1/4 +  0  + 1/6 + …
       ────────────────────────────────────────────
       3S/2 = 1 +  0  + 1/3 − 1/2 + 1/5 +  0  + …

   Delete the zeros and that is exactly the two-positives-then-one-
   negative rearrangement: **rearranging multiplies the sum by 3/2,
   whatever the sum is.** log 2 is never mentioned.

   Every step is legal with tools already in hand: termwise addition of
   convergent series (Ch 3's limit laws); inserting zeros (the partial sums
   only repeat, so the limit is unchanged — a direct ε-N check) and
   deleting them (the new partial sums are a subsequence of the old ones —
   Ch 4); and S ≠ 0,
   from the alternating bounds ½ ≤ S ≤ 1 (Ch 4), which must appear on the
   page. So the computation needs no license: it *proves* that the
   rearranged series converges to 3S/2 ≠ S. Absolute convergence is the
   condition that would have forbidden this; its absence is what lets the
   sum change. How to stage the beat around that: OPEN `arith-1`.

   Then: absolute convergence licenses rearrangement; Riemann's theorem is
   the sharp converse, and its proof is an algorithm. ★ Euler's
   transformation as a guided exercise (below).

   *History (verified)*: **Dirichlet 1837** proved the absolute case and
   *noticed* the conditional failure. In **1852** Riemann brought him a
   draft on Fourier series and asked his advice; Dirichlet reminisced
   about the old curiosity; Riemann made it a theorem — habilitation
   **1854**, published **1867** by Dedekind after Riemann's death, with
   Riemann crediting Dirichlet on the page. An old mathematician mentions
   something odd, a young one makes it a theorem, a third publishes it
   posthumously.
2. **Grouping.** The counterexample: an array whose rows all sum to 0 and
   whose columns sum to 1. Fubini for series under absolute convergence.
   April's §5.2 iterated-limits material folds in here: row-vs-column sums
   IS the two-limits swap, with the general moral "interchanging two
   limits is never free" (Part II re-proves its own interchange theorems
   with named hypotheses). **The main-text payoff is structural: grouping
   is what proves the Cauchy product**; no showpiece of its own.
   ★ The divisor identity ζ(s)² = Σd(n)/nˢ as a guided exercise (Steve) —
   it genuinely exercises double summation, and placing it here means ζ
   enters only as optional material.
3. **The Cauchy product.** The failure: Σ(−1)ⁿ/√(n+1) squared diverges.
   The absolute-convergence license. ★ Mertens (sharper hypothesis,
   fiddly proof). The showpiece: **Newton's fractional binomial** (below).
4. **Infinitely many factors.** **Euler's product**, the infinitude of
   primes, and **Σ1/p diverges** (below). Infinite products return here
   as computational objects; their convergence theory stays in Ch 4.
5. **Passing to the limit.** Dominated convergence for series —
   **Tannery's theorem** (Jules Tannery; documented as *the* tool for the
   binomial limit and the series characterization of the exponential).
   Naming: OPEN `arith-3`. Then the **climax** (below). Closing pages:
   **e is irrational.**

## The climax — e^x at general x

Scope is general x: Ch 4 already finishes x = 1, so repeating it would be
repetition, and the general statement is a real promotion.

- **eˣ = lim (1+x/n)ⁿ = Σxᵏ/k!** for every real x. eˣ is already defined
  (Ch 2's construction at base e, available the moment Ch 4 names e).
  Route: the law of exponents gives E(r) = eʳ on rationals; E is
  monotone; eʰ → 1 as h → 0 falls out of Ch 1's Bernoulli inequality;
  squeeze. Monotonicity of the series on negative x is not "direct from
  the series": use E(x)E(−x) = 1 for positivity, then
  E(y) − E(x) = E(x)(E(y−x) − 1). ⚠ `V-arith-1`.
- **E(x)E(y) = E(x+y) for the series, by the Cauchy product.** The law of
  exponents is therefore proved twice in Part I, for two different
  objects, and the agreement theorem is the bridge — the representation-
  theorem pattern, as with decimals and continued fractions.
- **Stage Euler's *Introductio* §§115–116 line for line.** He expands
  (1 + kz/j)^j by the binomial, then passes to the limit term by term in a
  sum WHOSE LENGTH IS ITSELF GROWING. That one illegal step is exactly
  dominated convergence. Payoff: his eighteen places (§122). Delivered
  against the primary text, not a modern reconstruction.

## The three showpieces

**Newton's fractional binomial (§3) — the best story in the chapter.**
Wallis, *Arithmetica Infinitorum* (⚠ 1655/1656), was trying to compute
the area under y = √(1−x²): he could do (1−x²)ⁿ for integer n, saw a
pattern in the areas, and tried to **interpolate** to n = ½. That gave him
his product for 4/π and never the series. Newton, 1664–65, learned
interpolation from that book and interpolated the **coefficients**
instead of the areas. **Then he checked it by squaring** — no proof; he
multiplied the series by itself and got 1 + x.

The four beats, the last self-referential: *practice* (Wallis
interpolates, Newton interpolates better) → *deferred question* (why does
an interpolated pattern give a true identity?) → *reckoning* (the Cauchy
product) → *certification* (**Newton's own method of checking, turned
into a proof** — he did the right thing and did not know it was one).

The proof: f(x) = Σ C(½,n)xⁿ on |x| < 1 (radius from Ch 5); the Cauchy
product plus **Vandermonde's identity** collapses the coefficient sum to
C(1,n) = 1, 1, 0, 0, …, so **f(x)² = 1 + x**. Two wrinkles to write out:
pinning the sign (f = +√(1+x)) — one estimate route: Σ_{n≥1}|C(½,n)| = 1,
so |f(x) − 1| < 1 for |x| < 1; and Vandermonde for non-integer upper
index, by the two-polynomials-agreeing argument. ⚠ `V-arith-2`.

Three dividends: it is the **third interpolation in the book** (AO 6770
in a power table, Ptolemy in a chord table, Wallis/Newton in a pattern of
coefficients); it belongs to the **exponential thread** (Oresme's question
asked of the binomial theorem: when the exponent stops being a counter,
the sum stops being finite); and it is on the **π strand** (Ch 4 ends
with Archimedes measuring the circle; this comes out of the same problem
nineteen centuries later by a different route).

**Euler's product and the primes (§4).** For real s > 1,
Σ1/nˢ = Π_p (1 − p^(−s))^(−1). Proof: for fixed N, Π_{p≤N} is a FINITE
product of absolutely convergent geometric series, so the iterated Cauchy
product gives Σ1/nˢ over exactly those n whose prime factors are ≤ N
(unique factorization makes tuple ↦ n a bijection); then
Σ_{n≤N} ≤ Π_{p≤N} ≤ Σ_{n≥1}, and N → ∞ squeezes. ⚠ `V-arith-3`. **The
block needs no ζ at all** — both prime theorems come from the finite
identity alone.

- **Infinitude of primes**: Π_{p≤N}(1−1/p)^(−1) ≥ H_N. Finitely many
  primes would bound the left side; Ch 3 proved H_N → ∞ (Oresme). A fact
  about the primes out of a fact about a series — Ch 3's harmonic series
  gets a second meaning. Contrast Euclid: his proof is finite,
  constructive, and hands you a new prime; Euler's is infinite,
  non-constructive, and tells you how many.
- **Σ1/p diverges — Part I-legal.** Suppose Σ_p 1/p converges; pick k
  with Σ_{i>k} 1/pᵢ < 1/4. For every prime, (1−1/p)^(−1) = 1 + 1/(p−1)
  ≤ 1 + 2/p. Split off the first k primes as a constant C; **Ch 4's
  product inequality** Π(1+xᵢ) ≤ 1/(1−Σxᵢ) bounds the rest by 2. So
  H_N ≤ 2C for all N — contradiction. No log, no exp, no calculus. It
  makes Ch 4's product inequality load-bearing, and the reader compares
  two results they proved themselves: Σ1/n² converges, Σ1/p diverges —
  **the primes are denser than the squares**. "Pick k" is where a student
  will stumble.
- History: Euler 1737, *Variae observationes circa series infinitas*
  (⚠ `V-arith-4`).

**e is irrational (§5 closing) — the Part I bookend.** Fourier's proof,
needing only the series and a geometric tail bound: suppose e = p/q, take
n ≥ q; n!·e and n!·Σ_{k≤n}1/k! are both integers, so their difference is
— but it equals n!·Σ_{k>n}1/k!, strictly between 0 and 1/n. **Part I
opened by proving √2 is not a ratio and called it a crisis; it closes by
proving e is not a ratio, and it is a triumph** — same theorem shape,
opposite valence, because of everything in between. Only possible because
the chapter got the SERIES rather than the trap: a theorem about the
number's nature, not merely faster digits.

*History*: Euler 1737 proved it from e's continued fraction
e = [2; 1, 2, 1, 1, 4, 1, 1, 6, …], which is infinite — so Euler used the
OTHER Part I tool, and Ch 4's ★ continued-fraction section makes that
remark available. Fourier later gave the factorial-series proof.

Strand payoff: Liouville's number exists (Ch 3); e is irrational by its
series (here); Ch 2 knows transcendentals exist without naming one.
(Whether Liouville's number is also *proved* transcendental: `lim-5`.)

## ★ Euler's transformation — guided exercise

Steve: "for computationally minded people it's an interesting idea." It
**accelerates a convergent series without changing what convergence
means**. Euler, 1755.

The one-step identity uses tools in hand: with S = Σ(−1)ⁿaₙ, re-indexing
gives Σ(−1)ⁿaₙ₊₁ = a₀ − S, so Σ(−1)ⁿ(aₙ − aₙ₊₁) = 2S − a₀, hence
**S = a₀/2 + ½Σ(−1)ⁿ(aₙ − aₙ₊₁)** — linearity plus an index shift.
Iterating k times gives S = Σ_k (−1)^k (Δ^k a)₀ / 2^(k+1). **Where this
chapter's material bites is the iteration**: passing from "k steps plus a
remainder" to the infinite transformed series requires the remainder to
vanish — a genuine convergence question.

Worked case aₙ = 1/(n+1): induction gives (Δ^k a)₀ = (−1)^k/(k+1), so
Σ(−1)ⁿ/(n+1) = Σ_{m≥1} 1/(m·2^m) (⚠ `V-arith-7`). The original needs ~10⁶ terms for six
digits; the transform needs ~20. log 2 is never mentioned.

**Placed with §1**, paired with the 3/2 rearrangement: same series, two
manipulations — one changes the answer, one preserves it and computes it
enormously faster, and the difference is which license applies. The
computational thread's best moment in Part I: **the license is what makes
the fast method legal.**

Shape: (a) prove the one-step identity; (b) iterate and identify the
remainder; (c) compute (Δ^k a)₀ for the alternating harmonic series;
(d) compare rates numerically; (e) find where it fails for a
non-alternating series.

## What the chapter deliberately cannot do — Basel

Euler's ζ(2) = π²/6 comes from writing sin x / x as an infinite product
over its roots — treating an entire function like a polynomial. This
chapter cannot license that (it needs Weierstrass factorization). Put it
in **deliberately**: a chapter that licenses everything has no stakes, and
naming Euler's most famous calculation plus the exact unlicensed
manipulation makes the apparatus real. With §4 the chapter can write ζ(2)
**two ways** — a sum over the integers and a product over the primes —
and **neither shows a trace of π**. The missing third expression is the
product over the roots of sin: a specific, visible mystery with a named
door. Whether it goes in: OPEN `arith-4`.

## Raw material, not a recommendation

Abel 1826: *"Divergent series are the invention of the devil…"* — about
precisely this chapter's subject. ⚠ Unverified, wording varies by
translation (⚠ `V-arith-6`). Possible epigraph; the choice is Steve's.

## Ledger

- **Imports**: Ch 1 (Bernoulli); Ch 3 (limit laws, harmonic divergence,
  decimals); Ch 4 (subsequences, alternating bounds, absolute convergence,
  product inequalities, e = Σ1/k!, the unnamed two-limits swap, the ★ CF
  section); Ch 5 (radius of convergence).
- **Cashes**: names and generalizes the workshop's invented techniques
  (positive parts → a± in rearrangement; the two-limits swap → dominated
  convergence); the e-strand climax.
- **Opens**: ζ(2)'s missing third expression (→ Part II Pi, via Basel);
  the value S of the alternating harmonic series (→ Part II, log 2);
  Wallis's value stays deferred (→ Part II Pi).

## Declined

- **The hinge story** (this chapter as "the hinge to Part II") — true of
  its content, wrong as its narrative identity. A number chapter, not a
  hinge.
- **Newton's series reversion** (*De analysi*, 1669: integrate 1/(1+x)
  for Mercator's series, then revert to get the exponential series) —
  cannot be licensed at this level (reversion and composition need
  machinery Part I lacks). Replaced by the fractional binomial, which can
  be certified.
- **Generating functions** (e.g. Binet via Σ Fₙxⁿ) — to Part II
  deliberately: reading coefficients off a partial-fraction expansion
  requires uniqueness of power-series coefficients, which needs
  differentiation or continuity. Binet is provable by induction anyway.
  Recorded so it is not re-proposed.
- **Cesàro / divergent series** (Steve: "I don't want to change the
  notion of convergence here").
- **Infinite products as a convergence topic here** — that stays in Ch 4.
- The trig series S, C planted here — recommendation: no (not produced by
  the story); see `exp-3`.

## Open

`arith-1` staging of the 3/2 rearrangement beat (review M4) · `arith-2`
**length**: Ch 4 and Ch 6 are the two heaviest chapters in Part I — does
the finale of Part I get to be the longest chapter? (structural; it
decides any cut list, not the other way round) · `arith-3` does Tannery
get named? · `arith-4` Basel in or out · `arith-5` legacy candidates with
no home · `arith-6` opening question, prelude brief, skills/exit state.
