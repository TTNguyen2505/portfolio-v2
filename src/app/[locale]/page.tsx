import type {Metadata} from 'next'
import Link from 'next/link'
import {getLocale, getTranslations} from 'next-intl/server'
import {languages} from '@/i18n/config'
import {cn} from '@/lib/utils'

export async function generateMetadata(): Promise<Metadata> {
    const t = await getTranslations('Home')
    return {title: `${t('greeting')} | Portfolio`, description: t('description')}
}

export default async function Home() {
    const [locale, t] = await Promise.all([getLocale(), getTranslations('Home')])

    return (
        <>
            <header className="flex items-center justify-between px-5 py-6 sm:px-12 sm:py-8">
                <span className="text-xl font-bold tracking-tight">Portfolio</span>
                <nav aria-label={t('language')} className="flex gap-1 text-sm font-medium">
                    {Object.entries(languages).map(([code, name]) => (
                        <Link
                            key={code}
                            href={`/${code}`}
                            hrefLang={code}
                            lang={code}
                            aria-current={locale === code ? 'page' : undefined}
                            className={cn(
                                'rounded-full px-3 py-2.5 outline-offset-4 sm:px-4',
                                locale === code ? 'bg-foreground text-background' : 'hover:underline'
                            )}>
                            {name}
                        </Link>
                    ))}
                </nav>
            </header>
            <main className="flex flex-1 flex-col items-center justify-center px-5 pt-8 pb-28 text-center">
                <svg aria-hidden="true" viewBox="0 0 100 100" className="mb-6 size-24 -rotate-12 sm:size-32">
                    <g fill="#ff6736">
                        {[0, 30, 60, 90, 120, 150].map((angle) => (
                            <rect
                                key={angle}
                                x="40"
                                width="20"
                                height="100"
                                rx="10"
                                transform={`rotate(${angle} 50 50)`}
                            />
                        ))}
                    </g>
                    <path
                        d="M42 39v7m16-7v7M36 55a15 15 0 0 0 28 0"
                        fill="none"
                        stroke="#191916"
                        strokeWidth="4"
                        strokeLinecap="round"
                    />
                </svg>
                <h1 className="text-[clamp(4rem,14vw,10rem)] leading-none font-semibold tracking-tighter">
                    {t('greeting')}
                </h1>
                <p className="mt-6 text-base text-balance sm:text-xl">{t('description')}</p>
            </main>
        </>
    )
}
