export function initials(name) {
  return name.split(' ').map((p) => p[0]).join('').toUpperCase();
}
