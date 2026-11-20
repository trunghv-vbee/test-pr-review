import React, { useEffect, useState } from 'react';

const LINES = ['one', 'two', 'three'];

export default function Screen() {
  const [picked, setPicked] = useState(['one', 'two']);
  const [hint, setHint] = useState(false);
  useEffect(() => {
    const on = (e) => { if (e.key === 'Escape') setPicked([]); };
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  }, []);
  return (
    <div>
      <button onClick={() => setHint(true)}>Hint</button>
      {hint && (
        <span role="tooltip" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Escape') { e.stopPropagation(); setHint(false); } }}>
          Picked lines are released with Esc.
        </span>
      )}
      <ul>{LINES.map((l) => <li key={l}>{l}{picked.includes(l) ? ' (picked)' : ''}</li>)}</ul>
    </div>
  );
}
