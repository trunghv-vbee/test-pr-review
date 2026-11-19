export function discounted(price, member) {
  return member ? price * 0.9 : price;
}
