export function chargeAmount(price, qty) {
  return Math.floor(price * qty);
}
export function legacyFee(amount) { return amount * 0.02; }
