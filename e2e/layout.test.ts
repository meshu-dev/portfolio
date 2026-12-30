import { test, expect } from './fixtures'

test('moves between the pages from the header', async ({ page }) => {
  // Arrange
  await page.goto('/')
  const header = page.getByRole('banner')

  for (const [link, heading] of [
    ['About', 'About me'],
    ['Projects', 'Projects'],
    ['Livecoding', 'Livecoding'],
    ['Contact', "Let's connect"]
  ] as const) {
    // Act
    await header.getByRole('link', { name: link, exact: true }).click()

    // Assert
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading)
  }
})

test('opens the menu on a phone screen', async ({ page }) => {
  // Arrange
  await page.setViewportSize({ width: 375, height: 800 })
  await page.goto('/')
  await page.waitForLoadState('networkidle')

  // Act
  await page.getByRole('button', { name: 'Open menu' }).click()
  await page.getByRole('dialog').getByRole('link', { name: 'Projects' }).click()

  // Assert
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Projects')
})
