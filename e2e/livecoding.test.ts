import { test, expect } from './fixtures'

test('lists the livestreams and offers more', async ({ page }) => {
  // Act
  await page.goto('/livecoding')

  // Assert
  await expect(page.getByRole('link', { name: 'Testing with Playwright' })).toBeVisible()
  await expect(page.getByText('12 Oct 2026')).toBeVisible()
  await expect(page.getByRole('link', { name: 'View More' })).toHaveAttribute(
    'href',
    'https://example.com/youtube/streams'
  )
})
