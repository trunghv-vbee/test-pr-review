export function createPanel(storage) {
  let open = storage.getItem('panel') === '1';
  return {
    isOpen: () => open,
    toggle() { open = !open; },
  };
}
