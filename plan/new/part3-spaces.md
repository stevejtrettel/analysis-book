# Part III — Spaces: Working Architecture

Status: 2026-08-21 architecture revised by the 2026-08-22 lean-core ruling
in `decision-lean-second-half.md`. Arzelà–Ascoli and its chapter, weak
subsequential compactness, and the heavier compactness route are no longer
core. The new space budget asks students to inhabit only continuous-function
spaces, the $L^1/L^2$ family, and distribution spaces if possible. The
working six-chapter architecture and direct route to distributions were
recorded on 2026-08-22. Section lists below are planning sketches, not
approved outlines. Chapter names are content labels, NOT title candidates.

Old sources consulted and superseded at shape level:

- `../2025-plans/overview-part3.md`
- `../2025-plans/part3-ideas/part-iii-functional-analysis-outline-v1.md`
- `../2025-plans/part3-ideas/part_iii_outline.md`
- `../../claude-notes.md`

Those documents remain a rich source of examples, proofs and applications.
Their old organization (metrics → function spaces → Fourier → differential
equations → distributions) is no longer authoritative.

## The governing story

Parts I and II studied numbers and functions one at a time. Part III makes
the decisive change of viewpoint promised at the Part II border:

> **A function becomes a point.** We can now ask whether two functions are
> close, whether a sequence of functions has somewhere to arrive, which
> coordinates reveal a function, and what remains visible when ordinary
> convergence fails.

The broad architecture of the book is now:

| Part | Governing object | Governing question |
|---|---|---|
| I — Numbers | numbers and processes producing them | What number does an infinite process reach? |
| II — Functions | one input-output table at a time | What structure makes a function workable? |
| III — Spaces | collections whose points are functions or generalized functions | Which completion contains the needed limits, and which dense simple class keeps it accessible? |
| IV — Solutions | equations and transformations acting on those spaces | Which space and coordinates make this problem solvable? |

The one-sentence border is:

> **Spaces asks what objects and limits exist. Solutions asks how laws
> select and move those objects, and what problems they solve.**

Part III is not a preparatory functional-analysis survey. Its story is a
sequence of forced enlargements. A familiar operation fails; the reader
asks what kind of closeness or object would preserve the information that
matters; a new space answers; and the chapter spends that answer before it
ends.

### The completion-and-density refrain

The guiding slogan is:

> **Complete worlds remain accessible when simple objects are dense.**

This is the return of a story the students already know. The real line is a
complete world, but rational numbers and even finite decimals remain enough
to approach every one of its points. Part III repeats that move with
functions: begin with objects one can calculate with, choose a notion of
closeness suited to the problem, complete the space, and then retain access
to the enlarged world through a dense calculable core.

The recurring proof pattern is:

1. identify the small class on which a construction is explicit;
2. state the distance or mode of convergence in which it is dense;
3. identify the missing limits supplied by completion;
4. prove that the desired operation is stable in that distance;
5. extend the operation uniquely from the dense class to the complete
   world.

Both qualifications matter. Density is always density in a specified
topology, and density alone does not extend an unstable operation. The
failure of differentiation to extend continuously from polynomials or
smooth functions in the sup norm is therefore as important as the positive
extension theorems. It forces either a derivative-sensitive distance or a
new notion of object, eventually distributions.

Each chapter should keep a short conceptual ledger: the simple class, the
chosen closeness, the complete world, and the operations that survive the
passage. Candidate instances include finite decimals or rationals inside
the reals, continuous or smooth functions inside an $L$-space,
trigonometric polynomials inside the periodic $L^2$ world, zero-boundary
$C^1$ functions inside the energy completion, and smooth periodic
functions inside periodic distributions. This list records the repeated
pattern; it does not yet settle the order or chapter placement of every
density theorem.

### The no-machinery-on-credit rule

Each chapter should follow:

> **visible failure → demanded language → immediate theorem or construction
> → a larger door**

No chapter may introduce an abstraction only because Part IV will need it.
Part IV may reveal that an object forced on us here is far more useful than
we knew, but it cannot retroactively supply the object's first motivation.

This is especially important for distributions. They belong at the end of
Spaces only if concentrating sequences and unstable differentiation have
already demanded them there. “Fourier transforms will need these later” is
not enough.

## What Part II hands forward

Part III opens several named doors rather than inventing a new agenda:

1. **Limits of correlated tables.** Pointwise limits are legal Part II
   grammar, but Cauchy's failed interchange claims require measuring whole
   functions. Part II deliberately does not define uniform convergence as
   a general theory.
2. **Differentiation and limits.** Power series differentiate term by term,
   but this is marked as exceptional. On $[-1,1]$,
   $f_n(x)=x/(1+nx^2)$ becomes uniformly tiny while $f_n'(0)=1$. Part III
   must explain the failure and eventually repair it.
3. **Riemann's question.** Part II integrates continuous functions and
   displays functions its traps cannot capture. It asks which further
   functions should be integrable and which limit interchanges are valid.
4. **Approximation.** Part II can construct and manipulate special infinite
   representations, but has no general account of best approximation,
   density, or the choice of coordinates for a task.
5. **Escape beyond the line.** A bounded orthonormal or oscillating
   sequence shows that functions can escape strong convergence. This
   diagnostic example remains, but the core no longer develops a separate
   compactness theory to repair the failure.

The long differentiation thread is therefore:

> Part II: a miracle for power series → early Part III: the failure is
> structural → end of Part III: in distributions, differentiation is total
> and commutes with limits.

## Backward audit: what Parts I and II must supply

One principal purpose of this plan is to audit the earlier book, not to
settle every theorem or chapter boundary in Part III. The question is:
**have Parts I and II earned everything that later arguments legitimately
import, without making them teach function spaces prematurely?**

The present audit finds no major missing prerequisite.

| Earlier ingredient | Current home | Part III client | Verdict |
|---|---|---|---|
| Completeness of $\mathbb R$; monotone and Cauchy convergence | Part I, especially Chs 2 and 5 | Metric completeness; Daniell construction; completeness proofs | Secure. |
| Subsequences and Bolzano–Weierstrass on $\mathbb R$ | Part I, Chs 4–5 | Contrast with function-space escape | Secure. No function-space compactness theorem is now required. |
| Absolute convergence, domination and exchange of numerical limits | Part I, Ch 6 | Series in Banach spaces; MCT/DCT analogy; basis expansions | Secure. |
| Countability and density of $\mathbb Q$ | Part I | Separability and approximation examples, if retained | Secure. No general topology is needed early. |
| Algebra and composition of continuous functions | Part II, Continuity | Completeness of $C[a,b]$; test functions and approximation | Secure. |
| Continuity of $|f|$, $\min(f,g)$ and $\max(f,g)$ | Part II, Continuity exercises | Daniell lattice manipulations and elementary metric estimates | Protect as a proved exercise or reprove locally; no new section needed. |
| Uniform continuity and Heine–Cantor | Part II, Continuity | Dini's lemma and integral estimates | Secure. General uniform convergence still belongs to Part III. |
| Derivative rules, MVT and finite Taylor control | Part II, Differentiation | Examples of unstable differentiation; approximation estimates | Secure. |
| A positive linear integral on $C[a,b]$, with trapping and bounds | Part II, Integration | Starting functional for Daniell; integral metrics; $L^1$ estimates | Secure in substance. Ensure the final chapter states the order and absolute bounds explicitly. |
| Substitution and integration by parts | Part II, The Calculus | Convolution changes of variables; orthogonality; distributional derivatives | Secure. |
| Licensed term-by-term operations on power series, plus the explicit differentiation failure | Part II, The Calculus | The long limits-and-derivatives thread | Secure; the failure has now been added to the plan. |
| Sine, cosine, periodicity and their basic calculus | Part II, Elementary Functions | Circle, trigonometric coordinates and periodic distributions | Secure. Complex notation can be introduced later. |
| Polynomial interpolation | Part II Functions candidate | Possible later polynomial-coordinate examples | Desirable as a return, not a prerequisite; its later placement is not settled. |

Two small drafting checks follow from this table:

1. Part II's integral should leave the reader with
   $f\le g\Rightarrow\int f\le\int g$ and
   $|\int f|\le\int|f|\le(b-a)\|f\|_\infty$ explicitly available.
2. The continuity of absolute value, minima and maxima may remain exercise
   tier, but the result must be owned somewhere before Daniell calls it.

These are protections, not requests for additional chapters or theory.

### What must not be backfilled into Parts I–II

The backward audit should not become an excuse to preload later language.
Part III should introduce for itself:

- metrics and norms on collections of functions;
- uniform convergence as a general mode of function convergence;
- quotient spaces, a.e. equality, measure and the $L^1/L^2$ family;
- inner-product geometry and infinite bases;
- continuous linear functionals and Riesz, with the minimum weak language
  needed for the route to distributions still to be decided;
- test-function spaces and distributions;
- complex Fourier notation if it has not previously been needed.

Likewise, matrix exponentials and operator-generated motion need not be
smuggled into Parts I–II as prerequisites. Solutions can introduce them
when $x'=Ax$ supplies the motivation.

## Revised working shape

The old seven-chapter shape is superseded. The current working architecture
has six chapters. The two linear-algebra chapters remain separate because
geometry and completeness of a coordinate system carry different conceptual
loads. Density and extension are not a separate chapter: their elementary
theorem belongs in **Completing Spaces** and their language recurs
thereafter. These are working content labels, not final titles.

| Ch. | Working identity | One- or two-sentence narrative | Principal climax |
|---|---|---|---|
| 14 | **Spaces** | A function becomes a point. Competing distances recover the grammar of convergence and completeness and show that different notions of closeness create different worlds. | $C[a,b]$ is complete in the sup distance but incomplete in the integral distance; the analogy with $\mathbb Q\subset\mathbb R$ becomes the recurring model. |
| 15 | **Completing the Integral** | The old integral is not closed under the limits analysis naturally produces. The Daniell construction enlarges its domain enough to make monotone and dominated limits legitimate. | MCT and DCT turn formerly dangerous interchanges into theorems. |
| 16 | **Completing Spaces** | Almost-everywhere identification and norm completion produce the $L^1/L^2$ world. A dense calculable core and one stability theorem explain how familiar operations survive completion. | $L^1$ and $L^2$ are complete, while simple or smooth functions remain dense. |
| 17 | **Infinite-Dimensional Geometry** | The $L^2$ inner product turns approximation into geometry. Projection and Riesz show that best approximations and stable scalar observations are represented inside the space. | Hilbert projection and Riesz representation. |
| 18 | **From Coordinates to the Whole Space** | Finite coordinate systems make calculus, sampling and integration explicit; the infinite-dimensional question is whether finite combinations are dense. Bessel, Parseval and Fourier completeness carry those calculations into the whole periodic $L^2$ world. | Gauss–Legendre quadrature remains a live finite-dimensional payoff; trigonometric polynomials are dense in $L^2(\mathbb T)$ and Fourier series converge in norm. |
| 19 | **Beyond Functions** | Concentrating functions have stable effects on smooth probes without converging to a function. Taking those observations as the object produces distributions and makes differentiation continuous. | Distributional differentiation is continuous; periodic jumps acquire delta terms. |

The part has three larger movements:

1. **Closeness creates worlds** (Chs 14–16): metric grammar, the integral's
   forced extension, and the complete spaces that remain accessible through
   dense simple classes.
2. **Geometry and coordinates make those worlds calculable** (Chs 17–18):
   projection and Riesz first, then the separate question of whether chosen
   coordinates reach the whole space.
3. **Observation enlarges existence** (Ch 19): concentrating sequences lead
   directly from functions to distributions, without a weak-convergence
   chapter between them.

Chapters 15 and 16 retain distinct climaxes: one changes the operation and
the other discovers the space created by that change. See
`decision-lean-second-half.md` for the discarded seven-chapter route and
the conditions under which it might return.

---

## Chapter 14 — Spaces

### Narrative

Part II treated a function as an uncountable table whose entries were
correlated. Now a whole table becomes one point. The opening question is
not “what is a metric space?” but: **when are two functions close enough
that the operations we care about cannot tell them apart?**

Different answers are useful. Worst-case distance preserves every value;
integral distance ignores narrow discrepancies; derivative-sensitive
distance preserves slopes. The metric abstraction is introduced only
after these competing judgments are visible.

### Proposed movement

1. **Watching one input is not enough.** Revisit stacks of functions from
   Part II: $x^n$, moving or narrowing bumps, and
   $x/(1+nx^2)$. Pointwise arrival can lose continuity, while closeness of
   values can fail to control slopes.
2. **Distances on whole functions.** On $C[a,b]$, compare
   $\|f-g\|_\infty$, $\int|f-g|$, and a $C^1$ distance such as
   $\|f-g\|_\infty+\|f'-g'\|_\infty$. State what each observer controls:
   evaluation and continuity, total error and integration, or
   differentiation.
3. **The reusable grammar.** Define metric spaces, balls, convergence,
   Cauchy sequences, completeness and continuous maps. Examples should
   include $\mathbb R$, $\mathbb C$, $\mathbb R^n$, sequence spaces and
   $C[a,b]$ so the abstraction constantly returns to concrete points.
   Open and closed sets enter only to the extent later arguments need them;
   this is not a point-set topology survey.
4. **Completeness travels.** Prove $\mathbb C$ and finite products complete
   from $\mathbb R$; prove $C[a,b]$ complete in the sup distance by taking
   pointwise limits and using uniform control. Generalize the series
   criterion: absolute summability in a complete normed space gives
   convergence.
5. **The same set, a different world.** Exhibit a sequence of continuous
   functions Cauchy in integral distance whose limit is discontinuous.
   Thus $C[a,b]$ is not complete in that metric. The missing point is not a
   defect in the sequence; it is a demand to enlarge the space.

### Main payload

- Metric, norm, convergence, Cauchy sequence and completeness.
- Continuous maps between metric spaces, phrased as preservation of
  arrival.
- Completeness of $C[a,b]$ with $\|\cdot\|_\infty$.
- Incompleteness of $C[a,b]$ with integral distance.
- The fact that continuity of an operation depends on the chosen metrics.
- Enough finite-product reasoning for $\mathbb C$, $\mathbb R^n$ and later
  matrix spaces—without a general finite-dimensional compactness theory.

### Immediate payoff and exit

The reader can now explain Part II's apparent contradictions: integration
is stable in value-based and integral distances, while differentiation is
not stable in the sup distance. The final incomplete sequence points
directly to the next chapter: **what completion does the integral demand?**

### Borders

- No abstract quotient spaces yet; almost-everywhere equality will force
  them in Chapter 16.
- No full compactness theory and no proof that all norms on $\mathbb R^n$
  are equivalent.
- No matrix or bounded-operator exponential. Matrix exponentials require
  only a submultiplicative norm and completeness of a finite matrix space,
  not infinite-dimensional geometry; their motivating equation belongs in
  Solutions.
- The contraction mapping theorem may be recalled abstractly as a compact
  example of completeness, but Picard's theorem and other equation-driven
  uses belong in Solutions.

---

## Chapter 15 — Completing the Integral

### Narrative

Chapter 14 produced sequences whose natural limits lie outside the
continuous functions. Part II also left Riemann's dated question: which
functions should be integrable? Rather than begin with sets and measures,
we ask what the existing integral must become if monotone limiting
processes are to be legal.

This is the Daniell story: preserve the old integral, close first under
increasing limits, then under differences, and discover that the desired
convergence theorems force a much larger integral.

### Proposed movement

1. **The old boundary fails under limits.** Use two distinct failures:
   continuous ramps increasing to $\chi_{(0,1)}$ show that the old class
   is not closed; narrowing continuous spikes show that pointwise
   convergence alone does not preserve integral values. State the desired
   monotone principle before constructing anything. The Dirichlet function
   can return later as a test of how far the extension has reached, but it
   is not itself an increasing limit of continuous functions.
2. **Close under increasing limits.** Begin with the Part II integral on
   continuous functions. Dini's decreasing-to-zero lemma supplies the
   compatibility needed to define the integral of an increasing limit
   independently of its approximating sequence.
3. **Restore linearity.** Differences of the positive/upper objects create
   the integrable class. Prove well-definedness and show the old integral
   embeds unchanged.
4. **The convergence theorems.** Establish Monotone Convergence as the
   construction's governing theorem, Fatou's lemma if useful, then
   Dominated Convergence as the main working result.
5. **Spend the result immediately.** Revisit interchanging sums and
   integrals, and pay Part II's named differentiation-under-the-integral
   door under honest domination hypotheses. Return to the earlier failure
   examples and say exactly which hypothesis each violates.

### Main payload

- Daniell extension from the integral on continuous functions.
- MCT and DCT, with hypotheses understood as information, not ritual.
- A general theorem licensing integration of a limit.
- Differentiation under the integral sign as a long-delayed payoff.
- The integrable class as a vector lattice, to the extent the construction
  naturally supplies it.

### Immediate payoff and exit

Part II's special licenses for power series become instances of a much
broader theory. But the new integral declares some nonzero-looking
functions to have total size zero, so $\int|f-g|$ is no longer automatically
a distance. The exit question is: **what are the points of the world this
integral has created?**

### Borders

- Measure is not the starting machinery; it emerges in Chapter 16.
- Do not develop all standard measure theory before spending MCT/DCT.
- A full Riemann-integrability classification is unnecessary unless it
  serves the story; Part II deliberately posed the extension problem
  without promising Lebesgue's criterion.
- The chapter extends an operation. Completeness and geometry of the
  resulting $L^p$ spaces belong to the next chapter.

---

## Chapter 16 — Completing Spaces

### Narrative

The enlarged integral does more than attach values to additional tables.
It changes equality: functions that differ only on an invisible set have
distance zero and must represent the same point. Taking that fact
seriously produces almost-everywhere language, measure, quotient spaces
and the complete spaces $L^1$ and $L^2$.

This chapter is the strongest reprise of Part I's construction of
$\mathbb R$: choosing which sequences and measurements matter determines
which world completion creates.

### Proposed movement

1. **What the integral cannot see.** Define null functions and null sets;
   introduce “almost everywhere.” Show why the integral distance is a
   pseudometric on raw functions and a metric only after identifying
   functions equal almost everywhere.
2. **Points as equivalence classes.** Introduce the quotient only because
   identity of indiscernibles has failed. Define $L^1$ as actual points,
   not casually as raw formulas, and verify that operations are
   well-defined.
3. **Measure emerges from integration.** Define the measure of a set as
   the integral of its indicator whenever available. Develop only the
   vocabulary needed to interpret null sets, convergence and later
   examples; retain the integral-first philosophy.
4. **Completion.** Prove $L^1$ complete, preferably with the absolutely
   summable subsequence/series argument. Establish that continuous (or
   suitably simple) functions are dense, so $L^1$ is genuinely the
   completion foreshadowed in Chapter 14.
5. **Stable operations follow dense classes.** Prove once that if $D$ is
   dense in $X$, $Y$ is complete, and a linear map $T:D\to Y$ satisfies
   $\|Tf-Tg\|\le C\|f-g\|$, then $T$ extends uniquely to $X$. Present this
   as the function-space return of extending a stable construction from
   finite decimals or rationals to real numbers. The student-facing core is
   the estimate and the Cauchy-sequence proof, not a theory of operator
   spaces. Use the integral as the immediate example and contrast it with
   differentiation, which is unstable in the sup norm.
6. **Different powers see different errors—but only as needed.** Develop
   $L^1$ as the completed integral world and $L^2$ as the indispensable
   geometric destination. General $L^p$, Hölder and Minkowski enter only
   when an identified later argument uses them; otherwise they are a brief
   generalization or GE. This is an introductory analysis book, not a
   first course in the full $L^p$ scale.
7. **Regularization.** On the circle or away from endpoints, convolution
   with a smooth approximate identity turns rough functions into smooth
   ones and converges in the relevant norm. Immediate payoff: smooth
   functions are dense. Long door: the same concentrated kernels will
   later converge to delta only after the space is enlarged again.

### Main payload

- Null sets, almost-everywhere equality and quotient points.
- Measure as a consequence of the integral.
- Completeness of $L^1$ and $L^2$.
- Density plus the one bounded-extension theorem, expressed through a
  concrete stability estimate rather than a catalogue of operators.
- Only the inequalities and general $L^p$ statements with named clients;
  $p=1,2,\infty$ are the load-bearing cases, and even that notation should
  not force a survey.
- Convolution/approximate identities and density of smooth functions, if
  the proof budget permits.
- The inner product on $L^2$ as the door to the basis chapter.

### Immediate payoff and exit

The original incomplete Cauchy sequence now has somewhere to arrive.
Moreover rough functions can be approximated by smooth ones in the
distance appropriate to integration. A bounded orthonormal or rapidly
oscillating sequence can then show, briefly, that infinite-dimensional
boundedness does not force strong subsequential convergence. The core does
not build a separate compactness chapter around that warning.

### Borders

- Do not turn the chapter into an abstract measure-theory survey.
- Radon–Nikodym, signed measures, product measure and general Fubini may be
  deferred unless a named later theorem genuinely requires them.
- General Sobolev spaces belong beyond the present core. Their governing
  idea may be foreshadowed when derivative-sensitive norms appear.
- Do not develop operator norms, Banach spaces of operators, closed-operator
  theory or a catalogue of bounded maps. The longer operator list is an
  author audit, not student-facing content.

---

## Removed core chapter — How Functions Escape

The former Chapter 17 developed equicontinuity and Arzelà–Ascoli, with
possible later clients in Peano existence and compact integral operators.
Those clients and the theorem have been removed under the lean-core ruling.

Retain only the visible diagnostic somewhere near the transition to
coordinates: a bounded sequence of functions can remain pairwise separated
in norm. An orthonormal or rapidly oscillating sequence supplies the point
without opening a new theory. The former chapter and its possible return are
recorded in `decision-lean-second-half.md`.

---

## Chapter 17 — Infinite-Dimensional Geometry

### Narrative

Completion has produced $L^2$, but completeness alone does not tell us how
to approximate one point by simpler ones. The inner product supplies
angles, perpendicularity and nearest points. The finite-dimensional picture
survives far enough to prove projection and Riesz, but not so far that
bounded sequences must have convergent subsequences.

### Proposed movement

1. **Geometry in a function space.** Introduce the $L^2$ inner product,
   Cauchy–Schwarz, Pythagoras and orthogonality through concrete functions.
2. **Nearest points.** Begin with projection onto a finite-dimensional
   span, then prove the projection theorem for the one closed subspace form
   that later arguments need.
3. **Stable scalar observations.** A linear functional is admitted when an
   estimate $|F(f)|\le C\|f\|$ makes its stability visible. Evaluation on
   $C[a,b]$ and integration against a fixed $L^2$ function show that the
   same formula may be stable in one world and meaningless in another.
4. **Riesz representation.** Use projection to prove that every continuous
   linear functional on a Hilbert space is inner product with a unique
   vector. Spend the theorem on one concrete representation before moving
   on.
5. **One broken finite-dimensional intuition.** An orthonormal sequence is
   bounded but remains pairwise separated. Keep this as a diagnostic, not
   the opening of a compactness or weak-convergence theory.

### Main payload

- Inner-product geometry, Cauchy–Schwarz and orthogonality.
- Projection and best approximation.
- Continuous linear functionals only through concrete stability estimates.
- Hilbert-space Riesz representation.

### Borders

- No general Banach-space duality, Hahn–Banach or weak topology.
- No bounded-operator survey.
- No weak compactness theorem.

---

## Chapter 18 — From Coordinates to the Whole Space

### Narrative

Coordinates are first chosen because they make a concrete task easy:
monomial coefficients make calculus transparent, Lagrange coordinates are
sample values, and Legendre coordinates turn approximation and integration
into geometry. The chapter then asks the infinite-dimensional question:

> **Are finite combinations of the calculable coordinates dense?**

This is where density becomes completeness of a coordinate system. Fourier
is treated completely, not as a formal series whose convergence is promised
elsewhere.

### Proposed movement

1. **Coordinates are chosen for a job.** Compare a small number of concrete
   polynomial coordinate systems without making a catalogue:
   - monomials make differentiation and antidifferentiation arithmetic;
   - Lagrange coordinates are sampled values, and integrating the Lagrange
     functions produces quadrature weights;
   - Legendre coordinates give best mean-square polynomial approximation
     and lead to Gauss–Legendre quadrature.
2. **A substantial finite-dimensional payoff.** The Gauss–Legendre argument
   remains a live set-piece: division by $P_n$ and interpolation at its roots
   explain why $n$ samples integrate polynomials through degree $2n-1$.
   Whether this is core text or an extended project remains open.
3. **Orthogonal coordinates.** Develop finite orthogonal sums,
   Gram–Schmidt, coefficient formulas and Bessel's inequality.
4. **What completeness means.** Relate density of finite spans, vanishing
   orthogonal complement, Parseval and norm convergence. Avoid general
   Schauder-basis terminology.
5. **The periodic system.** Use Fejér kernels or another chosen density
   proof to show that trigonometric polynomials are dense, then obtain
   $L^2$ Fourier convergence and Parseval.
6. **Spend the result.** Compute one substantial Fourier consequence and
   make clear that every calculation began with finite trigonometric sums
   and reached all of $L^2$ through density and stability.
7. **The Legendre return remains open.** The finite-degree quadrature story
   belongs among the live material here. Separately, Legendre may return in
   Solutions as the second complete eigenfunction system, with polynomial
   density paying for completeness; the harmonic oscillator remains the
   competing second-system possibility.

### Main payload

- Orthonormal systems, Bessel and Parseval.
- A small task-driven set of polynomial coordinates, with
  Gauss–Legendre quadrature retained as a major live application.
- Equivalent concrete meanings of completeness for an orthonormal system.
- Density of trigonometric polynomials and rigorous $L^2$ Fourier
  convergence.
- The governing lesson: useful finite coordinates control the complete
  world precisely when their span is dense.

### Borders

- Fourier is geometry, approximation and coordinates here; equations spend
  it in Solutions.
- Do not turn the examples into a survey. Bernstein, Chebyshev and Haar
  remain possible only if their distinct jobs—positivity, stable
  interpolation or locality—earn the space.
- Do not prove a general spectral theorem.

---

## Observer material folded into Beyond Functions

The former observer chapter is removed from the core shape. Riesz belongs
to Chapter 17. Chapter 19 begins directly with concentrating bumps and their
effects on smooth probes. It may use the phrase “convergence under every
test,” but it introduces no general weak-convergence chapter or dual-space
catalogue. The discarded larger route remains in
`decision-lean-second-half.md`.

---

## Chapter 19 — Beyond Functions

### Narrative

The final chapter reprises “Reaching for Infinity” one level above
functions. Concentrating sequences have stable limiting effects on every
smooth test, but there is no function with those effects. Instead of
discarding the limit, we enlarge the category of objects and call the
result a distribution.

The climax is not merely learning what delta is. It is constructing a
world in which differentiation—the operation whose instability was planted
in Part II—is defined everywhere and is continuous:

$$
T_n\longrightarrow T \quad\Longrightarrow\quad
T_n'\longrightarrow T'.
$$

### Recommended first model: distributions on the circle

Use $\mathbb T$ as the one distribution space constructed carefully in
this first course. It has several narrative and technical advantages:

- test functions are simply $C^\infty(\mathbb T)$; compact support and
  behavior at infinity do not obscure the first idea;
- convergence of tests is uniform convergence of every derivative;
- delta at a point, periodic mollifiers and distributional derivatives
  all exist cleanly;
- the basis chapter has already made the circle and periodic Fourier
  coordinates familiar;
- later distribution spaces can be introduced by saying which test
  functions the problem permits, without repeating the whole philosophy.

This choice changes one familiar example but none of the central theorem.
Delta exists on the circle:

$$
\delta_a(\varphi)=\varphi(a).
$$

It is simply not the derivative of a periodic step by itself, because
every periodic derivative has mean zero:

$$
T'(1)=-T(1')=0,\qquad \delta_a(1)=1.
$$

Instead,

$$
\mathbf 1_{(a,b)}'=\delta_a-\delta_b,
$$

and for the $2\pi$-periodic sawtooth $s(x)=x$ on $[0,2\pi)$,

$$
s'=1-2\pi\delta_0.
$$

The obstruction is a fact about the range of differentiation, not its
continuity. This is an excellent first glimpse of a Solutions question:
a continuous operator need not make every equation solvable.

### Proposed movement

1. **A sequence that should converge.** Let periodic smooth nonnegative
   bumps $\rho_\varepsilon$ have integral one and concentrate at $a$.
   They do not approach an ordinary integrable function, but
   $\int\rho_\varepsilon\varphi\to\varphi(a)$ for every smooth periodic
   test $\varphi$.
2. **Take the observations as the object.** Recall the stability idea from
   Chapters 16–17, then give $C^\infty(\mathbb T)$ its
   natural convergence (uniform convergence of every derivative). Define
   a periodic distribution as a continuous linear functional on this test
   space. If desired, replace topological shorthand with the concrete
   finite-derivative estimate characterizing continuity.
3. **Functions embed; delta does not come from a function.** Every
   $L^1(\mathbb T)$ function acts by integration. Point evaluation gives
   $\delta_a$, and the concentrating bumps converge to it
   distributionally.
4. **Move differentiation onto the observer.** Define
   $T'(\varphi)=-T(\varphi')$. Check that this agrees with classical
   differentiation for smooth periodic functions and records jumps for
   piecewise smooth ones.
5. **The promised resolution.** Every distribution has derivatives of
   all orders, and differentiation is continuous under distributional
   convergence. The proof is nearly immediate once the right world has
   been built; that simplicity is the emotional payoff.
6. **Limits of equations remain equations.** For a constant-coefficient
   differential operator $L$, if $Lu_n=f_n$, $u_n\to u$ and $f_n\to f$
   distributionally, then $Lu=f$. This spends continuity immediately and
   forms the direct bridge to Solutions.
7. **The circle's compatibility condition.** Derivatives annihilate the
   constant test, so $T'=S$ can have a periodic solution only when
   $S(1)=0$. The arc indicator or sawtooth makes the condition concrete.

### Main payload

- One test-function space constructed honestly.
- Periodic distributions as continuous linear functionals.
- Ordinary/regular distributions, delta and distributional convergence.
- Distributional differentiation, jump terms and differentiation of
  limits.
- Stability of constant-coefficient differential equations under limits.
- The distinction between continuity of an operator and surjectivity of
  that operator.

### What is deliberately deferred

The chapter should not become a survey of every distribution space.
Specifically defer until a problem requires it:

- the theorem that every periodic distribution equals its Fourier series;
- distributions on $\mathbb R$ built from $C_c^\infty(\mathbb R)$;
- Schwartz space and tempered distributions;
- the Fourier transform of distributions;
- convolution of general distributions, fundamental solutions and PDEs.

The first item is an especially good early Part IV payoff. Fourier
coefficients will show that periodic distributions are exactly the right
space for a periodic differential equation—not the retroactive reason we
defined them, but an unexpectedly large reward from an object already
forced on us by limits and differentiation.

### Exit from Spaces

The reader leaves Part III having learned to make worlds rather than merely
inhabit them. They can choose a distance, complete a space or enlarge an
operation's domain, retain access through a dense calculable class, select
coordinates for a task, and accept generalized limits beyond functions.

The final note should look forward rather than pretending the book has
ended:

> We now possess spaces in which limits exist, approximation is meaningful,
> geometry supplies coordinates, simple objects remain dense, and
> differentiation respects generalized limits. What can we solve with
> them?

---

## The Fourier division between Spaces and Solutions

Fourier material crosses the part boundary, but its jobs are distinct.

### Spaces owns

- trigonometric and complex exponential systems as choices of coordinates;
- finite orthogonal projection as best $L^2$ approximation;
- density/completeness of the periodic system and hence $L^2$ convergence
  and Parseval, if the basis chapter carries the full core proposed above;
- Fejér kernels as positive approximate identities, if used to prove
  density;
- examples showing that norm, pointwise and convergence under smooth tests
  differ;
- periodic distributions as the final new kind of space.

### Solutions owns

- the question “which basis does this operator choose?”;
- complex exponentials as the eigenbasis that diagonalizes periodic
  differentiation in actual equation solving;
- the theorem that every periodic distribution has a Fourier expansion,
  proved when a periodic equation requires that space;
- heat, wave and other evolution equations;
- Fourier transform and continuous spectrum on $\mathbb R$;
- Schwartz/tempered distributions, fundamental solutions, sampling,
  uncertainty and other transform payoffs.

Thus Spaces does not hide Fourier until the end, but neither does it spend
the major solution story before Part IV.

## Transformations and motion: why they move to Part IV

The old plans placed matrix exponentials and bounded operators among the
space machinery. The conversation found that “the arithmetic of
transformations” lacks a compelling native motivation there. Its real
question is an equation:

$$
x'(t)=Ax(t).
$$

That gives a strong opening movement for Solutions:

- $x'=ax$ and scalar exponential;
- coupled motion $x'=Ax$;
- microsteps $(I+tA/n)^n\to e^{tA}$;
- growth, shear and rotation;
- $e^{it}$ and the rotation matrix as the same phenomenon;
- the obstruction posed by differentiation, which is not a bounded
  operation in the ordinary function norms.

Spaces supplies only the elementary stability estimate and extension
principle needed later. Solutions develops matrix exponentials when motion
supplies the reason; a general theory of bounded-operator exponentials is
not part of the core.

## Shape ruling and remaining flexibility

The current six-chapter shape keeps **Completing the Integral** and
**Completing Spaces** separate: the first closes an operation under the
limits it should respect, while the second constructs the norm-complete
world and its density/extension principle. Their repeated use of the word
“completing” should illuminate this analogy without pretending that the
Daniell construction is merely Banach completion.

**Infinite-Dimensional Geometry** and **From Coordinates to the Whole Space**
also remain separate provisionally. Projection and Riesz answer how Hilbert
geometry represents approximation and observations; Bessel, Parseval and
Fourier completeness answer whether a chosen collection of coordinates
reaches the whole space. They may be recombined only if the written proofs
remain spacious enough for both questions to be visible.

There is no separate density-and-extension chapter. Chapter 16 proves the
one elementary extension theorem, after which density and stability are a
refrain rather than new machinery. There is likewise no observer or weak-
convergence chapter: the small amount of functional language needed for
Riesz sits in Chapter 17, and Chapter 19 moves directly from concentrating
functions to smooth tests and distributions.

## Dependency spine

The intended mathematical dependency is:

$$
\begin{aligned}
&\text{Part II sequences and continuous integral}\\
&\quad\downarrow\\
&\text{metrics and completeness}\\
&\quad\downarrow\\
&\text{Daniell extension} \to \text{MCT/DCT} \to L^1,L^2\\
&\hspace{155pt}\downarrow\\
&\hspace{80pt}\text{Hilbert projection and bases, if }L^2\text{ is selected}\\
&\hspace{155pt}\downarrow\\
&\hspace{58pt}\text{the minimum stable-observer language}\\
&\hspace{155pt}\downarrow\\
&\hspace{105pt}\text{periodic distributions}.
\end{aligned}
$$

Specific audits:

- Hilbert geometry needs $L^2$ and completeness.
- Riesz representation needs the Hilbert projection theorem.
- Periodic distributions need the observer idea and smooth test functions;
  they do not require the theorem that every distribution has a Fourier
  series.
- Matrix exponentials do not need the general compactness chapter.

## Material salvaged from the old Part III plans

### Kept, but moved or reframed

- Metric/function spaces, now motivated together by functions becoming
  points.
- Daniell, MCT/DCT and $L^p$, promoted to the opening movement of Spaces.
- Density, mollification and approximate identities, attached to the
  integral world and later delta motivation.
- Inner products, projection, orthogonal bases and Parseval, reframed by
  task-specific coordinates.
- Legendre, Chebyshev, trigonometric and Haar systems, selected by their
  concrete jobs rather than catalogued.
- The strong old explanation of complex exponentials: sine and cosine mix
  under differentiation; $e^{inx}$ diagonalizes it. The explanation is
  introduced in the basis chapter and spent on equations in Solutions.
- Distributions motivated by “sequences that should converge,” now the
  climax of Spaces rather than an overloaded final applications chapter.
- Baire and generic monsters as a starred option.

### Moved to Solutions

- Banach fixed point as Picard–Lindelöf and genuine ODE theory.
- Matrix exponentials, linear systems and transformation-generated motion.
- Gronwall, continuous dependence and numerical methods.
- Classical calculus of variations with the one problem-specific
  zero-boundary energy completion and a quadratic Riesz existence theorem,
  but without a Sobolev scale or general direct method.
- Heat/wave equations, Sturm–Liouville and eigenfunction solution methods.
- Explicit eigenfunction examples; the general compact spectral theorem is
  Looking Forward only.
- Fourier transform, tempered distributions and fundamental solutions.
- Sampling, uncertainty, Poisson summation, central-limit and Borwein
  applications.

### Cut from the core unless a client appears

- a general point-set topology chapter;
- full finite-dimensional norm equivalence and compactness theory;
- a catalogue of $L^p$ duals;
- Hahn–Banach at maximal generality;
- Fredholm theory without a sustained integral-equation story;
- Sturm–Liouville as an unsupported promise;
- multiple distribution spaces introduced in advance of their uses.
- Arzelà–Ascoli, Peano existence, weak Hilbert compactness and the direct
  method; their coherent alternative route is preserved in
  `decision-lean-second-half.md`.

## Recorded chapter-count and scope ruling

- The working shape has six chapters: Spaces; Completing the Integral;
  Completing Spaces; Infinite-Dimensional Geometry; From Coordinates to
  the Whole Space; Beyond Functions.
- Density and extension live in Completing Spaces and recur throughout;
  they do not form a seventh chapter.
- The two geometry/coordinate chapters remain separate unless drafting
  later shows they can be combined without compression.
- There is no observer or weak-convergence chapter. The route from $L^1/L^2$
  to distributions is direct and contains no weak compactness theorem.
- Students should inhabit continuous-function spaces, the $L^1/L^2$ family,
  and distribution spaces if possible. $L^1$ and $L^2$ should feel like two
  choices of integrability condition inside one construction.

## Open decisions for the next walk

1. **What is the minimal $L^1/L^2$ roster?** Make the two spaces feel like
   instances of one construction and audit every general $L^p$ inequality
   against a named client.
2. **How little observer language does Chapter 19 need?** Use convergence
   under every smooth test concretely; introduce general weak-convergence
   terminology only if it shortens rather than complicates the argument.
3. **Where does regularization live?** Current recommendation: at the end
   of the $L^p$ world, with smooth density as the immediate payoff and
   delta as the long return.
4. **How is trigonometric completeness proved?** Fejér gives a concrete
   approximate-identity return; another density proof may reduce load.
5. **Is Baire postponed beyond this book?** It has a strong monsters payoff
   but no client in the lean spine.
6. **First distribution space.** Current recommendation: periodic
   distributions on $\mathbb T$. Reconsider $\mathcal D'(\mathbb R)$ only
   if $H'=\delta$ is judged more important than the circle's technical and
   narrative economy.
7. **Exact Part IV opening.** “Transformations generate motion” is the
   leading candidate, but belongs to the separate Solutions plan.
8. **Titles.** Every chapter label in this document is explanatory
   shorthand, not proposed book prose.

## Part-level success test

Part III works only if a student can answer all of these in ordinary
language:

- Why can the same sequence converge under one distance and fail under
  another?
- What failure forced the extension of the integral?
- Why are functions identified almost everywhere in $L^p$?
- Why does a stable operation on a dense simple class extend to the
  completed world?
- How can bounded functions escape when bounded numbers cannot?
- What does it mean for finite orthogonal coordinates to reach the whole
  space?
- How can concentrating functions converge under every smooth test without
  converging to an ordinary function?
- Why is delta an honest object on the circle even though it is not a
  function?
- Why do differentiation and limits commute for distributions?
- Which questions have deliberately been handed to Solutions rather than
  answered abstractly in advance?

If those answers are vivid, “Spaces” is not too abstract. Its payoff is
that the reader sees mathematical worlds being built in response to
failures—and leaves with tools powerful enough that the next part can
concentrate on remarkable solutions rather than foundational repair.
