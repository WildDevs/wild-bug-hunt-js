# Hints

## Hint 1

The endpoint already knows which error means bad input. Follow that error type
into `statusForError`.

## Hint 2

`ValidationError` is a client error. The fallback for every other error should
stay `500`.

## Hint 3

Change the status for the `ValidationError` branch. Do not change the tests and
do not turn every failure into a `400`.
