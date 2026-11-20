export function readSession(storage) {
  const raw = storage.getItem('session');
  console.log('session raw', raw);
  try {
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
