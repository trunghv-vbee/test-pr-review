export function track(name, props) { window.dispatchEvent(new CustomEvent("track", { detail: { name, props } })); }
