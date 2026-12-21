'use client'

import {ArrowRight, ArrowUpRight} from 'lucide-react'
import {useState} from 'react'
import {ProjectPreview} from '@/components/composite/ProjectPreview'
import {Button} from '@/components/ui/Button'
import {RollText} from '@/components/ui/RollText'
import type {FeaturedProject, Locale} from '@/content/projects'

type FeaturedProjectsProps = {
    locale: Locale
    eyebrow: string
    heading: string
    subtitle: string
    inspectLabel: string
    viewAllLabel: string
    projects: FeaturedProject[]
}

function ProjectSideCard({
    project,
    side,
    onSelect
}: {
    project: FeaturedProject
    side: 'left' | 'right'
    onSelect: () => void
}) {
    const position = side === 'left' ? 'left-0 -rotate-6 text-left' : 'right-0 rotate-6 text-right'

    return (
        <button
            type="button"
            onClick={onSelect}
            className={`absolute z-10 flex h-60 w-28 flex-col justify-between rounded-frame bg-panel wireframe-hatch p-frame-inset text-ink state-colors hover:bg-raised md:h-75 md:w-40 md:p-card lg:h-85 lg:w-64 ${position}`}>
            <RollText className="hidden font-mono text-body-sm text-muted uppercase md:inline">
                {project.platform}
            </RollText>
            <RollText className="text-label-compact">{project.title}</RollText>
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
    const headingWords = heading.trim().split(/\s+/)
    const midpoint = Math.ceil(headingWords.length / 2)

    return (
        <section
            id="featured-projects"
            aria-labelledby="featured-projects-heading"
            className="page-section overflow-x-hidden">
            <div className="relative col-text flex flex-col items-center gap-section-inset">
                <header className="relative z-10 flex w-full flex-col items-center gap-4 text-center">
                    <RollText as="p" className="meta-badge bg-raised">
                        {eyebrow}
                    </RollText>
                    <h2 id="featured-projects-heading" className="w-full max-w-5xl text-headline-lg text-balance">
                        <RollText delay={60} className="md:hidden">
                            {heading}
                        </RollText>
                        <span className="hidden w-full items-center justify-between md:flex">
                            <RollText delay={60}>{headingWords.slice(0, midpoint).join(' ')}</RollText>
                            <RollText delay={140}>{headingWords.slice(midpoint).join(' ')}</RollText>
                        </span>
                    </h2>
                    <div className="flex flex-col items-center gap-1 text-center">
                        <RollText
                            as="p"
                            delay={140}
                            className="max-w-prose text-body-md text-pretty text-muted md:max-w-md">
                            {subtitle}
                        </RollText>
                        <svg aria-hidden="true" className="size-icon-large text-muted" viewBox="0 0 24 24" fill="none">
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
                    className="relative flex w-screen max-w-94 items-center justify-center md:w-full md:max-w-4xl lg:max-w-6xl"
                    aria-label={heading}>
                    <ProjectSideCard
                        project={projects[nextIndex]}
                        side="left"
                        onSelect={() => setActiveIndex(nextIndex)}
                    />

                    <article
                        key={activeProject.slug}
                        className="relative z-20 flex w-66 shrink-0 flex-col gap-frame-inset inset-frame bg-line md:w-full md:max-w-xl lg:w-3/4 lg:max-w-3xl">
                        <ProjectPreview
                            alt={activeProject.previewAlt}
                            label={activeProject.previewLabel}
                            variant="featured"
                        />

                        <div className="flex flex-col gap-2 p-frame-inset md:gap-4 md:p-card">
                            <div className="max-w-xl min-w-0">
                                <RollText as="p" className="font-mono text-mono-sm text-ink uppercase">
                                    {activeProject.tags.join(' · ')}
                                </RollText>
                                <RollText as="h3" delay={60} className="mt-2 text-title-lg">
                                    {activeProject.title}
                                </RollText>
                                <RollText as="p" delay={120} className="mt-2 text-body-md text-pretty text-ink">
                                    {activeProject.summary}
                                </RollText>
                            </div>
                            <Button
                                href={`/${locale}/projects/${activeProject.slug}`}
                                variant="secondary"
                                icon={ArrowUpRight}
                                className="self-end">
                                {inspectLabel}
                            </Button>
                        </div>
                    </article>

                    <ProjectSideCard
                        project={projects[previousIndex]}
                        side="right"
                        onSelect={() => setActiveIndex(previousIndex)}
                    />
                </div>

                <Button href={`/${locale}/projects`} icon={ArrowRight}>
                    {viewAllLabel}
                </Button>
            </div>
        </section>
    )
}
