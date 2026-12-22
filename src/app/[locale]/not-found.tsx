import type {Metadata} from 'next'
import {NotFoundContent} from '@/components/sections/NotFoundContent'
import en from '@/i18n/messages/en.json'
import {SITE_ICONS, SITE_OG_IMAGE, resolveMetadataBase} from '@/lib/metadata'

export const metadata: Metadata = {
    metadataBase: resolveMetadataBase(),
    title: `404 · ${en.NotFound.eyebrow} | Portfolio`,
    description: en.NotFound.title,
    icons: SITE_ICONS,
    robots: {index: false, follow: false},
    openGraph: {
        type: 'website',
        siteName: en.Navigation.brand,
        title: `404 · ${en.NotFound.eyebrow} | Portfolio`,
        description: en.NotFound.title,
        images: [SITE_OG_IMAGE]
    },
    twitter: {
        card: 'summary_large_image',
        title: `404 · ${en.NotFound.eyebrow} | Portfolio`,
        description: en.NotFound.title,
        images: [{url: SITE_OG_IMAGE.url, alt: SITE_OG_IMAGE.alt}]
    }
}

export default function NotFound() {
    return <NotFoundContent />
}
