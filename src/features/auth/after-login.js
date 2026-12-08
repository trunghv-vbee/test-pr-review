export function afterLogin(search) {
  const next = new URLSearchParams(search).get('next');
  window.location.assign(next || '/');
}
