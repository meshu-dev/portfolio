import { test, expect } from './fixtures'

test('lists the projects', async ({ page }) => {
  // Act
  await page.goto('/projects')

  // Assert
  await expect(page.getByRole('heading', { name: 'Example Project' })).toBeVisible()
  await expect(page.getByRole('img', { name: 'Example Project' })).toBeVisible()
})
