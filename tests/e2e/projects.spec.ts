import AxeBuilder from '@axe-core/playwright'
import {expect, test} from '@playwright/test'

const projects = [
    ['bmp24-processor', 'BMP24 Processor'],
    ['wordsprint', 'WordSprint'],
    ['personal-portfolio', 'Portfolio']
] as const

for (const locale of ['en', 'vi'] as const) {
    test(`/${locale}/projects lists all projects and direct detail URLs render`, async ({page}) => {
        await page.goto(`/${locale}/projects`)
        await expect(page.locator('main h1')).toBeVisible()

        for (const [slug, title] of projects) {
            await page.goto(`/${locale}/projects`)
            await expect(page.getByRole('link', {name: new RegExp(title)})).toBeVisible()
            const response = await page.goto(`/${locale}/projects/${slug}`)
            expect(response?.status()).toBe(200)
            await expect(page.locator('html')).toHaveAttribute('lang', locale)
            await expect(page.getByRole('heading', {level: 1, name: title})).toBeVisible()
        }
    })
}

test('projects detail navigation keeps the locale and supports back navigation', async ({page}) => {
    await page.goto('/en/projects/wordsprint')
    await expect(page.getByRole('heading', {level: 1, name: 'WordSprint'})).toBeVisible()

    const openMenu = page.getByRole('button', {name: 'Open menu'})
    if (await openMenu.isVisible()) await openMenu.click()
    await page.locator('button:visible').filter({hasText: /^VI$/}).click()
    await expect(page).toHaveURL('/vi/projects/wordsprint')
    await expect(page.locator('html')).toHaveAttribute('lang', 'vi')
    await expect(page.getByRole('heading', {level: 1, name: 'WordSprint'})).toBeVisible()

    await page.getByRole('link', {name: 'Quay lại danh sách dự án'}).click()
    await expect(page).toHaveURL('/vi/projects')
})

test('Projects header centers the reticle, dynamic count, and intro without overflow in both languages', async ({
    page
}) => {
    for (const [locale, expectedTitle, expectedSubtitle] of [
        ['en', 'Projects', 'From Low-Level Systems to Modern Applications'],
        ['vi', 'Dự án', 'Từ hệ thống tầng thấp đến ứng dụng hiện đại']
    ] as const) {
        await page.goto(`/${locale}/projects`)
        await page.evaluate(() => document.fonts.ready)
        const section = page.locator('#projects-header')
        await expect(section.getByRole('heading', {level: 1})).toHaveText(expectedTitle)
        await expect(section.getByText('03', {exact: true})).toBeVisible()
        await expect(section.getByText(expectedSubtitle)).toBeVisible()

        for (const [width, ringSize] of [
            [320, 256],
            [390, 256],
            [768, 336],
            [1024, 384],
            [1280, 384],
            [1920, 384]
        ]) {
            await page.setViewportSize({width, height: 1024})
            const leadingRatio = await section.getByRole('heading', {level: 1}).evaluate((element) => {
                const style = getComputedStyle(element)
                return parseFloat(style.lineHeight) / parseFloat(style.fontSize)
            })
            expect(leadingRatio).toBeCloseTo(locale === 'vi' ? 1.6 : 1.2, 2)

            const ringBox = await section.locator('header > svg').evaluate((svg) => svg.getBoundingClientRect())
            expect(Math.round(ringBox.width)).toBe(ringSize)
            expect(Math.round(ringBox.height)).toBe(ringSize)
            expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
        }
    }
})

test('unknown project slugs return 404 and project detail has no automated WCAG A/AA violations', async ({
    page,
    request
}) => {
    const unknown = await request.get('/en/projects/not-a-real-project')
    expect(unknown.status()).toBe(404)

    await page.goto('/en/projects/personal-portfolio')
    const {violations} = await new AxeBuilder({page})
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze()
    expect(violations).toEqual([])
})
