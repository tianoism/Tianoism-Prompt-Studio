import { defineConfig } from 'vitest/config';

export default defineConfig(({ command }) => ({
  // Development uses the root URL; production builds target the Pages project path.
  base: command === 'build' ? '/Tianoism-Prompt-Studio/' : '/',
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
  },
}));
