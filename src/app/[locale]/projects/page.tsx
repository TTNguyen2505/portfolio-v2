import type {Metadata} from 'next'
import Link from 'next/link'
import {getLocale, getTranslations} from 'next-intl/server'
import {ArrowUpRight} from 'lucide-react'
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

                <section
                    aria-label={t('heading')}
                    className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project, index) => (
                        <Link
                            key={project.id}
                            href={`/${locale}/projects/${project.slug}`}
                            className="flex min-h-72 flex-col justify-between inset-frame bg-raised text-left text-ink no-underline motion-safe:transition-transform motion-safe:duration-(--motion-lift-duration) motion-safe:ease-state motion-safe:hover:-translate-y-1 motion-safe:focus-visible:-translate-y-1">
                            <div className="relative flex h-52 items-center justify-center overflow-hidden rounded-(--inner-radius) bg-panel wireframe-hatch">
                                <span className="preview-label bg-raised">{project.previewLabel[projectLocale]}</span>
                            </div>
                            <div className="flex flex-1 flex-col items-start justify-between gap-4 p-4">
                                <div className="min-w-0">
                                    <p className="font-mono text-mono-sm text-muted">
                                        [{String(index + 1).padStart(2, '0')}]
                                    </p>
                                    <h2 className="mt-2 text-title-lg wrap-anywhere">{project.title}</h2>
                                    <p className="mt-2 line-clamp-3 text-body-md text-pretty text-muted">
                                        {project.summary[projectLocale]}
                                    </p>
                                </div>
                                <span className="grid size-10 shrink-0 place-items-center self-end rounded-control bg-panel text-accent-ink">
                                    <ArrowUpRight aria-hidden="true" size={20} />
                                </span>
                            </div>
                        </Link>
                    ))}
                </section>
            </div>
        </main>
    )
}
