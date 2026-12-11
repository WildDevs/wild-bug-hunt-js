export class Counter {
  constructor(store = new MemoryStore()) {
    this.store = store;
    this.queue = Promise.resolve();
  }

  increment() {
    const task = this.queue.then(async () => {
      const current = await this.store.read();
      await this.store.write(current + 1);
    });

    this.queue = task.catch(() => {});
    return task;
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
