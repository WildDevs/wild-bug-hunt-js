# 01: The last page is short

## Scenario

A small list endpoint returns items in pages. The tests expect every page to
contain up to two items. Right now the first page already loses its last item,
and the last page loses the final element completely.

## Your task

Fix the pagination in `src/pagination.js`.

Do not edit the tests. Change the smallest amount of production code that
makes the behavior correct.

## Run

```bash
npm run check -- 01-pagination-off-by-one
```

## Expected behavior

- Page 1 of five items with size 2 returns the first two items.
- Page 2 returns the next two items.
- Page 3 returns the final item.
- A page after the end returns an empty array.

## Hint

If you get stuck, reveal one hint at a time:

```bash
npm run hint -- 01-pagination-off-by-one
```
