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

function ProjectSideCard({project, side, onSelect}: {project: Project; side: 'left' | 'right'; onSelect: () => void}) {
    const position =
        side === 'left' ? 'left-0 -rotate-3 justify-start md:-rotate-6' : 'right-0 rotate-3 justify-end md:rotate-6'

    return (
        <button
            type="button"
            onClick={onSelect}
            className={`absolute z-10 flex h-60 w-28 items-center rounded-xl bg-panel wireframe-hatch px-1 text-ink state-colors hover:bg-raised md:h-85 md:w-64 md:px-card ${position}`}>
            <span
                className={`flex items-center gap-6 whitespace-nowrap [writing-mode:vertical-rl] ${side === 'left' ? 'rotate-180' : ''}`}>
                <span className="hidden font-mono text-mono-sm text-muted uppercase md:inline">
                    {project.id === 'personal-portfolio' ? 'Web App' : 'Desktop'}
                </span>
                <span className="text-label-md">{project.title}</span>
            </span>
        </button>
    )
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
                    <p className="meta-badge bg-raised">{eyebrow}</p>
                    <h2 id="featured-projects-heading" className="w-full max-w-5xl text-headline-lg text-balance">
                        <span className="md:hidden">{heading}</span>
                        <span className="hidden w-full items-center justify-between md:flex">
                            <span>{splitHeading[0]}</span>
                            {splitHeading[1] && <span>{splitHeading[1]}</span>}
                        </span>
                    </h2>
                    <div className="flex flex-col items-center gap-1 text-center">
                        <p className="max-w-prose text-body-md text-pretty text-muted md:max-w-md">{subtitle}</p>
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
                    role="group"
                    className="relative flex w-screen max-w-94 items-center justify-center md:w-full md:max-w-5xl"
                    aria-label={heading}>
                    <ProjectSideCard
                        project={projects[nextIndex]}
                        side="left"
                        onSelect={() => setActiveIndex(nextIndex)}
                    />

                    <article
                        key={activeProject.id}
                        className="relative z-20 flex w-66 shrink-0 flex-col gap-2 inset-frame bg-line md:w-3/4 md:max-w-3xl">
                        <div
                            role="img"
                            aria-label={activeProject.previewAlt[locale]}
                            className="relative flex h-40 items-center justify-center overflow-hidden rounded-(--inner-radius) bg-raised wireframe-hatch md:h-75">
                            <span className="preview-label bg-panel">{activeProject.previewLabel[locale]}</span>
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

                        <div className="flex flex-col justify-between gap-2 rounded-(--inner-radius) bg-panel p-2 md:gap-4 md:p-card xl:flex-row xl:items-end xl:gap-6">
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
                                className="action-base self-start bg-raised text-center text-balance text-ink hover:bg-canvas active:bg-canvas xl:shrink-0 xl:self-end">
                                {inspectLabel}
                                <span className="grid size-8 shrink-0 place-items-center rounded-control bg-panel">
                                    <ArrowUpRight aria-hidden="true" size={16} />
                                </span>
                            </Link>
                        </div>
                    </article>

                    <ProjectSideCard
                        project={projects[previousIndex]}
                        side="right"
                        onSelect={() => setActiveIndex(previousIndex)}
                    />
                </div>

                <Link href={`/${locale}/projects`} className="action-primary">
                    {viewAllLabel}
                    <span className="grid size-8 shrink-0 place-items-center rounded-control bg-raised text-ink">
                        <ArrowRight aria-hidden="true" size={16} />
                    </span>
                </Link>
            </div>
        </section>
    )
}
