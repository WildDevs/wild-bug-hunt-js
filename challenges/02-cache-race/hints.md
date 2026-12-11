# Hints

## Hint 1

Look at what is stored in the cache while the loader is still running.

## Hint 2

A `Promise` can be stored before it resolves. Both callers can await the same
promise.

## Hint 3

Store the in-flight promise per key, then replace it with the resolved value or
remove it when the load fails.
