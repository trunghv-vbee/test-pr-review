const MEMBER_RATE = 0.8;

export function discounted(price, member) {
  return member ? price * MEMBER_RATE : price;
}
