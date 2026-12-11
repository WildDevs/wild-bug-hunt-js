# Authoring a challenge

A challenge is a small, deterministic debugging exercise. It must teach one
idea, not five.

## Required files

```text
challenges/<id>/
  README.md
  README.de.md
  challenge.json
  hints.md
  src/
  test/
```

## Rules

- Exactly one root cause per challenge.
- The tests are correct. The bug lives in `src/`, never in the test.
- Tests must be deterministic: no network, clock, randomness, or external
  service.
- Every challenge starts red and becomes green with the reference solution.
- Do not ship hidden tests in v0.1. The learner sees what is checked.
- Provide exactly three hints. A hint explains a concept or a direction, never
  the final patch.
- Keep the production code under roughly 200 lines.
- Use plain JavaScript and Node.js 24. Do not add runtime dependencies.
- Code, comments, commits and CLI messages are English. Challenge READMEs are
  English with a German translation.
- Reference solutions live on the `solutions` branch, not on `main`.

## challenge.json

```json
{
  "id": "01-pagination-off-by-one",
  "title": "The last page is short",
  "level": "easy",
  "time": "10-20 min",
  "concepts": ["arrays", "boundaries", "tests"],
  "bugClass": "logic"
}
```

`level` is `easy`, `medium` or `hard`. `bugClass` describes the failure family,
for example `logic`, `async`, `concurrency`, `http` or `data`.

## Definition of done

- `npm run validate` passes.
- `npm run check -- <id>` fails on `main`.
- The same command passes on `solutions`.
- The README tells the learner how to start and what behavior is expected.
- The hints are enough to make progress without giving away the fix.
