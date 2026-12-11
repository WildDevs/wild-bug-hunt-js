# Hints

## Hint 1

`toISOString()` always reports UTC. The function receives a `timeZone`
argument for a reason.

## Hint 2

Use `Intl.DateTimeFormat` with `timeZone` and extract the year, month, and day
parts. Do not parse a localized display string.

## Hint 3

`formatToParts` avoids locale-specific separators. Build the `YYYY-MM-DD` key
from the `year`, `month`, and `day` parts.
