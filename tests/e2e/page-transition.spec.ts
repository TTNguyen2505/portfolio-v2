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

test('project detail navigation shows the Projects segment label and closes the modal dialog first', async ({page}) => {
    await page.goto('/en/projects')
    await expect(page.locator('.splash-screen')).toHaveCount(0, {timeout: 6000})

    await page.getByRole('button', {name: 'Open project details: BMP24 Processor'}).click()
    const dialog = page.getByRole('dialog', {name: 'BMP24 Processor'})
    await expect(dialog).toBeVisible()
    await dialog.getByRole('link', {name: 'Open project page'}).click()

    await expect(dialog).not.toBeVisible()
    await expect(page.locator('.page-transition-message')).toHaveText('Projects')
    await expect(page).toHaveURL('/en/projects/bmp24-processor', {timeout: 6000})
    await expect(page.locator('.page-transition')).toHaveCount(0, {timeout: 6000})
})

test('page transition is bypassed under reduced motion', async ({page}) => {
    await page.emulateMedia({reducedMotion: 'reduce'})
    await page.goto('/en')

    await page.locator('#nav-menu-toggle').click()
    await page.locator('#nav-dropdown-menu').getByRole('link', {name: 'About'}).click()

    await expect(page).toHaveURL('/en/about')
    await expect(page.locator('.page-transition')).toHaveCount(0)
})
