import {getLocale, getTranslations} from 'next-intl/server'
import {getNavigationItems} from '@/i18n/navigation'
import {PageTransitionClient} from './PageTransitionClient'

export async function PageTransition() {
    const [locale, t] = await Promise.all([getLocale(), getTranslations('Navigation')])
    const segments = getNavigationItems(locale, t).filter(
        (item): item is {href: string; label: string} => item.href !== undefined
    )

    return <PageTransitionClient locale={locale} segments={segments} />
}
