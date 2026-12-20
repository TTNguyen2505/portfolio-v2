import {Inter, JetBrains_Mono, Patrick_Hand} from 'next/font/google'
import type {ReactNode} from 'react'
import './globals.css'

const inter = Inter({variable: '--font-inter', subsets: ['latin', 'vietnamese']})
const jetBrains = JetBrains_Mono({variable: '--font-jetbrains', subsets: ['latin', 'vietnamese'], preload: false})
const patrick = Patrick_Hand({
    variable: '--font-patrick',
    weight: '400',
    subsets: ['latin', 'vietnamese'],
    preload: false
})

export function SiteDocument({lang, children}: {lang: string; children: ReactNode}) {
    return (
        <html lang={lang} className={`${inter.variable} ${jetBrains.variable} ${patrick.variable}`}>
            <body
                id="top"
                style={{backgroundColor: '#F4F4F4'}}
                className="flex min-h-dvh flex-col bg-canvas font-sans text-body-md text-ink antialiased">
                {children}
            </body>
        </html>
    )
}
