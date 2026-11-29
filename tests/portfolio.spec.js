import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

// Exercise the progressive-enhancement path deterministically. The live WebGL
// rendering is separately smoke-tested; these tests do not require a GPU.
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      if (type.startsWith('webgl')) return null
      return original.call(this, type, ...args)
    }
  })
  await page.goto('/')
  await expect(page.locator('.loading-screen')).toHaveCount(0)
})

async function jump(page, id) {
  await page.evaluate((id) => {
    const section = document.getElementById(id)
    window.scrollTo({
      top: section.getBoundingClientRect().top + scrollY - 86,
      behavior: 'instant'
    })
  }, id)
}

async function navigate(page, id, mobile) {
  if (mobile) {
    await page.getByRole('button', { name: 'Open navigation', exact: true }).click()
    await page.locator(`.mobile-nav a[href="#${id}"]`).click()
  } else {
    await page.locator(`.desktop-nav a[href="#${id}"]`).click()
  }
}

test('renders a complete, responsive frontend with graceful WebGL fallback', async ({ page }) => {
  await expect(page).toHaveTitle('SITAHT® — Creative Developer Team')
  await expect(page.locator('h1')).toContainText('SITAHT')
  await expect(page.locator('.scene-fallback')).toHaveCount(2)
  await expect(page.locator('.member-card')).toHaveCount(5)
  await expect(page.locator('.skill-node')).toHaveCount(16)
  await expect(page.locator('.workflow-step')).toHaveCount(5)
  await expect(page.locator('.project-card')).toHaveCount(5)
  await expect(page.locator('.pin-spacer')).toHaveCount(0)
  const hasOverflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)
  expect(hasOverflow).toBe(false)
})

test('all main navigation destinations work', async ({ page, isMobile }) => {
  for (const id of ['about', 'members', 'skills', 'projects', 'home']) {
    await navigate(page, id, isMobile)
    await expect(page).toHaveURL(new RegExp(`#${id}$`))
    if (id === 'home') await expect.poll(() => page.evaluate(() => scrollY)).toBe(0)
    else
      await expect
        .poll(() =>
          page.locator(`#${id}`).evaluate((el) => Math.round(el.getBoundingClientRect().top))
        )
        .toBe(86)
    await expect(page.locator('.mobile-nav')).toHaveCount(0)
  }
})

test('hero CTAs, gallery controls, and all five member dialogs work', async ({ page }) => {
  const names = ['SITAHT', 'MEY MEY', 'PANITH', 'REAKA', 'DAVOUNG']
  for (let index = 0; index < names.length; index++) {
    const trigger = page.locator(`.floating-member--${index + 1}`)
    await trigger.click()
    const dialog = page.getByRole('dialog')
    await expect(dialog.locator('h2')).toContainText(names[index])
    await expect(dialog.locator('.skill-tags > span')).not.toHaveCount(0)
    await expect(dialog.locator('.personality-tags > span')).toHaveCount(3)
    await expect(page.locator('body')).toHaveCSS('overflow', 'hidden')
    await page.keyboard.press('Escape')
    await expect(dialog).toHaveCount(0)
    await expect(trigger).toBeFocused()
  }
  await page.getByRole('link', { name: 'Explore our team', exact: true }).click()
  await expect(page).toHaveURL(/#members$/)
  await page.getByRole('button', { name: 'Next members', exact: true }).click()
  await expect
    .poll(() => page.locator('.members-viewport').evaluate((el) => el.scrollLeft))
    .toBeGreaterThan(0)
  await expect(page.getByRole('button', { name: 'Previous members', exact: true })).toBeEnabled()
  await page.getByRole('button', { name: 'Previous members', exact: true }).click()
  await expect
    .poll(() => page.locator('.members-viewport').evaluate((el) => el.scrollLeft))
    .toBeLessThan(2)
})

test('skill categories filter correctly and skill details are interactive', async ({ page }) => {
  await jump(page, 'skills')
  for (const [name, count] of [
    ['Frontend', 5],
    ['Backend', 3],
    ['Database', 2],
    ['Design', 3],
    ['Tools', 3],
    ['All skills', 16]
  ]) {
    const button = page
      .locator('.skill-filters')
      .getByRole('button', { name: new RegExp(`^${name}`) })
    await button.click()
    await expect(button).toHaveAttribute('aria-pressed', 'true')
    await expect(page.locator('.skill-node-position:not(.is-filtered)')).toHaveCount(count)
  }
  await page.locator('.skill-node').filter({ hasText: 'Vue.js' }).click()
  await expect(page.locator('.insight-copy h3')).toHaveText('Vue.js')
  await expect(page.locator('.insight-copy')).toContainText('progressive framework')
  await page.getByRole('button', { name: 'Close skill details', exact: true }).click()
  await expect(page.locator('.skill-insight')).toContainText('Click a skill to explore.')
})

test('all project previews open, tabs work with keyboard, and dialogs trap focus', async ({
  page
}) => {
  const titles = [
    'Campus Flow',
    'Objects of Everyday',
    'The Student Exchange',
    'Beyond the Ordinary',
    'A Little More Focus'
  ]
  await jump(page, 'projects')
  for (let index = 0; index < titles.length; index++) {
    const trigger = page.locator('.project-view-link').nth(index)
    await trigger.click()
    const dialog = page.getByRole('dialog')
    await expect(dialog.locator('h2')).toContainText(titles[index])
    await expect(dialog.locator('.project-features > span')).toHaveCount(4)
    await page.keyboard.press('Shift+Tab')
    await expect(dialog.getByRole('button', { name: 'Back to all projects' })).toBeFocused()
    await page.keyboard.press('Tab')
    await expect(dialog.locator('.dialog-close')).toBeFocused()
    await dialog.getByRole('tab', { name: 'Team & process' }).click()
    await expect(dialog.locator('[role="tabpanel"]')).toContainText('The challenge')
    await page.keyboard.press('ArrowLeft')
    await expect(dialog.getByRole('tab', { name: 'Overview' })).toHaveAttribute(
      'aria-selected',
      'true'
    )
    await page.keyboard.press('Escape')
    await expect(dialog).toHaveCount(0)
    await expect(trigger).toBeFocused()
  }
})

test('ending contains all members and returns to the beginning', async ({ page }) => {
  await jump(page, 'together')
  await expect(page.locator('.finale-members > button')).toHaveCount(5)
  await page.getByRole('link', { name: 'Back to the beginning', exact: true }).click()
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0)
})

test('mobile menu closes with Escape and restores scrolling', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Mobile-specific menu behavior')
  await page.getByRole('button', { name: 'Open navigation', exact: true }).click()
  await expect(page.locator('.mobile-nav')).toBeVisible()
  await expect(page.locator('body')).toHaveCSS('overflow', 'hidden')
  await page.keyboard.press('Escape')
  await expect(page.locator('.mobile-nav')).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'Open navigation', exact: true })).toBeFocused()
  await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden')
})

test('passes the automated WCAG 2 AA page audit', async ({ page }) => {
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
    .analyze()
  expect(results.violations).toEqual([])
})
