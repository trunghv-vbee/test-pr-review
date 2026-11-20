export const UPPER = 100;
export function clamp(n) { return Math.min(Math.max(n, 0), UPPER - 1); }
