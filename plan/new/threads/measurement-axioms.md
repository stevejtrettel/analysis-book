# Thread — axiomatic length and area

Cross-chapter design for measurement. This file owns the axioms, the
proof spine and the named debts. Chapter files say which part of it they
carry.

**Ruling (Steve): we axiomatize.** The design straddles the Ch 1 / Ch 2
boundary and is reprised in Part II's Integration chapter.

| Where | What |
|---|---|
| Ch 1 (pre-axiom) | the axioms with their pedigrees; polygon area as known + the homework series **scoped to rational data**; the trapping inequality (pure order work: (A2)+(A3) for area, (L2)–(L4) for length); the rational computations (96-gon bounds); sup/inf *named*, distilled from the trapping practice; the traps close on nothing |
| Ch 2 (post-axiom) | the definitions denote ("the circle has a circumference" is a theorem); trapping in sup form (sup-length = minimal admissible); the forcing theorem; the confirmation obligations (the chapter's sup-manipulation training); homework (b), real-sided rectangles; trig at constructible angles |
| Ch 3 | the parabola: first closure of a forcing sandwich |
| Ch 4 | the circle: the Measurement of the Circle |
| Part II, Integration | the reprise for area under a graph; (L4) paid; the two definitions of π agree |
| Part III, Extending the Integral | which regions and functions escape forcing — the door to measure |

Existence and evaluation are deliberately split: **Ch 2 closes no
sandwiches.**

Open issue across the Ch 1 side: most polygon perimeters and many polygon
areas are not rational, so pre-axiom bounds refer to quantities ℚ does
not contain (`meas-7`).

## The architecture

> In the main text, polygon area is treated as **known** (school
> geometry), with the remark that it can in fact be derived from the
> axioms — and a homework series doing so. The axioms' job in the main
> text is to take that known information and dictate how area **must
> behave for more extensive shapes.**

Length is handled in parallel, with Archimedes' postulates as the axioms.
The definitions (length = sup of inscribed polygonal lengths; area via
A_inner = sup over inscribed polygons and A_outer = inf over
circumscribed, with "has area" ⟺ inner = outer) are reframed as
*forced*, not chosen.

## Area

**Axioms** (an area assignment on a class of bounded regions containing
the polygons):

- (A1) *Congruence*: congruent regions have equal area. [Euclid CN4]
- (A2) *Additivity*: R dissected into R₁, R₂ (disjoint interiors) ⟹
  A(R) = A(R₁) + A(R₂). [CN2]
- (A3) *Monotonicity*: R ⊆ S ⟹ A(R) ≤ A(S). [CN5]
- (A4) *Normalization*: the unit square has area 1.

The Euclid Common Notions correspondence is presented at prelude level:
the wish list is quotable from the oldest axiom list in mathematics.

**Main-text spine:**

1. Polygon area: known; remark that (A1)–(A4) alone force it (→ homework
   series).
2. *Trapping theorem*: polygons P ⊆ R ⊆ Q force A(P) ≤ A(R) ≤ A(Q) for
   any admissible A; hence A_inner(R) ≤ A(R) ≤ A_outer(R).
3. *Forcing theorem*: if A_inner(R) = A_outer(R), every admissible A
   assigns that common value. Definition: R **has area** when the axioms
   leave no freedom. (The same sentence Integration says about the
   integral of a continuous function — the deliberate reprise.)
4. *Existence/confirmation*: area := the common value satisfies the
   axioms on the inner-equals-outer class. Obligations, graded:
   - (A3) one line (inscribed polygons nest);
   - (A4) grid approximations;
   - (A1) congruences carry polygons to polygons (leans on known
     polygon-area invariance — consistent with the known-data
     architecture);
   - (A2) superadditivity of inner + subadditivity of outer + squeeze — an
     honest half-page of sup work.

   Dissection pieces are scoped to **polygonal cuts** (general cuts are
   measure theory). Exact scoping language: OPEN `ax-2`.

**Homework series (axioms ⟹ polygon area):**

- (a) grid dissection + (A1)(A2)(A4) force rational rectangles;
- (b) real rectangles by (A3) + density + sup — *the aˣ argument pattern*
  (Ch 2);
- (c) right triangles as half-rectangles (A1)(A2);
- (d) general triangles by dissection;
- (e) polygons by triangulation — triangulation-consistency is free in the
  forcing direction (any admissible A computes the same value along every
  triangulation; the classical dissection headache afflicts only
  constructions).

## Length

**Axioms** — nearly verbatim Archimedes, *On the Sphere and Cylinder*
(⚠ `V-ax-2`):

- (L1) *Normalization*: a segment's length is d(endpoints).
- (L2) *Additivity*: splitting a curve at a point, lengths add.
- (L3) *Straight is shortest*: any curve from p to q has length
  ≥ d(p, q). [Archimedes Postulate 1]
- (L4) *Convex enclosure*: of two convex arcs with common endpoints on the
  same side of their chord, the enclosed is shorter. [Archimedes
  Postulate 2]

**Main-text spine:**

1. (L2)+(L3) ⟹ inscribed polygonal length ≤ L for any admissible L ⟹
   **the sup definition is the minimal admissible length** (Darboux
   parallel, stated).
2. (L4) ⟹ upper trap by circumscribed convex paths ⟹ *forcing theorem*
   for convex arcs where the sandwich closes.
3. Ch 4's Measurement of the Circle is then exactly: the sandwich closes
   for circular arcs (the ratio trick), so π is the number no admissible
   length can avoid. Archimedes' Postulate stops being ad hoc; it is
   axiom (L4).
4. *Confirmation for the sup definition*: (L1) chord + triangle
   inequality; (L3) the chord is an inscribed polygon, one line; (L2) sup
   splits over concatenation (junction-point refinement + sup-additivity).

## Named debts

- **(L4) for the sup definition** — that the sup-length itself satisfies
  convex monotonicity — is **deferred by design** and paid in Part II's
  Integration chapter (the tent lemma, proved at the polygon level from the
  MVT + Differentiation's convexity of √(1+t²); `../part2/integration.md`). The instance Ch 4's
  computations use — polygonal path vs enclosing polygonal path — IS
  elementary (close up with the chord; nested convex polygons by
  half-plane cuts + iterated triangle inequality); fiddly but
  Part-I-legal. The full curved comparison is what waits for Part II.
  Division of labor: **the polygons pin the number; the axiom pins the
  concept** — Ch 4's bounds are unconditional polygon-vs-polygon
  arithmetic; the axiom's load is conceptual (it is why the sup deserves
  to be called "length"). ⚠ TRAP: never print "the postulate is
  unprovable without calculus." The honest sentence: *Archimedes chose an
  axiom rather than a proof, and so, for eight chapters, do we.*
  (Integration's routing of the payment interacts with its cliffhanger —
  review M6.)
- **P(θ) existence** — below.

## Trigonometry — the Ch 2 geometric track

**Ruling (Steve): defer with a named IOU, plus homework showing the
payment is already possible.**

- The main text defines cos/sin **at constructible angles only** (hexagon
  vertices by algebra; arc bisection by perpendicular bisector + root
  existence). This is all anything before Part II's trig uses: Ch 4's
  doubling is repeated bisection from the hexagon; the chord-arc guided
  exercise proves identities about given points. Needs the half-angle
  identities (`comp-8`).
- The general function θ ↦ (cos θ, sin θ) is stated as the *wish*, with
  the debt named on the page and paid by the arc-function construction in
  Part II (The Calculus builds the arc function; Elementary Functions
  inverts it). Historical framing: what Ch 2 has is what Ptolemy had — a
  table. Tables came first; the function is the reckoning.
- **★ Homework series (payment is already possible)**: with (L4) in hand,
  P(θ) is constructible by Part I tools — parametrize the upper semicircle
  by x; λ(x) = arc from (1,0) is strictly monotone (chord-positivity); an
  L-shaped circumscribed path gives the modulus arc(P,Q) ≤ |Δx| + |Δy| (no
  jumps; near the poles use |√a − √b| ≤ √|a−b| — ⚠ `V-ax-1`); a sup
  argument (x* = inf{x : λ(x) ≥ θ}) lands on θ. Dividend: chord ≤ arc
  gives |sin θ − sin φ| ≤ |θ − φ|, the Lipschitz estimate Part II's
  Continuity re-reads as an exchange rate of exactly 1 (and
  Differentiation's sin h/h question sharpens). This ★ also replaces the
  April outline's bare "existence: completeness!" line, which asserted
  what it could not yet prove.

**House pattern, used twice** (polygon area; P(θ)): *the main text
defers; a homework series proves the tools already suffice.* The deferral
is narrative choice, not necessity, and the homework is the proof of that.

## Open

`ax-1` a Part I ★ homework proving the polygonal cutting lemma (nested
convex polygons have monotone perimeters) — the house pattern's third use
· `ax-2` exact scoping language for polygonal-cut dissections in (A2) ·
`ax-3` whether the trig track needs a perpendicularity/dot-product
addition · Part I items: `meas-5` ((L4) named on the page), `meas-7`,
`comp-3` (how much forcing in Ch 2 vs Ch 4), `comp-8` (half-angle
identities).
