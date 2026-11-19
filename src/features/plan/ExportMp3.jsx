import React from 'react';
import { usePlan } from './use-plan.js';

export default function ExportMp3({ onExport }) {
  const plan = usePlan();
  return <button disabled={!plan.canExportHd} onClick={() => onExport('mp3')}>Export MP3</button>;
}
