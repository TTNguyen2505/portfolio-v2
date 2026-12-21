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

test('scrolling reveals the second paragraph and reduced motion shows both in reading order', async ({page}) => {
    await page.goto('/en/about')
    const motivation = page.getByText(/^What draws me/)
    const education = page.getByText(/^Studying Information Technology/)
    await expect(motivation).toHaveCSS('opacity', '1')
    await expect(education).toHaveCSS('opacity', '0')
    await motivation.evaluate((p) => window.scrollBy({top: p.getBoundingClientRect().top + 10, behavior: 'instant'}))
    await expect(motivation).toHaveCSS('opacity', '0')
    await expect(education).toHaveCSS('opacity', '1')
    await expect(education).toBeInViewport()
    await page.keyboard.press('Home')
    await expect(motivation).toHaveCSS('opacity', '1')
    await page.emulateMedia({reducedMotion: 'reduce'})
    await expect(education).toHaveCSS('opacity', '1')
    expect(await motivation.evaluate((p) => p.getBoundingClientRect().bottom)).toBeLessThan(
        await education.evaluate((p) => p.getBoundingClientRect().top)
    )
})

test('short and very tall viewports keep both story paragraphs in reading order', async ({page}) => {
    await page.goto('/vi/about')
    const paragraphs = page.locator('#engineering-story .story-copy > p')
    for (const height of [639, 1201]) {
        await page.setViewportSize({width: 768, height})
        await expect(paragraphs.first()).toHaveCSS('opacity', '1')
        await expect(paragraphs.last()).toHaveCSS('opacity', '1')
        const [first, second] = await paragraphs.evaluateAll((nodes) => nodes.map((p) => p.getBoundingClientRect()))
        expect(first.bottom).toBeLessThan(second.top)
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
            const diagramHeights = await plan
                .locator('article svg')
                .evaluateAll((diagrams) => diagrams.map((diagram) => diagram.getBoundingClientRect().height))
            expect(diagramHeights).toEqual(width < 1024 ? [56, 56, 56] : [64, 64, 64])
            expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
        }
    }
})

test('Call to Action keeps both translations in place and routes to Contact and Projects', async ({page}) => {
    await page.emulateMedia({reducedMotion: 'reduce'})
    await page.goto('/en/about#connect')
    const cta = page.locator('#connect')
    await expect(cta.getByRole('heading', {level: 2, name: "Let's Connect"})).toBeInViewport()
    const contactLink = cta.getByRole('link', {name: 'Contact me'})
    await expect(contactLink).toHaveAttribute('href', '#contact')
    await expect(contactLink).toHaveCSS('background-color', 'rgb(104, 64, 255)')
    await expect(contactLink).toHaveCSS('color', 'rgb(255, 255, 255)')
    await expect(cta.getByRole('link', {name: 'Explore my projects'})).toHaveAttribute('href', '/en/projects')
    await expect(cta.getByRole('link', {name: 'trtrnguyen2505@gmail.com'})).toHaveCount(0)

    await page.getByRole('tab', {name: 'VI'}).press('Enter')
    await expect(page).toHaveURL('/vi/about#connect')
    await expect(cta.getByRole('heading', {level: 2, name: 'Cùng kết nối'})).toBeInViewport()
    await expect(cta.getByRole('link', {name: 'Xem các dự án'})).toHaveAttribute('href', '/vi/projects')
    const viContact = cta.getByRole('link', {name: 'Liên hệ với tôi'})
    await viContact.focus()
    await expect(viContact).toBeFocused()
    await expect(viContact).toHaveCSS('outline-color', 'rgb(94, 50, 245)')
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL('/vi/about#contact')
    await expect(page.getByRole('contentinfo')).toBeInViewport()
})

test('Call to Action matches the responsive wireframe layout without overflow', async ({page}) => {
    for (const locale of ['en', 'vi']) {
        await page.goto(`/${locale}/about#connect`)
        await page.evaluate(() => document.fonts.ready)
        const cta = page.locator('#connect')
        for (const [width, circleSize] of [
            [320, 112],
            [390, 112],
            [768, 144],
            [1024, 160],
            [1280, 160],
            [1920, 160]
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
