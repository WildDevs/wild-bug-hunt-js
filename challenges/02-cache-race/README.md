# 02: Two requests, one load

## Scenario

`ValueCache` should load a value once and reuse it. Under concurrent requests,
two callers can both miss the cache before either one stores the result. Both
then call the loader and may receive different values.

## Your task

Fix `src/cache.js` so concurrent misses share the same in-flight load.

Do not edit the tests. The cache must still handle different keys independently
and return cached values on later reads.

## Run

```bash
npm run check -- 02-cache-race
```

## Expected behavior

- Two concurrent reads for the same missing key call the loader once.
- Both callers receive the same value.
- A later read for that key does not call the loader again.
- Different keys still load independently.

## Hint

```bash
npm run hint -- 02-cache-race
```
