import { test, expect } from '@playwright/test'

test('desktop scroll pins the gallery, moves its track, and keeps profile controls reachable', async ({
  page,
  isMobile
}) => {
  test.skip(isMobile, 'Phones intentionally keep native horizontal scrolling')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      if (type.startsWith('webgl')) return null
      return original.call(this, type, ...args)
    }
  })
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto('/')
  await expect(page.locator('.loading-screen')).toHaveCount(0)
  await expect(page.locator('.hero-art')).toHaveCSS('opacity', '1')
  await expect(page.locator('.floating-member').first()).toHaveCSS('opacity', '1')
  await expect(page.locator('.pin-spacer')).toHaveCount(1)
  const range = await page.evaluate(() => {
    const spacer = document.querySelector('.pin-spacer')
    const area = document.querySelector('.members-pin-area')
    return {
      start: spacer.getBoundingClientRect().top + scrollY - 88,
      distance: spacer.offsetHeight - area.offsetHeight
    }
  })
  await page.evaluate(
    (range) => window.scrollTo({ top: range.start + range.distance * 0.5, behavior: 'instant' }),
    range
  )
  await expect
    .poll(() =>
      page.locator('.members-pin-area').evaluate((el) => Math.round(el.getBoundingClientRect().top))
    )
    .toBe(88)
  await expect
    .poll(() =>
      page
        .locator('.members-track')
        .evaluate((el) => new DOMMatrixReadOnly(getComputedStyle(el).transform).m41)
    )
    .toBeLessThan(-100)
  await expect(page.getByRole('button', { name: 'Next members', exact: true })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Previous members', exact: true })).toBeVisible()
  await page.evaluate(
    (range) => window.scrollTo({ top: range.start + range.distance, behavior: 'instant' }),
    range
  )
  await expect(page.getByRole('button', { name: 'Next members', exact: true })).toBeDisabled()
  await expect
    .poll(() =>
      page
        .locator('.member-card')
        .last()
        .evaluate((el) => el.getBoundingClientRect().bottom)
    )
    .toBeLessThan(900)
  await page.getByRole('button', { name: "Explore DAVOUNG's profile", exact: true }).click()
  await expect(page.getByRole('dialog').locator('h2')).toContainText('DAVOUNG')
  await page.keyboard.press('Escape')
  expect(errors).toEqual([])
})
