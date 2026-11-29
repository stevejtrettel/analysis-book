# Thread — the exponential

Cross-chapter thread. This file owns the thread's through-line, its
governing decision and the Part II reversal. Each chapter's own content
lives in that chapter's file; the station table points there.

All history is sourced in `../sources/exponential-and-log.md`, which
carries the ⚠ VERIFY flags and an eight-item TRAPS list. Nothing from
this thread goes to print without that pass.

## The sentence

> **The exponential is the book's longest computation.** A scribe
> interpolates in a table of powers without asking what he has done;
> three thousand years later the table is filled in completely and
> unusably; and the book's business is getting access back — first
> slowly, then fast, then knowing why.

The thread's question through Part I: **can we fill in the table?**

## The three passes

The exponential is the one object treated at three levels of
abstraction, landing on the book's own three concepts.

| Pass | Where | What it is about |
|---|---|---|
| 1 | Parts I–II (early) | **values** — what practitioners could compute |
| 2 | Part II (late) | **the law** — the addition law alone nearly determines the function, and regularity is all-or-nothing |
| 3 | Part III | **structure** — eigenfunctions of d/dx; the law as a one-parameter group |

Value → law → structure, against number → function → space of
functions. **Pass 2 is a terminus, not a waypoint**: Part III is off the
one-semester path, so pass 2 must satisfy on its own. Pass 3 is a
promise, never load-bearing.

## The governing decision — construct, then reverse

The functional equation is **not** the early definition.

1. **Ch 2 constructs.** aˣ is defined naively by sups; the law of
   exponents is *proved* about the constructed object, with the
   **monotone classification** attached (`../part1/completeness.md`).
2. **Part II reverses.** Remove the construction, keep the property, ask
   what satisfies it — and find more than we built. Monsters.

Why: it is the Ch 1 → Ch 2 move performed again one level up. Ch 2
promotes a pattern the practice kept reaching for to a defining axiom; the
reversal promotes a *theorem* about a constructed object to a defining
property. The exponential carries the book's doctrine rather than
illustrating it.

## Stations

| Where | The thread's job there | Details |
|---|---|---|
| Ch 1 | The exponent is a counter, and the table has holes. Four historical stations: AO 6770, Stifel, Oresme, Napier's named debt; the λόγος callback. | `../part1/measurement.md` |
| Ch 2 | The axiom fills the holes, unusably: aˣ denotes for every real x (Oresme cashed); the law of exponents as a theorem; the sting — names without computing. | `../part1/completeness.md` |
| Ch 3 | Compounding posed, and stuck: bounded (2 ≤ Bₙ < 3), monotonicity withheld. | `../part1/limits.md` |
| Ch 4 | The monotone structure found and e named at capture; e = Σ1/k!; the rate contrast; Briggs's form (OPEN `conv-2`). | `../part1/convergence.md` |
| Ch 5 | One paragraph: Cauchy 1821 certifies Euler's 1748 series. | `../part1/general-sequences.md` |
| Ch 6 | The climax: eˣ = lim (1+x/n)ⁿ = Σxᵏ/k! at every real x; the law proved a second time, for the series; Euler §§115–116 staged; Newton's fractional binomial. | `../part1/arithmetic-of-the-infinite.md` |
| Continuity | aˣ is continuous (monotone + dense range). | `../part2/continuity.md` |
| Differentiation | (aˣ)′ = L(a)·aˣ by convexity; (eˣ)′ = eˣ exactly; value vs existence; Napier's first installment (proposed). | `../part2/differentiation.md` |
| Integration | ∫aˣ = (a^b − a^c)/L(a): the slope constant reappears as the integral's divisor; Saint-Vincent's H(xy) = H(x) + H(y) by Riemann sums. | `../part2/integration.md` |
| The Calculus | FTC dissolves the mystery; H identified as the logarithm and named (LEAN; `calc-1`). | `../part2/the-calculus.md` |
| Elementary Functions | The reckoning: Euler's §122 ceremony; Napier paid (dy/dt = −ky); Briggs and Saint-Vincent unmasked; the reversal (pass 2). | `../part2/elementary-functions.md` |
| Part III | Pass 3 — sketch only. | `../part3-spaces.md` |


## The two returns in Part II

### The reckoning — it explains e rather than defining it

The number that turned up in compound interest for no evident reason is
the unique base whose growth rate equals its size. **The ceremony
survives naming e early, because it was never about the name.** Euler,
*Introductio* §122:

> "Since we are free to choose the base a for the system of logarithms,
> we now choose a in such a way that k = 1. … for the sake of brevity for
> this number 2.718281828459⋯ we will use the symbol **e**."

k, from §114, is lim (a^h − 1)/h — the derivative at zero. So *many
solutions, one per base; calculus picks the best one, and that defines
e* is Euler's own definition, 1748, not a modern retrofit.

Also paid there: Napier's moving point (dy/dt = −ky). And **Briggs's
stabilizing ratio and the growth rate are the same k**: Bernoulli
(growth) and Briggs (table) are two MCT arguments two centuries apart, on
problems the reader has no reason to connect, and their unification is
Part II's reveal — the design, not a redundancy.

### The functional-equation reversal (pass 2)

Statement to aim for:

> Every solution of E(x+y) = E(x)E(y), not identically zero, is either
> e^(kx) — or its graph is **dense in ℝ × (0,∞)**.

- E is never zero (if E(a) = 0 then E ≡ 0), so E(x) = E(x/2)² > 0, and
  the multiplicative equation reduces to the additive one.
- **The dense-graph branch is choice-free** — about a page, no Hamel
  basis, and far more vivid than "discontinuous." *This is the branch to
  state.*
- The regularity side is all-or-nothing and cheap: continuity **at a
  single point**, or monotonicity on **any** interval, or boundedness on
  **any** interval, each forces e^(kx). Continuous ⟹ C^∞ by
  E(x)·∫₀^h E = ∫_x^(x+h) E and FTC, then bootstrap — nothing past the
  integration chapter.
- **Ch 2's classification is the special case the reader already
  proved.** The opening question writes itself: *how little do we
  actually need?*
- Existence of a pathological solution genuinely requires choice — no
  explicit Hamel basis can be written down. ⚠ Do not overstate. Current
  safe form: *one cannot prove in ZF + DC alone that a discontinuous
  solution exists, granting the consistency of an inaccessible cardinal.*
  The inaccessible may be unnecessary (Shelah; ⚠ `V-exp-1`).
- **The history is real** (⚠ `V-exp-2`). Cauchy's *Cours d'analyse* (1821, Ch. V)
  solves exactly these equations under a continuity assumption, treating
  the functional equation as the characterization of the elementary
  functions. Darboux 1875 weakens it to continuity at one point; Hamel
  1905 builds the monster. **Eighty-four years between an assumption made
  and an understanding of what it bought** — a deferred question taken
  seriously, yielding a monster *and* a certification of Cauchy at once.
  Cauchy gets a second act after Ch 3 and Ch 5.

**Trig joins here.** The addition formulas are the same law: exp is a
one-parameter group into (0,∞), (cos, sin) one of rotations, and their
differential equations are what the group law becomes on differentiating
at the identity. Pathological trig solutions are exp's pulled back —
(cos∘A, sin∘A) for A additive. One late story; both threads walk in.

## Part III — pass 3

Eigenfunctions of d/dx; the functional equation as the one-parameter
group / semigroup law; Euler's formula as the two groups being one. Off
the semester path. Sketch only. (Where Euler's formula first appears in
Parts III–IV is unsettled — review P6.)

## The recurring technique — noted, not built

Steve: no new material is wanted for this, just awareness of the theme.
**The sequences and recursions of analysis both certify that something
exists and compute it.** Where this thread instantiates it:

- AO 6770 interpolates a power table — an algorithm with no object.
- Ch 2's sups certify and compute nothing.
- Briggs's square roots and Bernoulli's compounding are algorithms that
  are also existence proofs.
- The e/n trap versus the factorial series: *same number, two processes,
  different rates* — and **rate is a question the language creates.**
- MCT certifies without computing (`../part1/convergence.md`, the paired
  trap).

## Declined

- Stating the algebraic wish (the functional equation) early — the law is
  a theorem in Ch 2; the wish is stated at the Part II reversal.
- Holding e's name for the ceremony — the ceremony is the selection
  (k = 1), not the naming.
- The three candidate spines (A "the longest reach," B "one question
  asked twice," C "the constant first") and the "you cannot have both
  early ownership of e and the ceremony" framing — dissolved by moving
  the ceremony to Part II.
- Newton's series reversion in Ch 6 (see `../part1/arithmetic-of-the-infinite.md`).

## Open

`exp-1` Oresme as one character or two mentions (Ch 1 exponents, Ch 3
harmonic) · `exp-2` where the ceremony sits in Part II relative to the
pass-2 dichotomy · `exp-3` whether the trig series S, C are planted in
Ch 6 (recommendation: no) · `exp-4` the trig side of pass 2 (planning not
started) · Part I items: `comp-1`, `lim-1`, `conv-2`.
