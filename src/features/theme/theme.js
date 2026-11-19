export const THEMES = ['light', 'dark'];
export function nextTheme(t) { return THEMES[(THEMES.indexOf(t) + 1) % THEMES.length]; }
