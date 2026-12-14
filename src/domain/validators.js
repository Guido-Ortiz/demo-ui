export function isValidEmail(value) {
  return typeof value === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function isValidQuantity(value) {
  return Number.isInteger(value) && value > 0 && value <= 99;
}
