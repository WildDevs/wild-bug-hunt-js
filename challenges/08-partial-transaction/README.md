# 08: The failed transfer kept the debit

## Scenario

A transfer service debits the source account, waits for a downstream check, and
then credits the target account. When the check rejects the transfer, the debit
stays in place. The customer loses money on a failed operation.

## Your task

Fix `src/transfers.js` so a rejected transfer leaves both accounts in their
original state.

Do not edit the tests. The successful path must keep working.

## Run

```bash
npm run check -- 08-partial-transaction
```

## Expected behavior

- A valid transfer updates the source and target exactly once.
- A transfer above the limit is rejected.
- After a rejection, the source balance is unchanged.
- The target and unrelated accounts are unchanged.

## Hint

```bash
npm run hint -- 08-partial-transaction
```
