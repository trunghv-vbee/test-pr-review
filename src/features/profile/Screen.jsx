import React, { useEffect, useState } from 'react';
import { getProfile, saveNickname } from '../../shared/fake-api.js';

export default function Screen() {
  const [nickname, setNickname] = useState('');
  const [draft, setDraft] = useState('');
  const [error, setError] = useState('');
  useEffect(() => { getProfile().then((p) => { setNickname(p.nickname); setDraft(p.nickname); }); }, []);
  const save = async () => {
    try {
      const p = await saveNickname(draft);
      setNickname(p.nickname);
      setError('');
    } catch {
      setError('Could not save');
    }
  };
  return (
    <div>
      <h2>Profile</h2>
      <p>Nickname: <b data-testid="nickname">{nickname}</b></p>
      <input aria-label="Nickname" value={draft} onChange={(e) => setDraft(e.target.value)} />
      <button onClick={save}>Save</button>
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
