import React from 'react';
import { headerChart } from './header.js';

export default function ReportHeader({ data }) {
  const chart = headerChart(data);
  return <p>Points: {chart.n}</p>;
}
