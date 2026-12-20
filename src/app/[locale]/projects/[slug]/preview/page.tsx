import type {Metadata} from 'next'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import {ArrowLeft, ArrowUpRight} from 'lucide-react'
import {getLocale, getTranslations} from 'next-intl/server'
import {ProjectActionLinks} from '@/components/composite/ProjectActionLinks'
import {ProjectArchitecture} from '@/components/composite/ProjectArchitecture'
import {ProjectRoleCard} from '@/components/composite/ProjectRoleCard'
import {ProjectPreviewFrame} from '@/components/ui/ProjectPreviewFrame'
import {ProjectTagList} from '@/components/ui/ProjectTagList'
import {getProjectBySlug, projects, type Locale} from '@/content/projects'

export function generateStaticParams() {
    return projects.map((project) => ({slug: project.slug}))
}

export const instant = false

export async function generateMetadata(props: PageProps<'/[locale]/projects/[slug]/preview'>): Promise<Metadata> {
    const {slug} = await props.params
    const project = getProjectBySlug(slug)
    if (!project) return {}

    const [locale, t] = await Promise.all([getLocale(), getTranslations('Projects')])
    const projectLocale = locale as Locale
    return {
        title: `${project.title} — ${t('previewEyebrow')} | Portfolio`,
        description: project.previewAlt[projectLocale]
    }
}

export default async function ProjectPreviewPage(props: PageProps<'/[locale]/projects/[slug]/preview'>) {
    const [locale, t, routeParams] = await Promise.all([getLocale(), getTranslations('Projects'), props.params])
    const project = getProjectBySlug(routeParams.slug)
    if (!project) notFound()

    const projectLocale = locale as Locale

    return (
        <main className="grid-page w-full flex-1 py-section">
            <article className="col-text flex flex-col gap-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-3">
                        <Link href={`/${locale}/projects/${project.slug}`} className="action-secondary">
                            <ArrowLeft aria-hidden="true" size={20} />
                            {t('backToProject')}
                        </Link>
                        <Link href={`/${locale}/projects#${project.slug}`} className="action-secondary">
                            {t('backToProjects')}
                        </Link>
                    </div>
                    <span className="meta-badge bg-selection text-on-selection">{t('previewEyebrow')}</span>
                </div>

                <header className="flex flex-col gap-3">
                    <p className="font-mono text-mono-sm text-muted uppercase">{project.category[projectLocale]}</p>
                    <h1 className="text-display-lg text-balance wrap-anywhere">{project.title}</h1>
                </header>

                <ProjectPreviewFrame
                    label={project.previewLabel[projectLocale]}
                    alt={project.previewAlt[projectLocale]}
                    className="min-h-80 rounded-xl md:min-h-128"
                />

                <div className="flex flex-col gap-4">
                    <ProjectTagList tags={project.tags} />
                    <p className="max-w-prose text-body-lg text-pretty text-muted">
                        {project.previewAlt[projectLocale]}
                    </p>
                    <p className="max-w-prose text-body-md text-pretty text-muted">{project.summary[projectLocale]}</p>
                </div>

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

                <nav aria-label={t('previewEyebrow')} className="border-t border-line pt-6">
                    <ul className="flex flex-wrap gap-3">
                        {projects.map((item) => {
                            const isCurrent = item.slug === project.slug
                            return (
                                <li key={item.id}>
                                    <Link
                                        href={`/${locale}/projects/${item.slug}/preview`}
                                        aria-current={isCurrent ? 'page' : undefined}
                                        className={
                                            isCurrent
                                                ? 'action-base bg-selection text-on-selection hover:bg-selection-pressed'
                                                : 'action-secondary'
                                        }>
                                        {item.title}
                                        {!isCurrent && <ArrowUpRight aria-hidden="true" size={16} />}
                                    </Link>
                                </li>
                            )
                        })}
                    </ul>
                </nav>
            </article>
        </main>
    )
}
