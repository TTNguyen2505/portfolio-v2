import {expect, test, type Locator} from '@playwright/test'

test('section spacing, reading width and nested frames follow the shared tokens', async ({page}) => {
    await page.goto('/vi')
    const intro = page.locator('.hero-intro-copy')
    const foundations = page.locator('#foundations')
    const featured = page.locator('#featured-projects')
    const card = page.locator('.hero-university-card')
    const preview = featured.locator('article > [role="img"]')

    for (const width of [390, 768, 1920]) {
        await page.setViewportSize({width, height: 900})
        const wide = width >= 768
        await expect(intro).toHaveCSS('max-width', wide ? '840px' : '672px')
        await expect(foundations).toHaveCSS('padding-bottom', wide ? '48px' : '32px')
        await expect(featured).toHaveCSS('padding-top', wide ? '48px' : '32px')
        await expect(card).toHaveCSS('padding', '16px')
        await expect(preview).toHaveCSS('border-radius', '16px')
    }

    await page.addStyleTag({
        content: `
        :root {
            --layout-prose-max: 36rem;
            --section-gap-y: 80px;
            --card-padding-compact: 20px;
            --frame-inset: 4px;
        }
    `
    })
    await expect(intro).toHaveCSS('max-width', '576px')
    await expect(foundations).toHaveCSS('padding-bottom', '40px')
    await expect(featured).toHaveCSS('padding-top', '40px')
    await expect(card).toHaveCSS('padding', '20px')
    await expect(preview).toHaveCSS('border-radius', '20px')
})

async function actionStyle(action: Locator) {
    return action.evaluate((element) => {
        const style = getComputedStyle(element)
        const icon = element.querySelector('svg')!
        return {
            minHeight: style.minHeight,
            padding: style.padding,
            gap: style.gap,
            radius: style.borderRadius,
            fontSize: style.fontSize,
            fontWeight: style.fontWeight,
            iconSize: getComputedStyle(icon).width,
            circleSize: getComputedStyle(icon.parentElement!).width
        }
    })
}

for (const locale of ['vi', 'en']) {
    test(`/${locale} uses the same pill and icon dimensions for links and buttons`, async ({page}) => {
        await page.emulateMedia({reducedMotion: 'reduce'})
        await page.goto(`/${locale}`)
        const reference = await actionStyle(page.locator('main a[href="#foundations"]'))
        const wide = page.viewportSize()!.width >= 768
        expect(reference).toMatchObject({
            minHeight: wide ? '44px' : '32px',
            iconSize: wide ? '16px' : '14px',
            circleSize: wide ? '24px' : '20px'
        })
        const featured = page.locator('#featured-projects')
        const allProjects = featured.locator(`a[href="/${locale}/projects"]`)
        for (const action of [
            page.locator('.hero-secondary-cta'),
            allProjects,
            featured.locator('article').getByRole('link'),
            page.locator('footer a[href="#top"]')
        ]) {
            expect(await actionStyle(action)).toEqual(reference)
        }
        await allProjects.press('Enter')
        await expect(page).toHaveURL(`/${locale}/projects`)
        await page.getByRole('button', {name: /: Portfolio$/}).press('Enter')
        const dialog = page.getByRole('dialog', {name: 'Portfolio'})
        await expect(dialog).toBeVisible()
        const actions = await dialog.getByRole('link').all()
        expect(actions.length).toBeGreaterThanOrEqual(2)
        for (const action of actions) expect(await actionStyle(action)).toEqual(reference)

        await page.goto(`/${locale}/about`)
        expect(await actionStyle(page.locator('#my-plan').getByRole('link'))).toEqual(reference)
    })

    test(`/${locale} keeps the light palette and separates selection from keyboard focus`, async ({page}) => {
        await page.emulateMedia({colorScheme: 'dark', reducedMotion: 'reduce'})
        await page.goto(`/${locale}`)
        const selected = page.getByRole('tab', {selected: true})
        const thumb = page.getByRole('tablist').locator('.language-switcher-thumb')
        const action = page.locator('main a[href="#foundations"]')

        await expect(page.locator('html')).toHaveCSS('color-scheme', 'light')
        await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(244, 244, 244)')
        await expect(page.locator('.site-header')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
        await expect(page.locator('.language-switcher')).toHaveCSS('background-color', 'rgb(31, 30, 28)')
        await expect(page.locator('#nav-menu-toggle')).toHaveCSS('background-color', 'rgb(31, 30, 28)')
        await expect(page.locator('.hero-gallery-showcase')).toHaveCSS('background-color', 'rgb(234, 234, 234)')
        await expect(page.locator('footer')).toHaveCSS('background-color', 'rgb(234, 234, 234)')
        await expect(selected).toHaveAttribute('lang', locale)
        await expect(thumb).toHaveCSS('background-color', 'rgb(161, 255, 97)')
        await expect(selected).toHaveCSS('color', 'rgb(31, 30, 28)')
        await page.locator('#nav-menu-toggle').click()
        await expect(page.locator('#nav-dropdown-menu')).toHaveCSS('background-color', 'rgb(31, 30, 28)')
        await page.keyboard.press('Escape')
        await expect(page.locator('h1')).toHaveCSS('animation-name', 'none')
        await expect(action).toHaveCSS('transition-duration', '0s')
        await expect(action).toHaveCSS('background-color', 'rgb(104, 64, 255)')
        await expect(action).toHaveCSS('color', 'rgb(255, 255, 255)')
        await page.keyboard.press('Tab')
        await expect(action).toBeFocused()
        await expect(action).toHaveCSS('outline-color', 'rgb(94, 50, 245)')
        await expect(thumb).toHaveCSS('background-color', 'rgb(161, 255, 97)')
    })

    test(`/${locale} scales type and keeps images independent of text gutters`, async ({page}) => {
        await page.goto(`/${locale}`)
        await page.evaluate(() => document.fonts.ready)
        await expect(page.locator('body')).toHaveCSS('font-family', /Inter/)
        await expect(page.locator('.hero-eyebrow-badge')).toHaveCSS('font-family', /JetBrains Mono/)
        await expect(page.locator('.hero-quote-text')).toHaveCSS('font-family', /Patrick Hand/)

        await page.locator('main').evaluate(async (main) => {
            const preview = new Image()
            preview.className = 'col-span-full media-fit'
            preview.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900"/>'
            await preview.decode()
            main.append(preview)
        })

        for (const width of [320, 390, 767, 768, 1024, 1199, 1200, 1280, 1440, 1920]) {
            await page.setViewportSize({width, height: 900})
            const gutter = width >= 1200 ? 48 : width >= 768 ? 24 : 16
            const frameMax = width >= 1024 ? 1104 : width >= 768 ? 848 : 416
            const frameWidth = Math.min(frameMax, width - 2 * gutter)
            const headingSize = width >= 768 ? 20 * 1.414 ** 4 : 16 * 1.25 ** 3
            const heading = await page.locator('h1').evaluate((element) => {
                const style = getComputedStyle(element)
                return {size: parseFloat(style.fontSize), height: parseFloat(style.lineHeight)}
            })
            expect(heading.size).toBeCloseTo(headingSize, 2)
            expect(heading.height).toBeCloseTo(headingSize * (locale === 'vi' ? 1.4 : 1.2), 2)
            const frame = {x: (width - frameWidth) / 2, width: frameWidth}
            expect(await page.locator('.site-header-inner').boundingBox()).toMatchObject(frame)
            expect(await page.locator('.hero-gallery-section').boundingBox()).toMatchObject(frame)
            await expect(page.locator('.hero-gallery-viewport')).toHaveCSS(
                'height',
                width >= 1024 ? '520px' : width >= 768 ? '480px' : '240px'
            )
            await expect(page.locator('.hero-quote-card')).toHaveCSS('position', width >= 768 ? 'absolute' : 'static')
            if (width >= 390) {
                const primary = await page.locator('.hero-primary-cta').boundingBox()
                const secondary = await page.locator('.hero-secondary-cta').boundingBox()
                expect(primary?.y).toBe(secondary?.y)
            }
            expect(await page.locator('main > img').boundingBox()).toMatchObject({
                x: 0,
                width,
                height: (width * 9) / 16
            })
            expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
        }
    })
}

test('Vietnamese marks have room on both lines during the heading entrance and at rest', async ({page}) => {
    await page.goto('/vi')
    await page.evaluate(() => document.fonts.ready)
    const measurements = await page.locator('h1').evaluate((element) => {
        element.replaceChildren('Ấ Ồ Ử ự', document.createElement('br'), 'Ấ Ồ Ử ự')
        element.classList.remove('enter-heading')
        element.getAnimations()
        element.classList.add('enter-heading')
        const [animation] = element.getAnimations()
        animation.pause()
        return [0.5, 1].map((progress) => {
            animation.currentTime = progress * Number(animation.effect?.getTiming().duration)
            const style = getComputedStyle(element)
            const padding = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom)
            return {
                leading: parseFloat(style.lineHeight) / parseFloat(style.fontSize),
                lines: (element.getBoundingClientRect().height - padding) / parseFloat(style.lineHeight),
                headroom: parseFloat(style.paddingTop),
                overflow: style.overflowY
            }
        })
    })
    for (const metrics of measurements) {
        expect(metrics.leading).toBeCloseTo(1.4)
        expect(metrics.lines).toBeCloseTo(2)
        expect(metrics.headroom).toBeGreaterThanOrEqual(8)
        expect(metrics.overflow).toBe('visible')
    }
    const regularLeading = await page.locator('h1').evaluate((element) => {
        element.classList.remove('leading-compact')
        const style = getComputedStyle(element)
        return parseFloat(style.lineHeight) / parseFloat(style.fontSize)
    })
    expect(regularLeading).toBeCloseTo(1.6)
})

test('both unsupported locales and unknown paths retain a light 404 page', async ({page}) => {
    await page.emulateMedia({colorScheme: 'dark'})
    for (const path of ['/fr', '/vi/missing']) {
        expect((await page.goto(path))?.status()).toBe(404)
        await expect(page).toHaveTitle(/404/)
        await expect(page.getByRole('heading', {name: '404'})).toBeVisible()
    }
})

test('oversize floating navigation hides on scroll down, zooms in on scroll up, and animates the language thumb', async ({
    page
}) => {
    await page.goto('/vi')
    await page.evaluate(() => document.fonts.ready)

    for (const [width, controlSize, tabFontSize, iconSize] of [
        [390, 56, 20, 28],
        [1280, 64, 20 * 1.414, 32]
    ] as const) {
        await page.setViewportSize({width, height: 900})
        await expect(page.locator('.site-header')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
        await expect(page.locator('.site-header')).toHaveCSS('pointer-events', 'none')
        await expect(page.locator('.language-switcher')).toHaveCSS('height', `${controlSize}px`)
        await expect(page.locator('#nav-menu-toggle')).toHaveCSS('width', `${controlSize}px`)
        await expect(page.locator('#nav-menu-toggle')).toHaveCSS('height', `${controlSize}px`)
        await expect(page.locator('#nav-menu-toggle > svg')).toHaveCSS('width', `${iconSize}px`)
        const computedTabSize = await page
            .getByRole('tab', {selected: true})
            .evaluate((tab) => parseFloat(getComputedStyle(tab).fontSize))
        expect(computedTabSize).toBeCloseTo(tabFontSize, 2)
    }

    const switcherMotion = page.locator('.language-switcher-motion')
    const navMotion = page.locator('.site-navigation')

    await page.evaluate(() => window.scrollTo({top: 320, behavior: 'instant'}))
    await expect(switcherMotion).toHaveCount(0)
    await expect(navMotion).toHaveCount(0)

    await page.evaluate(() => window.scrollTo({top: 160, behavior: 'instant'}))
    await expect(switcherMotion).toBeVisible()
    await expect(navMotion).toBeVisible()

    await page.evaluate(() => window.scrollTo({top: 0, behavior: 'instant'}))
    const thumb = page.getByRole('tablist').locator('.language-switcher-thumb')
    await expect
        .poll(async () => {
            const thumbBox = await thumb.boundingBox()
            const viBox = await page.getByRole('tab', {name: 'VI'}).boundingBox()
            return thumbBox && viBox
                ? Math.max(Math.abs(thumbBox.x - viBox.x), Math.abs(thumbBox.width - viBox.width))
                : Infinity
        })
        .toBeLessThan(0.5)

    await page.getByRole('tab', {name: 'EN'}).click()
    await expect(page).toHaveURL('/en')
    await expect
        .poll(async () => {
            const thumbBox = await thumb.boundingBox()
            const enBox = await page.getByRole('tab', {name: 'EN'}).boundingBox()
            return thumbBox && enBox
                ? Math.max(Math.abs(thumbBox.x - enBox.x), Math.abs(thumbBox.width - enBox.width))
                : Infinity
        })
        .toBeLessThan(0.5)
})
