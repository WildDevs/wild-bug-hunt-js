# 09: The forbidden edit still landed

## Scenario

A document service saves the new content and then checks whether the caller is
allowed to edit the document. A forbidden request gets an error, but the change
has already been written. The API reports failure while the data says success.

## Your task

Fix `src/documents.js` so authorization is decided before any mutation.

Do not edit the tests. The owner and an admin must still be able to update the
document.

## Run

```bash
npm run check -- 09-auth-after-write
```

## Expected behavior

- The owner can update the document.
- An admin can update the document.
- A member who does not own the document receives `forbidden`.
- A forbidden update leaves the stored content unchanged.

## Hint

```bash
npm run hint -- 09-auth-after-write
```
