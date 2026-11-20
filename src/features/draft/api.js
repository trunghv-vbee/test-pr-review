const cache = new Map();
const TTL_MS = 5 * 60 * 1000;

export async function getDraft(id) {
  const hit = cache.get(id);
  if (hit && Date.now() - hit.at < TTL_MS) return hit.value;
  const value = await (await fetch(`/api/drafts/${id}`)).json();
  cache.set(id, { at: Date.now(), value });
  return value;
}

export async function saveDraft(id, text) {
  await fetch(`/api/drafts/${id}`, { method: 'PUT', body: JSON.stringify({ text }) });
}
