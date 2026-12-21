import AxeBuilder from '@axe-core/playwright'
import {expect, test} from '@playwright/test'
import {profile} from '@/content/profile'

test('the CV action reflects availability and quick contacts match the footer', async ({page}) => {
    for (const locale of ['en', 'vi']) {
        await page.goto(`/${locale}`)
        const hero = page.getByRole('main')
        const footer = page.getByRole('contentinfo')
        if (profile.social.resume) {
            await expect(hero.getByRole('link', {name: /CV/})).toHaveAttribute('href', profile.social.resume)
            await expect(footer.getByRole('link', {name: /Resume|CV/})).toHaveAttribute('href', profile.social.resume)
        } else {
            const cv = hero.getByRole('button', {name: /CV/})
            await expect(cv).toBeDisabled()
            await expect(cv).toHaveAttribute('type', 'button')
            await expect(hero.getByRole('link', {name: /CV/})).toHaveCount(0)
            await expect(footer.getByRole('link', {name: /Resume|CV/})).toHaveCount(0)
        }
        for (const section of [hero, footer]) {
            const email = section.getByRole('link', {name: 'Email'})
            const github = section.getByRole('link', {name: 'GitHub'})
            await expect(email).toHaveAttribute('href', `mailto:${profile.email}`)
            await expect(email).not.toHaveAttribute('target')
            await expect(github).toHaveAttribute('href', profile.social.github)
            await expect(github).toHaveAttribute('target', '_blank')
            await expect(github).toHaveAttribute('rel', /noreferrer/)
        }
    }
})

for (const [locale, greeting] of Object.entries({
    vi: 'Xin chào, tôi là Trần Trọng Nguyên',
    en: "Hi, I'm Nathan Tran"
})) {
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

    const openMenu = page.getByRole('button', {name: 'Mở menu'})
    if (await openMenu.isVisible()) await openMenu.click()
    await page.locator('button:visible').filter({hasText: /^EN$/}).click()
    await expect(page).toHaveURL('/en')
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')

    const openEnglishMenu = page.getByRole('button', {name: 'Open menu'})
    if (await openEnglishMenu.isVisible()) await openEnglishMenu.click()
    await page.locator('button:visible').filter({hasText: /^VI$/}).click()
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

test('keeps the Foundations diagram above its caption at each wireframe width', async ({page}) => {
    for (const locale of ['vi', 'en']) {
        await page.goto(`/${locale}`)
        await page.locator('main a[href="#foundations"]').press('Enter')
        await expect(page).toHaveURL(`/${locale}#foundations`)
        const panel = page.locator('#foundations article')
        await expect(panel).toBeInViewport()
        await panel.locator('img').evaluate((image: HTMLImageElement) => image.decode())

        for (const [width, panelWidth, minHeight] of [
            [320, 288, 360],
            [390, 358, 360],
            [768, 720, 420],
            [1280, 1104, 480],
            [1920, 1104, 480]
        ]) {
            await page.setViewportSize({width, height: 1024})
            const bounds = await panel.boundingBox()
            expect(bounds?.width).toBe(panelWidth)
            expect(bounds?.height).toBeGreaterThanOrEqual(minHeight)
            expect(bounds?.x).toBe((width - panelWidth) / 2)
            const [diagram, description, heading] = await panel
                .locator('img, p, h3')
                .evaluateAll((elements) => elements.map((element) => element.getBoundingClientRect()))
            expect(diagram.bottom).toBeLessThan(description.top)
            expect(description.bottom).toBeLessThan(heading.top)
            expect(heading.left).toBe(description.left)
            expect(await panel.evaluate((element) => element.scrollWidth)).toBe(panelWidth)
        }
    }
})

test('renders Featured Projects in both languages and navigates to the matching detail', async ({page}) => {
    for (const [locale, eyebrow, heading, inspectLabel] of [
        ['en', 'Selected Work', 'Featured Projects', 'Inspect architecture & role'],
        ['vi', 'Dự án tiêu biểu', 'Dự án nổi bật', 'Xem kiến trúc & vai trò']
    ] as const) {
        await page.setViewportSize({width: 390, height: 884})
        await page.goto(`/${locale}`)

        await expect(page.locator('#featured-projects')).toBeVisible()
        await expect(page.getByRole('heading', {level: 2, name: heading})).toBeVisible()
        await expect(page.locator('#featured-projects').getByText(eyebrow)).toBeVisible()
        await expect(page.getByRole('heading', {level: 3, name: 'BMP24 Processor'})).toBeVisible()
        await expect(page.locator('#featured-projects button').filter({hasText: 'WordSprint'})).toBeVisible()
        await expect(page.locator('#featured-projects button').filter({hasText: 'Portfolio'})).toBeVisible()
        const mainCard = await page.locator('#featured-projects article').boundingBox()
        expect(mainCard?.width).toBe(264)
        await expect(page.locator('#featured-projects article')).toHaveCSS('background-color', 'rgb(216, 214, 210)')
        const deckButtons = page.locator('#featured-projects button')
        const leftCard = await deckButtons.nth(0).boundingBox()
        const rightCard = await deckButtons.nth(1).boundingBox()
        expect(leftCard?.width).toBeGreaterThan(120)
        expect(rightCard?.width).toBeGreaterThan(120)
        expect(leftCard?.x).toBeLessThan(16)
        expect((rightCard?.x ?? 0) + (rightCard?.width ?? 0)).toBeGreaterThan(374)
        await expect(page.locator('#featured-projects').getByRole('link', {name: inspectLabel})).toHaveAttribute(
            'href',
            `/${locale}/projects/bmp24-processor`
        )
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390)
    }

    await page.setViewportSize({width: 320, height: 884})
    await page.goto('/vi')
    const narrowMainCard = await page.locator('#featured-projects article').boundingBox()
    expect(narrowMainCard?.width).toBe(264)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)

    await page.goto('/en')
    await page.locator('#featured-projects').getByRole('link', {name: 'Inspect architecture & role'}).click()
    await expect(page).toHaveURL('/en/projects/bmp24-processor')
    await expect(page.getByRole('heading', {level: 1, name: 'BMP24 Processor'})).toBeVisible()
})

test('matches Featured Projects wireframe dimensions at mobile, tablet, and desktop widths', async ({page}) => {
    await page.goto('/vi')

    for (const [width, cardWidth, previewHeight, sideWidth, sideHeight] of [
        [390, 264, 160, 112, 240],
        [768, 576, 260, 160, 300],
        [1280, 768, 300, 256, 340]
    ]) {
        await page.setViewportSize({width, height: 1024})

        const dimensions = await page.locator('#featured-projects').evaluate((section) => {
            const article = section.querySelector('article')
            const preview = article?.querySelector<HTMLElement>('[role="img"]')
            const sideCards = section.querySelectorAll('button')

            return {
                cardWidth: article?.offsetWidth,
                previewHeight: preview?.offsetHeight,
                sideCards: Array.from(sideCards, (card) => ({
                    width: card.offsetWidth,
                    height: card.offsetHeight,
                    writingMode: getComputedStyle(card.querySelector('span:last-child')!).writingMode
                }))
            }
        })

        expect(dimensions.cardWidth).toBe(cardWidth)
        expect(dimensions.previewHeight).toBe(previewHeight)
        expect(dimensions.sideCards).toEqual([
            {width: sideWidth, height: sideHeight, writingMode: 'horizontal-tb'},
            {width: sideWidth, height: sideHeight, writingMode: 'horizontal-tb'}
        ])
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    }
})

test('applies design-system type scale, Vietnamese leading, and panel surface to Foundations', async ({page}) => {
    await page.goto('/en')
    await expect(page.locator('#foundations article')).toHaveCSS('background-color', 'rgb(234, 234, 234)')

    for (const [width, base, ratio] of [
        [390, 16, 1.25],
        [1280, 20, 1.414]
    ] as const) {
        await page.setViewportSize({width, height: 900})
        for (const [level, step, expectedLeading] of [
            [2, 4, 1.2],
            [3, 2, 1.3]
        ] as const) {
            const metrics = await page.locator(`#foundations h${level}`).evaluate((element) => {
                const style = getComputedStyle(element)
                return {size: parseFloat(style.fontSize), height: parseFloat(style.lineHeight)}
            })
            expect(metrics.size).toBeCloseTo(base * ratio ** step, 2)
            expect(metrics.height / metrics.size).toBeCloseTo(expectedLeading, 2)
        }
    }

    await page.goto('/vi')
    for (const level of [2, 3] as const) {
        const leading = await page.locator(`#foundations h${level}`).evaluate((element) => {
            const style = getComputedStyle(element)
            return parseFloat(style.lineHeight) / parseFloat(style.fontSize)
        })
        expect(leading).toBeCloseTo(1.6, 2)
    }
})

test('returns 404 for an unsupported locale', async ({request}) => {
    const response = await request.get('/fr')
    expect(response.status()).toBe(404)
})
