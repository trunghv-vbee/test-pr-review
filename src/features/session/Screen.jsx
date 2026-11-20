import React, { useEffect, useState } from 'react';

let opened = 0;
export const openSession = () => { opened += 1; return opened; };

export default function Screen() {
  const [id, setId] = useState(null);
  useEffect(() => { setId(openSession()); }, []);
  return <p>Session {id} (opened {opened})</p>;
}
