import {ArrowUpRight, Check, CodeXml} from 'lucide-react'
import type {Metadata} from 'next'
import Link from 'next/link'
import {getLocale, getTranslations} from 'next-intl/server'
import {TechnicalFoundations} from '@/components/sections/TechnicalFoundations'
import {WorkspaceIllustration} from '@/components/ui/WorkspaceIllustration'
import {profile} from '@/content/profile'
import {languages} from '@/i18n/config'

export async function generateMetadata(): Promise<Metadata> {
    const t = await getTranslations('Home')
    return {title: `${t('greeting')} | Portfolio`, description: t('description', {name: t('name')})}
}

export default async function Home() {
    const [locale, t] = await Promise.all([getLocale(), getTranslations('Home')])

    return (
        <>
            <header className="grid-page">
                <div className="col-text flex flex-wrap items-center justify-between gap-2 border-b border-line py-4 md:py-6">
                    <span className="flex items-center gap-2 text-label-md">
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 100 100"
                            className="size-8 -rotate-12 fill-current md:size-12">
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
                            <path
                                d="M42 39v7m16-7v7M36 55a15 15 0 0 0 28 0"
                                fill="none"
                                className="stroke-canvas"
                                strokeWidth="4"
                                strokeLinecap="round"
                            />
                        </svg>
                        Portfolio
                    </span>
                    <nav aria-label={t('language')} className="flex gap-2 rounded-control bg-raised p-1">
                        {Object.entries(languages).map(([code, name]) => (
                            <Link
                                key={code}
                                href={`/${code}`}
                                hrefLang={code}
                                lang={code}
                                aria-current={locale === code ? 'page' : undefined}
                                className="inline-flex items-center gap-1 rounded-control px-4 py-2 text-label-sm hover:underline aria-[current=page]:bg-selection aria-[current=page]:text-on-selection aria-[current=page]:active:bg-selection-pressed">
                                {locale === code && <Check aria-hidden="true" size={16} strokeWidth={3} />}
                                {code.toUpperCase()}
                                <span className="sr-only"> ({name})</span>
                            </Link>
                        ))}
                    </nav>
                </div>
            </header>
            <main className="grid-page flex-1 content-center items-center gap-y-12 pt-section lg:py-12">
                <div className="col-text lg:col-intro">
                    <p className="flex items-center gap-2 font-mono text-mono-sm">
                        <CodeXml aria-hidden="true" size={24} />
                        {t('role')}
                    </p>
                    <h1 className="enter-heading py-4 text-display-lg leading-compact">{t('greeting')}</h1>
                    <p className="max-w-prose text-body-lg text-pretty text-muted lg:pr-8">
                        {t('description', {name: t('name')})}
                    </p>
                    <a className="mt-8 action-primary" href={`mailto:${profile.email}`}>
                        {t('email')}
                        <ArrowUpRight aria-hidden="true" size={24} />
                    </a>
                </div>
                <figure className="col-span-full flex flex-col items-center bg-panel px-4 py-8 lg:col-portrait lg:ml-4 lg:rounded-s-panel lg:py-12">
                    <WorkspaceIllustration />
                    <figcaption className="mt-4 -rotate-3 font-hand text-annotation">{t('note')}</figcaption>
                </figure>
            </main>
            <TechnicalFoundations
                content={{
                    eyebrow: t('foundationsEyebrow'),
                    heading: t('foundationsHeading'),
                    intro: t('foundationsIntro'),
                    figureLabel: t('foundationsFigureLabel'),
                    pillarParagraph: t('foundationsPillarParagraph'),
                    pillarHeading: t('foundationsPillarHeading')
                }}
            />
        </>
    )
}
