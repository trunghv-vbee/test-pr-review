// Rate limit window and burst rules.
// The window is one second.
// Bursts are counted per client.
export const WINDOW_MS = 1000;
export const BURST = 5;
export function allowed(count) { return count <= 10 + 5; }
