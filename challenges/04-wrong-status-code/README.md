# 04: The API blames the server

## Scenario

A tiny user endpoint validates its input. A missing e-mail is a client mistake,
but the current error mapping returns `500 Internal Server Error` for it. That
makes monitoring noisy and hides real server failures.

## Your task

Fix the error mapping in `src/users.js`.

Do not edit the tests. Validation errors must become client errors, while
unexpected errors must stay server errors.

## Run

```bash
npm run check -- 04-wrong-status-code
```

## Expected behavior

- A missing e-mail returns status `400`.
- A valid e-mail returns status `201`.
- An unknown error returns status `500`.

## Hint

```bash
npm run hint -- 04-wrong-status-code
```
