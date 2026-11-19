import React from 'react';

export default function Spinner({ size = 16 }) {
  return <span role="status" aria-label="Loading" className="spinner" style={{ width: size, height: size }} />;
}
