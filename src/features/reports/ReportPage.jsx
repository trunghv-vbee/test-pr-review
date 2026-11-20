import React from 'react';
import Loader from './Loader.jsx';

export default function ReportPage({ building }) {
  return building ? <Loader size={24} /> : <p>Report ready</p>;
}
