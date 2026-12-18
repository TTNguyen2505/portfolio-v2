import {Check} from 'lucide-react'
import type {Metadata} from 'next'
import Link from 'next/link'
import {getLocale, getTranslations} from 'next-intl/server'
import {AboutCallToAction} from '@/components/about/AboutCallToAction'
import {AboutRoadmap} from '@/components/about/AboutRoadmap'
import {AboutStory} from '@/components/about/AboutStory'
import {AboutWorkflow, type WorkflowPrinciple} from '@/components/about/AboutWorkflow'
import {NavMenu} from '@/components/layout/NavMenu'
import {profile} from '@/content/profile'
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
                <div className="col-text flex items-center justify-between gap-4 py-4 md:py-6">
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

                    <NavMenu
                        primaryNavLabel={t('nav.primaryNav')}
                        openLabel={t('nav.openMenu')}
                        closeLabel={t('nav.closeMenu')}
                        items={[
                            {label: t('nav.home'), href: `/${locale}`},
                            {label: t('nav.projects'), href: `/${locale}/projects`},
                            {label: t('nav.about'), href: `/${locale}/about`, isCurrent: true},
                            {label: t('nav.contact'), href: '#contact'}
                        ]}
                    />
                </div>
            </header>

            <main className="flex-1">
                <AboutStory
                    content={{
                        eyebrow: t('story.eyebrow'),
                        headline: t('story.headline'),
                        paragraph1: t('story.paragraph1'),
                        paragraph2: t('story.paragraph2'),
                        signaturePrimary: t('story.signaturePrimary'),
                        signatureSecondary: t('story.signatureSecondary'),
                        portraitAlt: t('story.portraitAlt'),
                        portraitFrameLabel: t('story.portraitFrameLabel')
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
                        currentFocus: t('roadmap.currentFocus'),
                        contact: t('cta.contact')
                    }}
                    milestones={milestones}
                />
                <AboutCallToAction
                    content={{
                        heading: t('cta.heading'),
                        prompt: t('cta.prompt'),
                        contact: t('cta.contact'),
                        projects: t('cta.projects')
                    }}
                    projectsHref={`/${locale}/projects`}
                    email={profile.email}
                />
            </main>
        </>
    )
}
