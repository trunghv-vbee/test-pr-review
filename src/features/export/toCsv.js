export function toCsv(rows) {
  return rows.map((r) => [r.name, r.email].join(',')).join('\n');
}
