# Part I — Numbers

Shape authority for Part I. Chapter-level content lives in the chapter
files beside this one; this file holds what is true of the part as a
whole. Conventions for all state files: `../README.md`.

Chapter labels below are content shorthands, NOT titles. Titles are
Steve's, written in his voice at drafting time.

## Identity

Part I is one complete performance of the thesis (`../thesis.md`) for the
concept of **number**.

- *Practice*: millennia of computing numbers by infinite processes —
  Babylon's iteration, Archimedes' polygons, Napier's tables, decimal
  arithmetic.
- *Deferred question*: what *is* the thing these processes reach?
- *Reckoning*: the completeness axiom and the certification toolkit it
  forces (MCT, Bolzano–Weierstrass, Cauchy).
- *Doors*: uncountability, indescribable numbers, transcendentals.

**Part I finishes number.** Some threads return later — Cantor's
construction, completion of ℚ as a metric-space triviality — as revisits
from a higher vantage, not unfinished business. (OPEN `book-3`: the later
parts do not yet plan these revisits.)

## The narrative (Steve's words)

1. What numbers are for, and trying to pin that down.
2. The completeness axiom; ℝ as the foundation for numbers and geometry;
   uncountability.
3. Working with infinite processes.
4. Using structural facts to show when infinite processes converge in ℝ.
5. Understanding a general theory of infinite processes over ℝ.
6. The arithmetic of infinite processes: how do we compute when we can't
   grasp the numbers.

## Shape

An unnumbered notation opener plus six chapters.

| Ch | Slug (= `book/` folder) | Label | Thesis |
|---|---|---|---|
| — | `notation` | the opener | Notation only; the first numbered page is mathematics. |
| 1 | `measurement` | practice without terminology | Existence is definability: what we cannot name does not exist in our mathematics. Ends on a diagnosis. |
| 2 | `completeness` | the axiom creates the terminology | Completeness makes a whole vocabulary denote at a stroke. Ends on uncountability. |
| 3 | `limits` | known endpoints | Giving "arrives" a meaning. Ends on a limitation: we can certify only toward names. |
| 4 | `convergence` | the workshop | Certification is creation; MCT is the engine. Ends at the Measurement of the Circle. |
| 5 | `general-sequences` | the theory with no handles | What can be proved about a sequence you know nothing about. |
| 6 | `arithmetic-of-the-infinite` | the arithmetic of the infinite | The laws of arithmetic, out at infinity, each with its license. Ends on e irrational. |

Pacing note (Steve): splitting the old Ch 1 does not delay completeness
materially — same pages, new labels.

**The repeated pattern.** Part I performs deferral-and-reckoning twice:
once for numbers (Ch 1 ends on a diagnosis, Ch 2 opens with the axiom),
once for processes (Ch 3 ends on a limitation, Ch 4 opens with MCT). The
first answer costs nothing (decreeing an axiom); the second costs a
theorem and a chapter of technique. The difference is the point.

## The border with Part II

**Primary cut (Steve's formulation): isolated values vs functions.**
Part I thinks about values one at a time, each obtained by its own
process: a^√2 by a supremum, sin at a constructible angle by chord
geometry, e as a limit, log 2 by Briggs's roots. Part II begins when these
values are treated *together, as a function* — one object about which
collective questions (continuity, growth, area under) make sense.

Policy sentence: **the moment an object is treated as a function — limits
of it, continuity of it — we are in Part II.**

**This rule, like all border rules, is not strict** (Steve). It organizes
thought; it does not stifle it. Previews and forward glances across a
border are legitimate. The rule flags such content for a story
justification; it never bans it.

Reinforcing cuts:

- *Where infinity lives*: in Part I, in the index of a process — one
  limit at a time. In Part II, in the domain — uncountably many values at
  once; the signature theorems (IVT, EVT, MVT) are local-to-global
  assemblies.
- *Fresh-ground pedagogy*: students arrive with years of function
  intuitions, some wrong, all emotionally held, and almost no experience
  with sequences. Part I trains the ε-grammar where there are no habits to
  unlearn. Numbers-first is tactically kind, not just logically clean.
- *Historical traditions*: roughly, the computational/arithmetic tradition
  (Part I) vs the calculus tradition (Part II).

## Where students enter

As practicing Eulers who don't know what a number is: fluent in
computation, trusting infinite processes since age ten (1/3 = 0.333…,
π ≈ 3.14159, long division) without noticing that their most familiar
objects are infinite processes in disguise. Part I's opening move is "here
is what you have been standing on." The student's position is the
historical position of 1800. (Preface conceit: this course is their 19th
century.)

## The exit contract

1. **The toolkit** (what Part II formally requires): sup/inf fluency; ε-N
   and the limit laws; the certification theorems and the skill of proving
   convergence *without naming the limit*; series machinery through
   dominated convergence.
2. **The case studies**: √2, π, e — each carried from ancient computation
   to certified object.
3. **The meta-lessons**: the axiomatic method seen twice (ℝ; measurement);
   deferral-and-reckoning experienced in miniature (Ch 1's named IOUs,
   some redeemed within Part I, some visibly outstanding); infinity obeys
   rules, and the rules are learnable.

## Design rules for Part I

- **Promotion rule** (Steve): a concept may be promoted to where the
  current mathematics naturally invites it; its *theory* stays where it
  belongs. (Sequences: object in Ch 1, theory in Ch 3. Subsequences:
  object in Ch 4's splitting section, theory in Ch 5.)
- **One object, three notations.** Part I has no separate chapter of
  summation tests, so sequences, series and products get ONE treatment:
  1. series and products *are* sequences — partial sums, partial products;
  2. the dictionary runs both ways — differences read a sequence as a
     series, ratios read it as a product — so **converting notation is a
     technique**, and each notation shows a different feature (recursion →
     the step, series → the increments, product → the ratios, decimal →
     the error);
  3. **every convergence test in Part I is MCT in a costume** — products
     reduce to series by INEQUALITY, not by logarithm.

  Ch 1 introduces the objects and notations, Ch 3 §1 states the
  dictionary, Ch 4 delivers the doctrine, Ch 5 is what happens when there
  is nothing to grip.
- **Invent-then-name**: the workshop invents techniques under concrete
  pressure (positive parts, difference series, two-sided trapping, the
  two-limits swap); later chapters name and generalize them (a± in Ch 6,
  limsup as the automatic trap, Cauchy as the name for "total remaining
  travel is small"; later, bounded variation and completeness-via-series
  in Part III). Practice → theory is the thesis order.
- **No Cauchy in Ch 4** (the inversion: MCT before the general theory).
  Proof routes that make this work:
  - absolute convergence via Σ(aₙ + |aₙ|) (MCT, not Cauchy);
  - contraction via the difference series (not Cauchy);
  - products via |Pₙ − Pₙ₋₁| ≤ B|uₙ| and the inequalities
    Π(1+xᵢ) ≤ 1/(1−Σxᵢ), Π(1−xᵢ) ≥ 1−Σxᵢ.
- **Border rules organize, they never ban** (above). A one-line result is
  not withheld for drama ("no artificial hold-back").

## Strands across the part

Deliberate repeat visits. Each visit must show progress; do not
consolidate them.

| Strand | Visits |
|---|---|
| Babylonian iteration | Ch 1 inequalities → Ch 3 known-endpoint (Pell) → Ch 4 MCT, no closed form → Part II Differentiation: Newton's method explains the digit doubling |
| Side-and-diagonal numbers | Ch 1 (oscillating specimen) → Ch 2 (sup ≠ endpoint) → Ch 3 (oscillation motivates the limit) → Ch 4 splitting |
| Zeno / Π(1−1/n²) | Ch 1 closed forms, no destination → Ch 2 Zeno's sum exists → Ch 3 evaluated (1 and ½) |
| Viète | Ch 1 top of the ladder of namelessness → Ch 2 every symbol denotes → Ch 3 zoo, unresolved → Ch 4 closes at 2/π |
| Trapping | Ch 1 traps → Ch 2 nested intervals and forcing → Ch 3 decimals and parabola → Ch 4 circle → (Part II: bisection, the integral) |
| Ratio/root tests | Ch 4 bound form → Ch 5 limsup form (OPEN `part1-1`) |
| Exponential | `../threads/exponential.md` |
| Measurement axioms | `../threads/measurement-axioms.md` |
| √2, π, e narratives | `../../2025-plans/narrative/` (Dec 2025; mathematics right, chapter placements stale) |

## Open at part level

See `../OPEN.md`: `part1-1` (ratio/root double visit), `part1-2` (part
titles), `part1-3` (Part I introduction), `part1-4` (p-series), and the
book-level items `book-1`…`book-9`.
