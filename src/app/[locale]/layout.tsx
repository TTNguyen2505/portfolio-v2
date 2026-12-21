import {hasLocale} from 'next-intl'
import {SiteNavbar} from '@/components/layout/SiteNavbar'
import {SiteFooter} from '@/components/layout/SiteFooter'
import {PageTransition} from '@/components/layout/PageTransition'
import {SmoothScroll} from '@/components/layout/SmoothScroll'
import {SplashScreen} from '@/components/layout/SplashScreen'
import {locales} from '@/i18n/config'
import {SiteDocument} from '../SiteDocument'

export function generateStaticParams() {
    return locales.map((locale) => ({locale}))
}

export default async function RootLayout({children, params}: LayoutProps<'/[locale]'>) {
    const {locale} = await params
    return (
        <SiteDocument lang={hasLocale(locales, locale) ? locale : 'en'}>
            <SmoothScroll />
            <SplashScreen />
            <PageTransition />
            <SiteNavbar />
            {children}
            <SiteFooter />
        </SiteDocument>
    )
}
