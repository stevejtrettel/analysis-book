# Ch 11 — The Calculus (the toolkit)

Book file: `book/part2/the-calculus/index.md`. Shape: `overview.md`. The
label is a content shorthand, not a title. ("The calculus" as the period
term for a system of computational rules — the chapter concept and the
historical name coincide; ⚠ `V-calc-1`.)

**Status.** Walked and revised with Steve: the story spine, the ending
and the roster below carry his rulings. Section granularity and the load
question are drafting-time.

## The story

One story: **the chapter assembles the toolkit for working with
functions** — "the calculus" in the historical sense, a system for
computing. The operating layer, where the three structural theories
become rules for computing with functions. FTC is the deepest such rule,
**not the membership criterion**: continuity of power series (domination)
and term-by-term differentiation (Tannery) are pre-FTC members. The other
threads are parts of the one story, not rivals.

- **Opening tension**: Integration ended with hard labor and two
  unexplained patterns. FTC explains both at once and replaces the labor
  with evaluation. (The meeting of the two separately built subjects is
  the first theorem's meaning — a moment inside the story, not the whole
  story.)
- **Middle**: each section adds a tool-class to the kit.
- **Ending** (Steve: "ending on the alternating harmonic series is a nice
  one"): the assembled kit's demonstration, **1 − 1/2 + 1/3 − ⋯ = log 2** —
  a sum the reader met early (Part I's rearrangement section displayed it
  and declined to evaluate it) and can now evaluate, using nearly
  everything the chapter built.
- **Prelude** (⚠ `V-calc-3` for its history): the certification frame — Newton and Leibniz built this kit;
  the eighteenth century ran on it; this chapter makes it theorems. The
  same relationship to them that Part I Ch 6 has to Euler (the twin
  symmetry, `overview.md`).

The chapter closes no chapter-level question and takes no new Part II
debts; it ends on a demonstration of power. It plants one explicit
Part III door at its moment of greatest success: power series
differentiate term by term, but arbitrarily close functions do not in
general have close derivatives. Its honest limitations (that
counterexample; the refusal example; the ellipse; Liouville, if placed
here) are remarks inside sections, not the ending.

## Goals

### The part-level job

- Answer Integration's cliffhanger immediately (FTC) and resolve both
  mysteries fully — including **identifying H as the logarithm**:
  H(aˣ) = L(a)·x by the chain rule + the workhorse, so H(a) = L(a) and
  H = the inverse of eˣ — Ch 2's log, now with a fast series and a
  geometric meaning. LEAN: the identification and the name *log* land
  here; Elementary Functions collects the sightings rather than
  re-performing it (`calc-1`). Placement is flexible per Steve (it could
  land in Integration): one-line results are not deferred for drama.
- Own the variable endpoint (F(x), deliberately absent from Integration).
- Deliver the licensed operations on power series (Continuity posed the
  danger with specimens), and mark term-by-term differentiation as a
  special success, not a general law about limits of functions.
- Certify the 18th-century computational repertoire (the additions below).
- Create the arc functions, handing Elementary Functions its trig witness.
- Pay Differentiation's two debts (the reconstruction question; the
  Lagrange remainder's inadequacy).

### Exit state

The reader can evaluate integrals by antiderivatives and knows why; can
integrate every rational function and knows the two new functions that
make that possible; can operate on power series with all three
operations, while knowing that ordinary closeness of function values does
not control derivatives; can compute log to many digits three ways; owns
two new constants' worth of technique (log 2 evaluated; γ constructed);
and has seen the kit's honest boundary drawn from both sides (rational
functions: always elementary; the ellipse's arc, e^(−x²): provably or
famously not).

## Borders

- No names beyond log: A and T are not called arcsin/arctan here
  (Elementary Functions names them with trig); sine does not exist yet.
- No general convergence of functions (Part III); the interchange
  technique is finite sums plus tail bounds, never a mode of convergence.
- No two-variable theory.
- No ODE solving beyond quadrature (Elementary Functions' drama is "a law
  plus data determines a function"; this chapter hands over tools and
  does not preempt it); no techniques catalogue beyond the named results
  (the rest are exercises).

## Section plan

1. **The Fundamental Theorem.** The variable endpoint: F(x), its
   continuity, the MVT for integrals, the average value, FTC I and II
   (signed integrals as opening bookkeeping). Spent immediately: the
   slope-in-the-integral mystery dissolves ((aˣ)′ = L(a)aˣ from
   Differentiation, so FTC II *is* Integration's formula); H′(x) = 1/x;
   the law of logs in one line (the workhorse); **H is the logarithm** —
   the slope, the divisor, the area and Briggs's limit are one function,
   Ch 2's log with new access.
2. **Antidifferentiation** (Steve's name). Substitution; integration by
   parts; **reduction formulas** (repeated parts producing a recurrence —
   one worked family in text, the rest exercises); **Taylor's theorem with
   the integral remainder** (Differentiation's mini-debt paid; the Lagrange
   c demystified — the layer's poster child: a differentiation theorem
   re-proved by integration). Exercise tier: the reflection trick
   ∫₀^a f = ∫₀^a f(a−·); logarithmic differentiation.
3. **The functions integration creates.** The completeness parallel
   (Steve's framing): what the axiom did for numbers, FTC I does for
   functions — existence en masse, computation separate. The deliveries:
   - **A** — the circle's arc measured by height (the Ch 2 ★'s λ with a
     derivative; A(1) = π/2 from Integration's two-π agreement; improper
     at the endpoint);
   - **T** — the rational-integrand companion, with its series to come.

   Supporting kit: **convergence tests for improper integrals**
   (comparison, absolute — needed by Pi's Gaussian and ★ Gamma) and
   **growth rates** (eˣ beats every polynomial, from the series;
   log x ≤ 2√x by comparing areas). Two honest-boundary remarks: one
   integral-defined specimen, erf or Si (`calc-4`) — the engine outruns
   formulas; and **the ellipse** — the arc-length integral of the very next
   curve after the circle reduces to nothing in this kit; it defeated the
   century, and its story (elliptic integrals — Legendre, Abel, Jacobi)
   belongs to the 19th. ★ Quadrature with the convex two-sided bound
   (midpoint under, trapezoid over — Pi's Stirling exercise needs it) and
   the O(1/n²) rates; home: `calc-3`.
4. **Every rational function.** The Bernoulli program closed: partial
   fractions (existence by degree induction — GE or text, `calc-6`), the
   Fundamental Theorem of Algebra **cited, not proved**, and the theorem:
   **the integral of any rational function is a rational function plus
   log-terms plus T-terms.** The engine's two functions are exactly what
   the program was missing — the kit is provably complete on this class.
   Contrast remark (placement `calc-5`): Liouville — for e^(−x²) no
   elementary antiderivative exists at all (cited, 1835). The boundary
   drawn from both sides.
5. **Calculus on power series: restrict to infinite polynomials and
   everything is fine** (Steve's words; one section, all three
   operations). Continuity posed the danger (the zigzag); the license is
   domination.
   - Interior continuity; term-by-term differentiation; coefficients are
     derivatives; uniqueness; the E′ = E check; power series are exactly
     their Taylor series; term-by-term integration with its productions —
     the series for log(1+x) (Mercator's, now legitimately named) and T's
     series (Madhava's — left anonymous; Pi cashes it).
   - **The success is marked as exceptional, not generalized**: on [−1,1]
     the rational functions fₙ(x) = x/(1+nx²) have whole graphs trapped
     within 1/(2√n) of zero, while fₙ′(0) = 1 for every n. Even very strong
     closeness of values does not control slopes. No mode of function
     convergence is defined; the example poses the Part III question that
     ends in a larger space where differentiation commutes with limits.
   - Honest remark inside, not the ending: e^(−1/x²) — all derivatives at a
     point need not determine a function (planted for Elementary
     Functions); smooth ≠ analytic, so the licensed class is special.
   - **The interchange technique named honestly**: finite sum plus a
     uniform tail bound, then squeeze — the 18th-century move itself,
     demonstrated; no general theorem stated (that is Part III's).
6. **The boundary, and two showpieces.** Summation by parts; Abel's
   theorem. The ending theorem: **1 − 1/2 + 1/3 − ⋯ = log 2** (Abel +
   continuity of H; ⚠ `V-calc-2`). Riding with it:
   - ★ **the sophomore's dream** (Johann Bernoulli 1697; ⚠ `V-calc-3`):
     ∫₀¹ xˣ dx = 1 − 1/2² + 1/3³ − ⋯, by the exponential series, the
     tail-bound interchange and reduction formulas. Calibration (Steve): a
     guided exercise or short cute example — liked, kept small.
   - ★ **γ** (an application of Integration's integral test, now with
     evaluation power): Hₙ − log n is decreasing and bounded (integral-test
     trapping), so it converges — a fourth constant, computable to any
     precision, **whose irrationality is unknown after 250 years**. The
     book proves √2, e, π irrational, each with its era's tools; here is a
     constant born of this chapter's own technique still holding its
     secret (Pi's irrationality section gets the closing cross-reference).
   - ★ Tauber.

## Ledger

- **Imports**: Continuity, Differentiation and Integration entire; Part
  I's domination and series machinery; the rearrangement section's
  displayed-but-unevaluated sum.
- **Cashes**: both of Integration's mysteries (fully, including the
  identification); Differentiation's reconstruction question and
  remainder debt; Continuity's posed danger (the licensed class);
  Integration's quadrature-rate question; the Bernoulli program (rational
  integration); Part I's withheld value (log 2).
- **Opens**: A and T await their trig names (Elementary Functions); the
  transport of the abstract definitions (Part III); the general
  interchange theory (Part III), with the failure of differentiation to
  respect ordinary limits now a named instance. The ellipse, Liouville and
  γ stand as cited boundaries, not debts.
- **Deliberate revisits**: the Part I Ch 6 pairing (said out loud in the
  prelude); E's third service; the alternating harmonic series (met in
  Part I, evaluated here).
- **Research brief**: `../VERIFY.md` §The Calculus.

## Declined

- **Differentiation under the integral sign as a proved tool** (Steve,
  after a research pass). It survives as a cited remark only (placement:
  §2 or the honest-boundary remarks): the technique named (Leibniz 1697),
  the failure examples noted as why care is needed (a jointly
  discontinuous counterexample; ∫cos(tx)/(1+x²)dx = πe^(−|t|), not
  differentiable at t = 0), and a pointer that the honest general theorem
  wants domination hypotheses — scheduled in Part III's Completing the
  Integral as a one-line DCT corollary. Why: its only candidate showpiece,
  the Gaussian integral, has an elementary Wallis-integral proof
  (essentially Laplace's 1774 argument) that lands in Pi nearly free; with
  that gone the technique has zero clients (the same grounds on which
  Part I cut Newton's series reversion). The minimal bounded-f_tt version
  (Taylor-in-t with the Lagrange remainder, integrate, divide by h; about a
  page, no two-variable machinery) is on file as a sound declined option.
- The techniques catalogue beyond the named results; the special-functions
  catalogue beyond one specimen; April's ODE cookbook.

## Open

`calc-1` where H is identified and named log (here, LEAN; or
Integration; Elementary Functions collects — review C1) · `calc-2` load:
this is the fullest chapter in Part II — does the toolkit chapter get to
be the longest? (structural; it decides the cuts — cut menu on file, not
active: reduction formulas to exercises, the sophomore's dream stays ★,
Tauber cuttable, the Liouville remark movable to Elementary Functions) ·
`calc-3` the quadrature ★'s home (here vs Integration exercises) ·
`calc-4` erf vs Si · `calc-5` the Liouville remark: here or Elementary
Functions · `calc-6` partial-fraction existence: GE or text · `calc-7`
Tauber in or out · `calc-8` the remembered example; title; FTC-first
order confirmed at writing time (`part2-1`) · `calc-9` Takagi's FTC
callback, promised by Continuity, not yet placed here · `calc-10` legacy
homeless items: the boundary-zoo exercise (all four convergence
combinations at ±R), Abel's and Dirichlet's tests (summation-by-parts
payoffs), the separable-ODE existence theorem (FTC + the monotone inverse
theorem, without inverting G).
