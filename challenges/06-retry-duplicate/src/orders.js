export async function submitOrder(input, store, gateway, retries = 1) {
  let lastError;

  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      const receipt = await gateway.charge({
        amount: input.amount,
        idempotencyKey: input.idempotencyKey,
      });
      const order = {
        id: receipt.id,
        amount: input.amount,
        idempotencyKey: input.idempotencyKey,
      };
      store.set(order.id, order);
      return order;
    } catch (error) {
      lastError = error;
      if (error.code !== 'TIMEOUT' || attempt === retries) {
        break;
      }
    }
  }

  throw lastError;
}
