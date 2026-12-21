import {expect, test} from '@playwright/test'

test('hero text stays masked during the splash screen and rolls in once it completes', async ({page}) => {
    for (const [locale, greeting] of [
        ['vi', 'Xin chào, tôi là Trần Trọng Nguyên'],
        ['en', "Hi, I'm Nathan Tran"]
    ] as const) {
        await page.goto(`/${locale}`, {waitUntil: 'domcontentloaded'})

        const splash = page.locator('.splash-screen')
        const heroHeading = page.getByRole('heading', {level: 1, name: greeting})

        await expect(splash).toBeVisible()
        await expect(heroHeading).toHaveAttribute('data-revealed', 'false')

        const wordCount = greeting.split(/\s+/).length
        await expect(heroHeading.locator('.roll-word')).toHaveCount(wordCount)

        await expect(splash).toHaveCount(0, {timeout: 6000})
        await expect(heroHeading).toHaveAttribute('data-revealed', 'true', {timeout: 2000})
    }
})

test('page headers stay masked during client-side transitions and reveal after the curtain exits', async ({page}) => {
    await page.goto('/vi')
    await expect(page.locator('.splash-screen')).toHaveCount(0, {timeout: 6000})

    await page.locator('#nav-menu-toggle').click()
    await page.locator('#nav-dropdown-menu').getByRole('link', {name: 'Dự án'}).click()

    const transition = page.locator('.page-transition')
    await expect(transition).toBeVisible()
    await expect(page).toHaveURL('/vi/projects', {timeout: 6000})
    await expect(transition).toHaveCount(0, {timeout: 6000})

    const projectsHeading = page.locator('#projects-heading')
    await expect(projectsHeading).toHaveText('Dự án')
    await expect(projectsHeading).toHaveAttribute('data-revealed', 'true', {timeout: 2000})

    await page.locator('#nav-menu-toggle').click()
    await page.locator('#nav-dropdown-menu').getByRole('link', {name: 'Giới thiệu'}).click()
    await expect(page).toHaveURL('/vi/about', {timeout: 6000})
    await expect(transition).toHaveCount(0, {timeout: 6000})

    const aboutHeading = page.locator('#about-heading')
    await expect(aboutHeading).toHaveAttribute('data-revealed', 'true', {timeout: 2000})
})

test('below-the-fold plain text reveals smoothly when scrolled into view', async ({page}) => {
    await page.setViewportSize({width: 1280, height: 720})
    await page.goto('/en')
    await expect(page.locator('.splash-screen')).toHaveCount(0, {timeout: 6000})

    const footerHeading = page.locator('#footer-heading')
    await expect(footerHeading).toHaveAttribute('data-revealed', 'false')

    await footerHeading.evaluate((element) => element.scrollIntoView({behavior: 'instant'}))
    await expect(footerHeading).toHaveAttribute('data-revealed', 'true', {timeout: 2000})
})

test('reduced motion shows all word-split text immediately without transform offsets', async ({page}) => {
    await page.emulateMedia({reducedMotion: 'reduce'})
    await page.goto('/vi')

    const heroHeading = page.locator('.hero-display-headline')
    await expect(heroHeading).toHaveAttribute('data-revealed', 'true')
    await expect(heroHeading.locator('.roll-word').first()).toHaveCSS(
        'transform',
        /^(none|matrix\(1, 0, 0, 1, 0, 0\))$/
    )

    const footerHeading = page.locator('#footer-heading')
    await expect(footerHeading).toHaveAttribute('data-revealed', 'true')
    await expect(footerHeading.locator('.roll-word').first()).toHaveCSS(
        'transform',
        /^(none|matrix\(1, 0, 0, 1, 0, 0\))$/
    )
})

test('word-split text preserves single-line dialog title height and causes no narrow overflow', async ({page}) => {
    await page.setViewportSize({width: 320, height: 740})
    await page.goto('/vi')
    await expect(page.locator('.splash-screen')).toHaveCount(0, {timeout: 6000})
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)

    await page.setViewportSize({width: 1280, height: 1024})
    await page.goto('/en/projects')
    await expect(page.locator('.splash-screen')).toHaveCount(0, {timeout: 6000})
    await page.getByRole('button', {name: 'Open project details: BMP24 Processor'}).click()

    const dialog = page.getByRole('dialog', {name: 'BMP24 Processor'})
    await expect(dialog).toBeVisible()
    const titleMetrics = await dialog.getByRole('heading', {name: 'BMP24 Processor'}).evaluate((element) => ({
        height: element.getBoundingClientRect().height,
        lineHeight: Number.parseFloat(getComputedStyle(element).lineHeight)
    }))
    expect(titleMetrics.height).toBeLessThanOrEqual(titleMetrics.lineHeight + 1)
})
