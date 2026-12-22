import type {Metadata} from 'next'
import {getLocale, getTranslations} from 'next-intl/server'
import {hasLocale} from 'next-intl'
import {SiteNavbar} from '@/components/layout/SiteNavbar'
import {SiteFooter} from '@/components/layout/SiteFooter'
import {PageTransition} from '@/components/layout/PageTransition'
import {SmoothScroll} from '@/components/layout/SmoothScroll'
import {SplashScreen} from '@/components/layout/SplashScreen'
import {locales} from '@/i18n/config'
import {SITE_ICONS, SITE_OG_IMAGE, resolveMetadataBase} from '@/lib/metadata'
import {SiteDocument} from '../SiteDocument'

export async function generateMetadata(): Promise<Metadata> {
    const [locale, t] = await Promise.all([getLocale(), getTranslations()])
    const siteName = t('Navigation.brand')
    const description = t('Home.description')
    const ogLocale = locale === 'vi' ? 'vi_VN' : 'en_US'

    return {
        metadataBase: resolveMetadataBase(),
        icons: SITE_ICONS,
        authors: [{name: siteName}],
        openGraph: {
            type: 'website',
            siteName,
            title: `${t('Home.greeting')} | Portfolio`,
            description,
            locale: ogLocale,
            images: [SITE_OG_IMAGE]
        },
        twitter: {
            card: 'summary_large_image',
            title: `${t('Home.greeting')} | Portfolio`,
            description,
            images: [{url: SITE_OG_IMAGE.url, alt: SITE_OG_IMAGE.alt}]
        }
    }
}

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
