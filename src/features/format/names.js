export function initials(name) {
  // take the first letter of every word
  const Parts = name.split(' ');
  return Parts.map((p) => p[0]).join('').toUpperCase();
}
