# Open questions

The single registry of open decisions for the migrated plan (book level,
Parts I–II, and the cross-chapter threads). Part III–IV files still carry
their own open lists until they are migrated.

Format: **ID** — the question. *Owner*: Steve (his call) or drafting
(settle when the section is written). Where a recommendation exists it is
labeled as one. State files mark the spot with the ID.

When an item is decided: update the state file, add a line to `LOG.md`,
and delete the item here.

---

## Book level

- **book-1** — Is the fall book Parts I–II as a complete arc ("Volume
  1"), or the first half of a four-part book? Part II's plans narrate
  themselves as the book's end ("the book's last theorem," "all debts
  paid"); `book.yml` has four parts. The answer shapes the Pi chapter's
  ending, the preface conceit, and how many doors Part II may leave open.
  *Owner*: Steve. (Review D1.)
- **book-2** — Does the thesis cover four parts? Its template is one
  concept per part (number / function / space of functions); Part IV
  (Solutions) is a use, not a concept. `thesis.md` needs a pass;
  `mathematical-goals.md`, which it promises, was never written.
  *Owner*: Steve. (Review D2.)
- **book-3** — Part I promises later revisits of number (Cantor's
  construction; completion of ℚ as a metric-space triviality). The
  current Part III plan contains neither. Plan them, or drop the promise.
  Related: `comp-7`. *Owner*: Steve.
- **book-4** — The device inventory: which of the plan's ~17 named
  narrative devices are book-level principles the reader should feel, and
  which are local tactics? Proposal: state them once, ranked, in a
  `principles.md`. *Owner*: Steve. (Review D3.)
- **book-5** — What actually broke in editions 1–2 when they axiomatized
  exp and trig? The "timing principle" (a wish-definition may be stated
  only where its witness is cheap) is inference until Steve articulates
  it. *Owner*: Steve.
- **book-6** — The geography of the practice. The thesis claims "one of
  the oldest continuous practices"; the plan's cast is Babylon → Greece →
  Europe, with Madhava (Part II Pi) and Zu Chongzhi as late additions and
  Liu Hui and al-Kāshī absent. Decide the scope explicitly. *Owner*:
  Steve. (Review D6.)
- **book-7** — Course capacity: Parts I–II are 13 chapters plus the
  opener for one semester, and no lecture budget exists. Recorded, not
  active — no cuts are being made now. *Owner*: Steve.
- **book-8** — `book.yml`'s blurb ("how they fail … make them safe to
  use") uses the crisis framing the thesis rejects. *Owner*: Steve.
- **book-9** — Titles of every chapter and part: Steve's, in his voice,
  at drafting time. All labels in the plan are content shorthands.
  Standing item.

## Part I

- **part1-1** — The ratio/root double visit (bound form in Ch 4, sharp
  limsup form in Ch 5) as a deliberate motivation engine: sign-off.
  *Owner*: Steve.
- **part1-2** — Do the part titles carry the drama? (Current: Numbers /
  Functions / Spaces / Solutions.) *Owner*: Steve.
- **part1-3** — The Part I introduction. An April Key Decision gave every
  part a narrative introduction; the April Part I intro
  (`../2026-outline/part1.md`) is orphaned and written in crisis framing.
  Keep a part introduction (rewritten to the thesis), or let the Ch 1–2
  preludes do the job? *Owner*: Steve. (Review U5.)
- **part1-4** — The p-series. Oresme's blocks run upward give
  Σ1/nᵖ ≤ Σ2^{k(1−p)} for every p > 1 with MCT alone — three lines,
  Part-I-legal. The current Part II plan (`part2/integration.md`
  §4) leaves 1 < p < 2 open so that Integration can close
  it, and says "Integration answers what Part I's machinery could not."
  That claim is false, and withholding the argument breaks the
  no-artificial-hold-back rule. Options: (a) settle p > 1 in Ch 3 or Ch 4
  and give the integral test its honest new job — **rate** (tails
  ≈ N^{1−p}/(p−1), γ); (b) keep the gap and rewrite Integration's claim.
  *Owner*: Steve. (Review M5.) Changes: `limits.md` or `convergence.md`,
  and Part II's Integration plan.

## Notation (the opener)

- **notation-1** — Exact contents list. *Owner*: drafting.
- **notation-2** — Do induction exercises live in the opener or in Ch 1?
  *Owner*: drafting.

## Ch 1 — `measurement`

- **meas-1** — The opening computation. Candidates: the Babylonian
  iteration; polygon dissection. Choice and voice are Steve's.
- **meas-2** — The example the chapter is remembered by. Candidates: the
  Babylonian sequence squeezing toward a destination that cannot be
  spoken; the measurement trap that closes on nothing. *Owner*: Steve.
- **meas-3** — The decimals-shock candidate: non-repeating infinite
  decimals denote nothing in ℚ (the most personal instance of the
  pattern). If adopted, Ch 2 names the IOU on the page. *Owner*: Steve.
- **meas-4** — The internal section split. *Owner*: Steve (next planning
  discussion for Ch 1).
- **meas-5** — Is the (L4) debt named on the page in Ch 1 (whose trapping
  already leans on (L4)), as Ch 2 names the P(θ) debt? (The trig ruling
  suggests yes.) *Owner*: Steve.
- **meas-6** — The diagnosis vs the specimens (review M1). The closer
  says every gap is "a bounded set with no least upper bound," and the
  infinite-process section is supposed to hand over such sets. It doesn't
  for three of four specimens: Zeno's partial sums have sup 1 ∈ ℚ;
  Π(1−1/n²)'s partial products have inf ½ ∈ ℚ; Viète's partial products
  are not in ℚ at all. Only the Babylonian and side-and-diagonal
  sequences fit. The ladder's rung 2 is a missing *operation*, not a
  missing number (and Zeno's sum is cashed in Ch 2 as a sup of partial
  sums — a definition, available in ℚ whenever the sup exists). Options:
  a two-part diagnosis (missing numbers; missing infinite operations), or
  different jobs for the specimens. *Owner*: Steve.
- **meas-7** — Pre-axiom quantities that ℚ doesn't contain (review M3).
  Most polygon perimeters and many polygon areas are irrational — the
  inscribed hexagon has area 3√3/2 — so Ch 1's trapping and 96-gon bounds
  refer to things that don't exist yet, and (L1) "length is
  d(endpoints)" presupposes square roots. Options: inscribed polygons
  with rational vertices (rational points on the circle are dense, via
  Pythagorean triples); or inequalities on squares, as Archimedes did.
  *Owner*: Steve, with `meas-4`.
- **meas-8** — Verification sweep of Ch 1's exports against the April
  outline files. *Owner*: drafting.

## Ch 2 — `completeness`

- **comp-1** — Powers and logs: a full section or a guided exercise? Is
  the sup-work for aˣ good practice here, or a slog? Recommendation:
  **section** — the sup-work is filling in Napier's table. *Owner*: Steve
  (teaching call).
- **comp-2** — Where the "for a steadily climbing process, the sup is its
  endpoint" passage sits (inside the axiom section or its own short
  passage), alongside "the axiom makes the notations denote," and how
  prominent the admission "we have not defined endpoint in general" is.
  *Owner*: drafting.
- **comp-3** — How much of the forcing theorem is stated here vs saved
  for the circle in Ch 4. *Owner*: drafting.
- **comp-4** — The wording of the final turn — from "everything we wanted
  now exists" to "almost none of it can be individually described" — so
  the two read as one idea, not a contradiction. *Owner*: Steve.
- **comp-5** — The example the chapter is remembered by. *Owner*: Steve.
- **comp-6** — Exports, skills, strands, meta-lesson, exit state (the
  purpose discussion has not been held). *Owner*: Steve.
- **comp-7** — Existence and uniqueness of ℝ (review U1). The book
  defines ℝ by axioms and never says a model exists or that it is unique
  up to isomorphism (the April outline did: "we characterize, don't
  construct"). At minimum a remark here saying where a model comes from.
  Related: `book-3`. *Owner*: Steve.
- **comp-8** — Who owns the half-angle identities that Ch 4's
  Measurement of the Circle needs? No Part I file does; Ch 2's bisection
  construction is the natural home. *Owner*: Steve. (Review U2.)

## Ch 3 — `limits`

- **lim-1** — Does §3 (the laws) revisit compounding to note that *if*
  the base settles, the value at rational times is B^t (arithmetic laws +
  the root law)? Irrational t would be a Part II debt. A double visit
  inside one chapter — house style, but Ch 3 is loaded. *Owner*: Steve.
- **lim-2** — The parabola-vs-π contrast: its own short closing section,
  or the final pages of the parabola section? *Owner*: drafting.
- **lim-3** — The example the chapter is remembered by. *Owner*: Steve.
- **lim-4** — Exports, skills, strands, meta-lesson. *Owner*: Steve.
- **lim-5** — Liouville's number (review M8): existence only (current
  plan), or also its transcendence? Transcendence needs Liouville's
  approximation theorem (|P(p/q)| ≥ q^{−d} plus a Lipschitz bound on P) —
  Part-I-legal as a guided exercise; the April outline had it. Until
  decided, no file may say it is "transcendental by construction."
  *Owner*: Steve.

## Ch 4 — `convergence`

- **conv-1** — The purpose discussion: opening question, order of the
  story, the example the chapter is remembered by, prelude assignment.
  *Owner*: Steve.
- **conv-2** — Briggs's form: 2ⁿ(a^(1/2ⁿ) − 1) is decreasing (the claim
  reduces to (s−1)² ≥ 0) and bounded below, so MCT gives L(a), with
  additivity from the limit laws — a complete existence proof for the
  logarithm whose algorithm is literally Briggs's 54 successive square
  roots of 10 (proof obligations if adopted: positivity of L(a) for a > 1;
  normalization bookkeeping — ⚠ `V-conv-4`). Guided exercise or main text?
  A load question: Ch 4 is the fullest chapter in the book. Part II's Integration plan adds an argument
  for *yes* (the integral of aˣ meets the same constant). *Owner*: Steve.
- **conv-3** — Gauss's arithmetic–geometric mean as a paired-trap example
  (AM-GM from Ch 1 + MCT, nothing else). *Owner*: Steve.
- **conv-4** — Exports, skills, strands, meta-lesson, exit state.
  *Owner*: Steve.
- **conv-5** — The ★ continued-fraction section is a placeholder, yet
  Ch 6 (Euler's CF proof of e's irrationality) and Part II's Pi chapter
  (22/7 and 355/113 via best approximation; Lambert) rely on it. Legacy
  content exists in the April outline (Lagrange's theorem, Pell for √N,
  best approximation, Hurwitz/φ "most irrational," Cassini). Decide its
  contents. *Owner*: Steve. (Review U4.)

## Ch 5 — `general-sequences`

- **gen-1** — The BW proof route: (a) peak argument (Steve's lean; BW as
  the last MCT theorem, Cauchy as the genuine break) or (b) nested
  intervals (April's; the trapping spine). Decide at section-writing time;
  do not silently change. *Owner*: Steve.
- **gen-2** — The converse directions of the dropped five-faces framing
  (e.g. Cauchy ⟹ LUB): exercises, or cut? *Owner*: Steve.
- **gen-3** — Arc, ending, prelude brief. *Owner*: Steve.
- **gen-4** — Exports, skills, strands, meta-lesson, exit state.
  *Owner*: Steve.
- **gen-5** — Is the in-chapter concreteness enough (divergence
  certificates, sharp tests, radius, Cauchy error analysis), or does the
  chapter want one more worked set-piece? Eased by the story (the chapter
  earns its place by its two theorems and by enabling Ch 6), not closed.
  *Owner*: Steve.

## Ch 6 — `arithmetic-of-the-infinite`

- **arith-1** — How to stage the 3/2 rearrangement beat (review M4). The
  derivation needs no license (deleting zeros gives a subsequence of
  partial sums; S ≠ 0 from ½ ≤ S); it *proves* the rearranged series
  sums to 3S/2. The license (absolute convergence) is the condition whose
  absence lets this happen. The earlier plan's line "deleting the zeros
  is the one step needing this chapter's license" was wrong and has been
  removed. *Owner*: Steve.
- **arith-2** — Length. Ch 4 and Ch 6 are Part I's heaviest chapters.
  The structural question: does the finale of Part I get to be the
  longest chapter? It decides any cut list, not the other way round.
  (Cut menu on file, not active: Basel remark; either starred exercise;
  Σ1/p; Newton's binomial → Part II, where power series would motivate it
  better; e irrational — resist hardest.)
  *Owner*: Steve.
- **arith-3** — Does Tannery get named? The invent-then-name rule says yes
  (Ch 4 performs the swap, Ch 6 names it), but "Tannery's theorem" is an
  obscure name for a famous idea. Alternative (and the April convention):
  "dominated convergence" throughout, Tannery in a historical note at the
  theorem. *Owner*: Steve.
- **arith-4** — Basel in or out: half a page, buys the chapter its
  stakes — but it is a second deferral in a chapter that already defers
  Wallis's value. *Owner*: Steve.
- **arith-5** — Legacy candidates with no home (review U7), all in the
  April outline (`../2026-outline/05-exchanging-limits/`): the "Paths to
  Infinity" GE (mn/(m²+n²) along paths) and the double-limit theorem
  (which the legacy Fubini-for-series proof used); the conditionally
  convergent double series Σ(−1)^(m+n)/(m+n); "Variations on the
  exponential limit" ((1+x/n)^(n+c), (1−x/n)^(−n)); the
  alternating-harmonic GE with T_N = S₄N + ½S₂N and the ½S rearrangement;
  squaring the geometric series (Σ(n+1)xⁿ). Adopt, or let go. *Owner*:
  Steve.
- **arith-6** — Opening question, prelude brief, skills, exit state.
  *Owner*: Steve.

## Part II

- **part2-1** — The Calculus's internal order. LEAN (Steve): FTC first —
  open by answering Integration's cliffhanger, then techniques, then the
  power-series block. Alternative on file: an operations progression (the
  sum is continuous → the sum differentiates term by term → FTC arrives
  when integration's turn comes → integration and techniques), which makes
  the term-by-term trilogy the spine at the cost of delaying the
  cliffhanger's answer. A story call, not a dependency call; do not
  silently choose. *Owner*: Steve, at writing time.
- **part2-2** — The twin symmetry (Part I Ch 6 ↔ The Calculus, licenses
  for numbers ↔ licenses for functions): make it load-bearing in the
  prose, or leave it as a noted rhyme? *Owner*: Steve. (Review D4.)
- **part2-3** — Does Elementary Functions earn a chapter? Retirement was
  considered and declined; is the "stories collected" framing strong
  enough once The Calculus has identified log and built the arc
  functions? *Owner*: Steve. (Review D4.)
- **part2-4** — The n-ball guided exercise (April's
  `08-integration/03-geometry.md`, `10-extending-integral/exercise-sphere.md`)
  is homeless: its target chapter left Part II. Its integrals ω_n are the
  Wallis integrals the Pi chapter computes anyway, so it fits Pi almost
  free (as a ★). Park there, in Part III, or let go. *Owner*: Steve.
- **part2-5** — Legacy Part II items with no home (review U7), beyond those
  listed under `calc-10` and `pi-7`: Archimedes' sphere results (★
  hemisphere = cylinder − cone; surface 4πR²) — they would complete
  Integration's Archimedes thread, but surface area is currently a lean
  cut (`int-5`); minor history (Rolle 1691 for polynomials; Cauchy and
  Bonnet for the MVT; Mengoli 1650 and Euler 1735 for Basel); the
  Wronskian exercise; li(x) and the prime number theorem (a remark).
  Adopt or let go. *Owner*: Steve.
- **part2-6** — Ptolemy's chord-addition as a *historical* guided exercise
  (unadjudicated): it would serve the Functions chapter's table history
  and the Ptolemy research question (`V-fun-1`), independent of any proof
  duty — trig's laws come from Elementary Functions' ODE uniqueness.
  *Owner*: Steve.

## Ch 7 — `functions`

- **fun-1** — Approve the chapter's contents as a package: a standalone
  first chapter; the uncountable-table sentence and the construction vs
  characterization doctrine; the exact Part I mirror; continuity,
  differentiability and integrability as three characterizations of
  ancient desired behavior; FTC as the reunion. *Owner*: Steve.
- **fun-2** — The opening table. Recommendation: the Part I exponential
  table as the transition, then historical tables as the widening.
  *Owner*: Steve.
- **fun-3** — Is polynomial interpolation the remembered set-piece?
  *Owner*: Steve.
- **fun-4** — How much opener vocabulary is repeated vs used without
  restatement. *Owner*: drafting.
- **fun-5** — The countability argument (finite programs describe only
  countably many functions; even binary sequences are uncountable): main
  text, exercise, or nowhere. *Owner*: Steve.
- **fun-6** — Infinite continued fractions of functions: a remark, or
  omitted for lack of a downstream client. *Owner*: drafting.
- **fun-7** — Which counterexample carries the closing diagnosis without
  turning the chapter into a monster zoo — and does Dirichlet's function
  debut here or in Continuity? *Owner*: Steve.
- **fun-8** — Section divisions and length; the final wording of the
  doctrine. *Owner*: Steve.

## Ch 8 — `continuity`

- **cont-1** — Does §1 split (definition vs library)? *Owner*: drafting.
- **cont-2** — The example the chapter is remembered by: aˣ certified; the
  bisection run in ℚ converging to nothing; Takagi. *Owner*: Steve.
- **cont-3** — Prelude length. *Owner*: drafting.
- **cont-4** — A section rule in the Part I manner? None imposed; don't
  force one. *Owner*: Steve.
- **cont-5** — Title. *Owner*: Steve.
- **cont-6** — Takagi's nowhere-differentiability is proved at the end of
  Continuity, but the derivative is defined in Differentiation (review
  M9). Options: define the difference quotient in Continuity's monsters
  section; or prove continuity in Continuity and nowhere-differentiability
  as Differentiation's opening (the earlier plan allowed "Continuity's
  ending or Differentiation's opening"). *Owner*: Steve.

## Ch 9 — `differentiation`

- **diff-1** — The converse "f′ = cf ⟹ f = f(0)e^(cx)": prove it here (one
  line of the workhorse, produced by the chapter's own theorem) or pose it
  and defer to Elementary Functions. Recommendation: proved in Elementary
  Functions. *Owner*: Steve.
- **diff-2** — §3 packaging: one dense section, or convexity and the
  touchstone as two. *Owner*: drafting.
- **diff-3** — Napier's first installment: adopt the beat as proposed?
  *Owner*: Steve.
- **diff-4** — The remembered example (the Babylonian reveal; (eˣ)′ = eˣ;
  the value/existence contrast); title; the three-faces weighting in §1.
  *Owner*: Steve.

## Ch 10 — `integration`

- **int-2** — §2 as one section (forced + exists) or two. *Owner*:
  drafting.
- **int-3** — The door-GE (Steve: "could also leave it"): the traps close
  for Thomae — predicate-free (sup L = inf U = 0, by the
  finitely-many-small-denominators argument from Continuity's GE) — dense
  discontinuities, yet trapped. With Dirichlet it makes the door
  two-sided. Fallback: monotone-traps-close as a one-line glimpse; or no
  glimpse. *Owner*: Steve.
- **int-4** — The quadrature GE's placement (§4 or §5). *Owner*: drafting.
- **int-5** — Surface of revolution: one example, or cut (lean: cut).
  *Owner*: Steve.
- **int-6** — Prelude length; the remembered example (Archimedes' axiom
  become a theorem; ∫eˣ exact by Riemann sums; the p-series, if it stays
  — `part1-4`); title. *Owner*: Steve.

## Ch 11 — `the-calculus`

- **calc-1** — Where H is identified as the logarithm and named log
  (review C1). The Calculus's plan (walked with Steve) identifies and names
  it here, ending on "= log 2". The provisional Elementary Functions draft
  also performed the identification and wrote "now name it: log." LEAN:
  here, with Elementary Functions collecting the sightings. Steve also
  allowed Integration as the home. *Owner*: Steve.
- **calc-2** — Load: the fullest chapter in Part II. Does the toolkit
  chapter get to be the longest? Structural; it decides the cuts (cut menu
  on file, not active: reduction formulas to exercises; the sophomore's
  dream stays ★; Tauber cuttable; the Liouville remark movable).
  *Owner*: Steve.
- **calc-3** — The quadrature ★'s home: here, or Integration's exercises.
  *Owner*: Steve.
- **calc-4** — erf or Si as the one integral-defined specimen. *Owner*:
  Steve.
- **calc-5** — The Liouville remark (no elementary antiderivative for
  e^(−x²)): here (§4) or Elementary Functions' closing. *Owner*: Steve.
- **calc-6** — Partial-fraction existence: GE or text. *Owner*: drafting.
- **calc-7** — Tauber in or out. *Owner*: Steve.
- **calc-8** — The remembered example; title; confirm FTC-first at writing
  time (`part2-1`). *Owner*: Steve.
- **calc-9** — Takagi's FTC callback (a continuous function that is the
  derivative of its integral while having no derivative of its own),
  promised by Continuity — not yet placed here. *Owner*: drafting.
- **calc-10** — Legacy items with no home: the boundary-zoo exercise (all
  four convergence/divergence combinations at ±R —
  `../2026-outline/06-continuity/03-power-series.md`); Abel's and
  Dirichlet's tests (the summation-by-parts payoffs); the separable-ODE
  existence theorem (FTC + the monotone inverse theorem, without inverting
  G — `../2026-outline/09-calculus/03-odes.md`). Adopt or let go.
  *Owner*: Steve.

## Ch 12 — `elementary-functions`

- **ef-1** — ★ Gamma / Bohr–Mollerup in or out: the purest
  regularity-turns-law-into-uniqueness story, bookending the Functions
  chapter's interpolation set-piece. Needs the length and prerequisite
  audit first (improper integrals ✓, convexity ✓, log ✓). *Owner*: Steve.
- **ef-2** — The trig uniqueness route: the energy argument, or
  Differentiation's Taylor machine (which also delivers the series).
  *Owner*: Steve.
- **ef-3** — The remembered example; title. *Owner*: Steve.
- **ef-4** — Steve's revision pass of the whole provisional draft.
- **ef-5** — The Archimedes-spiral ★ (subtangent = circumference, by
  parametric differentiation — certifying Differentiation's IOU): here or
  in Pi. *Owner*: Steve.

## Ch 13 — `pi`

- **pi-1** — Adjudicate the four-act arc (one number → the hunt → the
  escape → the number itself) as a package. *Owner*: Steve.
- **pi-2** — Newton's 1665 computation: Act II's ★ or its main line.
  *Owner*: Steve.
- **pi-3** — Basel in. Recommendation: yes, as Act III's climax (about one
  section's marginal cost). *Owner*: Steve.
- **pi-4** — The coprime-density ★: write out the inclusion–exclusion +
  dominated-convergence proof, keep it as a labeled heuristic remark, or
  drop it. *Owner*: Steve.
- **pi-5** — Stirling's home: Elementary Functions ★ beside Gamma; a ★
  here, accepting the dilution; or exercises. Interacts with `ef-1`.
  *Owner*: Steve.
- **pi-6** — Act I's length (a page vs a section); prelude folded or
  separate; the remembered example; title. *Owner*: Steve.
- **pi-7** — The irrationality cluster (review U6): e's continued-fraction
  proof via Cohn's integrals and the irrationality set (π², eʳ, Hermite's
  transcendence of e as ★★) — the same polynomial-integral technique as
  Niven, so natural ★s beside it. Adopt or let go. *Owner*: Steve.
- **pi-8** — The Weierstrass sine product (Basel's "third expression" from
  Part I Ch 6): deferred "to Part III" by the old plan, but no Part III
  plan contains it. Give it a home or drop the promise. *Owner*: Steve.

## Threads

- **exp-1** — Oresme as one character or two mentions (Ch 1 exponents,
  Ch 3 harmonic). *Owner*: Steve.
- **exp-2** — Where Euler's §122 ceremony sits in Part II relative to the
  pass-2 dichotomy: same section, or the dichotomy later with its own
  occasion. *Owner*: Steve (at Part II migration).
- **exp-3** — Are the trig series S, C planted in Ch 6? Recommendation:
  **no** (not produced by the story). *Owner*: Steve.
- **exp-4** — The trig side of pass 2: planning not started.
- **ax-1** — A Part I ★ homework proving the polygonal cutting lemma
  (nested convex polygons have monotone perimeters) — the house pattern's
  third use. Either way the design keeps (L4) load-bearing until
  Integration pays it. *Owner*: Steve.
- **ax-2** — Exact scoping language for polygonal-cut dissections in (A2).
  *Owner*: drafting.
- **ax-3** — Does the trig track need a perpendicularity/dot-product
  addition (Part II's orthogonality step wants one)? *Owner*: drafting.
