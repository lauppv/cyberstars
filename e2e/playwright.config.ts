import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  globalSetup: './global-setup.ts',
  testDir: './tests',
  timeout: 60_000,
  // None: a test that passes only the second time has a cause to find
  retries: 0,
  workers: 1,
  reporter: [['html', { open: 'never' }], ['list']],
  use: {
    baseURL: 'http://localhost:5173',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'browser',
      use: { ...devices['Desktop Chrome'] },
      testMatch: /\/(auth|support|courses|profile|fonts|laniakea|web-lesson)\.spec\.ts$/,
    },
    {
      name: 'docker',
      use: {
        ...devices['Desktop Chrome'],
        // WebGL for the embedded rover's 3D scene (#754) on the CPU: without a
        // GPU the headless shell's default path can lose the context at once
        launchOptions: { args: ['--use-angle=swiftshader'] },
      },
      testMatch: /\/code-.*\.spec\.ts$/,
    },
  ],
  webServer: {
    command: 'dotenv -e .env.test -- npm run dev',
    url: 'http://localhost:5173',
    reuseExistingServer: !process.env.CI,
    // Up in about 10 s on CI, but a busy runner once took over 30
    timeout: 120_000,
    env: { NODE_ENV: 'test' },
  },
});
