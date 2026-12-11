# 06: The retry charged twice

## Scenario

An order service retries a payment when the gateway times out. The first request
actually reached the gateway, but the response was lost. The retry creates a
second charge because the order idempotency key never reaches the gateway.

## Your task

Fix `src/orders.js` so a timeout retry reuses the same idempotency key.

Do not edit the tests. The retry itself is fine. A declined payment must not be
retried, and the order store must contain exactly one order after a recovered
timeout.

## Run

```bash
npm run check -- 06-retry-duplicate
```

## Expected behavior

- The first call times out after the gateway has seen the charge.
- The retry reuses the idempotency key and gets the original receipt.
- Only one charge and one order exist.
- A non-timeout error is not retried.

## Hint

```bash
npm run hint -- 06-retry-duplicate
```
