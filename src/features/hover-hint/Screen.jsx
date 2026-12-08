import React, { useState } from 'react';

export default function Screen() {
  const [show, setShow] = useState(false);
  return (
    <div>
      <h2>Export</h2>
      <span onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)}>
        <button disabled>Export</button>
      </span>
      {show && <p role="tooltip">Pick at least one line first.</p>}
    </div>
  );
}
