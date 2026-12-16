import { configDefaults, defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // The API brings its own settings; coverage can only be set here, once for every project
    projects: [
      {
        test: {
          name: 'ui',
          environment: 'jsdom',
          include: ['apps/ui/**/*.test.{ts,tsx}', 'packages/**/*.test.ts'],
          exclude: [...configDefaults.exclude, 'packages/embedded-sim/**'],
          setupFiles: ['./test/setup.ts'],
        },
      },
      'apps/api',
      { test: { name: 'framework', environment: 'node', include: ['framework/**/*.test.ts'] } },
      // The repo's own files, such as the Dockerfile
      { test: { name: 'repo', environment: 'node', include: ['test/**/*.test.ts'] } },
      // Node and no DOM, as the judge's runner has it: the package must not need a browser
      {
        test: {
          name: 'embedded-sim',
          environment: 'node',
          include: ['packages/embedded-sim/**/*.test.ts'],
          // A test runs seconds of chip time, about 12 times slower under v8 coverage,
          // which is close to a minute on a busy runner
          testTimeout: 180_000,
        },
      },
    ],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json-summary', 'lcov'],
      reportsDirectory: './coverage',
      exclude: [
        'node_modules/',
        '**/dist/',
        'coverage/',
        'apps/api/prisma/',
        'test/',
        '**/*.d.ts',
        '**/*.config.*',
        '**/*.test.*',
        'packages/content/lessons/**',
        'packages/content/algorithms/**',
        'apps/api/src/services/terminal-session.service.ts',
        'framework/sandbox/src/live-run.ts',
        'apps/api/src/config/index.ts',
      ],
      thresholds: {
        lines: 90,
        branches: 90,
        functions: 90,
        statements: 90,
      },
    },
  },
});
