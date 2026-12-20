import { test, expect } from '@playwright/test'

test('compact Home initialization links to the actual complete starter files', async ({ page }) => {
  await page.goto('./')
  const card = page.locator('#how article').last()
  expect(await card.locator('pre code').first().textContent()).not.toContain('<!doctype')
  await card.getByRole('link', { name: 'Copy complete working files' }).click()
  await expect(page).toHaveURL(/#working-starter-files$/)
  const starter = page
    .locator('main pre code')
    .filter({ hasText: '<title>Autocomplete starter</title>' })
  await expect(starter).toBeVisible()
  await expect(starter).toContainText('<!doctype html>')
  await expect(starter).toContainText('window.Autocomplete.newAutocomplete(')
  await expect(starter).toContainText('</html>')
})
