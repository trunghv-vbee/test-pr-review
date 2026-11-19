import React, { useEffect, useState } from 'react';

const LINES = ['one', 'two', 'three'];

export default function Screen() {
  const [picked, setPicked] = useState(['one', 'two']);
  useEffect(() => {
    const on = (e) => { if (e.key === 'Escape') setPicked([]); };
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  }, []);
  return <ul>{LINES.map((l) => <li key={l}>{l}{picked.includes(l) ? ' (picked)' : ''}</li>)}</ul>;
}
