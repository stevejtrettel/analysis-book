# Ch 1 — practice without terminology

Book file: `book/part1/measurement/index.md`. Shape: `overview.md`. The
label is a content shorthand, not a title.

Content rule (all chapter files): a section, example or exercise earns
its place only by serving a named goal or the story, or by being a named
debt.

## Thesis

**Existence is definability**: not having terminology means the thing
does not exist in our mathematics. The chapter can compute, estimate and
prove — but cannot name. It ends on a diagnosis: our mathematics is
smaller than our practice.

**Boundary rule: the completeness axiom IS the chapter boundary.** Ch 1
never spends sup-existence; Ch 2 spends it in every section. Ch 1 *does*
define least upper bound and exhibits sets in ℚ that lack one: the word
exists, the referent doesn't.

## Goals

### Exports (with clients)

- **Ordered field + order axioms** — the "world before," and half of ℝ's
  interface (Ch 2 adds the other half).
- **The inequality toolbox**: triangle inequality, Bernoulli, binomial,
  AM-GM. Clients: e's capture in Ch 4 (binomial for the expansion, AM-GM
  as the cheap alternative for monotonicity); Bernoulli for eʰ → 1 in
  Ch 6; estimates everywhere.
- **Bounded / upper bound / sup / inf** — the *words*, distilled
  mid-chapter from the trapping practice (the measurement material begs
  for them), then spent on the closer: **the unified diagnosis — every gap
  has the same shape, a bounded set with no least upper bound in our
  world** — and the infinite-process section hands such sets over as its
  cleanest evidence. Under review: `meas-6` (three of the four process
  specimens don't fit). The diagnosis was adopted on condition of no
  overload; allocation checked — Ch 1 carries about four sections.
- **Measurement, pre-axiom** (`../threads/measurement-axioms.md`): the
  axioms (A1)–(A4), (L1)–(L4) with their pedigrees; polygon area as known
  plus the homework derivation series, scoped to rational data; the
  trapping inequality (pure order work from (A2)+(A3) and (L2)–(L4) — so
  Ch 1 already leans on (L4); see `meas-5`); the rational computations (96-gon bounds); the
  traps close on *nothing* — a crisis of practice, not philosophy (thesis
  consequence 5). Clients: Ch 2's forcing theorem, Ch 3's parabola, Ch 4's
  Measurement of the Circle, Part II's Integration reprise.
- **√2 is irrational.**
- **"Sequence" as a formal object** (the promotion rule: the formal idea
  of an infinite process appears as early as possible; the theory of
  convergence stays in Ch 3).
- **The exponent joins the nameless list.** Integer powers are exactly
  what the naming engine generates (closure under multiplication); a^(1/2)
  needs roots, and roots do not exist. No section of its own — it rides
  inside the augmentation campaign and the diagnosis. Clients: Ch 2's
  algebraic track, Ch 3 (compounding), Ch 4 (e).

### Skills

Inequality wrangling; axiom-checking (verify a structure is or isn't an
ordered field); irrationality proofs; dissection and axiom arguments for
polygon area; working with sup-language for sets that may have no sup.

### Strands

- **√2** — diagonal discovered, irrationality proved, Babylonian practice
  begun.
- **π** — the circle's measure posed via the traps; the trap that closes
  on nothing; squaring the circle as a pillar (Lindemann 1882 cited).
- **∛2** — doubling the cube as the other pillar (Wantzel 1837 cited).
- **e** — the constant is absent by design (it enters with MCT in Ch 4).
  The exponential thread starts here as history and worked practice only,
  never as a stated interface.
- Growth/process measurement is deliberately NOT on the wish list.

### Meta-lesson and exit state

Existence is definability; the book's master debt (deferral) is opened
here, on purpose, visibly. Exit: the student can state *exactly* what is
missing — sets with no sup, traps with no target, processes with no
destination.

## Borders

- Never spends sup-existence (above).
- No convergence language — that is Ch 3. The Babylonian sequence is
  handled by inequalities alone.
- Border with the opener: notation vs mathematics.
- Not a history chapter: ancient practice appears as *worked
  mathematics*, not as narrative about mathematics.
- No cardinality theory (Ch 2).
- No function interface statement of any kind — pure practice.

## Story

- **What numbers are FOR vs what was pinned down** (Steve's framing): we
  use numbers to measure — lengths, areas, angles. Formalizing what that
  requires gives arithmetic (fields) and order. The chapter opens on this
  gap between use and specification.
- **The naming engine** (Steve): the axioms don't just constrain, they
  *generate*. 0 and 1 exist by decree; closure under the four operations
  names the rest, and the engine's output is exactly ℚ (anything writable
  with 1, +, −, ×, ÷ is rational — a real little theorem). Nameable =
  generated.
- **Start to finish**: formalize what measuring needs → the engine names
  ℚ, and *this is all we can name* → success: geometry works, Pythagoras
  is proved, roots appear in real problems → shock: the diagonal's length
  is not a number of our system. Of course it IS a number (we hope!) — we
  somehow *missed* it → **the augmentation campaign**: each fix is *our
  original world plus extra data asserting particular numbers exist*:
  - adjoin √2 — the axioms force many new numbers, but not √3 (HW proof);
  - adjoin all square roots, then square roots of those — the
    constructibles (Greece!);
  - and every time, gaps remain → diagnosis.

  Framing (Steve): one world repeatedly augmented and still wanting — NOT
  a ladder of rival worlds.
- **The two historical pillars**:
  - *doubling the cube* — do the Greek constructions give all numbers?
    They never found ∛2, and in 1837 Wantzel proved they never could;
  - *squaring the circle — what is π?* — a modern reaches for the real
    algebraics; in 1882 Lindemann proved π escapes even that.

  Both stood open for over two millennia and fell in the century that
  produced completeness. The longstanding-ness is documented by dates,
  not asserted.
- **The calculus forward-glance — IN.** IVT/EVT fail over ℚ: a border
  crossing justified by the story — it shows how long-standing the problem
  was; a theory of functions can't guarantee even the simple intuitive
  things over these gaps. (Cashed in Part II's Continuity chapter.)
- **The exponential thread's four stations**, in narrative order
  (sourcing: `../sources/exponential-and-log.md`; ⚠ `V-meas-2`):
  - **AO 6770** (Old Babylonian, ~1700 BC): how long to double your money
    at 20%? The scribe finds the answer trapped between n = 3 and n = 4 in
    a table of integer powers and interpolates linearly — a logarithm
    problem three millennia before logarithms, from the same tablet
    culture as the square-root iteration. The first recorded instance of
    the book's deferral: he papered over the hole and did not ask.
  - **Stifel, *Arithmetica Integra* (1544)**: the two rows, multiplication
    below matching addition above. The correspondence seen whole, still
    only at the integers. Napier's project is filling in between the
    columns, continuously — which cannot be stated yet.
  - **Oresme (~1360)**: fractional exponents with notation, *and* the
    speculation that irrational powers are possible — Ch 2's question
    posed and unanswerable.
  - **Napier's kinematic definition, named as a debt on the page**: a
    moving point whose speed is proportional to the distance remaining —
    we cannot yet say what that means (paid in Part II as dy/dt = −ky).
- **Free callback**: Napier coined *logarithm* from λόγος + ἀριθμός,
  "ratio-number" — the same word whose double meaning drives the ἄλογος
  doctrine. The word that names the crisis names the technology that
  answers it (`../sources/unspeakable.md`).
- **The ladder of namelessness** (orders the chapter's nameless things):
  1. **The diagonal** — the *operation* is fine (measure a length); the
     NUMBER does not exist.
  2. **Zeno's dichotomy** — the *value* is obvious (you do cross the
     room); the OPERATION does not exist. Same for Π(1 − 1/n²): every
     stage in closed form, only the destination unsayable.
  3. **Viète's product** (1593) — NEITHER exists: the nested roots are
     absent from ℚ, and so is the infinite product joining them.

  The ladder and the unified diagnosis do not yet fit together — OPEN
  `meas-6`.
- **Viète at the top of the ladder** (Steve: "viete early is great").
  2/π = (√2/2)·(√(2+√2)/2)·(√(2+√2+√2)/2)·⋯ — the first formula in
  *European* mathematics to represent an infinite process. Viète's method
  is a variation on Archimedes' polygons (so Ch 4's product section and
  its finale are one computation in two notations); he got nine digits
  from it. Placement: at or just after the traps close on nothing — *we
  have just failed to say what the circle measures; here is a formula for
  it, and not one symbol in it means anything.* The chapter's most
  expensive specimen (the nested radicals must be displayed honestly) and
  the one that pays most. Do not call it the first π-limit "in history" —
  Madhava's series (~1400) is earlier, and Part II's Pi chapter places
  Madhava. ⚠ `V-meas-1`.
- **Opening move**: the chapter opens with *a computation that works*
  (thesis, design consequence 2). Which computation: OPEN `meas-1`.
- **Section rule**: every section ends with something *nameless*.
- **Ending**: the unified diagnosis (above; under review `meas-6`),
  unresolved on purpose. The next chapter opens with the answer —
  promoting the pattern to an axiom.
- **The doctrine's ancient name** (`../sources/unspeakable.md`): the
  Greek vocabulary for irrational — ἄλογος (without ratio/word) and
  Plato's ἄρρητος (unsayable, *Republic* 546c) — IS the naming doctrine,
  2,300 years early. Strong candidate chapter material; also raw material
  for titles. ⚠ `V-meas-3`. TRAP: never say "Euclid called the diagonal alogos" —
  false in his technical usage.
- **Title raw material** (titles are Steve's): his own sentences ("What
  Numbers Are For", "All We Can Name"), primary-source words, plain
  declaratives.
- **Prelude brief**: beats 1–2 only — *the practice* (computations that
  work: Babylon, Archimedes) and *the deferred question* (what do they
  reach?). Reckoning and door belong to Ch 2's prelude; the two preludes
  together perform the four-beat template in slow motion.
- Reveal-then-shock ordering (state the inventory theorem — the engine
  names exactly ℚ — before the diagonal lands, so the shock reads
  "unsayable, full stop"): LEAN (Steve's draft order, unconfirmed).

## The infinite-process section

Its own section, **second-to-last, feeding the diagnosis**. Its order is
the book's rhythm in miniature (Steve): **informal processes with
examples → "sequence" defined as the formalization → notation for the
special cases.** Formalism budget: the definition and the four
notations, nothing else ("bounded" arrives from the measurement side).

Four families, each with a Ch 1-legal specimen:

- *recursive*: the Babylonian iteration (pure inequality work:
  decreasing, bounded, error below any tolerance — the one unposable
  question is what it approaches); the **Pythagorean side-and-diagonal
  numbers** (Theon of Smyrna; ratios 1/1, 3/2, 7/5, 17/12, …). The pair
  is load-bearing: one monotone process, one oscillating
  (`../sources/side-diagonal-numbers.md`; ⚠ `V-meas-4`).
- *additive*: **Zeno's dichotomy**, ½ + ¼ + ⅛ + ⋯, partial sums in
  closed form 1 − 2⁻ⁿ by pure algebra.
- *multiplicative*: **Π(1 − 1/n²)**, partial products (N+1)/2N by
  telescoping.
- *continued fraction*: √2 = 1 + 1/(2 + 1/(2 + ⋯)) — free: its
  convergents ARE the side-and-diagonal ratios.

**The notation observation** (the load-bearing part): each notation makes
a different feature of the same process visible — recursion the **step**,
series the **increments**, product the **ratios**, decimal the **error** —
so converting between notations is a TECHNIQUE. Ch 4's craft ("revealing
hidden monotone structure") is largely changing notation until the
structure shows. Stated here as an observation, so Ch 4 need not invent
it.

## Ledger

**Imports**: the opener's notation; nothing else.

**Debts opened** (→ where paid):

- What does the diagonal measure? → Ch 2 (√2 defined).
- What value do the traps force? → Ch 2 (forcing theorem).
- What does the Babylonian sequence approach? → named in Ch 2;
  convergence Ch 3 (known endpoint) and Ch 4 (MCT).
- Roots, powers → Ch 2's algebraic track.
- What does Napier's moving point mean? → Part II (dy/dt = −ky).
- Can the table be filled in between the integers? → Ch 2 in principle
  (aˣ denotes), Ch 3–6 in practice.
- Polygon area from the axioms → paid *in-chapter* by the homework series
  (house pattern: main text defers, homework proves the tools suffice).
- (L4) — whether named on the page here: OPEN `meas-5`.

**Debts cashed**: none. The foundation only borrows.

**Deliberate repetitions**: the Babylonian sequence's visits
(`overview.md` strands); the measurement axiomatization, reprised for
area under a graph in Part II's Integration.

## Declined

- Growth/process measurement on the wish list — the spatial and
  historical examples carry the need for completeness on their own.
- Any function-interface statement in Ch 1 — pure practice.
- The "two severity levels of missing" framing (provably absent vs
  unstatable) — superseded by the ladder of namelessness.
- The thin Ch 1 (old §1.1 + §1.2 alone) — rejected as a weak opening
  chapter.

## Open

`meas-1` opening computation · `meas-2` remembered example · `meas-3`
decimals-shock candidate · `meas-4` internal section split · `meas-5`
(L4) named on the page · `meas-6` the diagnosis vs the specimens (review
M1) · `meas-7` pre-axiom quantities not in ℚ (review M3) · `meas-8`
exports verification sweep against the April outline files.
