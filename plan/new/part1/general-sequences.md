# Ch 5 — the theory with no handles

Book file: `book/part1/general-sequences/index.md`. Shape: `overview.md`.
The label is a content shorthand, not a title.

The story and the two big results are decided; the BW proof route, the
arc, ending and prelude are not.

## Thesis

**The assumption-free calculus**: what can be said about a sequence you
know nothing about. Ch 4's certificates demand handles (monotonicity
found, a partner produced, a constant computed); Ch 5's tools need
boundedness or nothing.

**Story** (Steve, endorsed): the chapter is NOT "general theory, then
applied to cool example numbers." It is the general theory that
COMPLETES the study of the single infinite process, to set up Ch 6, whose
question is "now we know all these processes, sequences and sums, with
limits — what do we do with that?" Ch 5 finishes the theory; Ch 6 spends
it justifying the actual computations of Newton and Euler.

So the chapter earns its place by its **two big named results — the
Cauchy criterion and Cauchy–Hadamard** — and by making Ch 6 possible.
Examples serve the theory rather than justify the chapter.

## Goals

- Bolzano–Weierstrass; limsup/liminf as total operations; the Cauchy
  criterion; the Cauchy–Hadamard radius formula.
- The result that best captures the chapter: **a luckily verified
  condition becomes an always computable quantity** — ratio/root upgraded
  to the sharp limsup dichotomy.
- Exports, skills, strands, meta-lesson, exit state: not yet written
  (`gen-4`).

## Borders

- Tools need boundedness or nothing (vs Ch 4's handles).
- Its biggest clients (EVT-style extractions) are Part II's.
- Cauchy–Hadamard answers "where does a power series converge?" here.
  "What function is the sum?" — continuity, the boundary zoo (behavior at
  |x| = R), all function-flavored material — stays in Part II.

## Story

- **Opening question**: Ch 4 used subsequences you *chose*; what is an
  arbitrary bounded sequence *forced* to contain?
- **Cauchy's motivation comes from the workshop**: contraction and
  telescoping kept making the move "total remaining travel is small, so
  the process settles." Cauchy is the general name for that move
  (invent-then-name). One-line revisit when Cauchy arrives: Oresme's
  harmonic blocks (Ch 3), re-read as "never internally settles."
- **Cauchy–Hadamard's hook**: the geometric series converges exactly for
  |x| < 1 — is a cutoff like that special, or universal? Universal, with
  the cutoff computed by the limsup formula. The placement is
  story-driven, admitted as such: nothing in Part I needs it (Ch 6's
  exponential series uses the ratio test at each fixed x).
- **The exponential thread's only business here**: one paragraph. The
  series Euler manipulated freely in 1748 was first *proved* convergent by
  Cauchy in 1821, in the same *Cours d'analyse* as the criterion this
  chapter is built on — Ch 5's tools arriving eighty years late to certify
  Ch 6's hero. No example hunt on its account.
- **One remark salvaged from the five-faces framing**: the Cauchy form of
  completeness mentions only distance, and it is the one that travels to
  Part III.
- Arc, ending, prelude brief: not yet written (`gen-3`).

## Section plan

**Shape (Steve): theory, then its own examples.** Ch 4 = examples with
some theory; Ch 5 = the general theory followed by more examples.

1. **Bolzano–Weierstrass and the set of subsequential limits.** Proof
   route OPEN (`gen-1`).
2. **limsup / liminf** — total operations and their calculus; convergence
   ⟺ the shadows meet; ratio/root upgraded to the sharp limsup dichotomy;
   **Cauchy–Hadamard**.
3. **Cauchy** — the tail-oscillation derivation (ωₙ = s̄ₙ − s̲ₙ as the
   bridge from §2; the centerpiece, preserved from April); the intrinsic
   criterion; implicitly defined sequences.
4. **Back half: things only the general theory can do.** Candidates on
   file: implicitly defined sequences (Cauchy as the only handle), the
   sharp ratio/root tests, radius of convergence, Cauchy error analysis.

## The BW proof route — decision boundary

Both routes have real stories. Decide at section-writing time; do not
silently change. Steve leans peak ("but not hard"); April's route is kept
for now.

- **(a) Peak argument**: every sequence contains a monotone subsequence,
  so BW is MCT applied to structure always present. Narrative continuity
  with the workshop: the craft of finding monotonicity shown to be
  universally possible. Sharper argument: under this route BW is the
  **last** MCT theorem — the one saying the engine always has something to
  grip — and **Cauchy is the genuine break**, the first criterion in the
  book mentioning neither monotonicity nor a limit value. That gives the
  chapter's "no handles" identity a precise meaning.
- **(b) Nested intervals / bisection** (April's route, which Steve likes):
  continuity with the trapping spine (Ch 1 traps, Ch 2 nested intervals
  and uncountability, Ch 3 decimal construction).

## Ledger

- **Imports**: Ch 2 (sup, nested intervals); Ch 3 (limit laws, harmonic
  blocks); Ch 4 (subsequences as objects, bound-form ratio/root,
  contraction and telescoping as the unnamed Cauchy move).
- **Cashes**: Ch 4's ratio/root double visit (limsup form); the naming of
  Ch 4's "total remaining travel" move.
- **Exports**: BW, limsup, Cauchy and the radius to Ch 6 and Part II.

## Declined

- **The "five faces of completeness" framing** (Steve: "I don't actually
  care about the five faces framing — I care about proving things about
  general sequences and using such facts nicely"). Salvage: the one
  remark above; the converse directions (e.g. Cauchy ⟹ LUB) as exercises
  at most — OPEN `gen-2`.
- **The subadditivity lemma (Fekete)** as an example — beautiful, but no
  client in the book.

## Open

`gen-1` BW proof route · `gen-2` converses: exercises or cut · `gen-3`
arc, ending, prelude · `gen-4` exports/skills/exit state · `gen-5` is the
in-chapter concreteness enough, or does it want one more worked
set-piece? (eased by the story, not closed) · see also `part1-1`.
