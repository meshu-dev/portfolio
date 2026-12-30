import { test, expect } from './fixtures'

test('shows the intro, site links and last coding session on the home page', async ({ page }) => {
  // Act
  await page.goto('/')

  // Assert
  await expect(page.getByRole('heading', { level: 1 })).toHaveText("Hello, I'm Test Person")
  await expect(page.getByRole('link', { name: 'YouTube' })).toHaveAttribute('href', 'https://example.com/youtube')
  await expect(page.getByRole('link', { name: 'View CV' })).toHaveAttribute('href', 'https://example.com/cv')
  await expect(page.getByRole('link', { name: 'Last coding session' })).toBeVisible()
})
