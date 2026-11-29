# Ch 12 — Elementary Functions (the stories collected)

Book file: `book/part2/elementary-functions/index.md`. Shape:
`overview.md`. The label is a content shorthand, not a title ("Elementary
Functions" is a candidate, possibly too narrow — Steve's call).

**Status — a provisional draft** awaiting Steve's revision pass (Steve:
"we can write them FOR NOW, and come back to revise"). DECIDED:

- the chapter is preserved (retirement was considered and declined: the
  reversal needs this home, The Calculus's identity needs protecting, the
  course needs the rhythm);
- the framing, in Steve's own words (below);
- the arc functions are constructed upstream, in The Calculus;
- sinh/cosh are in;
- the plain-language rule.

Everything else here is LEAN. Whether the chapter earns its place is also
a part-level question (`part2-3`).

## The framing (Steve's, in his terms)

> Collect the bits and pieces of the stories of the functions we have
> built across the book, and assemble a clean collection. The
> functional-equation and simple-differential-law characterizations become
> **new possible definitions — more abstract, but equivalent to the
> original concrete goals.** The abstract definitions are the means to
> transport these ideas to bigger worlds. And the equivalence is not free:
> **continuity is essential to some of it.**

So each section collects one function's whole story — everything the
history built, the simple law it obeys, and the theorems saying the law
could have been the definition. The equivalence theorems are short *now*
because earlier chapters did the work: this chapter proves one-line
theorems joining things already built.

## Goals

### The part-level job

- Give the functions their names: H, A, T, L, E were built and used
  namelessly; here they become log, arcsin, arctan and the exponential
  family, with every earlier sighting identified as one object. (log
  itself may already be named in The Calculus — `calc-1`; then this
  chapter collects rather than names it.)
- Complete trigonometry: invert The Calculus's arc function and let
  uniqueness deliver every law at once — the moment trig's tour has been
  waiting for since Ch 2.
- State the abstract definitions and prove them equivalent to the concrete
  constructions — and show, via the reversal, that the equivalence hangs
  on continuity.
- End Part II's theory: after this chapter only the celebration (Pi)
  remains.

### Exports (with clients)

- log (= H = exp⁻¹, with L(a) = log a) → Pi (Stirling ★), everything
  after.
- sin, cos, tan, arcsin, arctan with all their laws, values, periodicity
  and series → Pi (everything); the returned exercise packet. Two laws
  Pi specifically needs: the **tan/arctan addition formula** (Machin) and
  **sin > 0 on (0, π)**, with π the first positive zero (Niven).
- log 2 named: the rearrangement scandal's value, finally speakable.
- sinh, cosh: the other differential law y″ = +y; the hyperbola's pair.
- The classification of E(x+y) = E(x)E(y) with regularity, and its failure
  without → Part III revisits (the thread's pass 3).
- The equivalence pattern itself → Part III, where the abstract
  definitions are the ones that travel.

### Exit state

The reader owns every elementary function several ways at once — by
construction, by law, by series — knows the ways agree and why, knows the
agreement needs continuity, and has met the functions that obey the law
*without* continuity: monsters no one can exhibit.

## Borders

- No new machinery: every proof runs on Continuity through The Calculus
  plus Part I.
- No π computations (Pi's).
- No general theory of function spaces: the transport of the abstract
  definitions is a closing remark with Part III's address on it, not a
  section.
- **Plain-language rule** (Steve): the chapter's concepts are stated
  concretely — "the law could serve as the definition," "the stories
  collected" — no invented terminology.

## Story — sections

1. **The exponential and the logarithm, collected.** The one-line
   theorems: H is increasing (H′ = 1/x); H(aˣ) = L(a)·x, so H(a) = L(a)
   and H = (eˣ)⁻¹ (⚠ `V-ef-1`). Every sighting unified on one page —
   Briggs's algorithm (Part I), the slope at zero (Differentiation), the
   divisor in the Riemann sums (Integration), the hyperbola's area with its
   twice-proved law (Integration, The Calculus), the alternating harmonic
   sum = log 2 (The Calculus) — one function, met six ways across five
   chapters. The debts paid by name: Napier (his kinematic point, finally
   identified as dy/dt = −ky), Briggs, Saint-Vincent. Euler's §122 as
   history: the ceremony was the selection k = 1, and the reader watched
   both sides of it (Differentiation's slope, Integration's integral).
   aˣ = exp(x log a). The law-definitions stated with their equivalences:
   f′ = cf classifies (posed in Differentiation — `diff-1`; recommendation:
   proved here); the functional equation with monotonicity recalls Ch 2's
   classification. (`../threads/exponential.md`.)
2. **Sine and cosine, completed.** Invert The Calculus's A: sine is the
   height at a given arc (the monotone inverse theorem); cos; the ODE by
   the inverse rule; **uniqueness delivers every law at once** — addition
   formulas (including tan's, and so arctan's), periodicity, special
   values, sin > 0 on (0, π). The uniqueness route — the energy argument or
   Differentiation's Taylor machine (which also hands over the series) —
   is `ef-2`. The geometric agreement: the analytic sine is the circle's
   own sine — the Ch 2 ★'s P(θ), certified. T inverted and named: arctan.
   The "returns when sin exists" exercise packet from Differentiation lands
   here. The Archimedes-spiral ★ (subtangent = circumference, by parametric
   differentiation) is available here or in Pi (`ef-5`).
3. **The hyperbola's pair.** sinh and cosh: the other simple differential
   law (y″ = +y); definitions from exp, identities in parallel with §2; the
   parameter is the hyperbola's *area* — which is H's geometry, tying the
   chapter's two conics together (the circle measured by arc, the
   hyperbola by area). ⚠ `V-ef-2`.
4. **The reversal: the equivalence is not free.** Keep the law, drop
   continuity, and the abstract definitions stop agreeing with the
   concrete ones. The classification: every solution of
   E(x+y) = E(x)E(y) is e^(kx) **or its graph is dense in the plane** (the
   choice-free branch — state this one); continuity at a single point, or
   monotonicity or boundedness on any interval, restores everything;
   continuous ⟹ C^∞ by the FTC bootstrap. The history is real: Cauchy
   1821, Darboux 1875, Hamel 1905 — eighty-four years to learn what one
   word was buying. The trig monsters are the exponential's, pulled back —
   the two threads share their pathology. No explicit monster can be
   written down (the Solovay caveat, phrased per the thread — do not
   overstate). Echo of Ch 2's twist: name everything, then meet what
   cannot be named. Details: `../threads/exponential.md`.
5. **★ Gamma** (pending audit — `ef-1`; ⚠ `V-ef-3`). The factorial table does not
   determine a function; the recurrence still doesn't; log-convexity does
   (Bohr–Mollerup). Euler's integral as the witness — improper integrals,
   convexity and log all in hand. It bookends the Functions chapter's
   interpolation set-piece. Leave-out-able. Γ(1/2) = √π is NOT proved here:
   it follows by substitution from the Gaussian integral, which Pi proves,
   so if Gamma lives its √π moment lands in Pi.
6. **Closing remarks.** The transport: the concrete definitions cannot
   leave the real line — compound interest and circles don't generalize —
   but E′ = E, the series and the laws go anywhere; that is what the
   abstraction buys, and Part III spends it (the thread's pass 3). Possibly
   the Liouville remark (if not placed in The Calculus — `calc-5`): some
   integrals provably cannot be written in elementary terms — the honest
   reason the book had to keep inventing names.

### Prelude brief

The chapter nearly narrates itself: practice = the whole book so far
(each function's construction story IS the practice); deferred question =
what are these things, really? (asked implicitly every time a nameless
object appeared); reckoning = the laws as definitions, the equivalences;
door = transport, and the monsters. Keep it short — the material is the
reader's own memory.

## Ledger

- **Imports**: Continuity through The Calculus entire; Part I's
  classifications (Ch 2), series, and the ★ material (Briggs, P(θ),
  Lipschitz).
- **Cashes**: every outstanding name; Napier (final); the exponential
  thread's second pass (the reversal — its designed terminus); trig's law
  arrival; the f′ = cf question (if the recommendation stands); the
  deferred exercise packet; the spiral ★ (or → Pi).
- **Opens**: none that Part II must pay. Doors with addresses: transport
  (Part III, pass 3); Liouville (cited only).
- **Deliberate revisits**: Ch 2's twist echoed (§4); the two conics joined
  (§3); the Functions chapter's interpolation set-piece bookended (★
  Gamma, if in).
- **Research brief**: `../VERIFY.md` §Elementary Functions.

## Declined

- Retiring the chapter (above).
- Constructing the arc functions here (they are The Calculus's).
- Wish-first vs build-first for trig — dissolved by architecture: the
  construction lives in The Calculus, so this chapter states the law and
  inverts the witness.

## Open

`ef-1` ★ Gamma in or out (audit first: length and prerequisites) · `ef-2`
the trig uniqueness route (energy vs Taylor) · `ef-3` the remembered
example; title · `ef-4` Steve's revision pass of the whole chapter ·
`ef-5` the spiral ★: here or in Pi · see also `calc-1`, `calc-5`,
`diff-1`, `exp-2`, `part2-3`.
