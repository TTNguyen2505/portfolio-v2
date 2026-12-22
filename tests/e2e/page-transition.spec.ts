import {expect, test} from '@playwright/test'

test('navigating between pages sweeps the parallelogram curtain in and out with the destination segment label', async ({
    page
}) => {
    await page.goto('/vi')
    await expect(page.locator('.splash-screen')).toHaveCount(0, {timeout: 6000})

    await page.locator('#nav-menu-toggle').click()
    await page.locator('#nav-dropdown-menu').getByRole('link', {name: 'Dự án'}).click()

    const transition = page.locator('.page-transition')
    const message = page.locator('.page-transition-message')

    await expect(transition).toBeVisible()
    await expect(message).toHaveText('Dự án')
    await expect(message).toHaveAttribute('aria-label', 'Dự án')
    await expect(page.locator('html')).toHaveCSS('overflow-y', 'hidden')

    await expect(page).toHaveURL('/vi/projects', {timeout: 6000})
    await expect(transition).toHaveCount(0, {timeout: 6000})
    await expect(page.locator('html')).not.toHaveCSS('overflow-y', 'hidden')
})

test('page transition is bypassed under reduced motion', async ({page}) => {
    await page.emulateMedia({reducedMotion: 'reduce'})
    await page.goto('/en')

    await page.locator('#nav-menu-toggle').click()
    await page.locator('#nav-dropdown-menu').getByRole('link', {name: 'About'}).click()

    await expect(page).toHaveURL('/en/about')
    await expect(page.locator('.page-transition')).toHaveCount(0)
})
