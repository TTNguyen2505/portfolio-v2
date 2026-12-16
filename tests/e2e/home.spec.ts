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

test('returns 404 for an unsupported locale', async ({request}) => {
    const response = await request.get('/fr')
    expect(response.status()).toBe(404)
})
