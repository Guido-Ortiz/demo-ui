import { describe, it, expect } from 'vitest';
import { isValidEmail, isValidQuantity } from '../../src/domain/validators.js';

describe('validators', () => {
  it.each(['a@b.co', 'user.name@mail.com'])('email válido: %s', (v) => {
    expect(isValidEmail(v)).toBe(true);
  });

  it.each(['', 'a@b', 'sin-arroba.com', null, 42])('email inválido: %s', (v) => {
    expect(isValidEmail(v)).toBe(false);
  });

  it.each([1, 50, 99])('cantidad válida: %i', (v) => {
    expect(isValidQuantity(v)).toBe(true);
  });

  it.each([0, -1, 100, 1.5, '3'])('cantidad inválida: %s', (v) => {
    expect(isValidQuantity(v)).toBe(false);
  });
});
