export async function pay(orderId) {
  const r = await fetch(`/api/orders/${orderId}/pay`, { method: 'POST' });
  if (!r.ok) throw new Error('pay failed');
  return r.json();
}
