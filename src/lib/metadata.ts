import type {Metadata} from 'next'
import {locales} from '@/i18n/config'

export const SITE_ICON_URL = '/logo.svg'
export const SITE_ICONS: NonNullable<Metadata['icons']> = {
    icon: [{url: SITE_ICON_URL, type: 'image/svg+xml'}],
    shortcut: [{url: SITE_ICON_URL, type: 'image/svg+xml'}],
    apple: [{url: SITE_ICON_URL, type: 'image/svg+xml'}]
}

export const SITE_OG_IMAGE = {
    url: '/Image/portfolio-thumbnail.png',
    width: 1912,
    height: 994,
    type: 'image/png',
    alt: 'Nathan Tran — Software Engineer Portfolio'
}

export function resolveMetadataBase(): URL {
    const explicitUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim()
    if (explicitUrl) {
        return new URL(explicitUrl.startsWith('http') ? explicitUrl : `https://${explicitUrl}`)
    }
    const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim()
    if (productionHost) {
        return new URL(`https://${productionHost}`)
    }
    const deploymentHost = process.env.VERCEL_URL?.trim()
    if (deploymentHost) {
        return new URL(`https://${deploymentHost}`)
    }
    return new URL('http://localhost:3000')
}

type PageMetadataOptions = {
    locale: string
    pathname: '' | '/about' | '/projects'
    title: string
    description: string
    siteName: string
    imageAlt?: string
}

/**
 * Builds consistent canonical, OpenGraph (LinkedIn/Facebook/Discord/Telegram),
 * and X/Twitter Card metadata using the shared portfolio preview thumbnail.
 */
export function createPageMetadata({
    locale,
    pathname,
    title,
    description,
    siteName,
    imageAlt = SITE_OG_IMAGE.alt
}: PageMetadataOptions): Metadata {
    const canonicalPath = `/${locale}${pathname}`
    const ogLocale = locale === 'vi' ? 'vi_VN' : 'en_US'
    const alternateOgLocales = locales
        .filter((code) => code !== locale)
        .map((code) => (code === 'vi' ? 'vi_VN' : 'en_US'))
    const image = {...SITE_OG_IMAGE, alt: imageAlt}

    return {
        title,
        description,
        authors: [{name: siteName}],
        icons: SITE_ICONS,
        alternates: {
            canonical: canonicalPath,
            languages: {
                ...Object.fromEntries(locales.map((code) => [code, `/${code}${pathname}`])),
                'x-default': `/en${pathname}`
            }
        },
        openGraph: {
            type: 'website',
            siteName,
            title,
            description,
            url: canonicalPath,
            locale: ogLocale,
            alternateLocale: alternateOgLocales,
            images: [image]
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: [
                {
                    url: image.url,
                    alt: image.alt
                }
            ]
        }
    }
}
