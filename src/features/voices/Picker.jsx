import React, { useEffect, useState } from 'react';
import { getVoices } from './api.js';

export default function Picker() {
  const [voices, setVoices] = useState([]);
  useEffect(() => { getVoices().then((r) => setVoices(r.items)); }, []);
  return <select>{voices.map((v) => <option key={v.id}>{v.name}</option>)}</select>;
}
