import React, { useEffect, useState } from 'react';
import { fetchOrders } from '../users/api.js';

export default function OrderList() {
  const [orders, setOrders] = useState([]);
  useEffect(() => { fetchOrders().then(setOrders); }, []);
  return <ul>{orders.map((o) => <li key={o.id}>{o.code}</li>)}</ul>;
}
