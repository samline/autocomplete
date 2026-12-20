import { test, expect } from '@playwright/test'

test('city suggestions fit beside the field when a keyboard leaves only one row', async ({
  page,
}) => {
  await page.setViewportSize({ width: 900, height: 450 })
  await page.goto('examples/')
  const field = page.locator('#preview-city')
  await field.scrollIntoViewIfNeeded()
  await field.fill('lon')
  const root = page.locator('[data-preview="basic"]')
  const option = root.getByRole('option').first()
  await expect(option).toBeVisible()
  const resize = async (height: number, offsetTop: number) =>
    page.evaluate(
      ({ height, offsetTop }) => {
        const viewport = visualViewport!
        Object.defineProperties(viewport, {
          height: { configurable: true, value: height },
          offsetTop: { configurable: true, value: offsetTop },
        })
        viewport.dispatchEvent(new Event('resize'))
      },
      { height, offsetTop }
    )
  await resize(66, 100)
  await expect(root).toHaveAttribute('data-short-viewport', '')
  await expect
    .poll(async () => {
      const input = await field.boundingBox()
      const row = await option.boundingBox()
      return (
        !!input &&
        !!row &&
        row.x >= input.x + input.width &&
        row.y >= 100 &&
        row.y + row.height <= 166
      )
    })
    .toBe(true)
  const label = await option.innerText()
  await option.click()
  await expect(field).toHaveValue(label.split(',')[0]!)
  await resize(450, 0)
  await expect(root).not.toHaveAttribute('data-short-viewport', '')
  await expect(option).toBeHidden()
})
