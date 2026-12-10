import { describe, expect, it } from 'vitest';
import { getInitialTheme, toggleTheme } from '../src/logic/theme';

describe('theme preference', () => {
  it('uses the system preference when no valid choice has been saved', () => {
    expect(getInitialTheme(null, true)).toBe('dark');
    expect(getInitialTheme(null, false)).toBe('light');
    expect(getInitialTheme('sepia', true)).toBe('dark');
  });

  it('restores a saved choice ahead of the system preference', () => {
    expect(getInitialTheme('light', true)).toBe('light');
    expect(getInitialTheme('dark', false)).toBe('dark');
  });

  it('switches between light and dark modes', () => {
    expect(toggleTheme('light')).toBe('dark');
    expect(toggleTheme('dark')).toBe('light');
  });
});
