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
            <div className="col-text flex flex-col items-center gap-10 text-center">
                <header className="flex max-w-4xl flex-col items-center gap-4">
                    <p className="inline-flex items-center rounded-control bg-raised px-4 py-1.5 font-mono text-mono-sm text-muted uppercase">
                        {t('eyebrow')}
                    </p>
                    <h1 className="leading-headline text-headline-lg text-balance lg:text-display-lg">
                        {t('heading')}
                    </h1>
                    <p className="max-w-prose text-body-md text-pretty text-muted md:text-body-lg">{t('intro')}</p>
                </header>

                <section
                    aria-label={t('heading')}
                    className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project, index) => (
                        <Link
                            key={project.id}
                            href={`/${locale}/projects/${project.slug}`}
                            className="group flex min-h-72 flex-col justify-between rounded-xl bg-raised p-2 text-left text-ink no-underline transition-transform hover:-translate-y-1 focus-visible:-translate-y-1 motion-reduce:transform-none">
                            <div className="relative flex h-52 items-center justify-center overflow-hidden rounded-lg bg-panel wireframe-hatch">
                                <span className="relative z-10 rounded-sm bg-raised px-3 py-2 text-center font-mono text-mono-sm text-muted uppercase">
                                    {project.previewLabel[projectLocale]}
                                </span>
                            </div>
                            <div className="flex flex-1 items-end justify-between gap-4 p-4">
                                <div>
                                    <p className="font-mono text-mono-sm text-muted">
                                        [{String(index + 1).padStart(2, '0')}]
                                    </p>
                                    <h2 className="mt-2 text-title-lg">{project.title}</h2>
                                    <p className="mt-2 line-clamp-3 text-body-md text-pretty text-muted">
                                        {project.summary[projectLocale]}
                                    </p>
                                </div>
                                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-panel text-accent-ink">
                                    <ArrowUpRight aria-hidden="true" size={18} />
                                </span>
                            </div>
                        </Link>
                    ))}
                </section>
            </div>
        </main>
    )
}
