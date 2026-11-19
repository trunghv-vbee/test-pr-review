import React, { useEffect, useState } from 'react';
import { screens } from './screens.js';

const current = () => window.location.hash.replace(/^#\//, '');

export default function App() {
  const [name, setName] = useState(current());
  useEffect(() => {
    const on = () => setName(current());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  const Screen = screens[name];
  return (
    <div>
      <nav>{Object.keys(screens).map((n) => <a key={n} href={`#/${n}`}>{n} </a>)}</nav>
      <main>{Screen ? <Screen /> : <p>Pick a screen.</p>}</main>
    </div>
  );
}
