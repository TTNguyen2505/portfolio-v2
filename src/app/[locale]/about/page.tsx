import {Check} from 'lucide-react'
import type {Metadata} from 'next'
import Link from 'next/link'
import {getLocale, getTranslations} from 'next-intl/server'
import {AboutBeyondCode} from '@/components/about/AboutBeyondCode'
import {AboutCallToAction} from '@/components/about/AboutCallToAction'
import {AboutRoadmap} from '@/components/about/AboutRoadmap'
import {AboutStory} from '@/components/about/AboutStory'
import {AboutWorkflow, type WorkflowPrinciple} from '@/components/about/AboutWorkflow'
import {getLocalizedRoadmap} from '@/content/roadmap'
import {languages} from '@/i18n/config'

/**
 * Generates localized metadata and alternate language links for the About page.
 */
export async function generateMetadata(): Promise<Metadata> {
    const [locale, t] = await Promise.all([getLocale(), getTranslations('About.meta')])
    return {
        title: t('title'),
        description: t('description'),
        alternates: {
            canonical: `/${locale}/about`,
            languages: {
                en: '/en/about',
                vi: '/vi/about'
            }
        }
    }
}

export default async function AboutPage() {
    const [locale, t] = await Promise.all([getLocale(), getTranslations('About')])
    const principles = t.raw('workflow.principles') as WorkflowPrinciple[]
    const milestones = getLocalizedRoadmap(locale)

    return (
        <>
            <header id="top" className="grid-page">
                <div className="col-text flex flex-wrap items-center justify-between gap-4 border-b border-line py-4 md:py-6">
                    <div className="flex flex-wrap items-center gap-6">
                        <Link href={`/${locale}`} className="text-label-md text-ink hover:underline">
                            {t('nav.brand')}
                        </Link>
                        <nav aria-label={t('nav.primaryNav')} className="flex items-center gap-4">
                            <Link
                                href={`/${locale}`}
                                className="text-label-sm text-muted hover:text-ink hover:underline">
                                {t('nav.home')}
                            </Link>
                            <Link
                                href={`/${locale}/about`}
                                aria-current="page"
                                className="inline-flex items-center gap-1 rounded-control border border-outline bg-selection px-3 py-1 text-label-sm text-on-selection">
                                <Check aria-hidden="true" size={14} strokeWidth={2.5} />
                                {t('nav.about')}
                            </Link>
                        </nav>
                    </div>

                    <nav aria-label={t('nav.language')} className="flex gap-2 rounded-control bg-raised p-1">
                        {Object.entries(languages).map(([code, name]) => (
                            <Link
                                key={code}
                                href={`/${code}/about`}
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

            <main className="flex-1">
                <AboutStory
                    content={{
                        eyebrow: t('story.eyebrow'),
                        headline: t('story.headline'),
                        paragraph1: t('story.paragraph1'),
                        paragraph2: t('story.paragraph2'),
                        portraitAlt: t('story.portraitAlt'),
                        portraitCaption: t('story.portraitCaption')
                    }}
                />
                <AboutWorkflow
                    content={{
                        eyebrow: t('workflow.eyebrow'),
                        heading: t('workflow.heading'),
                        intro: t('workflow.intro'),
                        principles,
                        diagramAlt: t('workflow.diagramAlt'),
                        diagramCaption: t('workflow.diagramCaption')
                    }}
                />
                <AboutRoadmap
                    content={{
                        eyebrow: t('roadmap.eyebrow'),
                        heading: t('roadmap.heading'),
                        subtitle: t('roadmap.subtitle'),
                        contextNote: t('roadmap.contextNote'),
                        currentFocus: t('roadmap.currentFocus')
                    }}
                    milestones={milestones}
                />
                <AboutBeyondCode
                    content={{
                        eyebrow: t('beyond.eyebrow'),
                        heading: t('beyond.heading'),
                        paragraph: t('beyond.paragraph')
                    }}
                />
                <AboutCallToAction
                    content={{
                        heading: t('cta.heading'),
                        prompt: t('cta.prompt'),
                        contact: t('cta.contact'),
                        projects: t('cta.projects')
                    }}
                    projectsHref={`/${locale}/projects`}
                />
            </main>
        </>
    )
}
