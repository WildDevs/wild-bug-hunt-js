import test from 'node:test';
import assert from 'node:assert/strict';

import { paginate } from '../src/pagination.js';

const items = ['a', 'b', 'c', 'd', 'e'];

test('the first page contains the full page size', () => {
  assert.deepEqual(paginate(items, 1, 2), ['a', 'b']);
});

test('a middle page contains the full page size', () => {
  assert.deepEqual(paginate(items, 2, 2), ['c', 'd']);
});

test('the last page keeps the final item', () => {
  assert.deepEqual(paginate(items, 3, 2), ['e']);
});

test('a page after the end is empty', () => {
  assert.deepEqual(paginate(items, 4, 2), []);
});
