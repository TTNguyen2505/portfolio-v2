'use client'

import {ArrowRight, ArrowUpRight} from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import {useCallback, useRef, useState, type PointerEvent as ReactPointerEvent} from 'react'
import type {Locale, ProjectItem} from '@/content/projects'

type FeaturedProjectsProps = {
    locale: Locale
    eyebrow: string
    heading: string
    subtitle: string
    inspectLabel: string
    viewAllLabel: string
    previousLabel: string
    nextLabel: string
    projects: ProjectItem[]
}

const SWIPE_THRESHOLD_PX = 48

/**
 * Home Featured Projects interactive deck supporting smooth mouse drag,
 * touch swipe, and side-card selection. Clicking "Inspect architecture & role"
 * opens the matching project detail modal on `/[locale]/projects#<id>`.
 */
export function FeaturedProjects({
    locale,
    eyebrow,
    heading,
    subtitle,
    inspectLabel,
    viewAllLabel,
    previousLabel,
    nextLabel,
    projects
}: FeaturedProjectsProps) {
    const [activeIndex, setActiveIndex] = useState(0)
    const [dragOffsetPx, setDragOffsetPx] = useState(0)
    const [isDragging, setIsDragging] = useState(false)
    const dragStartXRef = useRef<number | null>(null)
    const pointerIdRef = useRef<number | null>(null)

    const count = projects.length
    const safeActiveIndex = count > 0 ? activeIndex % count : 0

    const shiftIndex = useCallback(
        (delta: number) => {
            if (count <= 1) return
            setActiveIndex((index) => (index + delta + count) % count)
        },
        [count]
    )

    if (count === 0) return null

    const activeProject = projects[safeActiveIndex]
    const previousIndex = (safeActiveIndex - 1 + count) % count
    const nextIndex = (safeActiveIndex + 1) % count
    const previousProject = projects[previousIndex]
    const nextProject = projects[nextIndex]

    function handlePointerDown(event: ReactPointerEvent<HTMLElement>) {
        if (event.button !== 0 && event.pointerType === 'mouse') return
        if ((event.target as HTMLElement).closest('a, button')) return

        pointerIdRef.current = event.pointerId
        dragStartXRef.current = event.clientX
        setIsDragging(true)
        event.currentTarget.setPointerCapture(event.pointerId)
    }

    function handlePointerMove(event: ReactPointerEvent<HTMLElement>) {
        if (!isDragging || dragStartXRef.current === null || pointerIdRef.current !== event.pointerId) return
        setDragOffsetPx(event.clientX - dragStartXRef.current)
    }

    function handlePointerEnd(event: ReactPointerEvent<HTMLElement>) {
        if (!isDragging || pointerIdRef.current !== event.pointerId) return

        if (dragOffsetPx <= -SWIPE_THRESHOLD_PX) {
            shiftIndex(1)
        } else if (dragOffsetPx >= SWIPE_THRESHOLD_PX) {
            shiftIndex(-1)
        }

        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId)
        }

        pointerIdRef.current = null
        dragStartXRef.current = null
        setDragOffsetPx(0)
        setIsDragging(false)
    }

    return (
        <section
            id="featured-projects"
            aria-labelledby="featured-projects-heading"
            className="featured-projects-section grid-page w-full scroll-mt-24 overflow-x-clip py-section">
            <div className="relative col-text flex flex-col items-center gap-8 md:gap-12">
                <header className="featured-projects-header flex w-full max-w-prose flex-col items-center gap-4 text-center">
                    <p className="inline-flex items-center rounded-control bg-raised px-4 py-1.5 font-mono text-[0.75rem] leading-4 font-medium tracking-[0.05em] text-muted uppercase">
                        {eyebrow}
                    </p>
                    <h2
                        id="featured-projects-heading"
                        className="text-[2rem] leading-compact font-medium tracking-[-0.02em] text-balance text-ink md:text-[3rem] lg:text-[4rem]">
                        {heading}
                    </h2>
                    <p className="max-w-prose text-[0.875rem] leading-[1.57] text-pretty text-muted md:text-[1.125rem]">
                        {subtitle}
                    </p>
                </header>

                <div
                    className="featured-projects-deck relative flex w-full max-w-5xl items-center justify-center"
                    aria-label={heading}>
                    {count > 1 && (
                        <button
                            type="button"
                            onClick={() => shiftIndex(-1)}
                            aria-label={`${previousLabel}: ${previousProject.title}`}
                            className="featured-project-side-prev hidden h-[320px] w-56 shrink-0 -rotate-6 flex-col justify-between overflow-hidden rounded-xl bg-panel wireframe-hatch p-6 text-left text-ink transition-colors duration-(--motion-state-duration) ease-state hover:bg-raised motion-reduce:transition-none lg:flex">
                            <span className="font-mono text-[0.6875rem] leading-4 font-medium tracking-[0.05em] text-muted uppercase">
                                {previousProject.deckType}
                            </span>
                            <span className="max-w-full truncate text-[1.25rem] leading-snug font-medium">
                                {previousProject.title}
                            </span>
                        </button>
                    )}

                    <article
                        key={activeProject.id}
                        onPointerDown={handlePointerDown}
                        onPointerMove={handlePointerMove}
                        onPointerUp={handlePointerEnd}
                        onPointerCancel={handlePointerEnd}
                        style={{
                            touchAction: 'pan-y',
                            transform: `translate3d(${dragOffsetPx * 0.45}px, 0, 0)`
                        }}
                        className={`featured-project-active-card relative z-20 flex w-full max-w-3xl shrink-0 cursor-grab flex-col gap-2 rounded-xl bg-line p-2 shadow-overlay select-none active:cursor-grabbing ${
                            isDragging
                                ? 'transition-none'
                                : 'transition-transform duration-(--motion-enter-duration) ease-enter motion-reduce:transition-none'
                        }`}>
                        <div className="featured-project-preview relative flex h-48 w-full items-center justify-center overflow-hidden rounded-lg bg-raised wireframe-hatch md:h-[280px]">
                            {activeProject.previewImage ? (
                                <Image
                                    src={activeProject.previewImage}
                                    alt={activeProject.previewAlt[locale]}
                                    fill
                                    draggable={false}
                                    sizes="(max-width: 767px) 92vw, 768px"
                                    className="pointer-events-none object-cover object-center"
                                />
                            ) : (
                                <>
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
                                            strokeDasharray="2 6"
                                        />
                                        <line
                                            x1="100"
                                            y1="0"
                                            x2="0"
                                            y2="100"
                                            stroke="currentColor"
                                            strokeWidth="0.4"
                                            strokeDasharray="2 6"
                                        />
                                    </svg>
                                    <span className="relative z-10 rounded-sm bg-panel px-4 py-2 text-center font-mono text-[0.6875rem] leading-4 font-medium tracking-[0.05em] text-muted uppercase">
                                        {activeProject.previewLabel[locale]}
                                    </span>
                                </>
                            )}
                        </div>

                        <div className="featured-project-body flex flex-col justify-between gap-4 rounded-lg bg-panel p-4 md:flex-row md:items-end md:gap-6 md:p-6">
                            <div className="min-w-0 flex-1">
                                <p className="font-mono text-[0.6875rem] leading-4 font-medium tracking-[0.05em] text-muted uppercase">
                                    {activeProject.tags.join(' · ')}
                                </p>
                                <h3 className="featured-project-title mt-2 text-[1.25rem] leading-[1.3] font-medium tracking-[-0.015em] text-ink md:text-[1.5rem]">
                                    {activeProject.title}
                                </h3>
                                <p className="featured-project-summary mt-2 text-[0.875rem] leading-[1.57] text-pretty text-muted">
                                    {activeProject.summary[locale]}
                                </p>
                            </div>

                            <Link
                                href={`/${locale}/projects#${activeProject.id}`}
                                className="featured-project-inspect-link inline-flex min-h-11 shrink-0 items-center justify-between gap-3 rounded-control bg-accent py-2 pr-2 pl-5 text-[0.875rem] leading-5 font-medium text-on-accent no-underline transition-colors duration-(--motion-state-duration) ease-state hover:bg-accent-pressed active:bg-accent-pressed motion-reduce:transition-none">
                                <span>{inspectLabel}</span>
                                <span
                                    aria-hidden="true"
                                    className="grid size-7 place-items-center rounded-full bg-raised text-ink">
                                    <ArrowUpRight size={16} />
                                </span>
                            </Link>
                        </div>
                    </article>

                    {count > 1 && (
                        <button
                            type="button"
                            onClick={() => shiftIndex(1)}
                            aria-label={`${nextLabel}: ${nextProject.title}`}
                            className="featured-project-side-next hidden h-[320px] w-56 shrink-0 rotate-6 flex-col justify-between overflow-hidden rounded-xl bg-panel wireframe-hatch p-6 text-right text-ink transition-colors duration-(--motion-state-duration) ease-state hover:bg-raised motion-reduce:transition-none lg:flex">
                            <span className="font-mono text-[0.6875rem] leading-4 font-medium tracking-[0.05em] text-muted uppercase">
                                {nextProject.deckType}
                            </span>
                            <span className="max-w-full truncate text-[1.25rem] leading-snug font-medium">
                                {nextProject.title}
                            </span>
                        </button>
                    )}
                </div>

                {count > 1 && (
                    <div className="featured-projects-dots flex items-center gap-1 rounded-control bg-panel px-2 py-1">
                        {projects.map((project, index) => {
                            const isActive = index === safeActiveIndex

                            return (
                                <button
                                    key={project.id}
                                    type="button"
                                    aria-label={project.title}
                                    aria-pressed={isActive}
                                    onClick={() => setActiveIndex(index)}
                                    className="inline-flex h-6 min-w-6 items-center justify-center rounded-full px-1">
                                    <span
                                        aria-hidden="true"
                                        className={`h-2 rounded-full transition-[width,background-color] duration-(--motion-state-duration) ease-state motion-reduce:transition-none ${
                                            isActive ? 'w-6 bg-accent' : 'w-2 bg-outline/60 hover:bg-outline'
                                        }`}
                                    />
                                </button>
                            )
                        })}
                    </div>
                )}

                <Link
                    href={`/${locale}/projects`}
                    className="featured-projects-view-all inline-flex min-h-11 items-center justify-center gap-3 rounded-control bg-panel py-2.5 pr-2.5 pl-6 text-[0.875rem] leading-5 font-medium text-ink no-underline transition-colors duration-(--motion-state-duration) ease-state hover:bg-raised motion-reduce:transition-none">
                    <span>{viewAllLabel}</span>
                    <span aria-hidden="true" className="grid size-7 place-items-center rounded-full bg-raised text-ink">
                        <ArrowRight size={16} />
                    </span>
                </Link>
            </div>
        </section>
    )
}
