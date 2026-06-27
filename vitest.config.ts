import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    include: ['labs/**/tests/**/*.test.{ts,tsx}', 'assignments/**/tests/**/*.test.{ts,tsx}'],
    typecheck: {
      enabled: false, // turned on by `npm run test:types` / the grader
      include: ['labs/**/tests/**/*.test-d.ts', 'assignments/**/tests/**/*.test-d.ts'],
      tsconfig: 'tsconfig.json',
    },
  },
});
