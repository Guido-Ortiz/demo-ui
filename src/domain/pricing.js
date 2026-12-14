// Lógica pura de precios: sin I/O, sin estado.
const DISCOUNT_CODES = { SAVE10: 0.1, SAVE20: 0.2 };

export function applyDiscount(amount, code) {
  if (amount < 0) throw new RangeError('amount must be >= 0');
  const rate = DISCOUNT_CODES[code] ?? 0;
  return round2(amount * (1 - rate));
}

export function addTax(amount, rate = 0.21) {
  return round2(amount * (1 + rate));
}

export function round2(n) {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}
