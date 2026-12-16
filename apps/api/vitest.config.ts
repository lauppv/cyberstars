import { configDefaults, defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    name: 'api',
    environment: 'node',
    include: ['src/**/*.test.ts', 'scripts/**/*.test.ts'],
    // Runs in vitest.simulator.config.ts
    exclude: [...configDefaults.exclude, 'src/services/embedded-tests.test.ts'],
    // The same as the other projects' in the root vitest.config.ts
    testTimeout: 30_000,
    // What the config needs at import, since CI has no .env
    env: {
      DB_USER: 'test',
      DB_HOST: 'localhost',
      DB_NAME: 'test',
      DB_PASSWORD: 'test',
    },
  },
});
