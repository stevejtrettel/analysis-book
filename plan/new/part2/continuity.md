# Ch 8 — Continuity (respects arrival)

Book file: `book/part2/continuity/index.md`. Shape: `overview.md`. The
label is a content shorthand, not a title.

**Status.** Decided: the definition philosophy, the five-section shape,
and the core/optional dispositions. The internal granularity of the
sections is adjustable.

## The sentence (draft shorthand; wording is Steve's)

> **A function is continuous when it respects arrival**: whenever the
> inputs arrive at a, the outputs arrive at f(a).

Companion, for the second movement:

> Respecting arrival is qualitative. The practical question is
> quantitative — *the output must be correct to ε: how accurate must the
> input be?* — and ε-δ is the **tolerance-transfer** form of continuity.

## Goals

### The part-level job

- Pay the Functions chapter's first debt (coherent variation) and its
  extrema debt (EVT says when a maximum must exist).
- Cash Part I's calculus forward-glance: Ch 1 showed IVT and EVT fail over
  ℚ; here both are proved, with completeness visibly the engine
  (bisection = nested intervals; EVT = Bolzano–Weierstrass). Bolzano 1817,
  seeded in Ch 2's promotion history, gets his theorem.
- Run entirely on Part I's engine: the sequential definition means **zero
  new quantifier machinery** — pure payoff of the ε-N training. ε-δ enters
  as a proved characterization with its own quantitative job, not as a new
  foundation.
- End on the monsters, opening Differentiation: coherence does not contain
  the tangent.

### Exports (with clients)

- Sequential continuity + the bridge techniques (build a bad sequence from
  a failure) → every later chapter.
- Limits of functions, lean (definition, sequential form, continuity =
  limit equals value) → the derivative's definition.
- Algebra and composition of continuous functions → polynomials, rational
  functions, integrands everywhere.
- ε-δ equivalence + the tolerance concept → Differentiation (Lipschitz:
  the MVT computes the exchange rate, δ = ε/K), Integration (the mesh).
- Uniform continuity + **Heine–Cantor** → Integration's forcing proof
  (its one indispensable client).
- Continuity of |f|, min(f,g), max(f,g) — proved exercises, deliberately
  not promoted → Integration's absolute bound and Part III's Daniell
  lattice manipulations. Protect the results, not their tier.
- The extension theorem (GE) → Part III's dense-subspace applications.
- IVT → Elementary Functions (surjectivity of exp for log's domain;
  arcsin's range); Darboux's-theorem parallel in Differentiation.
- EVT → Rolle/MVT.
- Image theorem ([a,b] → [m,M]) → inverse-theorem bookkeeping; log's
  domain.
- **The monotone inverse theorem** → Elementary Functions twice (log =
  exp⁻¹; sin from arcsin) and Differentiation (inverse derivative).
  Load-bearing.
- The monotone lemma, exactly as far as needed: monotone + dense range ⟹
  continuous → the touchstone.
- **aˣ is continuous** → Integration (∫aˣ), Elementary Functions; the
  exponential thread's continuity station.
- The sawtooth s(x) = dist(x, ℤ), manufactured in the gluing GE → the
  chapter's non-examples (s(1/x), x·s(1/x)), Takagi, and the book-wide
  sawtooth policy (`overview.md`).

### Skills

Proving and refuting continuity via sequences; the tolerance game
(finding δ(ε), recognizing point-dependence); using density; subsequence
extraction as a proof pattern (EVT, Heine–Cantor, inverses); recognizing
when [a,b] upgrades local to global.

### Exit state

The reader certifies or refutes continuity fluently with sequences;
transfers tolerances and knows the rate varies with the point except when
it doesn't (and exactly when); owns the three interval upgrades; owns aˣ
as a continuous function by a real theorem about their own construction;
and knows — by holding the monster — that coherence does not contain the
tangent. The correlation question about limits of tables is posed and
visibly unanswered.

## Borders

- No power series (→ The Calculus). Continuity of power series is NOT
  proved here; this chapter poses with specimens, and The Calculus
  delivers the whole term-by-term trilogy as one treatment.
- No theory of function-sequence limits: **pose, license, defer** per the
  border rule (`overview.md`). The general answer is a Part III door.
- No uniform convergence anywhere.
- No derivative content beyond the monsters' diagnosis (see `cont-6`).
- No discontinuity taxonomy in main text (GE).
- Trig-free: only constructible trig values exist; the sawtooth replaces
  every sin-based example (the sweep of April's examples: ⚠ `V-cont-6`).
- No foundational footnotes (`overview.md`).

## Story — five sections

The arc: the definition costs nothing (Part I paid for it) → the
practical question raises the stakes → the interval delivers three
theorems → the reader's own function is certified → the monster takes the
next chapter's subject away.

1. **Respects arrival.** Which functions respect it? The step function
   doesn't; Dirichlet respects nothing (density + sequences — debut here or
   in Functions: `fun-7`). The library falls out of Part I's limit laws in
   one-line proofs. Function limits defined leanly. (Whether this section
   splits into definition and library: `cont-1`.)
2. **Tolerance transfer.** The quantitative question, as the computational
   strand asks it: the output must be correct to ε — how accurate must the
   input be? ε-δ proved equivalent to the definition; the worked estimates
   (x², √x, 1/x — April §6.1's material, landing with a purpose); the
   discovery that δ varies with the point; **uniform continuity as one
   exchange rate honored across the domain**, with trig-free non-examples;
   Lipschitz as a remark (Differentiation will compute the rate). GE: the
   extension theorem. ⚠ `V-cont-1` (the table-maker framing).
3. **What the interval forces.** Three upgrades of local to global,
   presented as one phenomenon: **values** (IVT, via bisection — the
   trapping spine's fourth appearance; Bolzano's sup proof as the
   historical GE), **extrema** (EVT via B–W), **tolerance** (Heine–Cantor).
   Applications kept honest: odd-degree polynomials, fixed points;
   nth-roots-via-IVT is a REPROOF of Ch 2 and is said to be one (a remark).
   Forward pointer: the third upgrade is the theorem Integration runs on.
4. **Monotone functions and inverses.** The inverse theorem (Elementary
   Functions' workhorse, named as such); the monotone lemma; the climax —
   **aˣ is continuous**: monotone, with dense range because a^(1/n) → 1
   (Part I). The reader's own sup-built function, certified. ⚠ `V-cont-2`.
5. **Monsters.** Two specimens, both limits of tables, each losing a
   different virtue in the limit (Steve: the warning belongs early):
   - **the zigzag** — a pointwise limit of continuous functions that is not
     even continuous. The correlation question is posed with the specimen
     on the page; the licensed fix is The Calculus's.
   - **Takagi** — assembled from the sawtooth; its continuity is
     Tannery-sequential (this chapter's definition plus Part I's
     interchange theorem, nothing else); its partial sums are piecewise
     linear (on [0,1], finitely many corners each), and the limit is
     differentiable nowhere. ⚠ `V-cont-3`. (The nowhere-differentiability
     proof needs the derivative, which is defined in the next chapter:
     `cont-6`.)

   Weierstrass 1872 mentioned (⚠ `V-cont-5` for the uniformity history);
   Hermite's "lamentable plague" line if it
   survives verification (⚠ `V-cont-4`). Ending: coherence does not contain
   the tangent — and the next chapter characterizes it anyway.

### Prelude brief (four beats, sketch)

Practice — the IVT used as obvious for centuries (root-finding,
curve-crossing; Euler's functions never misbehaved). Deferred question —
true of *which* functions, and why? Reckoning — Bolzano 1817, Cauchy 1821,
Weierstrass's formulation. Certification and door — the ancient confidence
becomes three theorems, and the same rigor reveals the monsters
(Weierstrass 1872): not wreckage but new territory. April's
`06-continuity/00-history.md` is raw material, to be adapted from its
crisis-first shape to the four beats.

## Dispositions (core / optional)

- **Core**: sequential definition + bridge; function limits (lean);
  algebra + composition; IVT, EVT, image; the monotone inverse theorem;
  the monotone lemma exactly as far as aˣ needs; Heine–Cantor.
- **Guided exercises**: the discontinuity taxonomy; Thomae (its
  integrability callback is Integration's door-GE candidate, `int-3`); the
  gluing GE, upgraded to manufacture the sawtooth; bisection (with the
  ℚ-callback: in ℚ, bisection converges to nothing); the extension theorem;
  the sequential characterization of uniform continuity; Bolzano's
  sup-proof of the IVT (historical).
- **Exercises**: the one-sided-limit apparatus; max/min/|f| continuity
  (proved, protected — Part III needs it); monotone structure theory
  beyond the aˣ lemma (one-sided limits, jumps only, countability, the ★
  constructions); continuous injective ⟹ monotone.
- **Remark only**: nth roots via IVT (a reproof of Ch 2).

## Ledger

- **Imports**: Part I's ε-N and limit laws; density; nested intervals
  (bisection); Bolzano–Weierstrass; dominated convergence / Tannery
  (Takagi); a^(1/n) → 1 (Ch 3); the sup-built aˣ (Ch 2). From Functions:
  the three debts; whole-function vocabulary.
- **Debts cashed**: coherent variation; extrema (EVT); Ch 1's IVT/EVT
  forward glance, with completeness visibly doing the work; Bolzano 1817.
- **Debts opened** (→ paid):
  - the tangent (made vivid by Takagi) → Differentiation, immediately;
  - the correlation question → licensed for power series in The Calculus;
    answered in general in Part III (rescuing Cauchy's 1821 theorem
    requires distance between functions);
  - Thomae's integrability → Integration's door-GE candidate, else Part III
    with Riemann's question;
  - Takagi's second act → the FTC callback in The Calculus (a continuous
    function that is the derivative of its integral while having no
    derivative of its own) — not yet picked up there (`calc-9`).
- **Deliberate revisits**: the trapping spine's fourth appearance
  (bisection IVT); the exponential thread's continuity station (aˣ, §4);
  the sawtooth, built here and reused book-wide.

## Declined

- ε-δ as the primary definition (April's Key Decision): reversed — the
  sequential definition is primary because every Part II theorem is
  sequential-native, and ε-δ gets its own job as tolerance transfer. The
  lone genuinely ε-δ need in Part II is Integration's mesh argument,
  supplied by Heine–Cantor.
- Uniform continuity last, in Integration, or deferred to Part III (Steve:
  "uniform has got to go earlier or move entirely" — it goes earlier).
- A countable-choice footnote for sequential ⟹ ε-δ.
- Proving continuity of power series here.

## Open

`cont-1` does §1 split (definition vs library) · `cont-2` the example the
chapter is remembered by (aˣ certified; the bisection run in ℚ converging
to nothing; Takagi) · `cont-3` prelude length · `cont-4` a section rule in
the Part I manner (none imposed; don't force one) · `cont-5` title ·
`cont-6` where Takagi's nowhere-differentiability is proved, given the
derivative is defined in Ch 9 (review M9) · see also `fun-7` (Dirichlet's
debut).
