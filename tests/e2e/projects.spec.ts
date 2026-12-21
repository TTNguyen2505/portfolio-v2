import AxeBuilder from '@axe-core/playwright'
import {expect, test} from '@playwright/test'

const projects = [
    ['bmp24-processor', 'BMP24 Processor'],
    ['wordsprint', 'WordSprint'],
    ['personal-portfolio', 'Portfolio']
] as const

test('project actions stay consistent from Home to the dialog and detail page', async ({page}) => {
    await page.emulateMedia({reducedMotion: 'reduce'})
    for (const [locale, all, source, details] of [
        ['en', 'View all projects', 'View source code', 'Open project page'],
        ['vi', 'Xem tất cả dự án', 'Xem mã nguồn', 'Mở trang dự án']
    ]) {
        await page.goto(`/${locale}`)
        await page.getByRole('link', {name: all}).press('Enter')
        await expect(page).toHaveURL(`/${locale}/projects`)
        await page.getByRole('button', {name: /Portfolio/}).press('Enter')
        const dialog = page.getByRole('dialog', {name: 'Portfolio'})
        const sourceLink = dialog.getByRole('link', {name: source})
        await expect(sourceLink).toHaveAttribute('href', 'https://github.com/TTNguyen2505/portfolio-v2')
        await expect(sourceLink).toHaveAttribute('target', '_blank')
        await expect(sourceLink).toHaveAttribute('rel', /noreferrer/)
        await expect(sourceLink).toHaveCSS('background-color', 'rgb(104, 64, 255)')
        const openPage = dialog.getByRole('link', {name: details})
        await expect(openPage).toHaveCSS('background-color', 'rgb(255, 255, 255)')
        await openPage.press('Enter')
        await expect(page).toHaveURL(`/${locale}/projects/personal-portfolio`)
        const pageSource = page.getByRole('main').getByRole('link', {name: source})
        await expect(pageSource).toHaveAttribute('href', 'https://github.com/TTNguyen2505/portfolio-v2')
        await expect(pageSource).toHaveCSS('background-color', 'rgb(104, 64, 255)')
    }
})

for (const locale of ['en', 'vi'] as const) {
    test(`/${locale}/projects lists all projects and direct detail URLs render`, async ({page}) => {
        await page.goto(`/${locale}/projects`)
        await expect(page.locator('main h1')).toBeVisible()

        for (const [slug, title] of projects) {
            await page.goto(`/${locale}/projects`)
            await expect(page.getByRole('button', {name: new RegExp(title)})).toBeVisible()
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

test('project thumbnails open localized detail dialogs and Escape restores focus', async ({page}) => {
    for (const [locale, actionLabel] of [
        ['en', 'Open project details'],
        ['vi', 'Mở chi tiết dự án']
    ] as const) {
        await page.goto(`/${locale}/projects`)

        for (const [slug, title] of projects) {
            const thumbnail = page.getByRole('button', {name: `${actionLabel}: ${title}`})
            await thumbnail.click()

            const dialog = page.getByRole('dialog', {name: title})
            await expect(dialog).toBeVisible()
            await expect(dialog.getByRole('heading', {level: 2, name: title})).toBeVisible()
            await expect(
                dialog.getByRole('link', {name: locale === 'en' ? 'Open project page' : 'Mở trang dự án'})
            ).toHaveAttribute('href', `/${locale}/projects/${slug}`)

            await page.keyboard.press('Escape')
            await expect(dialog).not.toBeVisible()
            await expect(thumbnail).toBeFocused()
        }
    }
})

test('project detail dialog closes when the backdrop is clicked', async ({page}) => {
    await page.goto('/en/projects')
    await page.getByRole('button', {name: 'Open project details: BMP24 Processor'}).click()

    const dialog = page.getByRole('dialog', {name: 'BMP24 Processor'})
    await expect(dialog).toBeVisible()
    await dialog.click({position: {x: 8, y: 8}})
    await expect(dialog).not.toBeVisible()
})

test('project detail dialog stacks tablet details and uses a single-line desktop title', async ({page}) => {
    await page.setViewportSize({width: 1280, height: 1024})
    await page.goto('/en/projects')
    await page.getByRole('button', {name: 'Open project details: BMP24 Processor'}).click()

    const dialog = page.getByRole('dialog', {name: 'BMP24 Processor'})
    await expect(dialog).toBeVisible()
    const architecture = dialog.getByRole('heading', {name: 'Architecture Highlights'}).locator('xpath=..')
    const role = dialog.getByRole('heading', {name: 'My Role'}).locator('xpath=..')

    await page.setViewportSize({width: 390, height: 951})
    await expect(dialog.getByText('24-Bit BMP CLI · Academic Team Project', {exact: true})).toBeVisible()

    await page.setViewportSize({width: 768, height: 1024})
    const tabletPositions = await Promise.all([
        architecture.evaluate((element) => element.getBoundingClientRect().top),
        role.evaluate((element) => element.getBoundingClientRect().top)
    ])
    expect(tabletPositions[1]).toBeGreaterThan(tabletPositions[0])

    await page.setViewportSize({width: 1280, height: 1024})
    const desktopPositions = await Promise.all([
        architecture.evaluate((element) => element.getBoundingClientRect().top),
        role.evaluate((element) => element.getBoundingClientRect().top)
    ])
    expect(Math.abs(desktopPositions[1] - desktopPositions[0])).toBeLessThan(1)

    const title = await dialog.getByRole('heading', {name: 'BMP24 Processor'}).evaluate((element) => ({
        height: element.getBoundingClientRect().height,
        lineHeight: Number.parseFloat(getComputedStyle(element).lineHeight)
    }))
    expect(title.height).toBeLessThanOrEqual(title.lineHeight + 1)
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
