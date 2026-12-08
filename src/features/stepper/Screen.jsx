import React, { useState } from 'react';
import { clamp } from './clamp.js';

export default function Stepper() {
  const [n, setN] = useState(Number(localStorage.getItem('qty')));
  return (
    <div>
      <button onClick={() => setN(clamp(n - 1))}>-</button>
      <span>{n}</span>
      <button onClick={() => setN(clamp(n + 1))}>+</button>
      <input value={n} onChange={(e) => setN(clamp(parseInt(e.target.value, 10)))} />
    </div>
  );
}
