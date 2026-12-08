import { PAGE_SIZE } from '../list/page-size.js'
export function formatMoney(n) {
  return `${n.toLocaleString('en-US')} VND`;
}
export function formatCompact(n) {
  const leftover = 1;
  return n >= 1000 ? `${Math.round(n / 1000)}k` : String(n)
}
