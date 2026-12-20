import type {Metadata} from 'next'
import {getLocale, getTranslations} from 'next-intl/server'
import {ProjectCtaSection} from '@/components/composite/ProjectCtaSection'
import {ProjectStickyShowcase} from '@/components/composite/ProjectStickyShowcase'
import {projects, type Locale} from '@/content/projects'

export async function generateMetadata(): Promise<Metadata> {
    const t = await getTranslations('Projects')
    return {
        title: `${t('heading')} | Portfolio`,
        description: t('intro')
    }
}

export default async function ProjectsPage() {
    const [locale, t] = await Promise.all([getLocale(), getTranslations('Projects')])
    const projectLocale = locale as Locale

    return (
        <main className="grid-page w-full flex-1 py-section">
            <div className="col-text flex flex-col items-center gap-12 text-center">
                <header className="flex flex-col items-center gap-4">
                    <p className="meta-badge bg-raised">{t('eyebrow')}</p>
                    <h1 className="text-display-lg text-balance wrap-anywhere">{t('heading')}</h1>
                    <p className="max-w-prose text-body-md text-pretty text-muted md:text-body-lg">{t('intro')}</p>
                </header>

                <ProjectStickyShowcase
                    locale={projectLocale}
                    projects={projects}
                    sectionLabel={t('heading')}
                    labels={{
                        selectedBadge: t('selectedBadge'),
                        selectProject: t.raw('selectProject') as string,
                        inspectDetail: t('inspectDetail'),
                        openPreview: t('openPreview'),
                        architecture: t('architecture'),
                        source: t('source'),
                        release: t('release'),
                        live: t('live')
                    }}
                />

                <ProjectCtaSection
                    heading={t('ctaHeading')}
                    prompt={t('ctaPrompt')}
                    primaryLabel={t('ctaPrimary')}
                    primaryHref={`/${locale}/projects#contact`}
                />
            </div>
        </main>
    )
}
