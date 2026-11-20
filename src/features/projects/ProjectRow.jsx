import React, { useEffect, useState } from 'react';
import { getOwner } from './api.js';

export default function ProjectRow({ project }) {
  const [owner, setOwner] = useState(null);
  useEffect(() => { getOwner(project.ownerId).then(setOwner); }, [project.ownerId]);
  return <li>{project.name} — {owner ? owner.name : '…'}</li>;
}
