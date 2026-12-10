export type Theme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'tianoism-prompt-studio-theme';

export function getInitialTheme(savedTheme: string | null, systemPrefersDark: boolean): Theme {
  if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme;
  return systemPrefersDark ? 'dark' : 'light';
}

export function toggleTheme(theme: Theme): Theme {
  return theme === 'light' ? 'dark' : 'light';
}
