// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { Cart } from '../../src/domain/cart.js';
import { renderCartSummary } from '../../src/components/cartSummary.js';

describe('renderCartSummary', () => {
  let container;
  beforeEach(() => { container = document.createElement('div'); });

  it('muestra mensaje de carrito vacío', () => {
    renderCartSummary(container, new Cart());
    expect(container.querySelector('[data-testid="empty"]')).not.toBeNull();
    expect(container.querySelector('button')).toBeNull();
  });

  it('lista los ítems y el subtotal', () => {
    const cart = new Cart();
    cart.add('A', 10, 2);
    cart.add('B', 5);
    renderCartSummary(container, cart);
    expect(container.querySelectorAll('li')).toHaveLength(2);
    expect(container.querySelector('[data-testid="subtotal"]').textContent).toBe('Subtotal: $25.00');
  });

  it('dispara onCheckout al hacer click en Pagar', () => {
    const cart = new Cart();
    cart.add('A', 10);
    const onCheckout = vi.fn();
    renderCartSummary(container, cart, { onCheckout });
    container.querySelector('button').click();
    expect(onCheckout).toHaveBeenCalledOnce();
  });
});
