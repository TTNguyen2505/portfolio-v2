import type {Metadata} from 'next'
import {getLocale, getTranslations} from 'next-intl/server'
import {ProjectsShowcase} from '@/components/sections/ProjectsShowcase'
import {projects, type Locale} from '@/content/projects'

export async function generateMetadata(): Promise<Metadata> {
    const t = await getTranslations('Projects')
    return {
        title: t('metaTitle'),
        description: t('metaDescription')
    }
}

export default async function ProjectsPage() {
    const [rawLocale, t] = await Promise.all([getLocale(), getTranslations('Projects')])
    const locale: Locale = rawLocale === 'vi' ? 'vi' : 'en'
    const projectCountLabel = String(projects.length).padStart(2, '0')

    return (
        <main className="projects-page flex flex-1 flex-col overflow-x-clip">
            <section
                aria-label={t('heroAriaLabel')}
                className="projects-hero-section relative mx-auto flex min-h-[calc(100dvh-5rem)] w-full max-w-md flex-col items-center justify-between px-4 py-12 md:max-w-3xl md:px-6 lg:max-w-6xl">
                <div aria-hidden="true" className="h-4 md:h-6" />

                <div className="projects-hero-centerpiece relative flex w-full flex-col items-center justify-center py-12">
                    <div
                        aria-hidden="true"
                        className="projects-crosshair-horizontal pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-line"
                    />
                    <div
                        aria-hidden="true"
                        className="projects-crosshair-vertical pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-line"
                    />

                    <svg
                        aria-hidden="true"
                        viewBox="0 0 380 380"
                        fill="none"
                        className="projects-reticle-ring pointer-events-none absolute top-1/2 left-1/2 size-[260px] -translate-x-1/2 -translate-y-1/2 text-line md:size-[340px] lg:size-[380px]">
                        <circle
                            cx="190"
                            cy="190"
                            r="176"
                            stroke="currentColor"
                            strokeWidth="1"
                            strokeDasharray="2 14"
                        />
                        <circle
                            cx="190"
                            cy="190"
                            r="158"
                            stroke="currentColor"
                            strokeWidth="6"
                            strokeDasharray="1 18"
                        />
                    </svg>

                    <div className="projects-hero-content relative z-10 flex flex-col items-center gap-4 text-center">
                        <div className="projects-hero-title-row inline-flex items-start justify-center gap-1 bg-canvas px-2 md:px-4">
                            <h1 className="projects-hero-title text-[2rem] leading-compact font-medium tracking-[-0.025em] text-ink md:text-[3.5rem] lg:text-[4.75rem]">
                                {t('title')}
                            </h1>
                            <span className="projects-hero-count font-mono text-[0.875rem] leading-5 font-medium text-muted tabular-nums md:text-[1.25rem] md:leading-7">
                                {projectCountLabel}
                            </span>
                        </div>

                        <p className="projects-hero-subtitle max-w-xl bg-canvas px-2 text-[1.125rem] leading-compact font-medium text-balance text-ink md:px-4 md:text-[1.5rem] lg:max-w-2xl">
                            {t('subtitle')}
                        </p>
                    </div>
                </div>

                <div className="projects-hero-intro-wrap relative z-10 flex w-full flex-col items-center pb-4 text-center md:pb-6">
                    <p className="projects-hero-intro max-w-prose text-[0.875rem] leading-[1.57] text-pretty text-muted">
                        {t('intro')}
                    </p>
                </div>
            </section>

            <ProjectsShowcase
                locale={locale}
                projects={projects}
                labels={{
                    gridHeading: t('gridHeading'),
                    gridAriaLabel: t('gridAriaLabel'),
                    openDetailsLabelTemplate: t('openDetailsLabel', {title: '{title}'}),
                    hintDesktop: t('hintDesktop'),
                    hintTablet: t('hintTablet'),
                    hintMobile: t('hintMobile'),
                    closeModal: t('closeModal'),
                    architectureHeading: t('architectureHeading'),
                    roleHeading: t('roleHeading'),
                    roleTechnicalLabel: t('roleTechnicalLabel'),
                    roleOrganizationLabel: t('roleOrganizationLabel'),
                    viewSourceCode: t('viewSourceCode'),
                    downloadRelease: t('downloadRelease'),
                    visitLiveSite: t('visitLiveSite')
                }}
            />
        </main>
    )
}
