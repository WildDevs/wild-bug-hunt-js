# Sharing a result

Sharing is local and voluntary. There is no account, no upload, no telemetry and
no leaderboard.

## Generate a local result

```bash
npm run result
```

This writes:

```text
.bug-hunt/result.json
.bug-hunt/result.md
.bug-hunt/result.svg
```

The files contain challenge names, levels, status, hints used and elapsed time.
They contain no personal data.

## Copy a short result

```bash
npm run share
```

The command prints a text block for Discord, a README or a portfolio. It does
not post anything.

## Write the solution up

```bash
npm run solution -- <slug>
```

This creates `challenges/<slug>/SOLUTION.md` from
[the template](solution-template.md). Fill in the symptom, root cause, fix,
test and lesson. Commit it to your own fork if you want portfolio evidence.

## Discord format

Post in `#bug-hunt`:

```text
Wild Bug Hunt
6/9 fixed
Easy 3/3 · Medium 2/3 · Hard 1/3
Hints used: 4

Writeup: challenges/06-retry-duplicate/SOLUTION.md
```

Put a full solution behind a spoiler:

```text
||Root cause: the retry dropped the idempotency key.||
```

## Weekly rhythm

- Monday: one challenge is highlighted.
- During the week: share progress without spoilers.
- After seven days: a full solution writeup may be posted openly.
- One result format, no ranking. The goal is a better explanation, not a higher
  score.

Do not post another person's solution as your own. Do not include secrets,
private data or copied internal code.
