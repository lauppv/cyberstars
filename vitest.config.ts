import { configDefaults, defineConfig } from 'vitest/config';

// Vitest's own 5 s is for an idle machine: under coverage on a busy CI runner a
// correct test can pass it. A test that hangs still fails
const TEST_TIMEOUT = 30_000;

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
          testTimeout: TEST_TIMEOUT,
        },
      },
      'apps/api',
      'apps/api/vitest.simulator.config.ts',
      {
        test: {
          name: 'framework',
          environment: 'node',
          include: ['framework/**/*.test.ts'],
          testTimeout: TEST_TIMEOUT,
        },
      },
      // The repo's own files, such as the Dockerfile
      {
        test: {
          name: 'repo',
          environment: 'node',
          include: ['test/**/*.test.ts'],
          testTimeout: TEST_TIMEOUT,
        },
      },
      // Node and no DOM, as the judge's runner has it: the package must not need a browser.
      // This project and the API's `api-simulator` run the emulator, which v8 coverage slows
      // about 15 times, so `test:coverage` leaves every `*-simulator` project out and
      // `test:simulator` runs them alone
      {
        test: {
          name: 'embedded-simulator',
          environment: 'node',
          include: ['packages/embedded-sim/**/*.test.ts'],
          // A test runs seconds of chip time
          testTimeout: 60_000,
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
        // Tested by the `*-simulator` projects, which run without coverage
        'packages/embedded-sim/**',
        'apps/api/src/services/embedded-tests.ts',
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
