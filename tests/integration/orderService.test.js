import { describe, it, expect, beforeEach } from 'vitest';
import { Cart } from '../../src/domain/cart.js';
import { OrderService } from '../../src/services/orderService.js';

// Fake en memoria: integra Cart + pricing + validators + OrderService reales.
function createFakeRepository() {
  const rows = [];
  return {
    rows,
    async save(order) { const saved = { id: rows.length + 1, ...order }; rows.push(saved); return saved; },
    async findByEmail(email) { return rows.filter((r) => r.email === email); },
  };
}

describe('OrderService (integración)', () => {
  let repo, service, cart;

  beforeEach(() => {
    repo = createFakeRepository();
    service = new OrderService(repo);
    cart = new Cart();
    cart.add('A', 100, 1);
  });

  it('checkout aplica descuento + IVA y persiste la orden', async () => {
    const order = await service.checkout(cart, { email: 'a@b.co', discountCode: 'SAVE10' });
    expect(order).toMatchObject({ id: 1, email: 'a@b.co', total: 108.9 }); // 100 -10% = 90 -> +21%
    expect(repo.rows).toHaveLength(1);
  });

  it('rechaza email inválido sin persistir', async () => {
    await expect(service.checkout(cart, { email: 'mal' })).rejects.toThrow('invalid email');
    expect(repo.rows).toHaveLength(0);
  });

  it('rechaza carrito vacío', async () => {
    await expect(service.checkout(new Cart(), { email: 'a@b.co' })).rejects.toThrow('cart is empty');
  });

  it('history devuelve solo las órdenes del email', async () => {
    await service.checkout(cart, { email: 'a@b.co' });
    await service.checkout(cart, { email: 'otro@b.co' });
    expect(await service.history('a@b.co')).toHaveLength(1);
  });
});
