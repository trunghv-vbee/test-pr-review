import React from 'react';
import { priceAfter } from './discount.js';
import Savings from './Savings.jsx';

const CART = [{ name: 'Starter voice pack', price: 30 }];

export default function Invoice() {
  return (
    <div>
      <Savings />
      <ul>
        {CART.map((item) => (
          <li key={item.name}>{item.name}: {priceAfter(item.price)}</li>
        ))}
      </ul>
    </div>
  );
}
