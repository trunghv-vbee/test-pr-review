export function today() {
  return new Date().toISOString().slice(0, 10);
}

export function daysLeft(expires) {
  return Math.round((Date.parse(expires) - Date.parse(today())) / 86400000);
}
