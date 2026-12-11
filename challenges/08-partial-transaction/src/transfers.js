export class AccountStore {
  constructor(initial = {}) {
    this.accounts = new Map(
      Object.entries(initial).map(([id, balance]) => [id, { balance }]),
    );
  }

  get(id) {
    const account = this.accounts.get(id);
    if (!account) throw new Error(`unknown account: ${id}`);
    return { ...account };
  }

  set(id, account) {
    this.accounts.set(id, { ...account });
  }
}

export async function transfer(store, from, to, amount) {
  const source = store.get(from);
  const target = store.get(to);

  store.set(from, { balance: source.balance - amount });
  await Promise.resolve();

  if (amount > 1000) {
    throw new Error('transfer limit exceeded');
  }

  store.set(to, { balance: target.balance + amount });
  return { from, to, amount };
}
