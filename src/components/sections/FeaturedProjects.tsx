'use client'

import {ArrowRight, ArrowUpRight} from 'lucide-react'
import Link from 'next/link'
import {useState} from 'react'
import type {Locale, Project} from '@/content/projects'

type FeaturedProjectsProps = {
    locale: Locale
    eyebrow: string
    heading: string
    subtitle: string
    inspectLabel: string
    viewAllLabel: string
    projects: Project[]
}

export function FeaturedProjects({
    locale,
    eyebrow,
    heading,
    subtitle,
    inspectLabel,
    viewAllLabel,
    projects
}: FeaturedProjectsProps) {
    const [activeIndex, setActiveIndex] = useState(0)
    const activeProject = projects[activeIndex]
    const previousIndex = (activeIndex - 1 + projects.length) % projects.length
    const nextIndex = (activeIndex + 1) % projects.length

    return (
        <section
            id="featured-projects"
            aria-labelledby="featured-projects-heading"
            className="grid-page w-full scroll-mt-24 overflow-x-hidden py-section">
            <div className="relative col-text flex flex-col items-center gap-8 md:gap-12">
                <header className="relative z-10 flex w-full flex-col items-center gap-4 text-center">
                    <p className="inline-flex items-center rounded-control bg-raised px-4 py-1.5 font-mono text-mono-sm text-muted uppercase">
                        {eyebrow}
                    </p>
                    <h2 id="featured-projects-heading" className="text-headline-lg text-balance">
                        {heading}
                    </h2>
                    <p className="max-w-prose text-body-md text-pretty text-muted md:text-body-lg">{subtitle}</p>
                </header>

                <div className="relative flex w-full max-w-5xl items-center justify-center" aria-label={heading}>
                    <button
                        type="button"
                        onClick={() => setActiveIndex(previousIndex)}
                        aria-label={projects[previousIndex].title}
                        className="absolute -left-14 z-10 flex h-60 w-28 -rotate-6 flex-col justify-between rounded-xl bg-panel wireframe-hatch p-2 text-left text-ink transition-colors hover:bg-raised md:left-0 md:h-72 md:w-52 md:p-6 lg:left-[2%]">
                        <span className="font-mono text-mono-sm text-muted uppercase">
                            {activeIndex === 0 ? '03' : String(activeIndex).padStart(2, '0')}
                        </span>
                        <span className="text-label-md md:text-title-lg">{projects[previousIndex].title}</span>
                    </button>

                    <article
                        key={activeProject.id}
                        className="relative z-20 flex w-[280px] shrink-0 flex-col gap-2 rounded-xl bg-raised p-2 shadow-[0_2px_4px_rgb(31_30_28_/_0.06),0_4px_8px_rgb(31_30_28_/_0.03)] md:w-full md:max-w-3xl md:p-3">
                        <div
                            role="img"
                            aria-label={activeProject.previewAlt[locale]}
                            className="relative flex min-h-40 items-center justify-center overflow-hidden rounded-lg bg-raised wireframe-hatch md:min-h-72">
                            <span className="relative z-10 rounded-sm bg-panel px-4 py-2 text-center font-mono text-mono-sm text-muted uppercase">
                                {activeProject.previewLabel[locale]}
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

                        <div className="flex flex-col justify-between gap-6 rounded-lg bg-panel p-4 md:flex-row md:items-end md:p-6">
                            <div className="max-w-xl min-w-0">
                                <p className="font-mono text-mono-sm text-muted uppercase">
                                    {activeProject.tags.join(' · ')}
                                </p>
                                <h3 className="mt-2 text-title-lg">{activeProject.title}</h3>
                                <p className="mt-2 text-body-md text-pretty text-muted">
                                    {activeProject.summary[locale]}
                                </p>
                            </div>
                            <Link
                                href={`/${locale}/projects/${activeProject.slug}`}
                                className="inline-flex min-h-12 shrink-0 items-center justify-between gap-3 rounded-control bg-raised px-5 text-label-md text-ink no-underline transition-colors hover:bg-canvas active:bg-canvas motion-reduce:transition-none">
                                {inspectLabel}
                                <span className="grid size-8 place-items-center rounded-full bg-panel">
                                    <ArrowUpRight aria-hidden="true" size={16} />
                                </span>
                            </Link>
                        </div>
                    </article>

                    <button
                        type="button"
                        onClick={() => setActiveIndex(nextIndex)}
                        aria-label={projects[nextIndex].title}
                        className="absolute -right-14 z-10 flex h-60 w-28 rotate-6 flex-col justify-between rounded-xl bg-panel wireframe-hatch p-2 text-right text-ink transition-colors hover:bg-raised md:right-0 md:h-72 md:w-52 md:p-6 lg:right-[2%]">
                        <span className="font-mono text-mono-sm text-muted uppercase">
                            {String(nextIndex + 1).padStart(2, '0')}
                        </span>
                        <span className="text-label-md md:text-title-lg">{projects[nextIndex].title}</span>
                    </button>
                </div>

                <Link
                    href={`/${locale}/projects`}
                    className="inline-flex min-h-12 items-center justify-center gap-3 rounded-control bg-ink px-5 py-3 text-label-md text-on-accent no-underline transition-colors hover:bg-muted active:bg-muted motion-reduce:transition-none">
                    {viewAllLabel}
                    <span className="grid size-7 place-items-center rounded-full bg-raised text-ink">
                        <ArrowRight aria-hidden="true" size={16} />
                    </span>
                </Link>
            </div>
        </section>
    )
}
