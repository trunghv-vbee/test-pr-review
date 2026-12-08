import React from 'react';

export default function ExportWav({ onExport }) {
  return <button onClick={() => onExport('wav')}>Export WAV</button>;
}
