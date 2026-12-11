# 05: Two titles, one URL

## Scenario

A small publishing tool turns titles into URL slugs. It already replaces spaces
with hyphens, but it preserves the original letter case. `Hello World` and
`hello world` can therefore produce different strings for the same page, and
the duplicate check misses existing routes.

## Your task

Fix `src/slug.js` so slugs are normalized before they are compared.

Do not edit the tests. The suffix logic itself is fine once the base slug is
correct.

## Run

```bash
npm run check -- 05-duplicate-slug
```

## Expected behavior

- `Hello World` becomes `hello-world`.
- Surrounding whitespace is removed.
- An existing slug gets `-2`, then `-3` for the next duplicate.
- A new slug is returned unchanged.

## Hint

```bash
npm run hint -- 05-duplicate-slug
```
