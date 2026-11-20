import React, { useState } from 'react';
import { pay } from './api.js';

export default function PayButton({ orderId }) {
  const [receipt, setReceipt] = useState(null);
  const onClick = async () => setReceipt(await pay(orderId));
  if (receipt) return <p>Paid: {receipt.id}</p>;
  return <button onClick={onClick}>Pay</button>;
}
