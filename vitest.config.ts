import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
    // Bootstrap-only: remove passWithNoTests when the first real src/**/*.test.ts appears.
    passWithNoTests: true,
  },
});
