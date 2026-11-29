# Ch 10 — Integration (the value is forced)

Book file: `book/part2/integration/index.md`. Shape: `overview.md`. The
label is a content shorthand, not a title.

**Status.** Decided: the translation framing, the continuous-only scope,
the Cauchy/Riemann historical boundary, the five-section shape, the law of
logs by Riemann sums, the (L4) payment via the polygon-level tent lemma,
and the brisk-rerun writing rule. One structural item is under review:
the p-series claim (`part1-4`).

Proof-level quarry: the Dec 2025 Ch 8 plan (full proofs, exercise sets)
alongside the April outline.

## The sentence (draft shorthand; wording is Steve's)

> **Area, translated into the language of functions, becomes computable —
> and the axioms force the value.** Integration is an independent,
> ancient subject: before any calculus exists it settles a Part I
> question, proves Archimedes' axiom, and integrates the exponential
> exactly.

Companion (the exit): the chapter ends on a question, not a theorem —
*why does the slope at the origin appear inside the integral?*

The arc after the construction, plainly: check the machine against the
geometry it came from (and pay the old debt); compute with it bare-handed
(powers, a two-thousand-year-old series question, the strange hyperbola);
integrate the exponential and run head-first into calculus without
knowing it.

**Relation to Ch 4**: no gap there. Ch 4's bounds are unconditional
polygon-vs-polygon arithmetic; the axiom's load was always conceptual
(**the polygons pin the number; the axiom pins the concept**), taken
openly with an IOU. This chapter pays it: the sup-length is certified as a
model of the axioms, so number and concept close together.

## Goals

### The part-level job

- **The opening question: how do we turn the axioms of area into
  something amenable for working with functions?** The (A)/(L) axioms
  governed regions; Part II's objects are functions; area under a graph is
  the bridge, and (I1)–(I3) are the area axioms read through the graph.
  The axiomatic method's second performance, staged as *translation* —
  same axioms, change of variable. The payoff: area was geometry; the
  integral is area made computable, in the language the book spent nine
  chapters building.
- Pay the Functions chapter's third debt for the coherent class:
  **continuity suffices for accumulation** — the first debt paying for the
  third.
- Demonstrate independence: integration is not applied differentiation.
  The chapter computes real things pre-FTC: classical geometry, powers,
  the exponential exactly (and, as currently planned, the p-series — under
  review, `part1-4`).
- Pay (L4) — the oldest named debt in the book.
- End on the FTC-shadow cliffhanger into The Calculus.

### Scope

**The integral of continuous functions on closed bounded intervals, from
the start.** No integrability predicate is ever defined: no Darboux class,
no Riemann-integrability theory, no measure. Finitely many discontinuities
extend trivially by subdivision — one remark, placed where convenient.

The domain-of-the-integral question is deferred *with its historical
episode*. The chapter's integral is essentially **Cauchy's** (1823,
continuous integrands; ⚠ `V-int-7`); "which functions?" is **Riemann's question
(1854)** — the door with a date — deferred to Part III's extending
chapter, which opens with that problem and moves quickly to
Lebesgue/Daniell (Steve: "the real book layout might skip Darboux
integrability mostly"). Adopted with eyes open: the book may never
characterize the Riemann class (Lebesgue's a.e. criterion at most a
Part III remark). This is *declining a question*, not outsourcing needed
grammar — nothing in Part II integrates a discontinuous function.

### Exports (with clients)

- The integral on C[a,b] with (I1)–(I3), bounds, trapping → The Calculus
  (FTC and everything after), Elementary Functions, Pi.
- **The absolute/order estimate, an explicit export to Part III**:
  |∫f| ≤ ∫|f| ≤ (b−a)‖f‖∞ — no new theorem load (−|f| ≤ f ≤ |f| plus
  comparison; |f| ≤ ‖f‖∞ plus the rectangle normalization). Clients: the
  integral distance, the starting Daniell functional, the embedding
  C[a,b] → L¹.
- Heine–Cantor **spent** here (the mesh argument — Part II's one genuinely
  quantitative step).
- Improper integrals (defined at need) → the arc function (The Calculus);
  ★ Gamma.
- Geometry validated: arc length = ∫√(1+f′²) (via the MVT); area = the
  Ch 1–2 area; **the two definitions of π agree** → the arc function's
  A(1) = π/2 stands on this.
- **Archimedes' axiom (L4) proved** for the sup-length (the tent lemma).
- ∫x^p for p ≠ −1 by Fermat's partitions; the **integral test**; the
  **p-series classification complete**, cited by Part I's boundary-case
  remarks (under review: `part1-4`); Stirling's sum–integral comparison
  (Pi ★).
- ∫aˣ = (a^b − a^c)/L(a) and ∫eˣ = e^b − e^c exactly → The Calculus
  explains the shape (FTC); the constant is unmasked later.
- Volume by slicing (Cavalieri made rigorous).
- NOT exported: signed integrals (reversed limits) — The Calculus's
  opening bookkeeping.

### Skills

Partition estimation (sup/inf work on subintervals); mesh arguments;
geometric-partition computation; sum-vs-integral trapping; improper
limits.

### Exit state

The reader owns *the* integral of continuous functions; has verified it
against the geometry it translated; has computed powers and exponentials
with no antiderivative in sight; has closed a Part I question (under
review: `part1-4`) and paid a Ch 1 debt; and holds two
mysteries plus one unexplained pattern, all pointing at the next chapter.

## Borders

- No FTC, no antiderivatives, no substitution (→ The Calculus). The
  chapter boundary IS the claim that integrals are not defined by FTC.
  Guard it: the chapter never forms ∫f′ for a derivative f′. (The tent
  lemma is proved at the polygon level for exactly this reason — §3.)
- No integrability predicate, no measure (Scope).
- No monotone-integrability theorem, no discontinuity-set theory (→ Part
  III with Riemann's question).
- Quadrature: methods and the crude bound only (U − L; for monotone f,
  error ≤ (b−a)|f(b)−f(a)|/n). The O(1/n²) rate needs the Taylor integral
  remainder and is a Calculus ★: "Integration knows where; Calculus knows
  how fast."
- The integral function F(x) is deliberately absent: the variable endpoint
  is The Calculus's opening move; this chapter never lets the endpoint
  move.

## Writing rule: the brisk rerun

The construction is a performance the reader has already seen; the
reprise is the *subject*, so the familiarity is the feature, not padding.
**§§1–2 are brisk: cite Part I's moves, never re-teach them; let them be
the shortest sections, and spend the pages on §§3–5, which are genuinely
new.** The growth to say out loud: Part I closed traps one shape at a
time, each needing its own trick (geometric series for the parabola, the
ratio trick for the circle); here one theorem closes every trap at once.
Litmus: something new must be learned in each section (§1 the
translation; §2 the all-at-once closure and the license; §§3–5 all new) —
only the *form* rhymes.

## Story — five sections

### §1 — From area to the integral

The translation: the (A)/(L) axioms recalled; area under a graph as the
bridge object; the dictionary displayed — rectangles ↔ normalization +
congruence, f ≤ g ↔ region containment, interval splitting ↔ dissection.
The integral = an assignment on continuous functions satisfying
(I1)–(I3); a signed-values remark; the bounds theorem from the axioms
alone. The scope declared plainly, citing the Functions border: we build
the integral for the coherent class (no pathology up front — the monster
waits for the door). Record the absolute estimate here as the sharp form
of what comparison with rectangles already says.

### §2 — The traps close, and the integral exists

**The philosophy (Steve): we just try to get better and better estimates
of the value using the axioms — and then realize the two families of
estimates become equal.** Double payout: *theoretical* — the axioms fully
determine the value; *computational* — any computation between the traps
converges to the right answer.

- The axioms are estimation tools, each with a job: (I1)+(I2) give the
  one-rectangle trap (bounds theorem); (I3) refines it to many rectangles
  (the trapping theorem is the bounds theorem done locally and summed).
  Open by estimating — squeeze ∫₀¹x² with 2, 4, 10 rectangles, numbers on
  the page — then state what the practice suggests.
- **The paired trap culminates**: under refinement, lower sums increase
  and upper sums decrease with dying gap — Part I's signature pattern
  ("one-sided certifies; two-sided computes"), promoted from technique to
  *definition*. Make the callback explicit. (The trapping spine's last
  station: Ch 1 traps → Ch 2 forcing → Ch 3 decimals/parabola → Ch 4
  circle → Continuity's bisection → here.)
- Payout 1: for continuous f the traps collide (Heine–Cantor supplies the
  mesh — the ε-δ investment's main dividend); any assignment satisfying
  the axioms has no freedom — Ch 2's forcing language one level up. Then
  the wish/witness beat: determined is not yet existing — define ∫f as the
  cornered number, refinement lemma, axioms verified. **The integral
  exists.**
- Payout 2, **the license**: any tagged sum sits between L and U, so ANY
  sampling rule converges once the mesh shrinks. Riemann sums converge — a
  consequence, not the construction. Operationalized as the direct-method
  lemma (Dec plan): to compute ∫f it suffices to produce partitions with
  U − L → 0. §§4–5 spend exactly this license (Fermat samples
  geometrically; the exponential's series is a lower sum), and it
  retroactively certifies the 17th century: **Cavalieri and Fermat were
  computing between the traps all along** (one line).
- Linearity as the license's corollary (Riemann sums are linear; needed by
  §3, not derivable from the axioms alone).
- The subdivision remark lands here if anywhere.

**The door — end of §2, as counterpoint to the triumph.** Dirichlet's
one-line computation: every lower sum 0, every upper sum 1 (density); the
gap stays exactly 1 forever. *The axioms don't trap everything.* Which
functions they can pin down is **Riemann's question, 1854** — named,
dated, deferred to Part III. (Dirichlet's third visit, in remark form: the
monster fails every characterization — that is its job.) The door-GE
candidate: `int-3`.

### §3 — Geometry: the round trip

The translation verified against the original:

- area under the curve = the Ch 1–2 inner/outer area; area between
  curves (linearity);
- inscribed polygon lengths are Riemann sums (MVT-tagged), so arc length
  = ∫√(1+f′²) (sup = limit by refinement monotonicity).
- **The crown: the tent lemma pays (L4).** Part I forced every
  *admissible* length to π but could not certify that the sup-length is
  admissible — that was the debt. Certified here: a C¹ convex arc is no
  longer than its endpoint-tangent tent. **Proved at the polygon level**
  (Steve) — no integral is formed:
  - for an inscribed polygon, the MVT gives each segment's length as
    Δxᵢ·√(1 + f′(ξᵢ)²), with f′(ξᵢ) ∈ [f′(a), f′(b)] (f convex, so f′
    increases);
  - √(1+t²) is convex, so on that interval it lies below its chord
    α + βt (Differentiation);
  - so the polygon's length is ≤ Σ Δxᵢ(α + βf′(ξᵢ)) =
    α(b−a) + β(f(b) − f(a)), the middle sum telescoping by the MVT;
  - and α(b−a) + β(f(b) − f(a)) is exactly the tent's length (split
    b − a at the tangents' meeting point: the two pieces u, v satisfy
    u + v = b − a and f′(a)u + f′(b)v = f(b) − f(a)).

  Every inscribed polygon is bounded by the tent, so the sup-length is.
  The axiom the book adopted from Archimedes because he could not prove
  it either becomes a theorem — announce it loudly. ⚠ `V-int-1`.

  Why the polygon level: integrating the chord instead would need
  ∫f′ = f(b) − f(a) — FTC II in all but name, which would answer §5's
  cliffhanger two sections early (eˣ is its own derivative by
  Differentiation). The finite telescoping Σf′(ξᵢ)Δxᵢ = f(b) − f(a) does
  appear here, without an integral; The Calculus may call back to it when
  it proves FTC II (a candidate callback, not decided).
- **Two-π agreement by squeeze**: pₙ ≤ sup-length (free) ≤ Pₙ (tent lemma
  + (L2) over subdivisions); Ch 4's limits close it. → the arc function's
  A(1) = π/2.
- The general Archimedes inequality (f ≤ g ⟹ shorter) has no remaining
  Part II client: GE or remark; the Dec plan's 7-step GE rebuilt around
  the polygon-level tent route.
- Identification remark for the arc function: sup-length(semicircle) = the
  improper ∫₋₁¹ dx/√(1−x²), by δ → 0 + additivity, with endpoint arcs
  killed by near-vertical tents (the |√a − √b| ≤ √|a−b| trick). ⚠
  `V-int-2`.
- Straight is shortest — free from the definition.
- Volume by slicing, Cavalieri: pyramid, cone, sphere; one revolution
  example; surface area: `int-5`.

### §4 — The powers, the series, and the exception

The labor section does real work.

- ∫₀¹xⁿ by uniform partitions (sum formulas), then **Fermat's geometric
  partitions** — the prelude's method executed: ∫x^p on [0,1] and [1,A]
  for p ≠ −1, no antiderivatives. For irrational p the geometric
  partition needs lim_{r→1}(r^s − 1)/(r − 1) = s, which Differentiation
  already supplies: write r = aᵗ, so the quotient is
  (a^{st} − 1)/(aᵗ − 1) → s·L(a)/L(a) = s. ⚠ `V-int-3`.
- Improper integrals on [1,∞) defined at need; ∫₁^∞ x^(−p) for p > 1;
  divergence for p ≤ 1 via the test against the harmonic series.
- **The integral test** — trapping with integer partitions, no FTC. Its
  role is under review (`part1-4`): the current plan has it close
  Part I's "open gap" 1 < p < 2 ("integration alone answers what all of
  Part I's machinery could not"), but Oresme's blocks run upward already
  settle every p > 1 in Part I. The honest new contribution may be
  **rate** (tails ≈ N^{1−p}/(p−1); γ).
- **The exception — and the law of logs, proved.** Fermat's method fails
  at exactly p = −1, and the failure is the discovery. On the strip
  [rᵏ, rᵏ⁺¹] the lower contribution to ∫dx/x is (r−1)/r, independent of k:
  the geometric partition gives *equal-area strips*. The scaling argument
  (the partition of [A, AB] by A·rᵏ has the same sums as [1, B]'s) proves,
  by Riemann sums alone, **H(xy) = H(x) + H(y)** — Saint-Vincent's theorem
  (1647), by Fermat's machinery at the exact point it degenerates: an
  unnamed logarithm, witnessed by an area; Napier's wish-interface
  satisfied, the function unnamed. The first mystery, now a proved
  theorem. ⚠ `V-int-4`, `V-int-5`.

### §5 — The exponential, and the mystery

∫aˣ by uniform partition: the law of exponents collapses the sum to a
geometric series; the limit produces a constant the reader *recognizes* —
**L(a), the slope from Differentiation** (Differentiation's convexity
argument gives the genuine two-sided limit (aʰ − 1)/h → L(a)). So
∫aˣ = (a^b − a^c)/L(a), and **∫eˣ = e^b − e^c exactly** (L(e) = 1). The
U = a^mesh·L trick (April). April's endpoint observation restored at full
strength and sharpened into the cliffhanger:

> Why does the slope at the origin appear inside the integral?

The derivative's constant dividing the Riemann sum's limit; the integral
of eˣ knowing its endpoint values exactly — FTC's shadow on the page,
unexplained. The second mystery joins the first (both, secretly, the
logarithm). The chapter ends here; The Calculus opens with the answer.
(Historical resonance, light touch: the exponential met integration before
differentiation — Saint-Vincent 1647 precedes the calculus.) The
cliffhanger holds only because §3 never integrates a derivative.

### Prelude brief (four beats)

Practice — two millennia of computed areas; the reader has already done
ancient integration (the parabola, Ch 3); Cavalieri's slices; Fermat's
partitions (now *used*, not just narrated). Deferred question — what IS
area under a curve, and which totals exist? Reckoning — the translation:
the area axioms rewritten for functions. Certification and door — the
ancients' values become forced; Riemann's question named with its date.
Raw material: April's `08-integration/00-history.md` and the Dec plan's
prelude.

## Ledger

- **Imports**: Continuity (Heine–Cantor, continuity of aˣ, EVT);
  Differentiation (the MVT for arc length, convexity for the tent lemma,
  L(a) exists, L(e) = 1); Part I (the measurement axioms and Ch 1–2
  definitions, sup machinery, geometric series, law of exponents, density,
  Ch 4's polygon π, the series verdicts).
- **Debts cashed**: (L4) — the oldest in the book; the measurement-reprise
  promise (`../threads/measurement-axioms.md`), realized as the
  translation dictionary; the two-π agreement; Part I's p-series gap
  1 < p < 2 (under review: `part1-4`); Functions debt 3, for the coherent
  class; Dirichlet's third visit.
- **Debts opened** (→ paid):
  - the two mysteries (L(a) in the integral; the hyperbola's additive
    area) → The Calculus explains the pattern; H's identification as log
    lands there (LEAN — `calc-1`);
  - the endpoint observation → FTC, the next chapter's opening;
  - the quadrature rate → The Calculus ★;
  - **Riemann's question** → Part III's extending chapter;
  - improper-integral machinery → the arc function, ★ Gamma.
- **Deliberate revisits**: the trapping spine (culmination); Archimedes
  (parabola Ch 3, circle Ch 4, his axiom proved here); Fermat (prelude →
  practice); L(a) (second sighting); Dirichlet (third). Heroes:
  Archimedes, Cavalieri, Fermat, Saint-Vincent — the pre-calculus
  tradition; no Euler here, correctly.
- **Research brief**: `../VERIFY.md` §Integration.

## Dispositions

- **GEs**: the Archimedes-inequality guided sequence (rebuilt around the
  tent route); quadrature (methods + crude bound; for monotone continuous
  f the telescoping estimate) — placement `int-4`; the door-GE (`int-3`).
- **Cut / deferred**: the Darboux class and an integrability predicate;
  monotone integrability as a theorem; Riemann-class theory; Lebesgue's
  criterion (all → Part III with Riemann's question); surface area beyond
  one example (`int-5`); signed notation (→ The Calculus); the n-ball GE
  (parked — `part2-4`).
- **Exercise quarry** (Dec plan, adapted): x³/x⁴ forced values; cf and
  f + g via Riemann sums; the arc length of x^{3/2}; the leaning cylinder;
  a cone with arbitrary base; rotating √x; ∫₁² dx/x by Riemann sums (now
  connects to §4's H). Candidate mini-thread: ∫₀¹ dx/(1+x²) exists and its
  value is *nameless* — the chapter accumulates nameless areas (the
  hyperbola's, this one) as Ch 1 accumulated nameless numbers; named in
  The Calculus / Elementary Functions and Pi.
- Proof gap inherited from the Dec plan: its uniform-partition proof of
  ∫₀¹xⁿ says only "can be verified for small n." Either supply the
  leading-term lemma or let Fermat's partitions carry general n
  (⚠ `V-int-6`).

## Declined

- Merging with FTC (`overview.md`).
- "Integration selects the natural base" — superseded: the base is
  selected in Differentiation.
- Reconciling Briggs's dyadic limit with the full limit — moot:
  Differentiation's convexity argument gives the two-sided limit, and
  Briggs's form is one special sequence.
- The general Archimedes inequality as a main-text theorem (no client).
- Condensation added to Part I's workshop (as currently planned; reopened
  in `part1-4`).

## Open

`int-2` §2 as one section (forced + exists) or two · `int-3` the door-GE:
Thomae, the monotone fallback, or none · `int-4` the quadrature GE's
placement (§4 or §5) · `int-5` surface of revolution: one example or cut ·
`int-6` prelude length; the remembered example (Archimedes' axiom become a
theorem; ∫eˣ exact by Riemann sums; the p-series, if it stays); title ·
see also `part1-4`.
