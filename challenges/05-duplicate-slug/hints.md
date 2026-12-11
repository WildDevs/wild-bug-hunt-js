# Hints

## Hint 1

Compare the output of `slugify('Hello World')` with the expected output.

## Hint 2

The allowed-character regex still keeps uppercase letters. The normalized form
must not.

## Hint 3

Normalize the case before the duplicate check. One method call on the trimmed
value is enough; the suffix logic does not need a rewrite.
