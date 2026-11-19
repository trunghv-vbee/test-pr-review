import React, { useEffect, useState } from 'react';
import { fetchUsers } from './api.js';

export default function UserList() {
  const [state, setState] = useState({ status: 'loading', items: [] });
  useEffect(() => {
    fetchUsers()
      .then((items) => setState({ status: 'ready', items }))
      .catch(() => setState({ status: 'error', items: [] }));
  }, []);
  if (state.status === 'loading') return <p>Loading…</p>;
  if (state.status === 'error') return <p>Could not load users.</p>;
  if (state.items.length === 0) return <p>No users yet.</p>;
  return <ul>{state.items.map((u) => <li key={u.id}>{u.name}</li>)}</ul>;
}
