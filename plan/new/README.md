# The live plan

The current plan for *Reaching for Infinity*. Older planning layers, and
what to trust in them, are mapped in `../MAP.md`. Nothing here is
compiled.

Fall 2026 priority: **Parts I–II**. Parts III–IV are parked; topics that
exist only because Parts III–IV need them are potential cuts, not cuts.

## Rules: state vs log

The plan separates **what is true now** from **how we got here**.

- **State files** say what the book/part/chapter *is*, in the present
  tense. No dates, no strikethrough, no "REVISED," no session notes.
  Everything in a state file is DECIDED unless marked otherwise.
- **`LOG.md`** — the single, append-only decision log, with scope tags
  (`[book]`, `[I]`, `[II]`, `[III/IV]`, `[thread: …]`). Each entry:
  what was decided, what it superseded, why, and where it now lives.
- **`OPEN.md`** — the single registry of open questions, with IDs and
  owners. State files mark the spot with the ID (e.g. "OPEN `comp-1`").
- **`VERIFY.md`** — the single queue of source checks and proof
  write-outs. State files mark the spot with "⚠ `V-…`".
- **Changing a decision**: edit the state file, append one line to
  `LOG.md`, and delete or update the `OPEN.md` item. A decision that is
  only in the log is not a decision.
- **Declined alternatives** stay in the state file as one line each
  ("Declined: X — reason"). They are guardrails against re-proposal, not
  history.
- **Status vocabulary**: DECIDED (the default, unmarked) · LEAN (a working
  preference, not yet ruled) · OPEN (see `OPEN.md`) · DECLINED.
- **Steve's words** stay in state files wherever they define an idea,
  marked (Steve).
- **Names, not numbers.** Chapter files are named by slug, matching the
  folders in `book/`. Inside the plan, prefer slugs or working labels to
  chapter numbers, which change. Citations to the *April* outline use its
  own numbering and say so ("April §1.5").
- **Content rule** (all chapter files): a section, example or exercise
  earns its place only by serving a named goal or the story, or by being a
  named debt.
- **Labels are not titles.** Every chapter and part name in the plan is a
  content shorthand. Titles are Steve's, in his voice, at drafting time.

## Layout

| Path | Kind | What |
|---|---|---|
| `thesis.md` | state | The founding document. Needs a pass for the four-part book (`book-1`, `book-2`). |
| `part1/overview.md` | state | Part I shape: identity, border with Part II, exit contract, design rules, strands. |
| `part1/notation.md` … `part1/arithmetic-of-the-infinite.md` | state | One file per Part I chapter (slugs below). |
| `part2/overview.md` | state | Part II shape: the seven chapters, the five acts, the border with Part III, part-wide policies, threads. |
| `part2/functions.md` … `part2/pi.md` | state | One file per Part II chapter (slugs below). |
| `threads/exponential.md` | state | The exponential thread: through-line, construct-then-reverse, the Part II reversal. |
| `threads/measurement-axioms.md` | state | Axiomatic length and area: axioms, spine, named debts, Ch 2's trig track. |
| `LOG.md`, `OPEN.md`, `VERIFY.md` | log / queues | As above. |
| `sources/` | reference | Research verification for historical claims, with ⚠ flags and TRAPS lists. |
| `../review-2026-10.md` | reference | The October 2026 plan review (a snapshot; item IDs cited across these files). |
| `../archive/` | history | Superseded files, kept for their reasoning. |

Part I chapter slugs (= `book/part1/<slug>/`): `notation` (unnumbered
opener, in `book/frontmatter/`), `measurement` (Ch 1), `completeness`
(Ch 2), `limits` (Ch 3), `convergence` (Ch 4), `general-sequences` (Ch 5),
`arithmetic-of-the-infinite` (Ch 6).

Part II chapter slugs (= `book/part2/<slug>/`): `functions` (Ch 7),
`continuity` (Ch 8), `differentiation` (Ch 9), `integration` (Ch 10),
`the-calculus` (Ch 11), `elementary-functions` (Ch 12), `pi` (Ch 13).

## Migration status

- **Migrated (2026-10-10)**: book level, Parts I and II, both threads.
- **Not yet migrated — older format** (decisions, dated notes and open
  lists mixed in each file): `part3-spaces.md`, `part4-solutions.md`,
  `scope-parts3-4.md`, `decision-lean-second-half.md` — Parts III–IV,
  parked for fall.

### Old filenames → new homes

Older files and the archive still cite the old names.

| Old file | Now |
|---|---|
| `part1-philosophy.md`, `part1-chapters.md` | `part1/overview.md` (+ chapter files) |
| `purpose-ch0.md` | `part1/notation.md` |
| `purpose-ch1.md` | `part1/measurement.md` |
| `purpose-ch2.md` | `part1/completeness.md` |
| `purpose-ch3.md` | `part1/limits.md` |
| `purpose-ch4.md` | `part1/convergence.md` |
| `purpose-ch5.md` | `part1/general-sequences.md` |
| `purpose-ch6.md` | `part1/arithmetic-of-the-infinite.md` |
| `exponential-thread.md` | `threads/exponential.md` |
| `axiomatic-measurement.md` | `threads/measurement-axioms.md` |
| `axiomatic-functions.md` | archived; live items → `OPEN.md` (`book-5`, `exp-*`) |
| `coverage-april-to-new.md` | archived (a finished migration ledger) |
| `part2-chapters.md` | `part2/overview.md` (+ chapter files) |
| `purpose-ch7.md` | `part2/functions.md` |
| `purpose-ch8.md` | `part2/continuity.md` |
| `purpose-ch9.md` | `part2/differentiation.md` |
| `purpose-ch10.md` | `part2/integration.md` |
| `purpose-ch11.md` | `part2/the-calculus.md` |
| `purpose-ch12.md` | `part2/elementary-functions.md` |
| `purpose-ch13.md` | `part2/pi.md` |
| `part2-scope-and-daniell.md` | archived (pre-decision ledger; its theory and example tables remain useful reference) |

Originals: `../archive/new-2026-08/` (Part I, threads) and
`../archive/new-2026-08-part2/` (Part II).

## Where to start

1. `thesis.md` — what the book is for.
2. `part1/overview.md` / `part2/overview.md` — the shape of each part.
3. The chapter file you are working on, then `OPEN.md` for its open
   items.
4. `LOG.md` only when you need to know why something is the way it is.
