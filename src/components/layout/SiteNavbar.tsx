import {getLocale, getTranslations} from 'next-intl/server'
import {getNavigationItems} from '@/i18n/navigation'
import {SiteNavbarClient} from './SiteNavbarClient'

export async function SiteNavbar() {
    const [locale, t] = await Promise.all([getLocale(), getTranslations('Navigation')])

    return (
        <SiteNavbarClient
            locale={locale}
            items={getNavigationItems(locale, t)}
            labels={{
                language: t('language'),
                openMenu: t('openMenu'),
                closeMenu: t('closeMenu'),
                navigation: t('navigation')
            }}
        />
    )
}
