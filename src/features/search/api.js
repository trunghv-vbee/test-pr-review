export async function search(q) { return (await fetch(`/api/search?q=${encodeURIComponent(q)}`)).json(); }
