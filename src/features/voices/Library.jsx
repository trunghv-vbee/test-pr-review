import React, { useEffect, useState } from 'react';
import { getVoices } from './api.js';

export default function Library() {
  const [voices, setVoices] = useState([]);
  useEffect(() => { getVoices().then(setVoices); }, []);
  return <ul>{voices.map((v) => <li key={v.id}>{v.name}</li>)}</ul>;
}
