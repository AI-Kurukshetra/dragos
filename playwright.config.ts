import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  webServer: {
    command: 'npm run dev -- -p 3001 -H 127.0.0.1',
    url: 'http://127.0.0.1:3001',
    reuseExistingServer: true,
    timeout: 120_000
  },
  use: {
    baseURL: 'http://127.0.0.1:3001',
    headless: true,
    chromiumSandbox: false,
    launchOptions: {
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    }
  }
});
