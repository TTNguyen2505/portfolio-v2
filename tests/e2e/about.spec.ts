import AxeBuilder from '@axe-core/playwright'
import {expect, test} from '@playwright/test'

const localesCopy = [
    {
        locale: 'en',
        openMenu: 'Open menu',
        closeMenu: 'Close menu',
        aboutNav: 'About',
        headline: 'Turning Complex Problems into Maintainable Software',
        signature: 'By Nathan Tran',
        portraitAlt: 'Nathan Tran at his software engineering workspace',
        workflowHeading: 'How I Work in a Team',
        roadmapHeading: 'My Plan',
        ctaHeading: "Let's Connect",
        milestoneTitles: [
            'CS Fundamentals & Engineering Internship',
            'Production Ownership & Full-Stack Execution',
            'System Architecture & AI-Integrated Workflows'
        ]
    },
    {
        locale: 'vi',
        openMenu: 'Mở menu',
        closeMenu: 'Đóng menu',
        aboutNav: 'Giới thiệu',
        headline: 'Chuyển hóa bài toán phức tạp thành phần mềm dễ bảo trì',
        signature: 'Bởi Trần Trọng Nguyên',
        portraitAlt: 'Trần Trọng Nguyên tại góc học tập và phát triển phần mềm',
        workflowHeading: 'Cách tôi làm việc nhóm',
        roadmapHeading: 'Lộ trình nghề nghiệp',
        ctaHeading: 'Cùng kết nối',
        milestoneTitles: [
            'Nền tảng Khoa học Máy tính & Thực tập Kỹ thuật',
            'Làm chủ Quy trình Sản xuất Phần mềm',
            'Kiến trúc Hệ thống & Tích hợp Quy trình AI'
        ]
    }
] as const

for (const copy of localesCopy) {
    test(`/${copy.locale}/about renders all four sections in order without WCAG violations`, async ({page}) => {
        await page.goto(`/${copy.locale}/about`)
        await expect(page.locator('html')).toHaveAttribute('lang', copy.locale)

        await expect(page.getByRole('heading', {level: 1, name: copy.headline})).toBeVisible()
        await expect(page.locator('#engineering-story').getByText(copy.signature)).toBeVisible()
        await expect(page.locator('#engineering-story figure')).toHaveAttribute('aria-label', copy.portraitAlt)
        await expect(page.getByRole('heading', {level: 2, name: copy.workflowHeading})).toBeVisible()
        await expect(page.getByRole('heading', {level: 2, name: copy.roadmapHeading})).toBeVisible()
        await expect(page.getByRole('heading', {level: 2, name: copy.ctaHeading})).toBeVisible()

        const menuButton = page.getByRole('button', {name: copy.openMenu})
        await expect(menuButton).toHaveAttribute('aria-expanded', 'false')
        await menuButton.click()
        await expect(page.getByRole('button', {name: copy.closeMenu})).toHaveAttribute('aria-expanded', 'true')

        const currentMenuLink = page.locator('header nav[aria-label] ul a[aria-current="page"]')
        await expect(currentMenuLink).toContainText(copy.aboutNav)
        await expect(currentMenuLink).toHaveCSS('background-color', 'rgb(161, 255, 97)')
        await expect(currentMenuLink).toHaveCSS('color', 'rgb(31, 30, 28)')
        await expect(currentMenuLink).toHaveCSS('text-decoration-line', 'none')

        const {violations: openMenuViolations} = await new AxeBuilder({page})
            .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
            .analyze()
        expect(openMenuViolations).toEqual([])

        await page.keyboard.press('Escape')
        await expect(menuButton).toBeFocused()
        await expect(menuButton).toHaveAttribute('aria-expanded', 'false')

        const sectionIds = await page
            .locator('main > section')
            .evaluateAll((sections) => sections.map((section) => section.id))
        expect(sectionIds).toEqual(['engineering-story', 'workflow', 'roadmap', 'cta'])

        const roadmapTitles = await page
            .locator('#roadmap ol > li h3')
            .evaluateAll((headings) => headings.map((heading) => heading.textContent?.trim()))
        expect(roadmapTitles).toEqual([...copy.milestoneTitles])

        const activeBadges = page.locator('#roadmap [data-active-milestone="true"]')
        await expect(activeBadges).toHaveCount(1)
        await expect(activeBadges).toContainText('2026 – 2027')
        await expect(activeBadges).toHaveCSS('background-color', 'rgb(161, 255, 97)')
        await expect(activeBadges).toHaveCSS('color', 'rgb(31, 30, 28)')

        const primaryCta = page.locator('#cta a[href="#contact"]')
        await expect(primaryCta).toHaveCSS('background-color', 'rgb(104, 64, 255)')
        await expect(primaryCta).toHaveCSS('color', 'rgb(255, 255, 255)')

        await expect(page.locator(`#cta a[href="/${copy.locale}/projects"]`)).toBeVisible()

        const {violations} = await new AxeBuilder({page})
            .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
            .analyze()
        expect(violations).toEqual([])
    })
}

test('switches between /en/about and /vi/about in place and supports #workflow anchor', async ({page}) => {
    await page.goto('/en/about#workflow')
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(page.locator('#workflow')).toBeVisible()

    await page.getByRole('link', {name: /Tiếng Việt/}).click()
    await expect(page).toHaveURL('/vi/about')
    await expect(page.locator('html')).toHaveAttribute('lang', 'vi')
    await expect(
        page.getByRole('heading', {level: 1, name: 'Chuyển hóa bài toán phức tạp thành phần mềm dễ bảo trì'})
    ).toBeVisible()

    await page.getByRole('link', {name: /English/}).click()
    await expect(page).toHaveURL('/en/about')
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
})

test('maintains light palette, Vietnamese diacritic leading, and zero horizontal overflow across viewports', async ({
    page
}) => {
    await page.emulateMedia({colorScheme: 'dark', reducedMotion: 'reduce'})
    await page.goto('/vi/about')

    await expect(page.locator('html')).toHaveCSS('color-scheme', 'light')
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(244, 244, 244)')

    for (const selector of ['h1', '#workflow h2', '#roadmap h2']) {
        const leading = await page.locator(selector).evaluate((element) => {
            const style = getComputedStyle(element)
            return parseFloat(style.lineHeight) / parseFloat(style.fontSize)
        })
        expect(leading).toBeCloseTo(1.6, 2)
    }

    for (const width of [320, 390, 768, 1280, 1920]) {
        await page.setViewportSize({width, height: 900})
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    }
})
