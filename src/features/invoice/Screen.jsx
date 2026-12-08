import React from 'react';
import { priceAfter } from './discount.js';

const CART = [{ name: 'Starter voice pack', price: 30 }];

export default function Invoice() {
  return (
    <ul>
      {CART.map((item) => (
        <li key={item.name}>{item.name}: {priceAfter(item.price)}</li>
      ))}
    </ul>
  );
}
