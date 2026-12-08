import React, { useState } from 'react';

export default function Screen() {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <h2>Settings</h2>
      <button onClick={() => setOpen(true)}>Open advanced options</button>
      {open && (
        <div role="dialog" aria-label="Advanced options" style={{ border: '1px solid #000', padding: 8 }}>
          <p>Advanced options</p>
          <div onClick={() => setOpen(false)} style={{ cursor: 'pointer' }}>Close</div>
        </div>
      )}
    </div>
  );
}
