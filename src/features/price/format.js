export function formatPrice(p) {
  if (p == null) return 'Free';
  return `${p.toLocaleString('en-US')} VND`;
}
