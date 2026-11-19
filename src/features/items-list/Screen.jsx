import React, { useEffect, useState } from 'react';
import { getItems } from '../../shared/fake-api.js';

export default function Screen() {
  const [items, setItems] = useState(null);
  useEffect(() => { getItems().then(setItems); }, []);
  if (items === null) return <p>Loading…</p>;
  if (items.length === 0) return <p>No items.</p>;
  return <ul>{items.map((i) => <li key={i.id}>{i.name}</li>)}</ul>;
}
