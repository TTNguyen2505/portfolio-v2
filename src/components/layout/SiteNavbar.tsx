import {getLocale, getTranslations} from 'next-intl/server'
import {SiteNavbarClient} from './SiteNavbarClient'

export async function SiteNavbar() {
    const [locale, t] = await Promise.all([getLocale(), getTranslations('Navigation')])

    return (
        <SiteNavbarClient
            locale={locale}
            labels={{
                brand: t('brand'),
                home: t('home'),
                projects: t('projects'),
                about: t('about'),
                contact: t('contact'),
                language: t('language'),
                openMenu: t('openMenu'),
                closeMenu: t('closeMenu'),
                navigation: t('navigation')
            }}
        />
    )
}
