import type {Metadata} from 'next'
import Link from 'next/link'
import {getLocale, getTranslations} from 'next-intl/server'
import {ArrowRight} from 'lucide-react'
import {projects} from '@/content/projects'

export async function generateMetadata(): Promise<Metadata> {
    const t = await getTranslations('Projects')
    return {
        title: `${t('heading')} | Portfolio`,
        description: t('intro')
    }
}

function ProjectThumbnailIllustration({projectId}: {projectId: string}) {
    return (
        <svg aria-hidden="true" className="h-20 w-28 text-muted" viewBox="0 0 112 80" fill="none">
            <rect x="8" y="8" width="96" height="64" rx="5" stroke="currentColor" strokeWidth="1.5" />
            {projectId === 'wordsprint' ? (
                <>
                    <rect x="20" y="22" width="32" height="36" rx="4" fill="var(--bg-container)" />
                    <rect x="60" y="22" width="32" height="36" rx="4" fill="currentColor" />
                </>
            ) : projectId === 'personal-portfolio' ? (
                <>
                    <path d="M22 26h50M22 40h68M22 54h28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    <rect x="22" y="58" width="28" height="6" rx="3" fill="currentColor" />
                </>
            ) : (
                <>
                    <path d="M20 26h44M20 40h68M20 54h32" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </>
            )}
        </svg>
    )
}

export default async function ProjectsPage() {
    const [locale, t] = await Promise.all([getLocale(), getTranslations('Projects')])

    return (
        <main className="grid-page w-full flex-1 py-section">
            <div className="col-text flex min-w-0 flex-col items-center gap-12 text-center">
                <header className="flex flex-col items-center gap-4">
                    <p className="meta-badge bg-raised">{t('eyebrow')}</p>
                    <h1 className="text-display-lg text-balance wrap-anywhere">{t('heading')}</h1>
                    <p className="max-w-prose text-body-md text-pretty text-muted md:text-body-lg">{t('intro')}</p>
                </header>

                <section
                    aria-label={t('thumbnailGallery')}
                    className="w-full">
                    <ul className="flex snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain py-1 md:gap-4">
                        {projects.map((project, index) => (
                            <li
                                key={project.id}
                                className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[calc((100%_-_2rem)/3)]">
                                <Link
                                    href={`/${locale}/projects/${project.slug}`}
                                    aria-label={t('thumbnailAction', {project: project.title})}
                                    className="group flex h-52 flex-col items-center justify-center gap-4 rounded-card bg-panel p-4 text-ink no-underline wireframe-hatch state-colors hover:bg-raised md:h-80 md:gap-6 md:p-6 lg:h-[440px]">
                                    <ProjectThumbnailIllustration projectId={project.id} />
                                    <span className="flex flex-col items-center gap-2 font-mono text-mono-sm text-muted uppercase">
                                        <span>{String(index + 1).padStart(2, '0')}</span>
                                        <span className="text-center">{project.title}</span>
                                    </span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-4 flex items-center justify-end gap-2 text-right font-mono text-body-sm text-muted uppercase">
                        {t('thumbnailHint')}
                        <ArrowRight aria-hidden="true" size={16} />
                    </p>
                </section>
            </div>
        </main>
    )
}
