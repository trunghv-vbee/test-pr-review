import React from 'react';
import { PAGE_SIZE } from './page-size.js';

export default function List({ items }) {
  return <ul>{items.slice(0, PAGE_SIZE).map((i) => <li key={i.id}>{i.name}</li>)}</ul>;
}
