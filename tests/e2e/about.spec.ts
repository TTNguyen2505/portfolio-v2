import AxeBuilder from '@axe-core/playwright'
import {expect, test} from '@playwright/test'

test('About redirects to English and keeps the story and query when switching languages', async ({page}) => {
    await page.goto('/about?ref=home')
    await expect(page).toHaveURL('/en/about?ref=home')
    await expect(page).toHaveTitle('About | Nathan Tran')
    await expect(page.getByRole('heading', {level: 1})).toHaveText(
        'Turning Complex Problems into Maintainable Software'
    )

    await page.getByRole('tab', {name: 'EN'}).press('ArrowRight')
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL('/vi/about?ref=home')
    await expect(page.locator('html')).toHaveAttribute('lang', 'vi')
    await expect(page).toHaveTitle('Giới thiệu | Trần Trọng Nguyên')
    await expect(page.getByRole('heading', {level: 1})).toHaveText(
        'Chuyển hóa bài toán phức tạp thành phần mềm dễ bảo trì'
    )
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', '/vi/about')
    for (const locale of ['en', 'vi']) {
        await expect(page.locator(`link[hreflang="${locale}"]`)).toHaveAttribute('href', `/${locale}/about`)
    }
})

test('footer and menu open the localized About page by keyboard', async ({page}) => {
    await page.goto('/en#contact')
    const footer = page.getByRole('contentinfo')
    await expect(footer).toBeInViewport()
    await footer.getByRole('link', {name: 'About'}).press('Enter')
    await expect(page).toHaveURL('/en/about')
    await expect(page.locator('#engineering-story header p')).toBeInViewport()
    await page.getByRole('button', {name: 'Open menu'}).press('Enter')
    const menu = page.getByRole('banner')
    await expect(menu.getByRole('link', {name: 'About'})).toHaveAttribute('aria-current', 'page')
    await menu.getByRole('link', {name: 'Contact'}).press('Enter')
    await expect(page).toHaveURL('/en/about#contact')
    await page.getByRole('tab', {name: 'VI'}).press('Enter')
    await expect(page).toHaveURL('/vi/about#contact')
    await expect(footer).toBeInViewport()

    await page.goto('/vi')
    await page.getByRole('button', {name: 'Mở menu'}).press('Enter')
    await menu.getByRole('link', {name: 'Giới thiệu'}).press('Enter')
    await expect(page).toHaveURL('/vi/about')
    await expect(page.getByRole('heading', {level: 1})).toBeInViewport()
})

test('the signed story stacks above the photo on mobile and sits beside it from tablet width', async ({page}) => {
    for (const locale of ['en', 'vi']) {
        await page.goto(`/${locale}/about`)
        await page.evaluate(() => document.fonts.ready)
        const section = page.locator('#engineering-story')
        for (const [width, avatarSize, photoHeight] of [
            [320, 64, 220],
            [390, 64, 220],
            [768, 80, 300],
            [1280, 96, 380],
            [1920, 96, 380]
        ]) {
            await page.setViewportSize({width, height: 1024})
            const [avatar, photo] = await section
                .locator('img')
                .evaluateAll((images) => images.map((image) => image.getBoundingClientRect()))
            expect(avatar.width).toBe(avatarSize)
            expect(await section.locator('figure').evaluate((figure) => figure.clientHeight)).toBe(photoHeight)
            if (width < 768) expect(avatar.bottom).toBeLessThan(photo.top)
            else expect(avatar.right).toBeLessThan(photo.left)
            expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
        }
    }
})

test('scrolling briefly pins the whole header section to swap story paragraphs', async ({page}) => {
    await page.setViewportSize({width: 1280, height: 1024})
    await page.goto('/en/about')
    await expect(page.locator('.splash-screen')).toHaveCount(0, {timeout: 6000})

    const section = page.locator('#engineering-story')
    const stickyNodes = await section.evaluate((root) =>
        Array.from(root.querySelectorAll('*'))
            .filter((element) => getComputedStyle(element).position === 'sticky')
            .map((element) => ({
                containsHeader: Boolean(element.querySelector('header')),
                containsStory: Boolean(element.querySelector('.story-copy')),
                containsAvatar: Boolean(element.querySelector('img[src="/Image/avatar-vector.svg"]')),
                containsPhoto: Boolean(element.querySelector('figure'))
            }))
    )
    expect(stickyNodes).toEqual([
        {containsHeader: true, containsStory: true, containsAvatar: true, containsPhoto: true}
    ])

    const paragraphs = section.locator('.story-copy > p')
    await expect(paragraphs).toHaveCount(1)
    await expect(paragraphs.first()).toContainText('What draws me')
    await expect(paragraphs.first()).toHaveAttribute('data-revealed', 'true', {timeout: 2000})

    const headingTopBefore = await section.locator('h1').evaluate((el) => el.getBoundingClientRect().top)
    await page.evaluate(() => window.scrollTo({top: 320, behavior: 'instant'}))
    const headingTopPinned = await section.locator('h1').evaluate((el) => el.getBoundingClientRect().top)
    expect(headingTopPinned).toBeLessThan(headingTopBefore)
    await expect(page.locator('.story-copy > p')).toHaveCount(1, {timeout: 3000})
    await expect(page.locator('.story-copy > p').first()).toContainText('Studying Information Technology')
    await expect(page.locator('.story-copy > p').first()).toBeInViewport()

    await page.evaluate(() => window.scrollTo({top: 0, behavior: 'instant'}))
    await expect(page.locator('.story-copy > p')).toHaveCount(1, {timeout: 3000})
    await expect(page.locator('.story-copy > p').first()).toContainText('What draws me')

    await page.emulateMedia({reducedMotion: 'reduce'})
    await expect(page.locator('.story-copy > p')).toHaveCount(2)
    const [first, second] = await page
        .locator('.story-copy > p')
        .evaluateAll((nodes) => nodes.map((p) => p.getBoundingClientRect()))
    expect(first.bottom).toBeLessThan(second.top)
})

test('short and very tall viewports keep both story paragraphs in reading order', async ({page}) => {
    await page.goto('/vi/about')
    const section = page.locator('#engineering-story')
    const header = section.locator('header')
    const paragraphs = section.locator('.story-copy > p')
    for (const [width, height] of [
        [768, 639],
        [768, 1201],
        [1024, 1366]
    ]) {
        await page.setViewportSize({width, height})
        const headerBox = await header.boundingBox()
        expect(headerBox).not.toBeNull()
        expect(headerBox!.width).toBeGreaterThan(width * 0.5)
        await expect(paragraphs.first()).toHaveCSS('opacity', '1')
        await expect(paragraphs.last()).toHaveCSS('opacity', '1')
        const [first, second] = await paragraphs.evaluateAll((nodes) => nodes.map((p) => p.getBoundingClientRect()))
        expect(first.bottom).toBeLessThan(second.top)
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    }
})

test('switching languages keeps the reader at the three team principles', async ({page}) => {
    await page.emulateMedia({reducedMotion: 'reduce'})
    await page.goto('/en/about#how-i-work')
    const workflow = page.locator('#how-i-work')
    await expect(workflow.getByRole('heading', {level: 2, name: 'How I Work in a Team'})).toBeInViewport()
    await expect(workflow.getByRole('heading', {level: 3})).toHaveText([
        'Shared Conventions Early',
        'Independent Module Boundaries',
        'Constructive Reviews & Documentation'
    ])

    await page.getByRole('tab', {name: 'VI'}).press('Enter')
    await expect(page).toHaveURL('/vi/about#how-i-work')
    await expect(workflow.getByRole('heading', {level: 2, name: 'Cách tôi làm việc nhóm'})).toBeInViewport()
    await expect(workflow.getByRole('heading', {level: 3})).toHaveText([
        'Thống nhất quy chuẩn từ đầu',
        'Phân tách ranh giới module độc lập',
        'Đánh giá mã nguồn & Tài liệu hóa'
    ])
})

test('workflow cards align with the heading and split into columns at tablet width', async ({page}) => {
    for (const locale of ['en', 'vi']) {
        await page.goto(`/${locale}/about#how-i-work`)
        await page.evaluate(() => document.fonts.ready)
        const workflow = page.locator('#how-i-work')
        for (const width of [320, 390, 768, 1024, 1280, 1920]) {
            await page.setViewportSize({width, height: 1024})
            const [label, heading] = await workflow
                .locator('p, h2')
                .evaluateAll((elements) => elements.slice(0, 2).map((element) => element.getBoundingClientRect()))
            if (width < 1024) expect(label.bottom).toBeLessThan(heading.top)
            else expect(label.right).toBeLessThan(heading.left)

            const cards = await workflow
                .getByRole('listitem')
                .evaluateAll((items) =>
                    items.map((item) => [item, ...item.children].map((node) => node.getBoundingClientRect()))
                )
            expect(cards).toHaveLength(3)
            for (const [card, title, description] of cards) {
                expect(card.left).toBe(heading.left)
                expect(card.right).toBe(heading.right)
                if (width < 768) expect(title.bottom).toBeLessThan(description.top)
                else expect(title.right).toBeLessThan(description.left)
            }
            expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
        }
    }
})

test('My Plan keeps the three milestones in order and links to Contact in both languages', async ({page}) => {
    await page.emulateMedia({reducedMotion: 'reduce'})
    await page.goto('/en/about#my-plan')
    const plan = page.getByRole('region', {name: /^(My Plan|Lộ trình nghề nghiệp)\.$/})
    const titles = plan.getByRole('heading', {level: 3})
    const periods = plan.getByText(/^20\d\d – 20\d\d$/)
    const expectedPeriods = ['2026 – 2027', '2027 – 2028', '2028 – 2029']
    await expect(periods).toHaveText(expectedPeriods)
    await expect(titles).toHaveText([
        'CS Fundamentals & Engineering Internship',
        'Production Ownership & Full-Stack Execution',
        'System Architecture & AI-Integrated Workflows'
    ])
    await expect(plan.getByRole('link', {name: 'Contact me'})).toHaveAttribute('href', '#contact')
    await page.getByRole('tab', {name: 'VI'}).press('Enter')
    await expect(page).toHaveURL('/vi/about#my-plan')
    await expect(plan.getByRole('heading', {level: 2, name: 'Lộ trình nghề nghiệp.'})).toBeInViewport()
    await expect(titles).toHaveText([
        'Nền tảng Khoa học Máy tính & Thực tập Kỹ thuật',
        'Làm chủ Quy trình Sản xuất Phần mềm',
        'Kiến trúc Hệ thống & Tích hợp Quy trình AI'
    ])
    await expect(periods).toHaveText(expectedPeriods)
    await page.getByRole('button', {name: 'Mở menu'}).press('Tab')
    const contact = plan.getByRole('link', {name: 'Liên hệ với tôi'})
    await expect(contact).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL('/vi/about#contact')
    await expect(page.getByRole('contentinfo')).toBeInViewport()
})

test('the roadmap stacks on mobile and keeps the contact link visible beside the timeline', async ({page}) => {
    for (const locale of ['en', 'vi']) {
        await page.goto(`/${locale}/about#my-plan`)
        await page.evaluate(() => document.fonts.ready)
        const plan = page.locator('#my-plan')
        for (const [width, height] of [
            [320, 740],
            [390, 884],
            [768, 1042],
            [1024, 704],
            [1280, 1024],
            [1920, 1080]
        ]) {
            await page.setViewportSize({width, height})
            await plan.evaluate((section) => section.scrollIntoView({behavior: 'instant'}))
            const [intro, timeline] = await plan
                .locator('header, ol')
                .evaluateAll((nodes) => nodes.map((node) => node.getBoundingClientRect()))
            if (width < 768) {
                expect(intro.bottom).toBeLessThan(timeline.top)
            } else {
                expect(intro.right).toBeLessThan(timeline.left)
                await page.evaluate(() => window.scrollBy({top: 180, behavior: 'instant'}))
                await expect(plan.getByRole('link')).toBeInViewport({ratio: 1})
                await expect(plan.getByRole('heading', {level: 2})).toBeInViewport({ratio: 1})
            }
            const items = await plan.locator('ol > li').evaluateAll((nodes) =>
                nodes.map((node) => {
                    const indicator = node.querySelector('span')!.getBoundingClientRect()
                    const article = node.querySelector('article')!.getBoundingClientRect()
                    const image = node.querySelector('img')!.getBoundingClientRect()
                    return {indicator, article, image}
                })
            )
            expect(items).toHaveLength(3)
            for (const {indicator, article, image} of items) {
                expect(Math.abs(indicator.top - article.top)).toBeLessThanOrEqual(1)
                expect(article.left - indicator.right).toBeGreaterThanOrEqual(width < 768 ? 24 : width < 1024 ? 32 : 48)
                expect(image.width / image.height).toBeCloseTo(16 / 9, 1)
            }
            expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
        }
    }
})

test('Call to Action keeps both translations in place and routes to Contact and Projects', async ({page}) => {
    await page.emulateMedia({reducedMotion: 'reduce'})
    await page.goto('/en/about#connect')
    const cta = page.locator('#connect')
    await expect(cta.getByRole('heading', {level: 2, name: "Let's Connect"})).toBeInViewport()
    const messageLink = cta.getByRole('link', {name: 'Message now'})
    await expect(messageLink).toHaveAttribute('href', 'https://t.me/TTNguyen2505')
    await expect(messageLink).toHaveCSS('background-color', 'rgb(31, 30, 28)')
    await expect(messageLink).toHaveCSS('color', 'rgb(244, 244, 244)')
    await expect(cta.getByRole('link', {name: 'Explore my projects'})).toHaveAttribute('href', '/en/projects')

    await page.getByRole('tab', {name: 'VI'}).press('Enter')
    await expect(page).toHaveURL('/vi/about#connect')
    await expect(cta.getByRole('heading', {level: 2, name: 'Cùng kết nối'})).toBeInViewport()
    await expect(cta.getByRole('link', {name: 'Xem các dự án'})).toHaveAttribute('href', '/vi/projects')
    const viMessage = cta.getByRole('link', {name: 'Nhắn tin ngay'})
    await viMessage.focus()
    await expect(viMessage).toBeFocused()
    await expect(viMessage).toHaveCSS('outline-color', 'rgb(94, 50, 245)')
})

test('Call to Action matches the responsive wireframe layout without overflow', async ({page}) => {
    for (const locale of ['en', 'vi']) {
        await page.goto(`/${locale}/about#connect`)
        await page.evaluate(() => document.fonts.ready)
        const cta = page.locator('#connect')
        for (const [width, circleSize] of [
            [320, 144],
            [390, 144],
            [768, 192],
            [1024, 224],
            [1280, 224],
            [1920, 224]
        ]) {
            await page.setViewportSize({width, height: 1024})
            const heading = cta.getByRole('heading', {level: 2})
            const leadingRatio = await heading.evaluate((element) => {
                const style = getComputedStyle(element)
                return parseFloat(style.lineHeight) / parseFloat(style.fontSize)
            })
            expect(leadingRatio).toBeCloseTo(locale === 'vi' ? 1.6 : 1.2, 2)

            const [arrowBox, headingBox, promptBox] = await cta
                .locator('header > span, header h2, header p')
                .evaluateAll((elements) => elements.map((element) => element.getBoundingClientRect()))
            if (width < 768) {
                expect(arrowBox.bottom).toBeLessThanOrEqual(promptBox.top)
            } else {
                expect(arrowBox.right).toBeLessThan(promptBox.left)
                expect(arrowBox.bottom).toBeGreaterThan(headingBox.bottom)
            }

            const [contactBox, projectsBox] = await cta
                .getByRole('link')
                .evaluateAll((links) => links.map((link) => link.getBoundingClientRect()))
            expect(Math.round(contactBox.width)).toBe(circleSize)
            expect(Math.round(contactBox.height)).toBe(circleSize)
            expect(contactBox.bottom).toBeLessThan(projectsBox.top)
            expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
        }
    }
})

test('both About translations pass automated WCAG A/AA checks', async ({page}) => {
    await page.emulateMedia({reducedMotion: 'reduce'})
    for (const locale of ['en', 'vi']) {
        await page.goto(`/${locale}/about`)
        const {violations} = await new AxeBuilder({page})
            .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
            .analyze()
        expect(violations).toEqual([])
    }
})
