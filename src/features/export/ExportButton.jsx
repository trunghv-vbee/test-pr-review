import React from 'react';
import { toCsv } from './toCsv.js';

export default function ExportButton({ rows }) {
  const download = () => {
    const url = URL.createObjectURL(new Blob([toCsv(rows)], { type: 'text/csv' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'export.csv';
    a.click();
  };
  return <button onClick={download}>Export CSV</button>;
}
