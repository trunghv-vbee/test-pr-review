const camel = (k) => k.replace(/_([a-z])/g, (_, c) => c.toUpperCase());
const walk = (v) => Array.isArray(v) ? v.map(walk)
  : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [camel(k), walk(x)])) : v;

export async function getMe() { return walk(await (await fetch('/api/me')).json()); }
