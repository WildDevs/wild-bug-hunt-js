# Hints

## Hint 1

List the order in which the concurrent calls read, add, and write.

## Hint 2

The problem is the gap between `read()` and `write()`. The solution must
serialize that critical section or make the update atomic.

## Hint 3

A promise-based queue per counter keeps the public API async and guarantees
that only one read-modify-write sequence runs at a time. Make sure a rejected
task does not permanently break the queue.
