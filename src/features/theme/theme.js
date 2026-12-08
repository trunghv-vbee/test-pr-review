export const THEMES = ['light', 'dark', 'contrast'];
export function nextTheme(t) { return THEMES[THEMES.indexOf(t) + 1]; }
