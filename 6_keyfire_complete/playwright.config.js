import { defineConfig } from '@playwright/test'

// SLOWMO=1000 waits one second after each step, so that you can watch.
const slowMo = Number(process.env.SLOWMO) || 0

export default defineConfig({
  testDir: './e2e',
  // Not *.test.js or *.spec.js, so that npm test leaves these files alone.
  testMatch: '**/*.e2e.js',
  globalSetup: './e2e/server.js',
  workers: 1,
  timeout: slowMo ? 120_000 : 30_000,
  use: {
    // The Chrome already on this computer. No browser is downloaded.
    channel: 'chrome',
    viewport: { width: 1440, height: 860 },
    launchOptions: { slowMo },
  },
})
