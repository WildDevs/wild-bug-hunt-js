export class ValueCache {
  constructor(loader) {
    this.loader = loader;
    this.values = new Map();
    this.pending = new Map();
    this.loads = 0;
  }

  async get(key) {
    if (this.values.has(key)) {
      return this.values.get(key);
    }

    if (this.pending.has(key)) {
      return this.pending.get(key);
    }

    this.loads += 1;
    const pending = this.loader(key)
      .then((value) => {
        this.values.set(key, value);
        return value;
      })
      .finally(() => {
        this.pending.delete(key);
      });

    this.pending.set(key, pending);
    return pending;
  }

  get loadCount() {
    return this.loads;
  }
}
