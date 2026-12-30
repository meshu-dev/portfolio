import { defineConfig, devices } from '@playwright/test'

const sitePort = 4331
const apiPort = 4332
const siteUrl = `http://127.0.0.1:${sitePort}`
const apiUrl = `http://127.0.0.1:${apiPort}`

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: { baseURL: siteUrl, trace: 'retain-on-failure' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  // Started in this order: the build reads the site's content from the API
  webServer: [
    {
      command: 'node e2e/mockApi.mjs',
      url: `${apiUrl}/portfolio`,
      env: { MOCK_API_PORT: String(apiPort) },
      reuseExistingServer: false
    },
    {
      // --envName e2e keeps the build apart from .nuxt and .output (see nuxt.config.ts)
      command: 'npx nuxt build --envName e2e && node .output-e2e/server/index.mjs',
      url: siteUrl,
      // These override .env
      env: {
        HOST: '127.0.0.1',
        PORT: String(sitePort),
        NITRO_PRESET: 'node-server',
        NUXT_PUBLIC_PORTFOLIO_API_URL: apiUrl,
        NUXT_PUBLIC_CV_URL: 'https://example.com/cv',
        PORTFOLIO_API_EMAIL: 'e2e@example.com',
        PORTFOLIO_API_PASSWORD: 'not-a-real-password',
        CLOUDFLARE_TURNSTILE_SITE_KEY: '1x00000000000000000000AA',
        CLOUDFLARE_TURNSTILE_SECRET_KEY: '1x0000000000000000000000000000000AA'
      },
      reuseExistingServer: false,
      timeout: 240_000
    }
  ]
})
