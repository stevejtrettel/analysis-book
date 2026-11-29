# Ch 7 — from tables to functions

Book file: `book/part2/functions/index.md` (heading currently "Inputs and
Outputs"). Shape: `overview.md`. The label is a content shorthand, not a
title.

**Status.** DECIDED: the governing story (approved as project memory —
the uncountable-table sentence, construction vs characterization, the
three debts) and the chapter's place as Part II's first chapter (the
seven-chapter shape). Everything else below is a proposal awaiting Steve's
approval as a package (`fun-1`): LEAN.

## The sentence

> **A function is an uncountable table. Analysis begins when the entries
> of that table are not independent.**

Companion: **construction gives examples; characterization gives
structure.** The chapter turns Part I's isolated values into Part II's
first whole object: Part I constructed values such as aˣ one at a time;
Part II begins when the dependence x ↦ aˣ is treated as one thing.

## Goals

### The part-level job

- Establish why Part II is about functions rather than merely applying
  Part I's limit theory to familiar formulas. A function coordinates a
  whole family of values at once; infinity has moved from the index of a
  process into the domain of an object.
- Repeat Part I's founding question at the new level: **what are
  functions for?** Historical practice supplies several answers before it
  supplies a definition: tabulation, prediction, representation of
  varying quantities, geometric relationships, tangents and extrema,
  accumulation.
- Separate a function from its presentations. Tables, formulas, graphs,
  geometric constructions, algorithms, implicit relations, parametric
  descriptions and piecewise prescriptions all present functions; none is
  the definition.
- Arrive at the maximally permissive modern definition — an assignment of
  exactly one output to every input in its domain — as the principled end
  of a failed construction campaign, not as set-theoretic bureaucracy.
- Expose the price of that definition: it guarantees values and nothing
  about how they are related. This opens Part II's characterization
  program: continuity, differentiability, integrability.

### Exports

The unnumbered opener introduced function vocabulary so the reader could
parse Part I; this chapter promotes it into mathematics.

- Function as an object including its domain and codomain; equality is
  extensional and includes the domain.
- Graph as one representation, not the function; relation vs function,
  with branch choice and domain restriction.
- Image, preimage, restriction.
- Pointwise arithmetic and order of real-valued functions.
- Composition as chaining input-output machines.
- Injectivity, surjectivity and inversion *used*, not merely named.
- Boundedness, monotonicity, extrema and level sets as whole-function
  questions that need no continuity.
- The field of rational functions as the output of a function-level naming
  engine: constants and the identity function, closed under +, −, ×, ÷.
- The distinction between **presentation structure** (formula, algorithm,
  table) and **behavioral structure** (order, continuity, local linearity,
  integrability, symmetry, functional laws).

Candidate set-piece: finite tabulated data do not determine a formula. If
p interpolates values at distinct x₁, …, xₙ, so does
p(x) + c∏(x − xₖ) for every c; uniqueness comes only after imposing
deg p < n. Compression requires a structural choice; the table alone does
not make it. (Whether this is the remembered set-piece: `fun-3`.)

### Skills

Translate among table, formula, graph, algorithm, implicit relation and
parametric description without identifying the representation with the
object; track domains honestly; compose, restrict and invert; determine
images, preimages, level sets, boundedness, monotonicity and extrema in
concrete cases; recognize what a description guarantees and what remains
a debt (values, computability, uniqueness, convergence, error control,
regularity); distinguish constructing examples from characterizing a
class.

### Exit state

The reader owns the unrestricted function concept and is dissatisfied
with it for precise reasons: an arbitrary assignment is only an
uncountable table — nearby inputs need not have related outputs, a maximum
need not exist, a tangent need not exist, an accumulated value need not be
forced. The chapter ends with **three named debts**, each inherited from
ancient practice and each paid by a chapter of Part II:

1. **Coherent variation**: when do nearby inputs have correlated outputs?
   → Continuity.
2. **Tangent and rate**: when does the function obey a local linear law?
   → Differentiation.
3. **Area and accumulation**: when do finite local measurements force a
   single total? → Integration.

## Borders

- No ε-δ, limits of functions, IVT, EVT or uniform continuity
  (Continuity).
- No derivative, tangent theorem or MVT; tangents appear as an ancient
  desire and a named debt only.
- No Darboux sums or integral construction; area appears as a desire and
  a debt only.
- No general convergence of functions (a Part III problem).
- No long monster zoo: a counterexample appears only if it makes a debt
  precise and is revisited where its theory belongs.
- Never call an enlargement of the rational functions **the completion**:
  completion depends on a notion of distance between functions, and
  different choices give different worlds — a Part III door.

## Story

### The Part I mirror, with the direction reversed

Part I's naming engine: 1 and +, −, ×, ÷ ⟶ ℚ. The generated world was too
small; adjoining √2 forced many new numbers but left √3 out; adjoining
square roots repeatedly still left ∛2, π and e out; there was no
principled stopping point, so the book characterized the ambient system
by completeness.

The function story begins with the exact analogue: x, constants, and
+, −, ×, ÷ ⟶ ℝ(x), the rational functions — finitely described,
computable, highly structured: the rational-number world of functions.
They also have gaps: roots lead to algebraic functions; curves need branch
choices or parametrizations; exponentials and trig escape algebraic
operations; piecewise rules, power series, continued fractions, algorithms
and ODE solutions each enlarge the world again. No principled final
construction.

So the definition goes maximally broad — every input-output assignment is
a function — and this time **the broad move overshoots**. The universe
contains everything practice asked for and functions with no coherent
behavior at all. For numbers, the characterization supplied the
structure; for functions, the unrestricted definition deliberately
supplies none, and the rest of Part II develops the terminology to
recover it.

### Practice before the abstraction

The chapter opens on a table that does real mathematical work.
Recommendation (`fun-2`): the Part I exponential table as the transition
— six chapters filled in values aˣ that earlier practitioners could
compute only at scattered inputs; now the table is turned sideways and
treated as the single object x ↦ aˣ — followed by historical tables as the
widening: astronomical and chord tables for prediction, logarithm tables
for computation. Diagrams of varying quantities and curves from geometric
or kinematic relationships show the formula was never the only precursor
of the function idea.

The historical claim must be made carefully: these practitioners were not
secretly using the set-theoretic definition. They developed distinct
practices — table, diagram, curve, law — whose eventual common
abstraction is the function.

### The compression campaign

The table holds the values but cannot be written down for an uncountable
domain. The alternatives are not a progression; they overlap, are
sometimes incomparable, and each comes from a different practice:

- **a formula** is finite and often computable, but different formulas
  may represent one function, one expression on different domains gives
  different functions, implicit formulas may give several outputs, and
  finite data admit many formulas;
- **a graph** displays global variation but is an approximate picture;
  formally it is only a set meeting each permitted vertical line once;
- **an algorithm** may define values no formula can, but may not
  terminate, may only approximate, may hide its error, and may show no
  relation between neighboring inputs;
- **an infinite representation** (series, product, continued fraction,
  limit) inherits Part I's question — does it converge, and where? — and
  adds Part II's: what does the resulting function do as the input varies?

No presentation wins. Their common content is only an assignment of
outputs to inputs. The movement is linear only at the argumentative
level: practical examples → incomparable presentations → abstract
assignment → the need for structure.

### The diagnosis: too much freedom

An arbitrary function is the complete uncountable table: possibly no
finite description, no computable evaluation, no relation between
neighboring entries. That is not a defect — its generality is what lets
analysis state exactly which hypotheses each task needs. The decisive move
is from **construction** to **characterization**: we characterize forms
of dependence —

- order among inputs constraining order among outputs (monotonicity,
  convexity);
- nearby inputs constraining nearby outputs (continuity and its stronger
  forms);
- infinitesimal changes obeying a linear law (differentiability);
- finite local measurements forcing a stable total (integrability);
- distant entries tied by symmetry or a functional equation (periodicity,
  addition and multiplication laws).

Only the first layer is developed here. The exponential thread later
performs the same method on one function: construction removed, law kept,
regularity characterized.

### The Part II arc opened here

Continuity supplies coherent dependence and makes approximation reliable.
Tangents require more — differentiability is a local linear law not
guaranteed by continuity. For accumulation on a closed bounded interval,
continuity already suffices, so Integration focuses on continuous
functions; which further functions are integrable is a later-book
question. The FTC rejoins the branches. Part II begins by separating three
ancient programs and discovers that two of them — local change and
accumulation — are inverse, with continuity as the bridge.

## Ledger

- **Imports**: the opener's set and function notation; Part I's real
  numbers, limits and infinite processes; the constructed families
  x ↦ aˣ and x ↦ Σxⁿ/n! as values awaiting treatment as functions; Ch 1's
  construction-vs-characterization pattern and failed augmentation
  campaign; Part I's named geometric debts (the full trig function, convex
  arc length).
- **Exports**: a function as one object; the whole-function vocabulary;
  the rational functions as the baseline generated class; the
  presentation/behavior distinction; the three debts.
- **Debts opened** (→ paid):
  - reliable evaluation from approximate inputs → Continuity;
  - existence of extrema → Continuity (EVT); locating them →
    Differentiation;
  - tangent and instantaneous rate → Differentiation;
  - area and accumulation → Integration of continuous functions;
  - the relation between change and accumulation → FTC (The Calculus);
  - what properties survive limits of functions → named here, deferred to
    Part III, except licensed cases such as power series;
  - what a "completion" of rational or polynomial functions means →
    Part III.
- **Deliberate revisits**: the exponential table (values in Part I → whole
  function here → continuity, differentiability → the Elementary Functions
  reversal); Dirichlet's function, if chosen for the closing diagnosis
  (admitted here → analyzed in Continuity → Integration's door); a
  continuous nowhere-differentiable function (previewed at most here,
  owned by Continuity, returned to at the FTC as a continuous function
  that is the derivative of its integral).
- **Research brief**: `../VERIFY.md` §Functions (⚠ `V-fun-1`). Nothing from the
  historical spine goes to print before that verification.

## Declined

- Loading the history and the definition problem into the already-full
  Continuity chapter (the chapter stands alone).

## Open

`fun-1` approve the contents as a package · `fun-2` the opening table ·
`fun-3` polynomial interpolation as the remembered set-piece · `fun-4`
how much opener vocabulary is repeated · `fun-5` the countability argument
(finite programs describe countably many functions; binary sequences are
uncountable): main text, exercise, or nowhere · `fun-6` infinite continued
fractions of functions: remark or omit · `fun-7` the counterexample that
carries the closing diagnosis (and whether Dirichlet debuts here or in
Continuity) · `fun-8` section divisions and length; final wording of the
doctrine.
