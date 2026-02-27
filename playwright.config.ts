import { defineConfig, devices } from '@playwright/test';
import { config } from 'dotenv';

// Load environment variables
config();

export default defineConfig({
  testDir: './features',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1,
  workers: 1,
  maxFailures: undefined,
  reporter: [
    ['html', { outputFolder: 'reports/playwright-report' }],
    ['json', { outputFile: 'reports/test-results.json' }],
    ['junit', { outputFile: 'reports/junit-results.xml' }]
  ],
  use: {
    baseURL: process.env.BASE_URL || 'https://ccerrts-dev.callthecar.com/',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    headless: process.env.HEADLESS === 'true' || false,
    viewport: process.env.HEADLESS === 'true' ? { width: 1920, height: 1080 } : null,
    ignoreHTTPSErrors: true,
    actionTimeout: 90000,
    navigationTimeout: 180000
  },

  projects: [
    {
      name: process.env.BROWSER === 'firefox' ? 'firefox' : 'chromium',
      use: process.env.BROWSER === 'firefox' 
        ? { ...devices['Desktop Firefox'] }
        : { ...devices['Desktop Chrome'] },
    }
  ],

  webServer: process.env.START_SERVER === 'true' ? {
    command: 'npm run start',
    port: 3000,
  } : undefined,
});