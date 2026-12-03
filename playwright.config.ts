import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: false,
  use: {
    ...devices['Desktop Chrome'],
    baseURL: 'http://localhost:5173',
    channel: 'chrome',
    viewport: { width: 360, height: 800 },
  },
  webServer: {
    command: 'npm run dev -- --host localhost --port 5173',
    port: 5173,
    reuseExistingServer: !process.env.CI,
  },
});
