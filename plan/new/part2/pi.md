# Ch 13 — Pi (the finale)

Book file: `book/part2/pi/index.md`. Shape: `overview.md`. The label is a
content shorthand, not a title ("Measurement of the Circle" is taken by
Ch 4; the naming principle suggests naming for the program).

**Status.** DECIDED (Steve): the chapter's components — series that
compute π; the other π processes that have come up in the book; a proof of
irrationality. The four-act arc and its castings below are a proposal
awaiting adjudication as a package (`pi-1`): LEAN.

## The sentence (draft shorthand; wording is Steve's)

> The oldest computation in mathematics, run to completion — and past it.
> π computed at ever-accelerating rates, discovered living among the odd
> numbers and the primes, and known at last to be no ratio.

Twin doctrines:

- **Certification, total**: nothing in the chapter is on loan. Every
  formula in all four acts is licensed by the reader's own theorems; the
  only unproved statements are door-marked ones with dates (Lindemann
  1882; Ramanujan 1914; the AGM). April's version had Basel as a
  placeholder and Wallis hanging off an unproved product; this version
  has no placeholders. Part II ends with all its debts paid and the
  remaining IOUs labeled. (Whether this is also "the book's" end — the
  plan's earlier framing — depends on `book-1`.)
- **Revelation**: the acts escalate from *faster* to *stranger* — π leaves
  geometry and turns up in pure arithmetic. Rate is Act II's through-line;
  escape from the circle is Act III's.

## Goals

- **Exports**: none forward within Part II (terminal chapter). Its exports
  are backward: the π strand, the rate doctrine, the computational strand
  and the three-constants arc all close here.
- **Skills**: rate analysis as practice (error bounds per method, digits
  per term); using Abel's theorem to *diagnose* a slow series;
  acceleration by moving off the boundary; applying best-approximation
  theory; a full irrationality proof at Part II level.
- **Strand closures**: π (Ch 1 traps → Ch 4 measurement → here); Wallis
  (Part I convergence → value here); Viète (cited as closed in Part I);
  ζ(2)'s value (Part I Ch 6's mystery → Basel); the fractional binomial
  (Part I Ch 6 → Newton's 1665 computation); continued fractions (Part I
  ★ → 22/7 and 355/113 explained; Lambert); the computational strand
  (crescendo: the reader personally computes π to ~15 digits by
  hand-scale methods they proved).
- **Meta-lesson**: the thesis at chapter scale — an ancient practice, each
  deferral productive, each new language buying both a certification and
  a door; and *rate is a question the language creates* (Part I's line,
  cashed for the last time).
- **Exit state**: the reader can compute π to any accuracy by several
  licensed methods, can say why each is as fast as it is, knows π is
  irrational with a proof they own, and knows exactly which statements
  about π remain beyond — with dates.
- **Borders**: no Fourier, no complex analysis, no Weierstrass sine
  product; no transcendence proof (Lindemann cited, as in Ch 1). **A
  progression, not a tour**: "the full list is too much merely because
  every item concerns π" is this chapter's design constraint.

## Story — four acts

Each act ends higher than the last: geometry → computation → arithmetic →
the number itself.

### Act I — One number

The handoff: area constant = perimeter constant via calculus (April
§9.4's Archimedes theorem, relocated), on top of Integration's
polygon-agreement theorem. Everything the book has called π is one number.
Consolidation, not climax — it exists so the rest of the chapter needs no
footnotes. Length: `pi-6`.

### Act II — The hunt (rate)

The historical computation as one story: every acceleration is a theorem.

- **Opening foil** (one paragraph): Newton's method on cos x = 0 is
  quadratically fast and computationally circular — each step needs trig
  values to high precision. We need formulas that *output* π.
- **The inverse-selection beat** (Steve): the functions that output π are
  the inverses the book already owns, and the obvious inverse is the
  annoying one. arcsin(1) = π/2 sits at an improper endpoint with an
  irrational integrand (April's arcsin-Riemann-sum beat, cut for exactly
  this reason, survives as the one-line "why not"); the RIGHT inverse is
  the tangent's — rational integrand, proper at x = 1, arctan(1) = π/4.
  The annoying inverse is not discarded: Newton's ★ below IS the dodge
  (evaluate arcsin at ½ — small input, no endpoint).
- Candidate hinge line (wording Steve's): from Elementary Functions onward
  π is the *input* to every trig function — the period, the zeros — while
  its certified value entering this chapter is still Archimedes'
  3¹⁰⁄₇₁ < π < 3⅐. The book's most-used constant is its least computed;
  this act resolves the tension.
- **Baseline**: Archimedes' doubling — error ∝ 4⁻ⁿ, about 0.6 digits per
  doubling; the reader certified this machine in Part I Ch 4.
- **The series revolution**: arctan as an integral (The Calculus's
  anonymous specimen, named now); the Madhava–Gregory series; **Abel's
  theorem used to diagnose the slowness** — x = 1 is the boundary of the
  disk, hundreds of terms for two digits (⚠ `V-pi-3`). Beautiful and useless, and the
  chapter can say *why*.
- **Leaving the boundary**: Madhava's own arctan(1/√3) (π/6, terms ∝ 3⁻ᵏ;
  his 13 digits around 1400 — the thesis's best single witness:
  Archimedes' project continued by entirely different means) and his
  correction terms (rate-consciousness centuries early); then **Machin
  1706** — 1/5 and 1/239, about a dozen terms for fifteen digits (⚠ `V-pi-3`; needs the
  arctan addition law from Elementary Functions).
- **Naming beat** (⚠ `V-pi-3`): the symbol π first appears in print in William Jones's
  1706 book — reportedly the same book that prints Machin's 100 digits. If
  it checks, the name and the hundred digits arrive together (the naming
  doctrine as punchline).
- **Shanks coda** (April's remark; ⚠ `V-pi-3`): 707 digits by hand, 1873; the later
  digits wrong, caught by desk calculator in 1944. Rate without checking.
- ★ **Newton, 1665** (guided exercise, or the act's main line — `pi-2`):
  Part I Ch 6 proved the exponent-½ binomial series by squaring; the same
  Vandermonde argument proves the exponent-(−½) case (the two series
  multiply to 1 — new mathematics to write out, ⚠ `V-pi-2`); term-by-term integration gives the arcsin series;
  arcsin(½) = π/6 converges like 4⁻ⁿ. Essentially Newton's route to 15
  digits, with his "ashamed to tell you to how many figures I carried
  these computations, having no other business at the time" (⚠ `V-pi-3`:
  the quote and the exact route). The
  fractional binomial came OUT of Wallis's circle problem; here it returns
  to the circle and wins.

Exercise design goal: the reader out-computes Viète and Newton with
theorems they proved.

### Act III — The escape (π without the circle)

- **Wallis**: π from ratios of integers alone, via the cosine-power
  reduction formula; the value pays Part I's deferred debt.
- **The Gaussian integral — the Wallis integrals' third client.** From
  Part I's inequalities 1 − x² ≤ e^(−x²) ≤ 1/(1+x²), raise to the n-th
  power and integrate — the lower bound over [0,1], the upper bound over
  [0,∞), with the middle ∫₀^∞ e^(−nx²) between them. The outer integrals
  become the cosine-power integrals Iₖ under substitutions the chapter
  already owns, and the Iₖ asymptotics (equivalent to the Wallis product)
  squeeze it shut: **∫₀^∞ e^(−x²) dx = √π/2** — π named, no new machinery,
  and the history right: in essence **Laplace's 1774 proof**, run through
  Euler's cosine-power formula. Corollary by substitution: **Γ(1/2) = √π**
  (Gamma's payoff moment lands here if Gamma lives). Placement note
  (Steve): kept here for now; when Part III is written the Gaussian may
  move there for storytelling, or be done a second time (the double-visit
  pattern permits it) — no commitment either way.
- **Basel — the climax** (recommendation; Steve is open to it — `pi-3`):
  Daners's proof on the same integrals (Aₙ = ∫cos²ⁿ, Bₙ = ∫x²cos²ⁿ over
  [0, π/2]): integration by parts gives Σ_{k≤n} 1/k² = π²/6 − 2Bₙ/Aₙ, and
  the concavity bound sin x ≥ 2x/π (Differentiation) forces the error to
  zero. Marginal cost about one section, since the Wallis integrals are
  already computed. It cashes Part I Ch 6's planted mystery: ζ(2) was
  written two ways (a sum over the integers, a product over the primes)
  with no trace of π; now its *value* arrives, and it has π in it. The
  third *expression* Ch 6 named — the product over the roots of sin —
  stays deferred (`pi-8`). Sources: Daners, *Math. Mag.* 85 (2012),
  361–364; alternative: Moreno, arXiv:1502.07667.
- **The reveal behind it, nearly free**: combine Basel with Part I Ch 6's
  Euler product — both sides reader-proved — to get
  π²/6 = Π_p p²/(p²−1). **The circle meets the primes.**
- ★ **Coprime density** (candidate, cost unaudited — `pi-4`; ⚠ `V-pi-2`): two integers
  are coprime with density 6/π². The rigorous route is inclusion–exclusion
  with a dominated-convergence finish — plausibly legal, but it must be
  written out before it is promised; the fallback is a stated remark with
  the heuristic (independence across primes, licensed by nothing — labeled
  as such).

### Act IV — The number itself

- **The continued fraction of π** (uses Part I's ★ CF theory — `conv-5`;
  the CF itself is descriptive, not a computation method — say so):
  [3; 7, 15, 1, 292, …] explains the ancient fractions. 22/7 is a
  convergent — *why* Archimedes' bound was so good; 355/113 (Zu Chongzhi,
  ~480; ⚠ `V-pi-3`) is freakishly good because of the 292. Adds China to the book's
  cast. Sets up Lambert.
- **π is irrational.** Lambert 1761 (⚠ `V-pi-3`), via a continued fraction — cited,
  parallel to Euler's 1737 CF proof for e. The proof given: **Niven** —
  the polynomial xⁿ(a−bx)ⁿ/n! and the integer-value lemma; sin's ODE and
  its values at 0 and π; sin > 0 on (0, π) for the positivity of the
  integrand (Elementary Functions); one explicit antiderivative checked by
  FTC II; n! beats cⁿ (Part I). ⚠ `V-pi-1`.
- **The door with a date**: Lindemann 1882 — transcendence; squaring the
  circle impossible — Ch 1's pillar, cited near the book's first pages, now
  standing at the end with its context. Beyond-remark: Ramanujan 1914 (8
  digits/term), Chudnovsky, the AGM (digits double per step) — the hunt
  continues past the book's edge. γ's open irrationality (The Calculus)
  gets the closing cross-reference.
- Raw material, Steve's to use or not: Part I's first theorem is "√2 is not
  a ratio" and Part II's last is "π is not a ratio" — the same theorem
  about different constants, opposite valence, twenty-two centuries of
  technology between the proofs. (Part I closes on e: three constants,
  three eras, each proof in its own era's tools.)

### Prelude brief

Four beats available at chapter scale: practice = the hunt itself
(Babylon to Machin); deferred question = what IS this number (posed in
Ch 1, deferred through the whole book); reckoning = the licensed formulas
and the irrationality; door = transcendence and the modern algorithms.
The chapter nearly IS its own prelude — keep the prelude short or fold it
into Act I (`pi-6`).

## Ledger

- **Imports**: Integration (the agreement theorem; improper integrals);
  The Calculus (reduction formulas via parts, term-by-term integration,
  Abel, the anonymous arctan specimen, improper-integral tests);
  Differentiation (convexity for the concavity bound); Elementary
  Functions (sin/cos with values, ODE, the arctan addition law, sin > 0 on
  (0, π)); Part I (the rate doctrine, telescoping, the Euler product, the
  fractional binomial, the ★ CF theory, the ζ(2) mystery, Wallis
  convergence, Viète closed).
- **Debts cashed**: Wallis's value (Part I); ζ(2)'s value (Part I Ch 6);
  Madhava placed; the π strand entire (Ch 1 → Ch 4 → here); Ch 1's
  squaring-the-circle pillar contextualized (cited, not proved, as
  always).
- **Debts opened**: none within Part II. Doors with dates: Lindemann 1882;
  Ramanujan and the AGM (beyond the book); the Weierstrass sine product
  (`pi-8`).
- **Deliberate revisits**: Archimedes (the doubling machine's fourth
  appearance: Ch 1 traps, Ch 4 measurement, Integration agreement, here as
  rate baseline); Newton (Part I Ch 6 binomial → Act II ★); Euler (the
  product → Act III; the CF-for-e remark → Act IV's parallel).
- **Research brief**: `../VERIFY.md` §Pi.

## Declined

- Newton's method on cos as more than Act II's opening foil (one
  paragraph).
- April §9.5's arcsin Riemann-sum beat (Machin supersedes it; it survives
  as the one-line "why not").
- A tour of every π method (the progression rule).

## Open

`pi-1` adjudicate the four-act arc as a package · `pi-2` Newton's 1665
computation: Act II's ★ or its main line (arctan main line is cheaper and
carries Madhava and Machin; the binomial main line carries the Part I loop
and the quote) · `pi-3` Basel in (recommendation: yes, as the Act III
climax) · `pi-4` the coprime ★: write it out, a labeled remark, or out ·
`pi-5` Stirling's home (magnificent, uses Wallis, but it is about n!, not
π: EF ★ beside Gamma, a ★ here accepting the dilution, or exercises —
interacts with `ef-1`) · `pi-6` Act I's length; prelude folded or separate;
the remembered example; title · `pi-7` the irrationality cluster (review
U6): e's continued-fraction proof via Cohn's integrals
(`../../2025-plans/results/e-continued-fraction.md`) and the
irrationality set (π², eʳ, Hermite's transcendence of e as ★★,
`../../2025-plans/results/irrationality-e-pi.md`) as ★ beside Niven? ·
`pi-8` the Weierstrass sine product: deferred "to Part III" in the old
plan, but no Part III plan contains it — give it a home or drop the
promise · see also `part2-4` (the n-ball GE, which fits here almost free:
its integrals are the Wallis integrals).
