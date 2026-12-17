import {hasLocale, NextIntlClientProvider} from 'next-intl'
import {locales} from '@/i18n/config'
import {SiteFooter} from '@/components/layout/SiteFooter'
import {SiteHeader} from '@/components/layout/SiteHeader'
import {SiteDocument} from '../SiteDocument'

export function generateStaticParams() {
    return locales.map((locale) => ({locale}))
}

export default async function RootLayout({children, params}: LayoutProps<'/[locale]'>) {
    const {locale} = await params
    return (
        <SiteDocument lang={hasLocale(locales, locale) ? locale : 'en'}>
            <NextIntlClientProvider>
                <SiteHeader />
                {children}
                <SiteFooter />
            </NextIntlClientProvider>
        </SiteDocument>
    )
}
