export function buildQuery(text) {
  const q = text.trim();
  if (!q) return null;
  return { q };
}
