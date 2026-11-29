# Decision log

Append-only. One entry per decision: what was decided, what it
superseded, why (briefly), and which state file now holds it. State files
hold current decisions only; the reasoning trail lives here.

Scope tags: `[book]` · `[I]` Part I · `[II]` Part II · `[III/IV]` ·
`[thread: exp]` · `[thread: measurement]` · `[system]`. Search a tag to
read one part's history.

Coverage: the history of book-level, Part I, Part II and thread decisions
was migrated here on 2026-10-10 from the Status sections of the archived
files (`../archive/new-2026-08/`, `../archive/new-2026-08-part2/`). Part
III–IV history still lives in their own unmigrated files.
Earlier layers: `../MAP.md` (Dec 2025 plans, April 2026 outlines) and
`../archive/claude-notes.md` (the April session log).

---

## 2025-12 and 2026-04 — earlier campaigns (summary)

- [book] Dec 15–29, 2025: the planning campaign (`../2025-plans/`), ten
  chapters plus the Part III plan. April 14–20, 2026: the detailed outline
  campaign for Ch 1–9 (`../2026-outline/`), with its session log now at
  `../archive/claude-notes.md`. Several of its Key Decisions were later
  reversed; the reversals are logged below on the dates they happened.

## 2026-08-18

- [system] Migration off Quarto onto the custom build system (`HANDOFF.md`,
  `SYSTEM-CHANGES.md`).
- [book] `thesis.md` founded: analysis as a millennia-long practice of
  productive deferral; the 19th century as its reckoning; four design
  consequences (prelude template, method → language → vindication,
  constants strands as spine, naming principle, geometry as a stake in
  the ground). Supersedes the crisis-first framing of the Dec 2025
  documents.
- [I] Part I philosophy adjudicated (Steve approved with refinements):
  Part I is the thesis performed for *number*; "Part I finishes number";
  the border with Part II is isolated values vs functions; **border rules
  organize, they never ban**. → `part1/overview.md`.
- [I] "Ch 5 as the hinge to Part II" REJECTED as a narrative identity (in
  today's numbering this is Ch 6). → `part1/arithmetic-of-the-infinite.md`.
- [I] Part I restructured (supersedes the April Ch 3/Ch 4 ordering; their
  content survives nearly intact, reallocated):
  - Ch 1 split into practice-without-terminology + the axiom chapter,
    confirmed in a reallocated form (the thin Ch 1 was rejected as a weak
    opening);
  - an unnumbered notation opener (Steve chose this over an appendix);
  - cardinality theory → Ch 2's twist section;
  - **the MCT inversion**: Ch 3 known endpoints without MCT; Ch 4 owns MCT.
  → `part1/overview.md`.
- [I] The **promotion rule** (Steve). → `part1/overview.md`.
- [I][thread: measurement] **We axiomatize length and area** (Steve).
  Measurement pulled pre-axiom into Ch 1 ("excellent and correct"); the
  design straddles Ch 1/Ch 2. Trig: defer with a named IOU, plus a ★
  homework showing payment is possible. → `threads/measurement-axioms.md`.
- [I] Ch 1 story: the naming engine; augmentation as one world plus
  existence data (not rival worlds); the two pillars (doubling the cube,
  squaring the circle); the IVT/EVT forward glance IN; growth/process
  measurement OUT of the wish list. → `part1/measurement.md`.
- [I] Ch 2: the section order is the rising shape (geometry late,
  uncountability last) — explicitly approved over April's order; no
  decimal section. → `part1/completeness.md`.
- [I] Ch 3: story "giving 'arrives' a meaning"; decimals entirely here,
  constructed by nested intervals ("define the decimal as a limit"
  rejected as circular); parabola last; parabola-vs-π closing; the
  five-section plan approved. "e does not appear in Ch 3" — later revised
  (2026-08-20). → `part1/limits.md`.
- [I] Ch 4: story "using completeness to understand limits"; MCT, splitting
  and contraction; the full fixed-point theorem as the working plan (Steve
  pleased); contraction survives without Cauchy. e initially planned as
  anonymous at capture — later dropped (2026-08-20).
  → `part1/convergence.md`.
- [I] Ch 5: the "five faces of completeness" framing DROPPED (Steve: "I
  don't actually care about the five faces framing"); the theory-then-
  examples shape. → `part1/general-sequences.md`.
- [I] Ch 6: story "the arithmetic of infinite processes — how do we
  compute when we can't grasp the numbers" (Steve).
  → `part1/arithmetic-of-the-infinite.md`.

- [I] "Sequence" introduced as a formal object in Ch 1 (the formal idea
  of an infinite process appears as early as possible; convergence theory
  stays in Ch 3 — the promotion rule).

## 2026-08-20

- [I] Chapter numbering corrected to one scheme across `plan/new`
  (Ch 1 practice / 2 axiom / 3 known endpoints / 4 workshop / 5 theory /
  6 arithmetic).
- [I] The unification pass:
  - **one object, three notations** adopted as a Part I design rule;
  - Ch 1 gets its own infinite-process section, second-to-last, in Steve's
    order (processes → sequence → notation); Zeno, Π(1−1/n²) and Viète
    adopted; the ladder of namelessness replaces the two-severity-levels
    candidate;
  - Ch 2 "the axiom makes the notations denote";
  - Ch 3 §1 survives with the dictionary as its job;
  - Ch 4 delivers "every test is MCT in a costume."

  → `part1/overview.md` and the chapter files.
- [I][thread: exp] The exponential thread rewritten as a decided design:
  **construct, then reverse** (Steve).
  - D1: no early algebraic wish.
  - D2: e named at Ch 4's capture.
  - D3: Ch 6 at general x.
  - D4: Part II exp constructed then reversed.
  - D5: Briggs returns, to Ch 4 (form open).

  Also: Ch 1's four historical stations; compounding posed in Ch 3 under
  method (b), bounds only (revising the 2026-08-18 "e does not appear in
  Ch 3"); Ch 4 finishes the x = 1 identity; the monotone-classification
  sharpening required of Ch 2. Supersedes the three-spines draft.
  → `threads/exponential.md`.
- [I] Harmonic divergence moves to Ch 3 (Oresme's blocks; Steve).
  Oresme's attribution (~1350, dated by Grant) confirmed.
- [I] Cauchy–Hadamard moves INTO Ch 5 (Steve: one of the chapter's two
  big results). April's reasons for postponing it were examined first:
  (1) the one-visit principle — mitigated, since two visits is now house
  style; (2) no room — freed by the five-faces drop; (3) nothing in Part I
  needs it — so the move is story-driven, admitted as such; (4) richer
  motivation amid Part II's function questions — a real cost, so all
  function-flavored material stays in Part II; (5) leanness — minor.
- [I] Ch 5 story refinement (Steve; endorsed): the theory that completes
  the single process and sets up Ch 6. Fekete's lemma rejected (no
  client). The peak-route argument for BW recorded, not decided.
- [I] Ch 6 content pass (Steve: "these are all good recommendations"):
  - the five-section plan;
  - adopted: the decimals opening, the 3/2 rearrangement with no value
    needed, Newton's fractional binomial, Euler's product with the
    infinitude of primes and Σ1/p diverges, Tannery, e irrational as the
    closer, ★ Euler's transformation, ★ the divisor identity;
  - ruled out: Cesàro and divergent series (Steve: "I don't want to change
    the notion of convergence here"), generating functions (→ Part II),
    **Newton's series reversion** (cannot be licensed; replaced by the
    fractional binomial).

  The "decimals of algebra" quote downgraded to unsourced. Two earlier
  rulings reversed in the same pass: Σ1/p diverges had been judged out of
  bounds for Part I (it is Part I-legal via Ch 4's product inequality);
  cutting infinite products from Ch 6 had been recommended (§4 needs them
  as computational objects).
- [thread: exp] Pass 2 (the law) placed in Part II and pass 3
  (structure) in Part III (Steve).
- [II] The Daniell integral, measure and L¹ move to Part III — reopening
  the assumptions that Daniell ends Part II and that Part II ends at FTC
  (the pre-decision ledger, now archived as `part2-scope-and-daniell.md`).
  The move became the standing premise.
- [II] The Functions chapter's governing story approved
  (`../purpose-ch7.md`). At the time the Part II project was to end at
  FTC — superseded 2026-08-21.

## 2026-08-21

Six working sessions plus a research pass, all on Part II.

- [II] **Part II shaped as seven chapters**, ending at Pi
  (Functions / Continuity / Differentiation / Integration / The Calculus /
  Elementary Functions / Pi). **Supersedes** the April / 2026-08-20 "the
  drafting project ends at FTC." No merges (Steve: keep the three topics
  separate): Integration + FTC declined because the chapter boundary
  performs the book's claim that integrals are not defined by FTC;
  Continuity + Differentiation declined (nothing depended on it). The
  extraction of power series, trig, functional equations and π to the
  back of the part. The Calculus's identity adopted ("the operating
  layer"; Steve endorsed). Integral test: concept and proof in
  Integration, applications later (Steve's proposal). Quadrature split by
  rate (Steve's push). Pi's components (Steve). Calculus internal order
  left undecided (lean: FTC first). → `part2/overview.md`.
- [II] The first-session audit findings:
  - the circle is pinned to Integration by dependency;
  - the April ∫aˣ timing bug becomes a feature (Briggs's L(a));
  - the sawtooth policy;
  - convexity is promoted to main text;
  - Takagi is Part-I-legal;
  - the p-series gap is to close in Integration (reopened 2026-10-10 as
    `part1-4`);
  - the p = −1 exception;
  - Basel is cheap via Daners.

  → the chapter files.
- [II] Continuity redesigned (second session):
  - the **sequential definition is primary**, with ε-δ as the
    tolerance-transfer characterization. This **supersedes** the April
    Key Decision "ε-δ is the definition of continuity"
    (`../archive/claude-notes.md`), which was not marked superseded at the
    time (review C5);
  - uniform continuity stays in Continuity, early (Steve: "uniform has got
    to go earlier or move entirely"), reversing the lean toward parking it
    in Integration or Part III;
  - the core/optional audit;
  - Takagi ends Continuity;
  - nth roots via IVT demoted to a remark — **supersedes** the April "full
    treatment."

  Steve's border rule (tables vs points) named, and pointwise limits ruled
  legal Part II material. No countable-choice footnote (Steve).
  → `part2/continuity.md`, `part2/overview.md`.
- [II] Differentiation adjudicated (third session):
  - a historical §1 fused with the prelude;
  - the product rule's history at the theorem;
  - the full aˣ treatment by convexity, both cases in main text — this
    replaces April's hard lemma; the earlier note that the lemma would
    "evaporate" under D4 was overtaken;
  - Newton's method as the main-text terminal finale;
  - convexity promoted with named clients.

  Staging the laws f′ = f, y″ = −y as wishes rejected.
  → `part2/differentiation.md`.
- [II] Integration adjudicated (third session):
  - the translation framing;
  - continuous integrands only, with no integrability predicate;
  - the Cauchy/Riemann boundary (Steve: "the real book layout might skip
    Darboux integrability mostly");
  - Dirichlet once, at the door;
  - five sections;
  - (L4) announced loudly;
  - the L(a)/FTC-shadow cliffhanger.

  "Integration selects the natural base" superseded (the base is selected
  in Differentiation). The Briggs dyadic reconciliation declared moot.
  → `part2/integration.md`.
- [II] The trig trace adjudicated (third session):
  - trig exists from Ch 2;
  - the law-limited tour rule;
  - the density route to the addition law declined;
  - **the rotation-map path rejected** (Steve — do not re-propose);
  - the arcsin witness reaffirmed.

  → `part2/overview.md`.
- [II][thread: measurement] Integration deep-dive (fourth session):
  - the trap philosophy (Steve);
  - **the law of logs by Riemann sums decided** (Steve);
  - the (L4) payment reframed as "the candidate is admissible" via the tent
    lemma, with the general Archimedes inequality demoted;
  - the brisk-rerun writing rule (Steve: "a brisker trap");
  - Riemann sums converge as a consequence; linearity;
  - F(x) kept out of Integration.
- [II] Fifth session:
  - the zigzag moved into Continuity (Steve: the warning belongs early);
  - power-series continuity NOT in Continuity;
  - all three term-by-term operations in one Calculus section;
  - Elementary Functions preserved, retirement declined (its framing is
    Steve's; the arc functions move upstream into The Calculus; sinh/cosh
    in; the plain-language rule), written as a provisional draft;
  - Pi's four-act arc proposed.
- [II] Sixth session — The Calculus walked with Steve:
  - the toolkit story; the mysteries open it; log 2 ends it (Steve);
  - "Antidifferentiation" (Steve's name);
  - the completeness parallel;
  - additions: γ, the sophomore's dream (kept small — Steve), every
    rational function (FTA cited), the ellipse, improper-integral tests,
    growth rates, the convex quadrature bound;
  - the refusal example demoted to a remark.
- [II] Research pass: differentiation under the integral sign RESOLVED OUT
  as a proved tool (Steve) — a cited remark only. The Gaussian moved to Pi
  via the Wallis squeeze (essentially Laplace 1774); Γ(1/2) = √π lands
  in Pi.
- [thread: measurement] Correction: the claim that (L4) is "not provable
  with Ch 1 tools" was overstated — the polygonal instance Ch 4 uses is
  elementary; "the polygons pin the number; the axiom pins the concept";
  TRAP added.
- [III/IV] Part III and IV architectures drafted (`../part3-spaces.md`,
  `../part4-solutions.md`, `../scope-parts3-4.md`).

## 2026-08-22

- [III/IV] The lean-core ruling: Arzelà–Ascoli, Peano, weak compactness,
  the direct method and the compact spectral theorem's proof leave the
  core (`../decision-lean-second-half.md`).
- [II] The Part III planning added Part II's differentiation-and-limits
  thread: x/(1+nx²) in The Calculus, marking term-by-term differentiation
  as exceptional (a named Part III door). Integration's absolute estimate
  |∫f| ≤ ∫|f| ≤ (b−a)‖f‖∞ recorded as an explicit export to Part III, and
  max/min/|f| continuity protected as proved exercises.

## 2026-10-10

- [book] Plan review written (`../review-2026-10.md`).
- [book] Fall priority is Parts I–II (Steve). Parts III–IV are parked.
  Topics that exist only because Parts III–IV need them are potential
  cuts, not cuts. No cuts now.
- [book] The plan adopts the state/log separation (Steve).
  - State files hold current decisions only.
  - History lives in this single log, with scope tags (Steve: one log).
  - Open questions go to `OPEN.md`; checks and write-outs to `VERIFY.md`.
  - Chapter files are named by slug, matching `book/` (Steve).
  - Declined alternatives stay in state files as one line each (Steve).
  - Status vocabulary: DECIDED (the default) / LEAN / OPEN / DECLINED.

  Rules in `README.md`.
- [I] **Part I migrated.** `part1-philosophy.md`, `part1-chapters.md` and
  `purpose-ch0`…`purpose-ch6` became `part1/overview.md` plus one file per
  chapter. `exponential-thread.md` and `axiomatic-measurement.md` became
  `threads/`. `coverage-april-to-new.md` and `axiomatic-functions.md` were
  archived (their live items moved to `OPEN.md`: `book-5`, `exp-*`). All
  originals are in `../archive/new-2026-08/`.
- [book] `claude-notes.md` archived to `../archive/claude-notes.md`.
  - Its surviving style conventions moved to `design/conventions.md`.
  - Its reversed Key Decisions are logged above.
  - The Part introductions it called for → `part1-3`.
  - Its Parts III–IV "keep it" items (Euler's method, Borwein) are noted
    in review P7.
- [I] Corrections made during migration (factual, from the review):
  - M2: the augmentation campaign adjoins *square* roots → the
    constructibles (as written, ∛2 would have been adjoined, contradicting
    the doubling-the-cube pillar);
  - M4: deleting zeros in the 3/2 rearrangement needs no license, and the
    beat needs S ≠ 0 (staging → `arith-1`);
  - M7: Viète is "first in *European* mathematics," never "first in
    history";
  - M12: the golden ratio is "the first non-monotone example handled
    without splitting"; the contraction theorem needs a closed invariant
    interval;
  - Ch 6's "transcendental by construction" claim about Liouville's number
    removed pending `lim-5`;
  - Ch 6's climax route: "E is monotone directly from the series" is not
    true for negative x — replaced by positivity via E(x)E(−x) = 1 and
    E(y) − E(x) = E(x)(E(y−x) − 1); added a sign route for Newton's
    binomial (|f(x) − 1| < 1, since Σ_{n≥1}|C(½,n)| = 1). Both still to
    write out (`V-arith-1`, `V-arith-2`);
  - review M7 applied in `sources/series-products-and-primes.md` too.
- [I] Ch 1's unified diagnosis ("every gap is a bounded set with no least
  upper bound") stays the decided closer, now marked under review
  (`meas-6`, review M1).
- [I] Contradictions resolved in migration:
  - Ch 6's story recorded as decided (it had been marked both OPEN and
    decided);
  - Newton's series reversion removed from the exponential thread (cut
    2026-08-20, never propagated);
  - the two-severity-levels candidate recorded as declined (superseded
    2026-08-20, still listed open);
  - old chapter numbering in the measurement thread updated (integration
    reprise, (L4) payment, arc-function construction);
  - the measurement thread no longer promises an integrability predicate
    or a Jordan ↔ Darboux theorem (Integration declines both).
- [I] New open items from the review: `meas-6` (M1), `meas-7` (M3),
  `part1-4` (M5), `lim-5` (M8), `comp-7` (U1), `comp-8` (U2), `conv-5`
  (U4), `part1-3` (U5), `arith-5` (U7), `book-1`…`book-9`.
- [II] **Part II migrated.** `part2-chapters.md` and `purpose-ch7`…`purpose-ch13`
  became `part2/overview.md` plus one file per chapter;
  `part2-scope-and-daniell.md` was archived (its tables kept as
  reference). Originals are in `../archive/new-2026-08-part2/`.
  `part2-chapters`' April-coverage table stays in the archive; its stale
  rows (review C7) are not carried forward.
- [II] Corrections made during the Part II migration (from the review):
  - M10: for 1/(1−x) the Lagrange remainder closes on (−1, ½), not
    |x| < ½;
  - M11: in the Gaussian squeeze the upper bound is integrated over
    [0, ∞);
  - the Functions chapter's Part I mirror now says "adjoining square roots
    repeatedly still left ∛2, π and e out" (consistent with M2);
  - Pi's rate claims softened pending `V-pi-3` (Leibniz series: "hundreds
    of terms for two digits"; Machin: "about a dozen terms for fifteen
    digits," where the plan said nine).
- [II] Contradictions resolved during the Part II migration:
  - C3: differentiation under the integral recorded only as declined (the
    stale "recommendation: in" and its write-outs dropped);
  - C6: the April hard lemma is recorded as replaced by Differentiation's
    convexity argument;
  - C7: Takagi ends Continuity; Newton's method is main text; the Briggs
    reconciliation is moot; the zigzag is in Continuity; the arc functions
    are in The Calculus;
  - C8: the Functions chapter's endpoint question answered (Part II ends at
    Pi);
  - C13: Basel cashes ζ(2)'s *value*; the product over sin's roots stays
    deferred (`pi-8`);
  - U3: the tan/arctan addition law and sin > 0 on (0, π) listed among
    Elementary Functions' laws and exports (Machin and Niven need them).
- [II] New open items from the review:
  - `int-1` (M6, the Integration cliffhanger);
  - `cont-6` (M9, Takagi before the derivative);
  - `calc-1` (C1, where log is named);
  - `pi-7` (U6, the irrationality cluster);
  - `pi-8` (C14, the Weierstrass sine product);
  - `part2-1`…`part2-5`;
  - `calc-10` (U7's Calculus items).
- [II→I] The p-series gap reopened as `part1-4` (review M5): Oresme's
  blocks run upward settle every p > 1 in Part I. Integration's p-series
  material stays in its state file, marked under review.
- [II] Fixes from the independent audit of the Part II migration:
  - the Functions chapter's status narrowed to what was actually approved
    (the governing story; its place in the seven-chapter shape) —
    everything else LEAN under `fun-1`;
  - ⚠ markers restored at the claims they hedge (Pi's history and rate
    claims, the Vandermonde extension, Cauchy 1823, Differentiation §1's
    history, The Calculus's history, Gamma);
  - Integration's p-series export, step, debt and exit-state line restored
    as "under review";
  - the integral test's applications in The Calculus and Pi restored as a
    stated decision (`part2/overview.md`);
  - the Ptolemy chord-addition GE candidate restored (`part2-6`);
  - "identifies H" marked LEAN (`calc-1`); Dirichlet's debut marked open
    (`fun-7`);
  - Takagi's partial sums are "piecewise linear on [0,1]."
- [II] Correction (audit): the review's remark that Fermat's partitions at
  irrational p need an unavailable power-rule fact was wrong.
  Differentiation already gives lim_{r→1}(r^s − 1)/(r − 1) = s (put
  r = aᵗ). `part2/integration.md` §4 and `V-int-3` are fixed.
- [II] **The tent lemma is proved at the polygon level, in Integration**
  (Steve: "we should do the polygon route here for sure"). This resolves
  `int-1` (review M6/D5). Integrating the chord would need
  ∫f′ = f(b) − f(a), which is FTC II in all but name and would answer
  Integration's closing cliffhanger inside the chapter. The polygon
  argument bounds every inscribed polygon by the tent using only the MVT
  and convexity of √(1+t²), with no integral formed. Integration's border
  now reads: the chapter never integrates a derivative.
  → `part2/integration.md` §3.
