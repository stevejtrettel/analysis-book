# Ch 9 — Differentiation (local law, global authority)

Book file: `book/part2/differentiation/index.md`. Shape: `overview.md`.
The label is a content shorthand, not a title.

**Status.** Decided: the five-section shape; §1 opens historically and
fuses with the prelude; the product rule's history told at the theorem;
the full aˣ treatment in main text (both cases); convexity promoted;
Newton's method as the main-text terminal finale.

## The sentence (draft shorthand; wording is Steve's)

> **The derivative is local, but its authority is global — and the Mean
> Value Theorem is the instrument of that authority.**

Everything after the MVT is the authority exercised: sign controls shape,
bound controls tolerance, n derivatives control the function to order n,
and control means computation.

## Goals

### The part-level job

- Receive Continuity's cliffhanger (coherence does not contain the
  tangent) and characterize the tangent anyway — paying the Functions
  chapter's second debt.
- Cash Continuity §2's exchange-rate question: the derivative *computes*
  tolerance transfer (MVT ⟹ Lipschitz, δ = ε/K) — the quantitative
  thread's middle act, stated as such.
- The touchstone tour's second station: aˣ differentiable (Continuity
  proved it continuous; Integration will integrate it).
- Close the book's oldest computational thread: the Babylonian iteration
  explained (fifth visit).

### Exports (with clients)

- The derivative (sequential, via Continuity's function limits) and the
  toolkit: linearity, product, quotient, power, chain, inverse derivative
  → The Calculus reverses exactly these (substitution = chain, parts =
  product); the inverse derivative (log′, arcsin′) is load-bearing for
  Elementary Functions.
- Fermat → Rolle → MVT → everything below.
- **The constancy corollary, named as the workhorse on the page**
  (f′ = 0 ⟹ constant): FTC II's uniqueness, every Elementary Functions
  uniqueness argument, the law of logs.
- Monotonicity from the sign of f′ → Elementary Functions (exp
  increasing), convexity.
- Lipschitz from bounded f′ → Continuity's exchange rate cashed; Newton.
- **Convexity, main text**: definition by chords; midpoint + continuity ⟹
  convex (the dyadic lemma); three slopes; tangents below, chords above;
  f′ increasing ⟺ convex; the f″ test. Its clients: aˣ (immediately, in
  chapter), the tent lemma (Integration), sin x ≥ 2x/π (Pi), Stirling
  (Pi ★), Bohr–Mollerup (Elementary Functions ★, if adopted). Jensen →
  exercise.
- **(aˣ)′ = L(a)·aˣ and (eˣ)′ = eˣ** → Integration (∫aˣ meets the same
  constant), Elementary Functions (the reckoning cites this chapter),
  Napier's first installment.
- Finite Taylor with the Lagrange remainder (generalized-Rolle route — no
  Cauchy MVT) → Elementary Functions' sin/cos series on arrival; Newton's
  quadratic convergence; Pi's Taylor-polynomial evaluations.
- Newton's method → the computational strand's Part II peak; Pi's opening
  foil calls it.

### Skills

Computing derivatives from the definition and by rules; MVT deployment
(uniqueness, monotonicity, rate bounds); convexity arguments;
error-certified polynomial approximation; iteration analysis (linear vs
quadratic rates).

### Exit state

The reader can differentiate everything built from the toolkit plus aˣ;
knows the derivative's three faces and that a bound on f′ is a tolerance
exchange rate; owns convexity as a tool; can approximate with certified
error; knows the reconstruction question is open; and has watched the
book's first algorithm be explained, not merely certified.

## Borders

- No power series as functions, no term-by-term (→ The Calculus).
- **No staged laws**: the equations f′ = f and y″ = −y are not posed as
  wishes here (produced-by-story test: a law alone gives a candidate
  series and no function; that distinction is Elementary Functions'
  subject). The converse question for the chapter's own theorem is separate
  (`diff-1`).
- No exp/log/trig beyond the touchstone: log does not exist here — its
  absence is deliberate, so that the L(a) mystery survives.
- Smooth-oscillator specimens (x²sin(1/x)-type) genuinely need sin: the
  theory stays, and the specimens form the deferred packet "returns when
  sin exists" (Elementary Functions' exercises inherit it).

## Story — five sections

Arc: four ancient tangents become one formula → the formula's global
authority (MVT) → the authority's machinery (convexity) and its first
conquest (aˣ) → reconstruction to order n (Taylor) → computation (Newton,
the Babylonian explained).

### §1 — From four tangents to one formula (⚠ `V-diff-3`)

The prelude and §1 fuse here — a deliberate variation on the template.
Before calculus, "tangent" had **four working conceptions, none general**
(the Functions chapter's move replayed: many presentations, no
definition):

1. **Apollonius — position.** Touching without cutting; synthetic
   constructions, conic by conic; the parabola subtangent result
   displayed.
2. **Archimedes — motion, once.** The spiral, defined kinematically, the
   lone ancient tangent beyond the conics; his subtangent = circumference
   of the first circle — a tangent statement whose answer is an arc
   length. What he proved and how is a standing research question; claim
   nothing beyond sources. **The certification is a named IOU**:
   parametric differentiation after Elementary Functions derives his
   result (★ in Elementary Functions or Pi — `ef-5`).
3. **Fermat — optimization.** Adequality run on the page: maximize
   A(B−A); adequate with (A+E)(B−A−E); cancel, divide by E, discard E;
   A = B/2. It works by discarding the thing nobody can define — the era's
   purest deferral. Berkeley 1734 names the scandal ("ghosts of departed
   quantities").
4. **Descartes — algebra.** Tangency as double contact (the method of
   normals); no limits anywhere; scope-limited to algebraic curves — which
   is exactly why the limit definition wins.

Then the formula: the difference quotient and its three faces (tangent /
rate / linear approximation — weighting in Steve's voice), with the **AO
6770 callback** on the linear-approximation face: the book's first
historical station was a linear approximation — the scribe interpolating
his power table used the derivative's job description three millennia
early. (The Kerala sine-difference tradition is a candidate remark — its
own sourcing needed.)

Then the local rules, derived. **The product rule gets its history told at
the theorem**:

- Leibniz's false start — d(xy) = dx·dy — recognized and corrected in the
  1675 manuscripts; the published rule (1684) stated without proof.
- His correction discards dx·dy as "incomparably small" — the exact move
  Berkeley mocked.
- Newton's *Principia* Lemma II: the centered trick — the moment of AB
  from (A + a/2)(B + b/2) − (A − a/2)(B − b/2) = aB + bA *exactly* — no
  discard, arguably an evasion.
- **The certification, on the page**: expand the difference quotient and
  display the cross term [f(a+h) − f(a)][g(a+h) − g(a)]/h — Leibniz's
  dx·dy — and kill it legally: both factors are O(h), the quotient → 0.
  "Incomparably small" becomes a theorem. The rules section performs
  practice → language → certification on its own most famous rule.

Also here: differentiable ⟹ continuous; |x|; the gap already vast
(Takagi in hand). Chain rule; the inverse-function derivative (Elementary
Functions' workhorse, named). GE: Carathéodory's factorization (reproves
chain and product cleanly).

### §2 — The Mean Value Theorem

Fermat's theorem — **the prelude loop closes: his method becomes a
theorem with his name on it**, and his B/2 example is redone in one line.
Rolle; MVT. Consequences: the workhorse (constancy), named; monotonicity;
**Lipschitz = the exchange rate cashed** (δ = ε/K; the derivative is the
book's rate-computer). GE: Darboux's theorem (derivatives satisfy the IVT;
no jump discontinuities — theory intact, its discontinuous-derivative
specimen joins the deferred packet). Exercises: Cauchy MVT with
L'Hôpital (its only client), derivative tests, the general Leibniz rule.

### §3 — Convexity, and the touchstone

Packaging (one dense section or two): `diff-2`. The convexity machinery
(Exports), clients named as they are proved. Then its first client — the
section climax, mirroring Continuity §4:

- **aˣ is differentiable everywhere; (aˣ)′ = L(a)·aˣ.** Chain:
  midpoint-convex by AM-GM (Ch 1) + continuous (Continuity) ⟹ convex ⟹
  monotone difference quotients at 0 ⟹ one-sided slope; the functional
  equation kills the corner ((a⁻ʰ−1)/(−h) = a⁻ʰ·(aʰ−1)/h, a⁻ʰ → 1); the
  law propagates one slope everywhere. One number plus the algebraic law
  determines the entire derivative — the chapter's thesis in its purest
  instance. No circularity: continuity came from monotone + dense range,
  nothing differential. This replaces April's hard lemma (differentiability
  of sup-powers at 0). ⚠ `V-diff-1`.
- **The contrast is the story** (both cases in main text): for e, Part I
  Ch 6's series gives h ≤ eʰ − 1 ≤ h + e·h² (for |h| ≤ 1), so the slope's
  VALUE is known — **(eˣ)′ = eˣ, exactly**. For general a: L(a) exists and
  has no name. Value vs existence — Ch 2's sting one level up; and L(a) is
  nameless yet computable by algorithm (Briggs, if `conv-2` lands).
  ⚠ `V-diff-2`.
- **Napier's first installment** (proposed — `diff-3`): "speed
  proportional to distance remaining" is now a well-formed, satisfiable
  property; the identification of his logarithm stays Elementary
  Functions'.
- Forward pointer: L(a)'s tour continues — Integration's Riemann sums meet
  the same constant; the unmasking comes later.

### §4 — Taylor

Taylor polynomials; generalized Rolle; the Lagrange remainder. The
principle, with honest scope: **Taylor converts differential information
into series — for functions you have.**

- Certified approximation first (√1.1 to guaranteed accuracy).
- The geometric agreement: the output is Part I's series, with an honest
  wrinkle — for 1/(1−x) the Lagrange remainder closes only on (−1, ½),
  though Part I proved more. A named mini-debt the integral remainder pays
  in The Calculus.
- **The centerpiece, legal because §3 earned it**: all derivatives of eˣ
  are eˣ; the remainder dies by factorials; the machine outputs Σxᵏ/k! —
  the reader's series from a third direction (compounding, binomial, now
  derivative data). The representation-agreement pattern.
- ★ The binomial agreement: Newton's interpolated coefficients from Part I
  Ch 6 are derivatives.
- Forward promise, not performance: sin, cos and log get their series from
  this machine on arrival. Laws without functions stay out.
- Exit question posed and deferred: do the derivatives reconstruct the
  function? (The Calculus: yes for the licensed class — and the refusal,
  e^(−1/x²).)

### §5 — Newton's method (main text, terminal)

The algorithm; convergence by Part I Ch 4's contraction theorem (the MVT
supplies |g′| < 1 near a simple root — the verified client chain);
quadratic convergence via §4. Failure modes. GE: division by
multiplication (how computers divide). Finale: **the Babylonian reveal** —
the book's opening iteration is Newton's method on x² − 2 (fifth visit),
and quadratic convergence explains what the reader saw in Ch 1 (1, 3/2,
17/12, 577/408 — digits doubling). Part I certified the ancient algorithm;
this chapter explains it.

## Ledger

- **Imports**: Continuity (function limits, continuity of aˣ, monotone
  inverses, EVT, Takagi); Part I (AM-GM, the law of exponents as theorem,
  e's series at all real x, the contraction theorem, factorials beat
  powers, the Babylonian thread, the fractional binomial).
- **Debts cashed**: the tangent (Functions debt 2; Continuity's
  cliffhanger); the exchange rate (Continuity §2); the Babylonian "why so
  fast" (contraction gave only a geometric rate); Napier's first
  installment (if adopted).
- **Debts opened** (→ paid):
  - reconstruction (does Pₙ → f?) → The Calculus;
  - the Lagrange remainder's inadequacy → the integral remainder, The
    Calculus;
  - the value of L(a) → Integration (second sighting), then unmasked;
  - the spiral certification → Elementary Functions or Pi ★;
  - the deferred smooth-oscillator packet → Elementary Functions'
    exercises.
- **Deliberate revisits**: the Babylonian iteration (fifth visit); Part I
  Ch 6's binomial (★ agreement); AM-GM (Ch 1 → convexity); contraction
  (Ch 4 → Newton); AO 6770 (as the first linear approximation).
- **Research brief**: `../VERIFY.md` §Differentiation.

## Dispositions

- **GEs**: Carathéodory; Darboux (theory parts); "the parabola's tangent,
  three ways" (Apollonius stated, Fermat run, the derivative certifying
  both); Descartes' double-root criterion (tangency ⟺ (x−a)² divides, by
  the product rule; scope limit noted); division by multiplication.
- **Exercises**: Cauchy MVT + L'Hôpital; derivative tests; Jensen; the
  general Leibniz rule; modified Newton for multiple roots.
- **Deferred packet** ("returns when sin exists"): x²sin(1/x) as
  differentiable with a discontinuous derivative; the
  f′(0) > 0-but-not-increasing ★.

## Declined

- Posing f′ = f or y″ = −y as wishes here (above).
- al-Ṭūsī's alleged derivative — contested scholarship: omit or heavily
  hedge; the sources pass decides.
- Roberval beyond a sentence; Barrow (belongs to The Calculus's prelude).
- L'Hôpital beyond an exercise.

## Open

`diff-1` the converse "f′ = cf ⟹ f = f(0)e^(cx)": prove here (one line of
the workhorse) or pose and defer to Elementary Functions (recommendation
on record: prove it in Elementary Functions) · `diff-2` §3 packaging ·
`diff-3` Napier's first installment: adopt? · `diff-4` the remembered
example (the Babylonian reveal; (eˣ)′ = eˣ; the value/existence
contrast); title; the three-faces weighting in §1.
