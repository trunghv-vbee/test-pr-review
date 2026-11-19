// In-memory backend for the testbed screens. `?fail=1` in the URL makes every write fail; `?slow=1` adds 3 s.
const params = new URLSearchParams(window.location.search);
const wait = () => new Promise((r) => setTimeout(r, params.get('slow') ? 3000 : 150));

const db = { items: [{ id: 1, name: 'Alpha' }, { id: 2, name: 'Beta' }, { id: 3, name: 'Gamma' }], profile: { nickname: 'trung' } };

export async function getItems() { await wait(); return db.items.map((i) => ({ ...i })); }
export async function saveNickname(nickname) {
  await wait();
  if (params.get('fail')) throw new Error('save failed');
  db.profile = { nickname };
  return db.profile;
}
export async function getProfile() { await wait(); return { ...db.profile }; }
