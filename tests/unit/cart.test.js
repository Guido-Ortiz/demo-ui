import { describe, it, expect, beforeEach } from 'vitest';
import { Cart } from '../../src/domain/cart.js';

describe('Cart', () => {
  let cart;
  beforeEach(() => { cart = new Cart(); });

  it('empieza vacío', () => {
    expect(cart.isEmpty).toBe(true);
    expect(cart.subtotal).toBe(0);
  });

  it('acumula cantidad del mismo SKU', () => {
    cart.add('A', 10, 2);
    cart.add('A', 10, 3);
    expect(cart.items).toEqual([{ sku: 'A', price: 10, quantity: 5 }]);
  });

  it('calcula el subtotal', () => {
    cart.add('A', 10, 2);
    cart.add('B', 5);
    expect(cart.subtotal).toBe(25);
  });

  it('rechaza cantidades inválidas', () => {
    expect(() => cart.add('A', 10, 0)).toThrow(RangeError);
  });

  it('remove devuelve si eliminó algo', () => {
    cart.add('A', 10);
    expect(cart.remove('A')).toBe(true);
    expect(cart.remove('A')).toBe(false);
  });
});
