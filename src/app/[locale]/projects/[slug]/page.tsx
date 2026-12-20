import type {Metadata} from 'next'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import {ArrowLeft, Eye} from 'lucide-react'
import {getLocale, getTranslations} from 'next-intl/server'
import {ProjectActionLinks} from '@/components/composite/ProjectActionLinks'
import {ProjectArchitecture} from '@/components/composite/ProjectArchitecture'
import {ProjectCtaSection} from '@/components/composite/ProjectCtaSection'
import {ProjectRoleCard} from '@/components/composite/ProjectRoleCard'
import {ProjectPreviewFrame} from '@/components/ui/ProjectPreviewFrame'
import {ProjectTagList} from '@/components/ui/ProjectTagList'
import {getProjectBySlug, projects, type Locale} from '@/content/projects'

export function generateStaticParams() {
    return projects.map((project) => ({slug: project.slug}))
}

export const instant = false

export async function generateMetadata(props: PageProps<'/[locale]/projects/[slug]'>): Promise<Metadata> {
    const {slug} = await props.params
    const project = getProjectBySlug(slug)
    if (!project) return {}

    const locale = await getLocale()
    const projectLocale = locale as Locale
    return {
        title: `${project.title} | Portfolio`,
        description: project.summary[projectLocale]
    }
}

export default async function ProjectDetailPage(props: PageProps<'/[locale]/projects/[slug]'>) {
    const [locale, t, routeParams] = await Promise.all([getLocale(), getTranslations('Projects'), props.params])
    const project = getProjectBySlug(routeParams.slug)
    if (!project) notFound()

    const projectLocale = locale as Locale

    return (
        <main className="grid-page w-full flex-1 py-section">
            <article className="col-text flex flex-col gap-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <Link href={`/${locale}/projects#${project.slug}`} className="action-secondary">
                        <ArrowLeft aria-hidden="true" size={20} />
                        {t('backToProjects')}
                    </Link>
                    <Link href={`/${locale}/projects/${project.slug}/preview`} className="action-secondary">
                        <Eye aria-hidden="true" size={20} />
                        {t('openPreview')}
                    </Link>
                </div>

                <header className="flex flex-col gap-4">
                    <p className="font-mono text-mono-sm text-muted uppercase">{project.category[projectLocale]}</p>
                    <h1 className="text-display-lg text-balance wrap-anywhere">{project.title}</h1>
                </header>

                <ProjectPreviewFrame
                    label={project.previewLabel[projectLocale]}
                    alt={project.previewAlt[projectLocale]}
                    className="min-h-64 rounded-xl md:min-h-96"
                />

                <ProjectTagList tags={project.tags} />

                <p className="max-w-prose text-body-lg text-pretty text-muted">{project.summary[projectLocale]}</p>

                <div className="grid gap-4 border-t border-line pt-6 md:grid-cols-2">
                    <ProjectArchitecture
                        heading={t('architecture')}
                        items={project.architecture.map((item) => item[projectLocale])}
                    />

                    <ProjectRoleCard
                        heading={t('role')}
                        technicalLabel={t('technical')}
                        technicalRole={project.role.technical[projectLocale]}
                        organizationLabel={t('organization')}
                        organizationRole={project.role.organization[projectLocale]}
                    />
                </div>

                <ProjectActionLinks
                    sourceUrl={project.sourceUrl}
                    releaseUrl={project.releaseUrl}
                    liveUrl={project.liveUrl}
                    labels={{
                        source: t('source'),
                        release: t('release'),
                        live: t('live')
                    }}
                />

                <ProjectCtaSection
                    heading={t('ctaHeading')}
                    prompt={t('ctaPrompt')}
                    primaryLabel={t('ctaPrimary')}
                    primaryHref={`/${locale}/projects/${project.slug}#contact`}
                    secondaryLabel={t('ctaSecondary')}
                    secondaryHref={`/${locale}/projects`}
                />
            </article>
        </main>
    )
}
