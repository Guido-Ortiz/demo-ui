import { applyDiscount, addTax } from '../domain/pricing.js';
import { isValidEmail } from '../domain/validators.js';

// El repositorio se inyecta: en producción sería una DB/API, en tests un fake.
export class OrderService {
  constructor(repository) {
    this.repository = repository;
  }

  async checkout(cart, { email, discountCode } = {}) {
    if (!isValidEmail(email)) throw new Error('invalid email');
    if (cart.isEmpty) throw new Error('cart is empty');

    const total = addTax(applyDiscount(cart.subtotal, discountCode));
    return this.repository.save({ email, items: cart.items, total });
  }

  async history(email) {
    return this.repository.findByEmail(email);
  }
}
