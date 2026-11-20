export function total(prices) {
  return Number(prices.reduce((a, b) => a + b, 0).toFixed(2));
}
