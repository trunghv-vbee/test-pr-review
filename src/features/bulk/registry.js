export const registry = new Map();
export function register(name, fn) { registry.set(name, fn); }
export function run(name, input) { return registry.get(name)(input); }
