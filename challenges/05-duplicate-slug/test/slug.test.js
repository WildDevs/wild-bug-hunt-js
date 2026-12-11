import test from 'node:test';
import assert from 'node:assert/strict';

import { slugify, uniqueSlug } from '../src/slug.js';

test('slugs are lowercase and use single hyphens', () => {
  assert.equal(slugify('Hello World'), 'hello-world');
  assert.equal(slugify('  Already Slugged  '), 'already-slugged');
});

test('an existing slug gets a numeric suffix', () => {
  assert.equal(uniqueSlug('Hello World', ['hello-world']), 'hello-world-2');
  assert.equal(
    uniqueSlug('Hello World', ['hello-world', 'hello-world-2']),
    'hello-world-3',
  );
});

test('a new slug is not changed', () => {
  assert.equal(uniqueSlug('Hello World', ['something-else']), 'hello-world');
});
