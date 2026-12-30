import { test, expect } from './fixtures'

test('shows the content of the about page', async ({ page }) => {
  // Act
  await page.goto('/about')

  // Assert
  await expect(page.getByText('I build example things.')).toBeVisible()
  await expect(page.getByRole('listitem').filter({ hasText: 'TypeScript' })).toBeVisible()
})
