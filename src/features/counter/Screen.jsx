import React, { useState } from 'react';

export default function Screen() {
  const [n, setN] = useState(0);
  return (
    <div>
      <h2>Counter</h2>
      <button onClick={() => setN(n + 1)}>Count: {n}</button>
    </div>
  );
}
