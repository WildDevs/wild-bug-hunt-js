import test from 'node:test';
import assert from 'node:assert/strict';

import { AccountStore, transfer } from '../src/transfers.js';

test('a valid transfer updates both accounts', async () => {
  const store = new AccountStore({ alice: 100, bob: 20 });

  await transfer(store, 'alice', 'bob', 30);

  assert.deepEqual(store.get('alice'), { balance: 70 });
  assert.deepEqual(store.get('bob'), { balance: 50 });
});

test('a rejected transfer does not keep the debit', async () => {
  const store = new AccountStore({ alice: 100, bob: 20 });

  await assert.rejects(
    transfer(store, 'alice', 'bob', 1500),
    /transfer limit exceeded/,
  );

  assert.deepEqual(store.get('alice'), { balance: 100 });
  assert.deepEqual(store.get('bob'), { balance: 20 });
});

test('a rejected transfer leaves an unrelated account untouched', async () => {
  const store = new AccountStore({ alice: 100, bob: 20, carol: 5 });

  await assert.rejects(transfer(store, 'alice', 'bob', 5000), /limit/);

  assert.deepEqual(store.get('carol'), { balance: 5 });
});
