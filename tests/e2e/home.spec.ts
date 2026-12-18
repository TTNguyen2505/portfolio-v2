import AxeBuilder from '@axe-core/playwright'
import {expect, test} from '@playwright/test'

for (const [locale, greeting] of Object.entries({vi: 'Xin chào.', en: 'Hello.'})) {
    test(`/${locale} has the correct language and no automated WCAG A/AA violations`, async ({page}) => {
        await page.goto(`/${locale}`)
        await expect(page.locator('html')).toHaveAttribute('lang', locale)
        await expect(page.getByRole('heading', {level: 1, name: greeting})).toBeVisible()

        const {violations} = await new AxeBuilder({page})
            .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
            .analyze()

        expect(violations).toEqual([])
    })
}

test('opens in Vietnamese and switches languages in both directions', async ({page}) => {
    await page.goto('/')
    await expect(page).toHaveURL('/vi')

    await page.getByRole('link', {name: 'English'}).click()
    await expect(page).toHaveURL('/en')
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')

    await page.getByRole('link', {name: 'Tiếng Việt'}).click()
    await expect(page).toHaveURL('/vi')
    await expect(page.locator('html')).toHaveAttribute('lang', 'vi')
})

test('renders the Foundations section in both languages and at mobile size', async ({page}) => {
    for (const [locale, eyebrow, heading, pillarHeading] of [
        ['en', 'Technical Foundations', 'Built from Core Principles', 'Low-Level Systems & Algorithms'],
        ['vi', 'Nền tảng kỹ thuật', 'Xây dựng từ gốc rễ khoa học máy tính', 'Hệ thống tầng thấp & Giải thuật']
    ] as const) {
        await page.setViewportSize({width: 390, height: 884})
        await page.goto(`/${locale}`)
        await expect(page.locator('#foundations')).toBeVisible()
        await expect(page.getByRole('heading', {level: 2, name: heading})).toBeVisible()
        await expect(page.locator('#foundations').getByText(eyebrow)).toBeVisible()
        await expect(page.getByRole('heading', {level: 3, name: pillarHeading})).toBeVisible()
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390)
    }
})

test('keeps the Foundations pillar heading at the Stitch type size', async ({page}) => {
    await page.goto('/en')

    await page.setViewportSize({width: 390, height: 884})
    const mobileHeading = page.getByRole('heading', {level: 3, name: 'Low-Level Systems & Algorithms'})
    await expect(mobileHeading).toHaveCSS('font-size', '26px')
    await expect(mobileHeading).toHaveCSS('line-height', '34px')

    await page.setViewportSize({width: 1280, height: 1024})
    await expect(mobileHeading).toHaveCSS('font-size', '36px')
    await expect(mobileHeading).toHaveCSS('line-height', '44px')
})

test('returns 404 for an unsupported locale', async ({request}) => {
    const response = await request.get('/fr')
    expect(response.status()).toBe(404)
})
