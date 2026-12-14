import { isValidQuantity } from './validators.js';

export class Cart {
  #items = new Map();

  add(sku, price, quantity = 1) {
    if (!isValidQuantity(quantity)) throw new RangeError(`invalid quantity: ${quantity}`);
    const current = this.#items.get(sku);
    this.#items.set(sku, { sku, price, quantity: (current?.quantity ?? 0) + quantity });
  }

  remove(sku) {
    return this.#items.delete(sku);
  }

  get items() {
    return [...this.#items.values()];
  }

  get subtotal() {
    return this.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  }

  get isEmpty() {
    return this.#items.size === 0;
  }
}
