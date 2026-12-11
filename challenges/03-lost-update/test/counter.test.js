import test from 'node:test';
import assert from 'node:assert/strict';

import { Counter } from '../src/counter.js';

test('two concurrent increments are both counted', async () => {
  const counter = new Counter();

  await Promise.all([counter.increment(), counter.increment()]);

  assert.equal(await counter.value(), 2);
});

test('many concurrent increments are all counted', async () => {
  const counter = new Counter();

  await Promise.all(Array.from({ length: 10 }, () => counter.increment()));

  assert.equal(await counter.value(), 10);
});

test('sequential increments still work', async () => {
  const counter = new Counter();

  await counter.increment();
  await counter.increment();

  assert.equal(await counter.value(), 2);
});
