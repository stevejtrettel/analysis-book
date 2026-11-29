# Ch 3 — known endpoints

Book file: `book/part1/limits/index.md`. Shape: `overview.md`. The label
is a content shorthand, not a title.

The section plan is approved; exports, skills and the remembered example
are not yet written (`lim-4`).

## Thesis

**Giving "arrives" a meaning** (Steve). The naming doctrine extended from
objects to processes: for two thousand years computations visibly headed
somewhere, and "approaches" had no definition — in the doctrine's terms,
arrival did not exist in our mathematics. Ch 2 defined the destinations;
Ch 3 defines the arriving. Once "arrives" means something exact, the old
claims become provable — the redeemed beliefs (0.999…, the Babylonian
recipe, Archimedes' parabola) are the evidence, not the story.

The ending is the definition's honest price: proving arrival requires a
named destination, and π withholds exactly that.

## Goals

- What convergence means, and computing toward *known* targets: the
  process zoo, ε-N, the limit laws, density (every real — even Ch 2's
  unnameable ones — is reached by rationals).
- Terminals: decimals and the parabola, both verified to survive without
  MCT.
- **Exit state**: you can verify convergence only toward a limit you can
  already name; e, nested radicals, Σ1/n² are out of reach. The
  scoreboard: we can compute toward names, and we can REFUTE without
  names; the one thing we cannot do is confirm without names.
- Exports, skills, strands, meta-lesson: not yet written (`lim-4`).

## Borders

- Border with Ch 4: "is the limit nameable in advance?"
- No MCT. (The parabola needs only Ch 1's sandwich plus the geometric
  series.)
- e's constant is not named here (Ch 4 captures and names it).

## Story

- **Ends on the limitation, unresolved on purpose** — the second
  instance of Part I's pattern (`overview.md`).
- **The opening motivation**: sequences arrive already known (Ch 1); Ch 2
  called the sup the endpoint for monotone processes and left the general
  notion as a named debt. Ch 3 opens by collecting it: sup has three
  deficits as a notion of endpoint, each with its showcase —
  1. *oscillation*: the side-and-diagonal numbers close in on √2 from
     both sides; their sup is 3/2, the wrong number entirely;
  2. *rate*: sup says where, nothing about approach — decimals are
     entirely about the guarantee |x − Sₙ| ≤ 10⁻ⁿ, unsayable in
     sup-language;
  3. *computation*: sup has no algebra — summing the geometric series and
     the Pell argument are limit-laws work.

  The monotone applications showcase (2) and (3), so their monotonicity
  does not undercut the story.
- **The scoreboard** — three specimens in the definition section,
  exhibiting the exit thesis where it is stated:

  | specimen | verdict |
  |---|---|
  | decimals | converge, name available — **confirmed** |
  | Oresme's harmonic blocks | diverge, no name needed — **refuted** |
  | Bernoulli's compounding | computable, bounded — **stuck** |

- **Harmonic series** — Oresme's blocks argument (~1350, *Questiones super
  geometriam Euclidis*, dated by Grant; attribution confirmed). Needs only
  inequalities + convergent ⟹ bounded. Kills the terms → 0 misconception
  at the definition stage. Callbacks: Ch 4's comparison section cites it
  as the p-series boundary case; Ch 5 re-reads the blocks in one line as
  a failure to settle internally (Cauchy); Ch 6 gives it a second meaning
  (infinitude of primes).
- **Compounding posed, and stuck.** The derivation is algebra until the
  last step:
  1. rate r compounded n times: after time t, (1 + r/n)^(nt);
  2. the functional equation is free at every finite n —
     (1+r/n)^(n(s+t)) = (1+r/n)^(ns)·(1+r/n)^(nt) exactly;
  3. so compounding is already exponential at every stage, with base
     Bₙ = (1 + r/n)ⁿ and value Bₙ^t at time t;
  4. subdividing finer is not new growth — the same shape with a shifting
     base. **Does the base settle?**

  **How much is proved: boundedness only** — Bernoulli's own
  binomial-plus-geometric argument, 2 ≤ Bₙ < 3, plus the numbers (2,
  2.25, 2.4414, 2.6130, …). Monotonicity is WITHHELD: finding it is Ch 4's
  craft, and it is the faithful historical split — bounding it between 2
  and 3 is exactly where Bernoulli stopped.
- **Why two open questions is right**: compounding and π fail
  *differently*. Compounding is the barest possible failure — everything
  computable, nothing to aim at. π fails subtly — right method, the
  algebra will not close. Ch 4 is bracketed by them: compounding resolved
  on its first pages, π in its last section.
- **Decimals are constructed by nested intervals.** Traps
  Iₙ = [Sₙ, Sₙ + 10⁻ⁿ] (upper endpoint motivated by the all-nines tail =
  10⁻ⁿ); the nesting check reduces to exactly dₙ₊₁ ≤ 9 (put that on the
  page); the nested-interval property (Ch 2) yields the unique trapped
  number, and |x − Sₙ| ≤ 10⁻ⁿ is free — completeness supplies the
  destination, ε-N certifies the arrival: the chapter's thesis in
  miniature. Closed intervals matter: the point can sit at the top of
  every trap — that IS 0.999… = 1 ([0.9,1] ∩ [0.99,1] ∩ … = {1}), and
  trailing-nines ambiguity is the same phenomenon. Reverse direction
  (every real has an expansion): greedy algorithm + squeeze, no
  completeness needed. The sup construction (x = sup Sₙ) is the noted
  alternative, one line shorter, less geometric.
- **Parabola is the last content section** (Steve: "a beautiful and
  ancient story"). The closing thought writes itself: Archimedes' sum
  could be certified because the answer, 4T/3, was nameable in advance;
  for e there is no name to aim at.
- **The closing contrast: parabola vs π** (Steve). The chapter certifies
  Archimedes' parabola but not his circle, by the *same method* both times
  (inscribed and circumscribed figures, squeeze the gap). The parabola
  succeeds because the inscribed areas have a closed form (a geometric
  series); the circle's doubling perimeters have none, and π's name,
  unlike √2's, carries no equation to squeeze against. Ch 4 supplies the
  missing ingredient and ends at the circle. Steve on the timing: Ch 1's
  question closed at the start of Ch 2 with no gap — decreeing the axiom
  takes no work; this time there IS a gap, because the answer costs work.
- **Prelude sketch (four beats)** (⚠ `V-lim-1`):
  - *practice* — Euclid X.1, the exhaustion principle ("less than any
    preassigned magnitude": the ε-quantifier structure twenty-two
    centuries early), and Archimedes' double-contradiction proofs running
    on it;
  - *deferred question* — what IS the thing the process reaches (deferred
    productively through the 18th century's fearless computing);
  - *reckoning* — Bolzano 1817, Cauchy 1821: Euclid X.1 made general and
    checkable;
  - *door* — the ancient computations become theorems, starting
    immediately.

## Section plan (approved)

Five sections, each running on the one before.

1. **Processes** — introduces nothing (Ch 1 supplied the objects and
   notations). Its job is **the dictionary** (`overview.md`, one object,
   three notations), with the zoo as evidence, displayed as ONE kind of
   object:
   - sequences: Babylonian, side-and-diagonal, compounding;
   - series: Zeno, decimal truncations, Archimedes' parabola sums,
     harmonic;
   - products: Viète (unresolved), Π(1−1/n²).

   Closed forms computed as algebra — no limits yet. The doctrine "every
   convergence test in Part I is MCT in a costume" is foreshadowed here
   and delivered in Ch 4.
2. **The definition** — what "arrives" means (the centerpiece): the ε-N
   game, one estimation worked honestly, fundamental limits (1/n → 0,
   rⁿ → 0), uniqueness, convergent ⟹ bounded, divergence. The scoreboard's
   three specimens live here.
3. **The laws** — limits respect order (squeeze included) and arithmetic.
   Payoffs stationed here: geometric series summed; Babylonian certified
   (Pell + square-root law); density (every real is a limit of
   rationals); **Ch 1's two closed-form processes evaluated** — Zeno's sum
   is 1, Π(1 − 1/n²) = ½.
4. **Decimals** — nested-interval construction (needs the geometric
   series, hence after §3), greedy algorithm, uniqueness/0.999…, periodic
   ⟺ rational; Liouville's number exists by the same definition.
5. **Parabola** — Archimedes' quadrature certified; ends with the
   parabola-vs-π contrast.

Dependency chain: examples → definition → laws → geometric series →
decimals → parabola → the π question left open for Ch 4.

## Ledger

- **Imports**: Ch 1 (objects, notations, sandwich, Babylonian and
  side-and-diagonal specimens, compounding's history); Ch 2 (sup,
  nested intervals, density, aˣ, Zeno's sum exists).
- **Cashes**: Ch 2's "crowd up" debt; Zeno's value; Π(1−1/n²)'s value;
  the Babylonian second visit (Pell, known endpoint); a Ch 1/Ch 2
  measurement promise (the parabola: first payoff of the trapping
  definitions after Ch 2).
- **Opens**: compounding (→ Ch 4's first pages); π (→ Ch 4's last
  section); the harmonic series' later meanings (Ch 5, Ch 6).

## Declined

- "Define the decimal as a limit" — circular: the limit's existence is
  the whole question, and any existence proof secretly produces the value
  via completeness first.
- "Old beliefs finally proved" as the story spine (kept as the evidence
  layer); "reaching the unnameable ocean" as the spine (kept as the
  opening's tie to Ch 2).
- MCT in this chapter (moved to Ch 4 — the inversion).

## Open

`lim-1` §3 revisits compounding for the rational-time claim (if the base
settles, the value at rational times is B^t; irrational t is a Part II
debt) · `lim-2` parabola-vs-π as its own short section or the parabola
section's last pages · `lim-3` remembered example · `lim-4`
exports/skills/strands/meta-lesson · `lim-5` Liouville's number:
existence only, or also its transcendence (review M8) · see also
`part1-4` (p-series).
