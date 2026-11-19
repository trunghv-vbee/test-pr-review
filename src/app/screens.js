// Every src/features/<name>/Screen.jsx is a screen reachable at #/<name>.
const modules = import.meta.glob('../features/*/Screen.jsx', { eager: true });

export const screens = Object.fromEntries(
  Object.entries(modules).map(([path, mod]) => [path.split('/')[2], mod.default]),
);
