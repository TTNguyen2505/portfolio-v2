import {expect, test} from '@playwright/test'

test('hides native scrollbars, removes hash URLs, and routes all scrolling through Lenis', async ({page}) => {
    await page.goto('/vi', {waitUntil: 'domcontentloaded'})

    await expect(page.locator('html')).toHaveCSS('scrollbar-width', 'none')
    await expect(page.locator('body')).toHaveCSS('scrollbar-width', 'none')
    await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto')
    await expect(page.locator('html')).toHaveClass(/\blenis\b/)
    await expect(page.locator('html')).toHaveClass(/\blenis-stopped\b/)
    await expect(page.locator('a[href^="#"]')).toHaveCount(0)

    await expect(page.locator('.splash-screen')).toHaveCount(0, {timeout: 6000})
    await expect(page.locator('html')).not.toHaveClass(/\blenis-stopped\b/)

    await page.locator('[data-scroll-target="foundations"]').click()
    await expect.poll(async () => page.evaluate(() => window.scrollY)).toBeGreaterThan(0)
    await expect(page).toHaveURL('/vi')

    await page.locator('footer [data-scroll-target="top"]').click()
    await expect.poll(async () => page.evaluate(() => window.scrollY)).toBe(0)
    await expect(page).toHaveURL('/vi')
})

test('strips incoming hash URLs and keeps Lenis in instant mode under reduced motion', async ({page}) => {
    await page.emulateMedia({reducedMotion: 'reduce'})
    await page.goto('/en#contact')

    await expect(page).toHaveURL('/en')
    await expect(page.locator('html')).toHaveCSS('scrollbar-width', 'none')
    await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto')
    await expect(page.locator('html')).toHaveClass(/\blenis\b/)
    await expect(page.locator('a[href^="#"]')).toHaveCount(0)
})
