import { test as base, expect } from '@playwright/test'

// Stands in for Cloudflare Turnstile: it passes at once and shows that the widget was drawn
const turnstileScript = `window.turnstile = {
  ready: (callback) => callback(),
  render: (element, options) => {
    element.textContent = 'Test check passed'
    options.callback('e2e-token')
    return 'e2e-widget'
  },
  reset: () => {},
  remove: () => {}
}`

export const test = base.extend({
  page: async ({ page }, use) => {
    // Nothing outside this machine may be reached, so a mistake in the setup cannot send a real message
    await page.route(
      (url) => url.hostname !== '127.0.0.1',
      (route) => route.abort()
    )
    await page.route('https://challenges.cloudflare.com/**', (route) =>
      route.fulfill({ contentType: 'text/javascript', body: turnstileScript })
    )
    await use(page)
  }
})

export { expect }
