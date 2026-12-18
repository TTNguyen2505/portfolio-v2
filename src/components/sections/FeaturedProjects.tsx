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
    const sideCardType = (project: Project) => {
        if (project.id === 'wordsprint') return locale === 'vi' ? 'Desktop' : 'Desktop'
        if (project.id === 'personal-portfolio') return 'Web App'
        return 'Desktop'
    }
    const splitHeading =
        locale === 'vi'
            ? ['Dự án', 'nổi bật']
            : heading.trim().split(/\s+/).length > 1
              ? ['Featured', 'Projects']
              : [heading, '']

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
                    <h2 id="featured-projects-heading" className="w-full max-w-5xl text-headline-lg text-balance">
                        <span className="md:hidden">{heading}</span>
                        <span className="hidden w-full items-center justify-between md:flex">
                            <span>{splitHeading[0]}</span>
                            {splitHeading[1] && <span>{splitHeading[1]}</span>}
                        </span>
                    </h2>
                    <div className="flex flex-col items-center gap-1 text-center">
                        <p className="max-w-prose text-body-md text-pretty text-muted md:max-w-md md:text-body-md">
                            {subtitle}
                        </p>
                        <svg aria-hidden="true" className="h-6 w-6 text-muted" viewBox="0 0 24 24" fill="none">
                            <path
                                d="M14 4C9 6 7 11 8 18M8 18L5 14M8 18L12 15"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </div>
                </header>

                <div
                    className="relative flex w-full max-w-5xl items-center justify-center overflow-hidden md:overflow-visible"
                    aria-label={heading}>
                    <button
                        type="button"
                        onClick={() => setActiveIndex(nextIndex)}
                        aria-label={projects[nextIndex].title}
                        className="absolute left-[calc(50%-188px)] z-10 flex h-60 w-28 -rotate-6 flex-col justify-between overflow-hidden rounded-xl bg-panel wireframe-hatch p-2 text-left text-ink transition-colors hover:bg-raised md:left-0 md:h-[340px] md:w-64 md:p-6 lg:left-[2%]">
                        <span className="font-mono text-mono-sm text-muted uppercase">
                            {sideCardType(projects[nextIndex])}
                        </span>
                        <span className="max-w-full overflow-hidden text-left text-label-md text-ellipsis whitespace-nowrap md:text-title-lg">
                            {projects[nextIndex].title}
                        </span>
                    </button>

                    <article
                        key={activeProject.id}
                        className="relative z-20 flex w-[264px] shrink-0 flex-col gap-1 rounded-[24px] bg-line p-1 shadow-[0_2px_4px_rgb(31_30_28_/_0.06),0_4px_8px_rgb(31_30_28_/_0.03)] md:w-full md:max-w-3xl md:gap-2 md:p-2">
                        <div
                            role="img"
                            aria-label={activeProject.previewAlt[locale]}
                            className="relative flex h-40 items-center justify-center overflow-hidden rounded-[16px] bg-raised wireframe-hatch md:h-[300px]">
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

                        <div className="flex flex-col justify-between gap-2 rounded-[16px] bg-panel p-2 md:flex-row md:items-end md:gap-6 md:p-6">
                            <div className="max-w-xl min-w-0">
                                <p className="font-mono text-[0.75rem] leading-5 tracking-[0.5px] text-muted uppercase">
                                    {activeProject.tags.join(' · ')}
                                </p>
                                <h3 className="mt-2 text-[1.125rem] leading-[1.3] font-medium tracking-[-0.01875rem]">
                                    {activeProject.title}
                                </h3>
                                <p className="mt-2 text-[0.875rem] leading-[1.55] text-pretty text-muted">
                                    {activeProject.summary[locale]}
                                </p>
                            </div>
                            <Link
                                href={`/${locale}/projects/${activeProject.slug}`}
                                className="inline-flex min-h-10 shrink-0 items-center justify-between gap-2 rounded-control bg-raised px-4 text-[0.875rem] leading-5 text-ink no-underline transition-colors hover:bg-canvas active:bg-canvas motion-reduce:transition-none">
                                {inspectLabel}
                                <span className="grid size-8 place-items-center rounded-full bg-panel">
                                    <ArrowUpRight aria-hidden="true" size={16} />
                                </span>
                            </Link>
                        </div>
                    </article>

                    <button
                        type="button"
                        onClick={() => setActiveIndex(previousIndex)}
                        aria-label={projects[previousIndex].title}
                        className="absolute right-[calc(50%-188px)] z-10 flex h-60 w-28 rotate-6 flex-col justify-between overflow-hidden rounded-xl bg-panel wireframe-hatch p-2 text-right text-ink transition-colors hover:bg-raised md:right-0 md:h-[340px] md:w-64 md:p-6 lg:right-[2%]">
                        <span className="font-mono text-mono-sm text-muted uppercase">
                            {sideCardType(projects[previousIndex])}
                        </span>
                        <span className="max-w-full overflow-hidden text-right text-label-md text-ellipsis whitespace-nowrap md:text-title-lg">
                            {projects[previousIndex].title}
                        </span>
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
