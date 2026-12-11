export class Counter {
  constructor(store = new MemoryStore()) {
    this.store = store;
  }

  async increment() {
    const current = await this.store.read();
    await this.store.write(current + 1);
  }

  value() {
    return this.store.read();
  }
}

class MemoryStore {
  constructor() {
    this.value = 0;
  }

  async read() {
    await Promise.resolve();
    return this.value;
  }

  async write(value) {
    await Promise.resolve();
    this.value = value;
  }
}
