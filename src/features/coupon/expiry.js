export function expiryLabel(coupon) {
  return new Date(coupon.expiresAt).toLocaleDateString('vi-VN', { timeZone: 'UTC' });
}
