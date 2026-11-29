# Part II — Functions

Shape authority for Part II. Chapter-level content lives in the chapter
files beside this one. Conventions for all state files: `../README.md`.

Chapter labels below are content shorthands, NOT titles. Titles are
Steve's, written in his voice at drafting time.

## Identity

Part II performs the thesis for the concept of **function**. Part I
constructed values one at a time; Part II begins when the whole
dependence x ↦ f(x) is treated as a single object. Its governing
sentence (Functions chapter):

> **A function is an uncountable table. Analysis begins when the entries
> of that table are not independent.**

Companion: **construction gives examples; characterization gives
structure.**

## Shape

Seven chapters, numbered 7–13 after Part I.

| Ch | Slug (= `book/part2/`) | Label | Job |
|---|---|---|---|
| 7 | `functions` | from tables to functions | The diagnosis: the unrestricted function concept and its three debts. |
| 8 | `continuity` | respects arrival | Debt 1: coherent variation. |
| 9 | `differentiation` | local law, global authority | Debt 2: the tangent. |
| 10 | `integration` | the value is forced | Debt 3: area and accumulation, for continuous functions. |
| 11 | `the-calculus` | the toolkit | The operating layer: the three theories become rules for computing with functions. |
| 12 | `elementary-functions` | the stories collected | The reunion: the named functions, characterized; the functional-equation reversal. |
| 13 | `pi` | the finale | The celebration: the oldest computation run to completion, and π irrational. |

**The five acts.**

1. **Functions** — the diagnosis; the uncountable table; three debts.
2. **Continuity / Differentiation / Integration** — the three debts paid,
   each as a characterization, each chapter sovereign.
3. **The Calculus** — the additional layer: the theories joined into a
   computational engine.
4. **Elementary Functions** — the reunion: the named functions
   reconstructed, characterized and explained; the functional-equation
   reversal.
5. **Pi** — the celebration: the ancient program completed and exceeded;
   the part's bookend.

**Why no merges.** Continuity, Differentiation and Integration each stand
alone (Steve: keep the three topics separate).

- An Integration + FTC merge is declined for a structural reason. The
  book's claim that integrals are NOT defined by the FTC — that
  integration is an independent, ancient subject — is performed by the
  chapter boundary itself. Integration ends on a mystery and The Calculus
  opens with FTC as the answer: Part I's cliffhanger rhythm (Ch 1→2,
  Ch 3→4) repeated. (It holds because Integration never integrates a derivative: its
  tent lemma is proved at the polygon level.)
- A Continuity + Differentiation merge was also declined; an audit showed
  nothing depended on it.

**The integral test** (Steve's proposal): concept and proof in
Integration (trapping with integer partitions, no FTC); its applications
with evaluation power in The Calculus (γ, sum–integral estimates) and Pi
(Stirling ★).

**The extraction.** The four homeless bodies of material — power series,
trigonometry, functional equations, π and its identities — are collected
OUT of the property chapters into the back of the part. The property
chapters are the April chapters' residues after extraction: lean,
classical, honest.

**The twin symmetry** (noted, not load-bearing). Each part contains
practice/objects → language/theory → a *licenses* chapter where computing
with infinite objects becomes legal. Part I's Ch 6 and The Calculus are
twins one level apart — arithmetic of infinite processes for numbers,
calculus of them for functions — with Euler presiding over the first and
Newton/Leibniz over the second. In both the book certifies the heroes'
techniques and corrects nothing. (Whether to make it load-bearing:
`part2-2`.)

## The border with Part III

**Steve's border rule** (named for reuse):

> **Part II owns the grammar of a single function — functions as tables.
> Part III begins when a function becomes a *point*: when distance
> between functions, or a mode of convergence as an object, enters the
> grammar.**

Verdicts for future border disputes:

- Daniell / L¹ → Part III (the *space* of integrable functions — the
  escape that motivated the rule).
- Uniform convergence → Part III (the sup-distance in disguise).
- **Uniform continuity → Part II** (one function, one domain).
- The extension theorem → a Part II GE (it extends ONE uniformly
  continuous function); Part III *applies* it to dense subspaces as a
  revisit.
- Equicontinuity → Part III (a family).
- **Pointwise limits of function sequences → legal Part II material**
  (Steve): a stack of tables, columns converging by Part I grammar; no
  function-space concept involved. Part II's use is deliberately minimal:
  - **pose** the correlation question (if the tables are correlated, is
    the limit? the zigzag and xⁿ: not automatically);
  - **license** one class (power series, dominated convergence run
    column-wise);
  - **defer** the general answer as a named door: the hypothesis rescuing
    Cauchy's 1821 theorem requires measuring distance between functions —
    Part III's opening question.
- The Part I/II border (isolated values vs functions) is in
  `../part1/overview.md`.

## Part-wide policies

- **The sawtooth policy.** Trigonometry arrives late (Elementary
  Functions), so April's sin(1/x)-style examples are illegal in Ch 8–9.
  The sawtooth s(x) = dist(x, ℤ) — Takagi's own building block,
  Part-I-legal, manufactured in Continuity's gluing GE — does every job:
  s(1/x) has no limit at 0; x·s(1/x) by squeeze; non-uniform-continuity
  examples. Its known limit: smooth-oscillator specimens (x²sin(1/x)-type)
  genuinely need sin, so they form a deferred exercise packet marked
  **"returns when sin exists"**, landing in Elementary Functions.
- **Convexity is promoted to main text** (Differentiation, with the MVT).
  Its clients: aˣ differentiable (Differentiation), the tent lemma
  (Integration), sin x ≥ 2x/π for Basel (Pi), Stirling's concavity
  comparison (Pi ★), Bohr–Mollerup (Elementary Functions ★, if adopted).
- **The law-limited tour.** A function tours the property chapters only as
  far as its algebraic law carries it. aˣ tours everything (its law is a
  Ch 2 theorem); trig's law is the addition formula, unavailable until
  Elementary Functions' ODE uniqueness — so trig's tour stops after
  continuity, and Elementary Functions' trig section is *the arrival of the
  law*. The asymmetry is principled, not scheduling.
- **No foundational footnotes**: sequential ⟹ ε-δ is proved the standard
  way, with no countable-choice remark (Steve).
- Titles: content labels only (`book-9`).

## Threads through Part II

| Thread | Course |
|---|---|
| The three debts | Functions opens them → Continuity, Differentiation, Integration pay them → The Calculus joins two of them (FTC). |
| The quantitative (exchange-rate) thread | Continuity poses the exchange rate (ε-δ as tolerance transfer) → Differentiation computes it (MVT ⟹ Lipschitz, δ = ε/K) → Integration spends it (the mesh argument). |
| aˣ, the touchstone | continuous (Continuity) → differentiable, (aˣ)′ = L(a)aˣ (Differentiation) → integrated, ∫aˣ = (a^b − a^c)/L(a) (Integration) → explained (The Calculus, Elementary Functions). `../threads/exponential.md`. |
| L(a), the nameless constant | the slope at 0 (Differentiation) → the integral's divisor (Integration) → unmasked as log a (The Calculus / Elementary Functions). |
| Trigonometry | exists from Ch 2 (constructible values; every value via the ★ sup construction); the Lipschitz bound |sin θ − sin φ| ≤ |θ − φ| re-read as an exchange rate in Continuity; the arc function built in The Calculus; inverted, with every law, in Elementary Functions; spent in Pi. `../threads/measurement-axioms.md`. |
| The differentiation-and-limits thread | Term-by-term differentiation is made to feel miraculous for power series, then immediately refused as a general law: on [−1,1], fₙ(x) = x/(1+nx²) lies within 1/(2√n) of zero everywhere, yet fₙ′(0) = 1 for every n. Part II states the problem without function-space grammar; Part III repairs it. |
| The trapping spine | Part I's traps → Continuity's bisection IVT → Integration's paired trap, promoted from technique to definition. |
| Monsters | Dirichlet (debut in Functions or Continuity — `fun-7`; Integration's door); the zigzag and Takagi (Continuity's monsters section); e^(−1/x²) (The Calculus); the dense-graph solutions (Elementary Functions). |
| Archimedes | parabola (Ch 3) → circle (Ch 4) → his axiom (L4) proved (Integration) → rate baseline (Pi). |
| The Babylonian iteration | fifth visit: Newton's method explains it (Differentiation). |

## Declined

- Merging Integration + FTC, or Continuity + Differentiation (above).
- Defining the rotation map early and proving the full addition law via
  isometries preserving arc length (Steve — do not re-propose).
- The density route to trig's addition law in Continuity (the law at
  constructible pairs + density + Lipschitz): bespoke Ptolemaic synthetic
  geometry, where the ODE route delivers every law at once *with its
  explanation*. The wait is the narrative.
- Integration selecting the natural base (superseded: the base is selected
  in Differentiation, by the derivative).
- Cut outright: L'Hôpital beyond an exercise; the discontinuity taxonomy
  beyond its GE; April's §9.3 ODE cookbook; the special-functions catalogue
  beyond one specimen; surface area of revolution beyond one example; the
  Weierstrass sine product (deferred beyond Part II — `pi-8`).

## Reference

- April Part II → new-plan coverage table: in the archived
  `../../archive/new-2026-08-part2/part2-chapters.md`. Several of its rows
  went stale before archiving (review §5 C7); trust the chapter files.
- The pre-decision ledger `../../archive/new-2026-08-part2/part2-scope-and-daniell.md`
  keeps the theory and example tables (and the Daners and Moreno Basel
  sources).
- The April outline (`../../2026-outline/06-…` to `09-…`) is the
  proof-level quarry for everything relocated; for Integration, the Dec
  2025 Ch 8 plan is the proof and exercise quarry.

## Open at part level

`part2-1` The Calculus's internal order · `part2-2` the twin symmetry,
load-bearing or noted · `part2-3` does Elementary Functions earn its
chapter (review D4) · `part2-4` the n-ball GE's home · `part2-5` legacy
Part II items without a home (review U7) · `part2-6` a Ptolemy
chord-addition GE.
