export async function getVoices() {
  const r = await fetch('/api/voices');
  const items = await r.json();
  return { items, total: items.length };
}
