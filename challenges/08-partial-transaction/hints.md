# Hints

## Hint 1

Write down the account state after each line of a rejected transfer.

## Hint 2

The debit happens before the validation. The credit never happens. The unit of
work is only half applied.

## Hint 3

Take a snapshot of both accounts before the mutation. Restore both in a catch
block, then rethrow the original error. Do not swallow the failure.
