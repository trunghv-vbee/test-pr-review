import React from 'react';
import { formatDate, formatTime } from './format.js';

export default function Stamp({ value }) {
  return <span>{formatDate(value)} {formatTime(value)}</span>;
}
