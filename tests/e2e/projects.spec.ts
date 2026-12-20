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

    await page.getByRole('tab', {name: 'VI'}).first().click()
    await expect(page).toHaveURL('/vi/projects/wordsprint', {timeout: 15000})
    await expect(page.locator('html')).toHaveAttribute('lang', 'vi')
    await expect(page.getByRole('heading', {level: 1, name: 'WordSprint'})).toBeVisible()

    await page.getByRole('link', {name: 'Quay lại danh sách dự án'}).click()
    await expect(page).toHaveURL('/vi/projects#wordsprint')
})

test('projects sticky showcase syncs URL hash and dedicated preview pages render without WCAG violations', async ({
    page
}) => {
    await page.goto('/en/projects#wordsprint')
    await expect(page.locator('#wordsprint').getByText('Selected').first()).toBeVisible()

    await page.goto('/en/projects/wordsprint/preview')
    await expect(page.getByRole('heading', {level: 1, name: 'WordSprint'})).toBeVisible()

    const {violations} = await new AxeBuilder({page})
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze()
    expect(violations).toEqual([])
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
