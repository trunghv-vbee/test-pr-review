export function snap(value, step) {
  return Math.round(value / step) * step;
}
