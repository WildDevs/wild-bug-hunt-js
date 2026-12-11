# Wild Bug Hunt: JavaScript

A local debugging playground for developers. Each challenge is a small,
deliberately broken project with one bug and a failing test. Fix the code until
the tests pass.

No account, no cloud, no Docker. Node.js 24 and a terminal are enough.

## Quick start

```bash
git clone <repo>
cd wild-bug-hunt-js
npm run list
npm run check -- 01-pagination-off-by-one
```

There is no install step. The project has no runtime dependencies.

## Commands

```bash
npm run list                 # show challenges and your local status
npm run check -- <slug>      # run the tests for one challenge
npm run hint -- <slug>       # reveal the next hint
npm run result               # write JSON, Markdown and SVG results
npm run share                # print a copyable result block
npm run solution -- <slug>   # create a SOLUTION.md writeup
npm test                     # run every challenge
npm run validate             # check the challenge structure
```

`npm test` is expected to fail on a fresh checkout. Every challenge starts with
at least one red test. That is the exercise.

## Share your progress

`npm run result` writes:

```text
.bug-hunt/result.json
.bug-hunt/result.md
.bug-hunt/result.svg
```

The files contain challenge status, level, hints used and elapsed time. They
contain no personal data. The SVG works as a small portfolio or README badge.

`npm run share` prints a short text block for Discord or a portfolio. It does
not upload anything. `npm run solution -- <slug>` creates a `SOLUTION.md` in the
challenge folder so the learner can explain the root cause, the fix and the
lesson. See [docs/sharing.md](docs/sharing.md) for the Discord format.

## Challenges

| Level | Challenge | Focus |
| --- | --- | --- |
| Easy | `01-pagination-off-by-one` | boundaries, arrays, tests |
| Easy | `04-wrong-status-code` | HTTP, errors, status codes |
| Easy | `05-duplicate-slug` | strings, normalization, validation |
| Medium | `02-cache-race` | promises, async, cache |
| Medium | `06-retry-duplicate` | retries, idempotency, state |
| Medium | `07-timezone-boundary` | dates, time zones, reporting |
| Hard | `03-lost-update` | concurrency, state, atomicity |
| Hard | `08-partial-transaction` | transactions, rollback, error paths |
| Hard | `09-auth-after-write` | authorization, side effects, ordering |

Each challenge contains:

- a short scenario
- a failing test suite
- three hints
- a `challenge.json` with level and concepts
- a reference solution on the `solutions` branch

## How it works

Work inside one challenge at a time. Read the scenario, run the tests, form a
hypothesis, and change the smallest amount of code that proves it. Do not edit
the tests. The point is to understand the root cause, not to make the output
look green.

The tests are deterministic. They do not use the network, the clock, or random
values. If a test fails, the failure is in the project.

## German

Die deutsche Einstiegsseite liegt in [README.de.md](README.de.md).

## License

MIT. See [LICENSE](LICENSE).
