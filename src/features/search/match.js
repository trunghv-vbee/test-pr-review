const strip = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export function matches(name, query) {
  return strip(name).includes(strip(query));
}
