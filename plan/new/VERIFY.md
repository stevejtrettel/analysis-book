# Verification queue

The single queue of things to check before they are load-bearing or go
to print, for the migrated plan (book level, Parts I–II, the threads). Two kinds:

- **source** — a historical or bibliographic claim to check, ideally at
  the primary source;
- **write-out** — an argument worked out in discussion but not yet
  written in full.

The research files in `sources/` keep their own detailed flags and TRAPS
lists; entries here point to them rather than copying them. Part III–IV
files still carry their own ⚠ queues until migrated.

On wording: in `sources/`, "CONFIRMED" mostly means corroborated by
secondary sources (Wikipedia, MacTutor, Britannica). That is enough for
planning but not for print. Read it as *corroborated*, not *verified at
source* (review M7).

When an item is done: fix the state file, add a line to `LOG.md`, and
delete the item here.

---

## Book level, Part I and the threads

- **V-meas-1** (source) — Viète's product: "first formula in European
  mathematics to represent an infinite process"; nine digits; that his
  method is a variation on Archimedes' polygons; "the beginning of
  analysis" is a historian's judgement — attribute or drop. Never "first
  in history" (Madhava ~1400). `sources/series-products-and-primes.md`.
- **V-meas-2** (source) — The four exponential stations: AO 6770 (the 20%
  doubling problem and the linear interpolation); Stifel 1544; Oresme
  ~1360 (fractional exponents, irrational powers); Napier's kinematic
  definition. `sources/exponential-and-log.md`.
- **V-meas-3** (source) — The ἄλογος / ἄρρητος material and the Euclid
  trap. `sources/unspeakable.md`.
- **V-meas-4** (source) — Theon of Smyrna and the side-and-diagonal
  numbers. `sources/side-diagonal-numbers.md`.
- **V-comp-1** (source) — The promotion-moment history: Eudoxus as
  Dedekind's acknowledged ancestor; Bolzano 1817 (the lub principle in his
  IVT attempt); Dedekind 1858/1872 (driven to cuts by teaching calculus).
- **V-lim-1** (source) — The Ch 3 prelude: Euclid X.1 wording; Bolzano
  1817 / Cauchy 1821 particulars. (Oresme's harmonic series ~1350 is
  already confirmed via Grant.)
- **V-conv-1** (source) — How Viète himself framed his derivation, before
  writing "Viète saw it as Archimedes' method."
  `sources/series-products-and-primes.md` TRAPS.
- **V-conv-2** (source) — Briggs: 1617 (*Logarithmorum chilias prima*) vs
  1624 (*Arithmetica Logarithmica*, where the 54 successive square roots
  of 10 appear). The plan's files disagree; pin which work carries the
  method.
- **V-conv-3** (source) — Euler's *Introductio* §116 (the binomial
  expansion with (j−1)/j = 1) and §122 (the selection of e); Leibniz's
  "b" in 1690. `sources/exponential-and-log.md`.
- **V-conv-4** (write-out) — If Briggs's form is adopted (`conv-2`):
  positivity of L(a) for a > 1, and the normalization bookkeeping relating
  L to logarithms in a given base.
- **V-arith-1** (write-out) — The Ch 6 climax route: E(r) = eʳ on
  rationals via the law of exponents; positivity and monotonicity of the
  series E on all of ℝ (via E(x)E(−x) = 1); eʰ → 1 from Bernoulli;
  squeeze. Worked out in discussion, not read anywhere.
- **V-arith-2** (write-out) — Newton's fractional binomial: the sign
  (f = +√(1+x); the estimate |f(x) − 1| < 1 via Σ_{n≥1}|C(½,n)| = 1) and
  Vandermonde for a non-integer upper index (the two-polynomials-agreeing
  argument). Also: Wallis's *Arithmetica Infinitorum* date (1655 or
  1656).
- **V-arith-3** (write-out) — The iterated finite Cauchy product behind
  Euler's product formula; the whole §4 block rests on it.
- **V-arith-4** (source) — Euler 1737, *Variae observationes circa series
  infinitas*; Euler 1737 on e's continued fraction (*De fractionibus
  continuis*); Fourier's factorial-series proof of e's irrationality.
- **V-arith-5** (source) — Newton's "infinite series are the decimals of
  algebra": find the actual sentence (*De analysi* or the *Method of
  Fluxions*) or drop it. A search on 2026-08-20 found only paraphrase.
- **V-arith-6** (source) — Abel 1826, "Divergent series are the invention
  of the devil…": wording varies by translation.
- **V-arith-7** (write-out) — Euler's transformation: the induction
  (Δ^k a)₀ = (−1)^k/(k+1) for aₙ = 1/(n+1), and the remainder after k
  steps. `sources/series-products-and-primes.md`.
- **V-exp-1** (source) — The Solovay caveat for Cauchy's functional
  equation. The plan's safe form assumes an inaccessible cardinal; it is
  probably unnecessary (Shelah: "every set of reals has the Baire
  property" is consistent relative to ZF + DC alone, and Baire-measurable
  additive functions are linear). Check before stating the stronger form.
- **V-exp-2** (source) — Cauchy 1821 (*Cours d'analyse* Ch. V), Darboux
  1875, Hamel 1905 for the reversal's history.
  `sources/exponential-and-log.md` Arc 4.
- **V-ax-1** (write-out) — The ★ P(θ) construction: the near-the-poles
  modulus estimate (|√a − √b| ≤ √|a−b|).
- **V-ax-2** (source) — Archimedes, *On the Sphere and Cylinder*, the
  postulates behind (L3)/(L4); Euclid's Common Notions for (A1)–(A3).

## Part II

Research briefs are organized by practice, not biography. Nothing from a
chapter's historical spine goes to print until its brief is done.

### Functions

- **V-fun-1** (source) — The research campaign for the chapter, by
  practice:
  1. tables as objects and instruments — Babylonian tables, Greek
     astronomy and Ptolemy, Indian and Islamic trigonometric tables,
     Napier and Briggs;
  2. diagrams of variation — the latitude-of-forms tradition and Oresme;
  3. curves and relationships — conics, Archimedes' spiral, geometric and
     kinematic generation;
  4. algebraic compression — Viète, Descartes, Fermat, and equations vs
     curves;
  5. formula conceptions of function — Leibniz, Bernoulli, Euler;
  6. pressure toward the correspondence definition — the vibrating-string
     dispute, Fourier, Dirichlet;
  7. regularity as explicit structure — Bolzano, Cauchy, Weierstrass,
     Darboux, Thomae, the nowhere-differentiable examples.

  Claims to treat as questions, not inherited facts:
  - the date, wording and priority of the modern function definition
    (including the 1829/1837 Dirichlet ambiguity);
  - what Fourier claimed by "arbitrary" function, and in which setting;
  - whether "graph of a function" is anachronistic for Oresme;
  - the exact mathematical role of Ptolemy's tables;
  - what Archimedes proved about the spiral's tangent;
  - when formulas, curves and correspondences competed or coexisted as
    meanings of function.

### Continuity

- **V-cont-1** (source) — The table-maker's-problem framing of tolerance
  transfer (to how many places must the argument be carried?) — source
  before any historical claim.
- **V-cont-2** (write-out) — aˣ continuous via monotone + dense range, with
  density from a^(1/n) → 1.
- **V-cont-3** (write-out + source) — Takagi: continuity via
  Tannery/dominated convergence; the bare-hands nowhere-differentiability;
  Takagi 1901 and the standard construction details; Weierstrass 1872.
- **V-cont-4** (source) — Hermite's "lamentable plague" line (wording and
  source).
- **V-cont-5** (source) — Heine–Cantor attribution (Heine 1872?) and the
  Weierstrass-school uniformity history. Do NOT overclaim: the famous
  ε-δ-for-uniformity story concerns uniform *convergence*; check before
  tying it to uniform continuity. Bolzano 1817 particulars (partly covered
  by Part I's sources).
- **V-cont-6** (write-out) — The sawtooth substitution pass: a systematic
  sweep of April Ch 6–7 examples and exercises, replacing sin-based ones,
  at section-planning time.

### Differentiation

- **V-diff-1** (write-out) — aˣ differentiable by convexity:
  monotone-quotient bounds; check that no circularity enters.
- **V-diff-2** (write-out) — h ≤ eʰ − 1 ≤ h + e·h² for |h| ≤ 1 and
  L(e) = 1 (shared with Integration §5).
- **V-diff-3** (source) — The research brief:
  1. Apollonius's tangent constructions (*Conics* Bk I — which
     propositions, exact statements);
  2. Archimedes, *On Spirals* — the subtangent result, its proof method,
     the kinematic reading's scholarly status;
  3. Fermat's adequality texts; the E; *adaequalitas* / Diophantus'
     παρισότης via Bachet; the B/2 example's source; the parabola's
     tangent;
  4. Descartes' method of normals in *La Géométrie*; the Fermat–Descartes
     dispute (with care);
  5. Berkeley 1734 — "ghosts of departed quantities," exact wording;
  6. Leibniz's 1675 manuscripts (d(xy) = dx·dy considered and rejected;
     Child's translation) and *Nova Methodus* 1684;
  7. Newton, *Principia* Bk II Lemma II and its standard commentary;
  8. the interpolation tradition — the Kerala sine-table differences (its
     own campaign);
  9. al-Ṭūsī on maxima of cubics — the Rashed reading vs its critics; omit
     or hedge from the sources, not from lore.

### Integration

- **V-int-1** (write-out) — The polygon-level tent lemma and the (L4)
  payment (completing the Dec plan's "step 4 TBD"): the MVT segment
  formula, the chord bound for √(1+t²), the tent-length identity, and the
  two-π squeeze.
- **V-int-2** (write-out) — The identification sup-length(semicircle) =
  ∫₋₁¹ dx/√(1−x²), including the endpoint arcs.
- **V-int-3** (write-out) — Fermat's geometric partitions for ∫x^(−p) on
  [1, A], p > 0, p ≠ 1, and the A → ∞ step; irrational p via
  lim_{r→1}(r^s − 1)/(r − 1) = s (from (aˣ)′ = L(a)aˣ with r = aᵗ).
- **V-int-4** (write-out) — The scaling-partition proof of
  H(xy) = H(x) + H(y).
- **V-int-5** (source) — Saint-Vincent 1647 (hyperbola quadrature, the
  additive property) — currently one unsourced timeline line in
  `sources/exponential-and-log.md`; needs a real source pass.
- **V-int-6** (write-out) — ∫₀¹xⁿ for general n: the Dec plan's
  uniform-partition proof only says "can be verified for small n."
- **V-int-7** (source) — The brief: Cauchy's *Résumé* 1823 (is the
  chapter's integral historically his?); Riemann's 1854 Habilitation (the
  which-functions question; his dense-discontinuities example — Part III
  prelude material); Fermat's quadrature of powers, including negative
  exponents and how he treated p = −1; Cavalieri's indivisibles in their
  original form; Archimedes' postulates (partly covered by `V-ax-2`);
  exhaustion/Eudoxus for the prelude.

### The Calculus

- **V-calc-1** (source) — "The calculus" as the period term for the
  technique-set, before using it in print.
- **V-calc-2** (write-out) — 1 − 1/2 + 1/3 − ⋯ = log 2 via Abel +
  continuity of H; the sophomore's dream (tail bound + reduction formulas);
  γ (monotone and bounded); the rational-functions proof details (T after
  completing the square; the recurrence for repeated quadratic factors).
- **V-calc-3** (source) — The brief: Barrow (the geometric FTC; the
  resignation story); Leibniz, *Nova Methodus* 1684; the priority dispute
  (one line); Abel 1826; Johann Bernoulli 1697 (xˣ); rational integration
  ~1702 (Leibniz / Johann Bernoulli); the FTA citation (Gauss); Leibniz's
  rule under the integral, 1697 (a primary source is needed — the standard
  modern reference cites a forum thread); elliptic integrals (the
  Legendre/Abel/Jacobi framing); γ (Euler 1734; the open irrationality as
  commonly stated); Liouville 1835; Tauber; Tannery's naming.

### Elementary Functions

- **V-ef-1** (write-out) — H(aˣ) = L(a)·x, so H(a) = L(a) and H = (eˣ)⁻¹.
- **V-ef-2** (write-out + source) — sinh/cosh with the hyperbola's area as
  the parameter; their history (Lambert, Riccati).
- **V-ef-3** (source, only if adopted) — Bohr–Mollerup (`ef-1`); Liouville
  1835 (if its remark lands here). The reversal's history is `V-exp-2`.

### Pi

- **V-pi-1** (write-out) — Niven's proof against the exact Part II toolkit.
- **V-pi-2** (write-out) — The exponent-(−½) Vandermonde extension (new
  mathematics, not just sourcing); the Gaussian squeeze's estimates
  (Iₖ asymptotics); the coprime-density route if adopted (`pi-4`).
- **V-pi-3** (source) — Jones 1706 (the symbol π; its relation to Machin's
  100 digits); Machin's formula and the term count for fifteen digits (the
  plan said "nine terms"; a rough count gives about eleven terms of the 1/5
  series); Newton's "ashamed" letter and the exact 1665 route; Madhava's
  arctan(1/√3), the 13 digits, the correction terms (partly in
  `sources/series-products-and-primes.md`); Zu Chongzhi and 355/113
  (~480); Shanks 1873 / Ferguson 1944; Lambert 1761; Niven 1947;
  Ramanujan, Chudnovsky and AGM rate claims; π's continued-fraction
  values; Laplace 1774 and Euler's cosine-power formula (chase Conrad's
  Gaussian survey and its asymptotic-route reference).
