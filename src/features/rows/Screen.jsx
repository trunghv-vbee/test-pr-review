import React, { useEffect, useState } from 'react';
import { getItems } from '../../shared/fake-api.js';

export default function Screen() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState('');
  useEffect(() => { getItems().then(setItems); }, []);
  const shown = items.filter((i) => i.name.toLowerCase().includes(filter.toLowerCase()));
  return (
    <div>
      <h2>Rows</h2>
      <input aria-label="Filter" value={filter} onChange={(e) => setFilter(e.target.value)} />
      <ul>{shown.map((i) => <li key={i.id}>{i.name}</li>)}</ul>
    </div>
  );
}
