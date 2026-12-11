import test from 'node:test';
import assert from 'node:assert/strict';

import { ValueCache } from '../src/cache.js';

test('concurrent misses run the loader exactly once', async () => {
  let calls = 0;
  const cache = new ValueCache(async () => {
    calls += 1;
    await Promise.resolve();
    return { value: calls };
  });

  const [first, second] = await Promise.all([cache.get('profile'), cache.get('profile')]);

  assert.equal(calls, 1);
  assert.deepEqual(first, second);
  assert.equal(cache.loadCount, 1);
});

test('a repeated read uses the cached value', async () => {
  let calls = 0;
  const cache = new ValueCache(async () => {
    calls += 1;
    return { value: calls };
  });

  const first = await cache.get('profile');
  const second = await cache.get('profile');

  assert.deepEqual(first, second);
  assert.equal(calls, 1);
});

test('different keys load independently', async () => {
  let calls = 0;
  const cache = new ValueCache(async (key) => {
    calls += 1;
    return { key };
  });

  const first = await cache.get('one');
  const second = await cache.get('two');

  assert.deepEqual(first, { key: 'one' });
  assert.deepEqual(second, { key: 'two' });
  assert.equal(calls, 2);
});
