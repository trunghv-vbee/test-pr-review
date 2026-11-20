export function payable(total, percent) {
  return total - (total * percent) / 100;
}
