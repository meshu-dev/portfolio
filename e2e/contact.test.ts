import { test, expect } from './fixtures'

test.beforeEach(async ({ page }) => {
  // Arrange
  await page.goto('/contact')
  // The form only works once the page has started, which is also when the Turnstile check is drawn
  await expect(page.getByText('Test check passed')).toBeVisible()
})

test('sends a message', async ({ page }) => {
  // Arrange
  await page.getByLabel('Name').fill('Ada Lovelace')
  await page.getByLabel('Email').fill('ada@example.com')
  await page.getByLabel('Message').fill('Hello there')
  const request = page.waitForRequest((sent) => sent.url().endsWith('/contact') && sent.method() === 'POST')

  // Act
  await page.getByRole('button', { name: 'Send message' }).click()

  // Assert
  expect((await request).postDataJSON()).toEqual({
    name: 'Ada Lovelace',
    email: 'ada@example.com',
    message: 'Hello there',
    token: 'e2e-token'
  })
  await expect(page.getByText('The form has been submitted.').first()).toBeVisible()
  await expect(page.getByLabel('Name')).toHaveValue('')
})

test('asks for every field before sending', async ({ page }) => {
  // Act
  await page.getByRole('button', { name: 'Send message' }).click()

  // Assert
  await expect(page.getByText('Required')).toHaveCount(3)
})
