export async function fetchUsers() { return (await fetch('/api/users')).json(); }
export async function fetchOrders() { return (await fetch('/api/orders')).json(); }
