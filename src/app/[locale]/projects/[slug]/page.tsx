import type {Metadata} from 'next'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import {ArrowLeft, ArrowUpRight} from 'lucide-react'
import {getLocale, getTranslations} from 'next-intl/server'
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
                <div className="flex items-center justify-between gap-4">
                    <Link
                        href={`/${locale}/projects`}
                        className="inline-flex min-h-12 items-center gap-3 rounded-control bg-raised px-5 text-label-md text-ink no-underline hover:bg-panel">
                        <ArrowLeft aria-hidden="true" size={18} />
                        {t('backToProjects')}
                    </Link>
                </div>

                <header className="flex flex-col gap-3">
                    <p className="font-mono text-mono-sm text-muted uppercase">{project.category[projectLocale]}</p>
                    <h1 className="leading-headline text-headline-lg text-balance lg:text-display-lg">
                        {project.title}
                    </h1>
                </header>

                <div
                    role="img"
                    aria-label={project.previewAlt[projectLocale]}
                    className="relative flex min-h-64 items-center justify-center overflow-hidden rounded-xl bg-panel wireframe-hatch md:min-h-96">
                    <span className="relative z-10 rounded-sm bg-raised px-4 py-2 text-center font-mono text-mono-sm text-muted uppercase">
                        {project.previewLabel[projectLocale]}
                    </span>
                    <svg
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 h-full w-full text-line"
                        preserveAspectRatio="none"
                        viewBox="0 0 100 100">
                        <line
                            x1="0"
                            y1="0"
                            x2="100"
                            y2="100"
                            stroke="currentColor"
                            strokeWidth="0.4"
                            strokeDasharray="2 10"
                        />
                        <line
                            x1="100"
                            y1="0"
                            x2="0"
                            y2="100"
                            stroke="currentColor"
                            strokeWidth="0.4"
                            strokeDasharray="2 10"
                        />
                    </svg>
                </div>

                <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                        <span
                            key={tag}
                            className="rounded-control bg-raised px-3 py-1.5 font-mono text-mono-sm text-muted uppercase">
                            {tag}
                        </span>
                    ))}
                </div>

                <p className="max-w-prose text-body-lg text-pretty text-muted">{project.summary[projectLocale]}</p>

                <div className="grid gap-4 border-t border-line pt-6 md:grid-cols-2">
                    <section className="flex flex-col gap-3">
                        <h2 className="font-mono text-mono-sm text-muted uppercase">{t('architecture')}</h2>
                        <ul className="grid gap-3">
                            {project.architecture.map((item) => (
                                <li key={item.en} className="text-body-md text-pretty">
                                    <span aria-hidden="true">• </span>
                                    {item[projectLocale]}
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section className="rounded-xl bg-panel p-card">
                        <h2 className="font-mono text-mono-sm text-muted uppercase">{t('role')}</h2>
                        <p className="mt-3 text-body-md text-pretty">
                            <strong>{t('technical')}:</strong> {project.role.technical[projectLocale]}
                        </p>
                        <p className="mt-3 text-body-md text-pretty text-muted">
                            <strong className="text-ink">{t('organization')}:</strong>{' '}
                            {project.role.organization[projectLocale]}
                        </p>
                    </section>
                </div>

                {(project.sourceUrl || project.releaseUrl || project.liveUrl) && (
                    <div className="flex flex-wrap justify-end gap-3">
                        {project.releaseUrl && (
                            <a
                                href={project.releaseUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex min-h-12 items-center gap-3 rounded-control bg-raised px-5 text-label-md text-ink no-underline">
                                {t('release')}
                                <ArrowUpRight aria-hidden="true" size={18} />
                            </a>
                        )}
                        {project.sourceUrl && (
                            <a
                                href={project.sourceUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="action-primary no-underline">
                                {t('source')}
                                <ArrowUpRight aria-hidden="true" size={18} />
                            </a>
                        )}
                        {project.liveUrl && (
                            <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="action-primary no-underline">
                                {t('live')}
                                <ArrowUpRight aria-hidden="true" size={18} />
                            </a>
                        )}
                    </div>
                )}
            </article>
        </main>
    )
}
