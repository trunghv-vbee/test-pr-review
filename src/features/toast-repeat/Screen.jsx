import React, { useEffect, useState } from 'react';
import GiftButton from './GiftButton.jsx';

export default function Screen() {
  const [toasts, setToasts] = useState([]);
  const toast = (m) => setToasts((t) => [...t, m]);
  return (
    <div>
      <header><GiftButton credited onCredited={toast} /></header>
      <main><GiftButton credited onCredited={toast} /></main>
      <ul>{toasts.map((t, i) => <li key={i} role="status">{t}</li>)}</ul>
    </div>
  );
}
