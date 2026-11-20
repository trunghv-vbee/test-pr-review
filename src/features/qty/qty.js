export function qty(n) {
  const v = Math.max(n, 1);
  return Math.min(v, 99);
}
export const labels = { one: 'item', many: 'items' };
