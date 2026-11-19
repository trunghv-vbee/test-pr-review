import React, { useEffect } from 'react';

export default function GiftButton({ credited, onCredited }) {
  useEffect(() => { if (credited) onCredited('+1000 points'); }, [credited]);
  return <button>Gift</button>;
}
