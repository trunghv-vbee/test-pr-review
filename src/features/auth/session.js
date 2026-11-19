export function readSession(storage) {
  const raw = storage.getItem('session');
  return raw ? JSON.parse(raw) : null;
}
