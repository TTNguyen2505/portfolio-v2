import {expect, test} from '@playwright/test'

test('the menu and footer share localized destinations and keep Contact on the current URL', async ({page}) => {
    await page.emulateMedia({reducedMotion: 'reduce'})
    for (const locale of ['en', 'vi']) {
        const path = `/${locale}/projects/wordsprint?ref=work`
        await page.goto(path)
        const toggle = page.getByRole('banner').getByRole('button')
        const menu = page.getByRole('banner').getByRole('link')
        const directory = page.locator('nav[aria-labelledby="footer-navigation"]').getByRole('link')
        await toggle.press('Enter')
        await expect(menu).toHaveCount(4)
        await expect(directory).toHaveText(await menu.allTextContents())
        for (const [index, href] of [`/${locale}`, `/${locale}/projects`, `/${locale}/about`, '#contact'].entries()) {
            await expect(menu.nth(index)).toHaveAttribute('href', href)
            await expect(directory.nth(index)).toHaveAttribute('href', href)
        }
        await expect(menu.nth(1)).toHaveAttribute('aria-current', 'page')
        await menu.last().press('Enter')
        await expect(page).toHaveURL(`${path}#contact`)
        await expect(toggle).toHaveAttribute('aria-expanded', 'false')
        await toggle.press('Enter')
        await expect(menu.last()).toHaveAttribute('aria-current', 'location')
        await expect(menu.nth(1)).not.toHaveAttribute('aria-current')
        await page.keyboard.press('Escape')
        await expect(toggle).toBeFocused()
    }
})

test('the footer fits both languages and rearranges the directory at tablet width', async ({page}) => {
    for (const locale of ['en', 'vi']) {
        await page.goto(`/${locale}#contact`)
        await page.evaluate(() => document.fonts.ready)
        const footer = page.getByRole('contentinfo')

        for (const width of [320, 390, 768, 1280, 1920]) {
            await page.setViewportSize({width, height: 1024})
            const mobile = width < 768
            const [identity, navigation, profiles] = await footer
                .getByRole('heading', {level: 3})
                .evaluateAll((headings) => headings.map((heading) => heading.getBoundingClientRect()))
            expect(identity.left).toBe((await page.locator('.hero-gallery-section').boundingBox())?.x)
            expect(navigation.top).toBe(profiles.top)
            expect(navigation.left).toBeLessThan(profiles.left)
            if (mobile) {
                expect(identity.top).toBeLessThan(navigation.top)
                expect(identity.left).toBe(navigation.left)
            } else {
                expect(identity.top).toBe(navigation.top)
                expect(identity.left).toBeLessThan(navigation.left)
            }
            const lines = await footer
                .getByRole('heading', {level: 2})
                .evaluate((heading) =>
                    Math.round(
                        heading.getBoundingClientRect().height / parseFloat(getComputedStyle(heading).lineHeight)
                    )
                )
            expect(lines).toBe(width === 320 ? 3 : 2)
            await expect(footer.locator('time')).toBeVisible({visible: !mobile})
            expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
        }
    }
})

test('keyboard navigation keeps Contact and Back to top on the current project', async ({page}) => {
    await page.emulateMedia({reducedMotion: 'reduce'})
    await page.goto('/en/projects/wordsprint')
    await page.getByRole('button', {name: 'Open menu'}).press('Enter')
    await page.locator('header').getByRole('link', {name: 'Contact'}).press('Enter')
    await expect(page).toHaveURL('/en/projects/wordsprint#contact')
    const footer = page.getByRole('contentinfo')
    await expect(footer).toBeInViewport()

    await page.getByRole('tab', {name: 'VI'}).press('Enter')
    await expect(page).toHaveURL('/vi/projects/wordsprint#contact')
    await expect(footer).toBeInViewport()
    await expect(footer.getByRole('link', {name: 'Dự án'})).toHaveAttribute('href', '/vi/projects')
    await expect(footer.getByRole('link', {name: 'Giới thiệu'})).toHaveAttribute('href', '/vi/about')
    await expect(footer.getByRole('link', {name: 'Email'})).toHaveAttribute('href', /^mailto:/)
    await expect(footer.getByRole('link', {name: 'GitHub'})).toHaveAttribute('href', /^https:\/\/github\.com\//)

    const backToTop = footer.getByRole('link', {name: 'Lên đầu trang'})
    await backToTop.press('Tab')
    await expect(footer.getByRole('link', {name: 'Trang chủ', exact: true})).toBeFocused()
    await page.keyboard.press('Shift+Tab')
    await expect(backToTop).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL('/vi/projects/wordsprint#top')
    await expect(page.getByRole('heading', {level: 1})).toBeInViewport()
})
