import { db } from './db.js';

export function deleteUser(req) {
  db.users = db.users.filter((u) => u.id !== req.params.id);
  return { status: 1 };
}
