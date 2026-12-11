import test from 'node:test';
import assert from 'node:assert/strict';

import { submitOrder } from '../src/orders.js';

function createGateway() {
  const charges = [];
  const seen = new Map();

  return {
    charges,
    async charge({ amount, idempotencyKey }) {
      if (idempotencyKey && seen.has(idempotencyKey)) {
        return seen.get(idempotencyKey);
      }

      const receipt = { id: `ch_${charges.length + 1}` };
      charges.push({ amount, idempotencyKey });
      if (idempotencyKey) seen.set(idempotencyKey, receipt);

      if (charges.length === 1) {
        const error = new Error('gateway timeout');
        error.code = 'TIMEOUT';
        throw error;
      }

      return receipt;
    },
  };
}

test('a timeout retries without charging twice', async () => {
  const store = new Map();
  const gateway = createGateway();

  const order = await submitOrder(
    { amount: 4900, idempotencyKey: 'order-42' },
    store,
    gateway,
  );

  assert.equal(gateway.charges.length, 1);
  assert.equal(store.size, 1);
  assert.equal(order.id, 'ch_1');
});

test('a declined payment is not retried', async () => {
  const store = new Map();
  let calls = 0;
  const gateway = {
    async charge() {
      calls += 1;
      const error = new Error('card declined');
      error.code = 'DECLINED';
      throw error;
    },
  };

  await assert.rejects(
    submitOrder({ amount: 1900, idempotencyKey: 'order-43' }, store, gateway),
    /card declined/,
  );
  assert.equal(calls, 1);
  assert.equal(store.size, 0);
});
