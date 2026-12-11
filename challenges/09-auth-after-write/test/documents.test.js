import test from 'node:test';
import assert from 'node:assert/strict';

import { DocumentStore, updateDocument } from '../src/documents.js';

function store() {
  return new DocumentStore([
    { id: 'doc-1', ownerId: 'alice', content: 'original' },
  ]);
}

test('the owner can update a document', () => {
  const documents = store();

  const updated = updateDocument({
    user: { id: 'alice', role: 'member' },
    documentId: 'doc-1',
    content: 'updated',
    store: documents,
  });

  assert.equal(updated.content, 'updated');
  assert.equal(documents.get('doc-1').content, 'updated');
});

test('an admin can update a document', () => {
  const documents = store();

  updateDocument({
    user: { id: 'root', role: 'admin' },
    documentId: 'doc-1',
    content: 'moderated',
    store: documents,
  });

  assert.equal(documents.get('doc-1').content, 'moderated');
});

test('a forbidden update does not change the document', () => {
  const documents = store();

  assert.throws(
    () =>
      updateDocument({
        user: { id: 'bob', role: 'member' },
        documentId: 'doc-1',
        content: 'stolen',
        store: documents,
      }),
    /forbidden/,
  );

  assert.equal(documents.get('doc-1').content, 'original');
});
