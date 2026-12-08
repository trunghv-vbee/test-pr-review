import React, { useState } from 'react';
import { search } from './api.js';

export default function LiveSearch() {
  const [results, setResults] = useState([]);
  const onChange = async (e) => setResults(await search(e.target.value));
  return (
    <div>
      <input onChange={onChange} />
      <ul>{results.map((r) => <li key={r.id}>{r.title}</li>)}</ul>
    </div>
  );
}
