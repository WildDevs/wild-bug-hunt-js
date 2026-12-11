# Hints

## Hint 1

List every field in the object that `submitOrder` sends to `gateway.charge`.

## Hint 2

The idempotency key is part of the order input and part of the stored order,
but it is missing from the gateway call.

## Hint 3

Forward `input.idempotencyKey` in the charge payload. The gateway already knows
how to return the original receipt for a repeated key.
