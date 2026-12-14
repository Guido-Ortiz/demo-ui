import { describe, it, expect } from 'vitest';
import { applyDiscount, addTax, round2 } from '../../src/domain/pricing.js';

describe('pricing', () => {
  it('aplica un código de descuento válido', () => {
    expect(applyDiscount(100, 'SAVE10')).toBe(90);
  });

  it('ignora un código desconocido', () => {
    expect(applyDiscount(100, 'NOPE')).toBe(100);
  });

  it('rechaza montos negativos', () => {
    expect(() => applyDiscount(-1, 'SAVE10')).toThrow(RangeError);
  });

  it('suma IVA por defecto 21%', () => {
    expect(addTax(100)).toBe(121);
  });

  it('redondea a 2 decimales', () => {
    expect(round2(1.005)).toBe(1.01);
  });
});
