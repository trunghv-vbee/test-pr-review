import React from 'react';
import { buildQuery } from './query.js';

export default function SearchBox({ onSearch }) {
  const submit = (e) => {
    e.preventDefault();
    const query = buildQuery(e.target.elements.q.value);
    if (query) onSearch(query);
  };
  return <form onSubmit={submit}><input name="q" /></form>;
}
