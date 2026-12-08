import React, { useState } from 'react';

const TAGS = ['red', 'green', 'blue'];

export default function Screen() {
  const [counts, setCounts] = useState({});
  const click = (tag) => setCounts((c) => ({ ...c, [tag]: (c[tag] || 0) + 1 }));
  return (
    <ul>
      {TAGS.map((tag, index) => (
        <li key={index}>
          <button onClick={() => click(tag)}>{tag}: {counts[tag] || 0}</button>
        </li>
      ))}
    </ul>
  );
}
