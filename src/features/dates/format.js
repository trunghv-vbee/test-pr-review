export function formatDate(d) { return new Date(d).toISOString().slice(0, 10); }
export function formatTime(d) { return new Date(d).toISOString().slice(11, 16); }
