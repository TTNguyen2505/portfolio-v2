import {Geist} from 'next/font/google'
import {getLocale} from 'next-intl/server'
import {locales} from '@/i18n/config'
import '../globals.css'

const geist = Geist({variable: '--font-geist-sans', subsets: ['latin', 'vietnamese']})

export function generateStaticParams() {
    return locales.map((locale) => ({locale}))
}

export default async function RootLayout({children}: LayoutProps<'/[locale]'>) {
    return (
        <html lang={await getLocale()} className={geist.variable}>
            <body className="flex min-h-dvh flex-col font-sans antialiased">{children}</body>
        </html>
    )
}
