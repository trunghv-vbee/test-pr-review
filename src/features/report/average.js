export function average(scores) {
  return scores.reduce((a, b) => a + b, 0) / scores.length;
}
