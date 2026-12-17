'use client'

import {Check} from 'lucide-react'
import {useLocale, useTranslations} from 'next-intl'
import {languages, type Locale, locales} from '@/i18n/config'
import {usePathname, useRouter} from '@/i18n/navigation'

export function LocaleSwitcher() {
    const currentLocale = useLocale()
    const pathname = usePathname()
    const router = useRouter()
    const t = useTranslations('Navigation')

    function switchLocale(locale: Locale) {
        const currentUrlSuffix = window.location.search + window.location.hash
        router.replace(pathname + currentUrlSuffix, {locale})
    }

    return (
        <nav aria-label={t('language')} className="flex gap-1 rounded-control bg-raised p-1">
            {locales.map((locale) => {
                const isCurrentLocale = currentLocale === locale

                return (
                    <button
                        key={locale}
                        type="button"
                        aria-pressed={isCurrentLocale}
                        onClick={() => switchLocale(locale)}
                        className="inline-flex min-h-10 items-center gap-1 rounded-control px-3 py-2 text-label-sm transition-colors hover:underline active:bg-selection-pressed aria-pressed:bg-selection aria-pressed:text-on-selection">
                        {isCurrentLocale && <Check aria-hidden="true" size={16} strokeWidth={3} />}
                        {locale.toUpperCase()}
                        <span className="sr-only"> ({languages[locale]})</span>
                    </button>
                )
            })}
        </nav>
    )
}
