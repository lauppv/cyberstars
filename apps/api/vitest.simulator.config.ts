import { defineConfig } from 'vitest/config';
import api from './vitest.config.js';

// The embedded judge's tests run sketches on the simulator, so they go with its
// own tests in `npm run test:simulator`, without coverage
export default defineConfig({
  test: {
    ...api.test,
    name: 'api-simulator',
    include: ['src/services/embedded-tests.test.ts'],
    exclude: ['**/node_modules/**'],
    testTimeout: 60_000,
  },
});
