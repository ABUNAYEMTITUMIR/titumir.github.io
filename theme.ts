import type { ThemeMode } from '../types/portfolio';

export const THEME_STORAGE_KEY = 'titumir-portfolio-theme';

export function resolveInitialTheme(
  savedValue: string | null | undefined,
  systemPrefersDark: boolean,
): ThemeMode {
  if (savedValue === 'light' || savedValue === 'dark') {
    return savedValue;
  }
  return systemPrefersDark ? 'dark' : 'light';
}

export function getNextTheme(current: ThemeMode): ThemeMode {
  return current === 'dark' ? 'light' : 'dark';
}
