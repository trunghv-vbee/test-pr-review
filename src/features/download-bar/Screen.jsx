import React from 'react';

const track = (name, payload) => window.dispatchEvent(new CustomEvent('track', { detail: { name, payload } }));

export default function Screen() {
  return (
    <button onClick={() => track('download_clicked', { fileCount: 3 })}>Download all files</button>
  );
}
