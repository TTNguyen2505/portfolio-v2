import {expect, test} from '@playwright/test'

for (const [locale, expectedMessage, expectedLeading] of [
    ['vi', 'Chào mừng đến với portfolio của tôi', 1.6],
    ['en', 'Welcome to my portfolio', 1.2]
] as const) {
    test(`/${locale} renders the dark splash screen, locks scroll, animates out, and unlocks scroll`, async ({
        page
    }) => {
        await page.goto(`/${locale}`, {waitUntil: 'domcontentloaded'})

        const splash = page.locator('.splash-screen')
        const curtain = page.locator('.splash-curtain')
        const message = page.locator('.splash-message')

        await expect(splash).toBeVisible()
        await expect(curtain).toHaveCSS('background-color', 'rgb(31, 30, 28)')
        await expect(curtain).toHaveCSS('opacity', '1')
        await expect(message).toHaveText(expectedMessage)
        await expect(message).toHaveAttribute('aria-label', expectedMessage)
        await expect(message).toHaveCSS('color', 'rgb(244, 244, 244)')
        await expect(message.locator('[data-splash-word]')).toHaveCount(expectedMessage.split(/\s+/).length)

        const leadingRatio = await message.evaluate((element) => {
            const style = getComputedStyle(element)
            return Number.parseFloat(style.lineHeight) / Number.parseFloat(style.fontSize)
        })
        expect(leadingRatio).toBeCloseTo(expectedLeading, 2)

        await expect(page.locator('html')).toHaveCSS('overflow-y', 'hidden')
        await expect(page.locator('body')).toHaveCSS('overflow-y', 'hidden')

        await expect(splash).toHaveCount(0, {timeout: 6000})
        await expect(page.locator('html')).not.toHaveCSS('overflow-y', 'hidden')
        await expect(page.locator('body')).not.toHaveCSS('overflow-y', 'hidden')

        const otherLocale = locale === 'vi' ? 'en' : 'vi'
        await page.getByRole('tab', {name: otherLocale.toUpperCase()}).click()
        await expect(page).toHaveURL(`/${otherLocale}`)
        await expect(splash).toHaveCount(0)
    })
}

test('splash screen is bypassed immediately under reduced motion', async ({page}) => {
    await page.emulateMedia({reducedMotion: 'reduce'})
    await page.goto('/vi')

    await expect(page.locator('.splash-screen')).toHaveCount(0)
    await expect(page.locator('html')).not.toHaveCSS('overflow-y', 'hidden')
    await expect(page.locator('body')).not.toHaveCSS('overflow-y', 'hidden')
})

test('splash screen has no horizontal overflow on narrow mobile viewports', async ({page}) => {
    await page.setViewportSize({width: 320, height: 740})
    await page.goto('/vi', {waitUntil: 'domcontentloaded'})

    await expect(page.locator('.splash-screen')).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
    await expect(page.locator('.splash-screen')).toHaveCount(0, {timeout: 6000})
})
