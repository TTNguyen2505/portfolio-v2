'use client'

import {ArrowRight, ArrowUpRight, X} from 'lucide-react'
import Image from 'next/image'
import {useCallback, useEffect, useRef, useState} from 'react'
import {createPortal} from 'react-dom'
import {formatProjectIndex, type Locale, type ProjectItem, type ProjectThumbnailIcon} from '@/content/projects'

export type ProjectsShowcaseLabels = {
    gridHeading: string
    gridAriaLabel: string
    openDetailsLabelTemplate: string
    hintDesktop: string
    hintTablet: string
    hintMobile: string
    closeModal: string
    architectureHeading: string
    roleHeading: string
    roleTechnicalLabel: string
    roleOrganizationLabel: string
    viewSourceCode: string
    downloadRelease: string
    visitLiveSite: string
}

type ProjectsShowcaseProps = {
    locale: Locale
    projects: ProjectItem[]
    labels: ProjectsShowcaseLabels
}

function ProjectThumbnailMotif({icon}: {icon: ProjectThumbnailIcon}) {
    if (icon === 'cards') {
        return (
            <svg
                aria-hidden="true"
                viewBox="0 0 112 80"
                fill="none"
                className="project-thumbnail-icon hidden h-20 w-28 text-muted lg:block">
                <rect x="8" y="8" width="96" height="64" rx="5" stroke="currentColor" strokeWidth="1.5" />
                <rect x="20" y="22" width="32" height="36" rx="4" fill="var(--bg-container)" />
                <rect x="60" y="22" width="32" height="36" rx="4" fill="currentColor" />
            </svg>
        )
    }

    if (icon === 'web') {
        return (
            <svg
                aria-hidden="true"
                viewBox="0 0 112 80"
                fill="none"
                className="project-thumbnail-icon hidden h-20 w-28 text-muted lg:block">
                <rect x="8" y="8" width="96" height="64" rx="5" stroke="currentColor" strokeWidth="1.5" />
                <line x1="22" y1="26" x2="72" y2="26" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <line x1="22" y1="40" x2="90" y2="40" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <rect x="22" y="52" width="28" height="8" rx="4" fill="currentColor" />
            </svg>
        )
    }

    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 112 80"
            fill="none"
            className="project-thumbnail-icon hidden h-20 w-28 text-muted lg:block">
            <rect x="8" y="8" width="96" height="64" rx="5" stroke="currentColor" strokeWidth="1.5" />
            <line x1="20" y1="26" x2="64" y2="26" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <line x1="20" y1="40" x2="88" y2="40" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="20" y1="54" x2="52" y2="54" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
    )
}

/**
 * Dynamic Projects thumbnail grid and accessible Detail Modal matching Stitch
 * Desktop `(4)/(7)`, Tablet `(5)/(8)`, and Mobile `(6)/(9)` breakpoints.
 * Syncs open modal state with URL hash (`#<project-id>`) so direct links from
 * Home's "Inspect architecture & role" and language switching preserve context.
 */
export function ProjectsShowcase({locale, projects, labels}: ProjectsShowcaseProps) {
    const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null)
    const dialogRef = useRef<HTMLDivElement>(null)
    const closeButtonRef = useRef<HTMLButtonElement>(null)
    const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({})

    const selectedProject = selectedProjectId ? (projects.find((item) => item.id === selectedProjectId) ?? null) : null

    const closeModal = useCallback(() => {
        const previousId = selectedProjectId
        setSelectedProjectId(null)

        if (typeof window !== 'undefined' && window.location.hash) {
            window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`)
        }

        if (previousId) {
            window.requestAnimationFrame(() => triggerRefs.current[previousId]?.focus())
        }
    }, [selectedProjectId])

    const openModal = useCallback((projectId: string) => {
        setSelectedProjectId(projectId)

        if (typeof window !== 'undefined') {
            window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}#${projectId}`)
        }
    }, [])

    useEffect(() => {
        const syncFromHash = () => {
            const hashId = window.location.hash.replace(/^#/, '')
            if (hashId && projects.some((item) => item.id === hashId)) {
                setSelectedProjectId(hashId)
            }
        }

        syncFromHash()
        window.addEventListener('hashchange', syncFromHash)
        window.addEventListener('popstate', syncFromHash)

        return () => {
            window.removeEventListener('hashchange', syncFromHash)
            window.removeEventListener('popstate', syncFromHash)
        }
    }, [projects])

    useEffect(() => {
        if (!selectedProject) return

        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        closeButtonRef.current?.focus()

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                event.preventDefault()
                closeModal()
                return
            }

            if (event.key !== 'Tab' || !dialogRef.current) return

            const focusable = Array.from(
                dialogRef.current.querySelectorAll<HTMLElement>(
                    'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
                )
            )
            const first = focusable[0]
            const last = focusable[focusable.length - 1]

            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault()
                last?.focus()
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault()
                first?.focus()
            }
        }

        document.addEventListener('keydown', handleKeyDown)

        return () => {
            document.body.style.overflow = previousOverflow
            document.removeEventListener('keydown', handleKeyDown)
        }
    }, [selectedProject, closeModal])

    const secondaryActionLabel = (project: ProjectItem) =>
        project.secondaryAction.labelKey === 'downloadRelease' ? labels.downloadRelease : labels.visitLiveSite

    return (
        <section
            id="projects-showcase"
            aria-labelledby="projects-showcase-heading"
            className="projects-showcase-section mx-auto flex w-full max-w-md flex-col gap-6 px-4 py-12 md:max-w-3xl md:gap-8 md:px-6 lg:max-w-6xl">
            <div className="projects-showcase-header flex w-full justify-center">
                <h2
                    id="projects-showcase-heading"
                    className="projects-showcase-heading text-center text-[2rem] leading-compact font-medium tracking-[-0.025em] text-muted uppercase md:text-[3.5rem] lg:text-[4.75rem]">
                    {labels.gridHeading}
                </h2>
            </div>

            <div
                aria-label={labels.gridAriaLabel}
                className="projects-thumbnail-grid grid grid-cols-3 gap-2 md:gap-2 lg:gap-4">
                {projects.map((project, index) => {
                    const indexLabel = project.orderLabel ?? formatProjectIndex(index)
                    const isSelected = selectedProjectId === project.id

                    return (
                        <button
                            key={project.id}
                            id={project.id}
                            ref={(element) => {
                                triggerRefs.current[project.id] = element
                            }}
                            type="button"
                            onClick={() => openModal(project.id)}
                            aria-haspopup="dialog"
                            aria-expanded={isSelected}
                            aria-label={labels.openDetailsLabelTemplate.replace('{title}', project.title)}
                            className={`project-thumbnail-card group relative flex h-52 scroll-mt-24 flex-col items-center justify-center gap-1 overflow-hidden rounded-lg bg-panel wireframe-hatch p-2 text-center transition-colors duration-(--motion-state-duration) ease-state hover:bg-raised motion-reduce:transition-none md:h-80 md:gap-2 md:p-4 lg:h-[440px] lg:gap-4 lg:p-6 ${
                                isSelected ? 'ring-2 ring-selection' : ''
                            }`}>
                            {project.previewImage ? (
                                <Image
                                    src={project.previewImage}
                                    alt={project.previewAlt[locale]}
                                    fill
                                    sizes="(max-width: 767px) 30vw, (max-width: 1023px) 240px, 360px"
                                    className="project-thumbnail-image object-cover object-center transition-transform duration-(--motion-lift-duration) ease-enter group-hover:scale-105 motion-reduce:transition-none"
                                />
                            ) : (
                                <ProjectThumbnailMotif icon={project.thumbnailIcon} />
                            )}

                            <span
                                className={`project-thumbnail-label-mobile relative z-10 flex flex-col items-center gap-1 font-mono text-[0.6875rem] leading-4 font-medium tracking-[0.04em] text-muted uppercase md:hidden ${
                                    project.previewImage ? 'rounded-sm bg-raised/90 px-2 py-1 text-ink' : ''
                                }`}>
                                <span>{indexLabel}</span>
                                <span>{project.shortTitle}</span>
                            </span>

                            <span
                                className={`project-thumbnail-label-tablet relative z-10 hidden font-mono text-[0.6875rem] leading-4 font-medium tracking-[0.05em] text-muted uppercase md:inline lg:hidden ${
                                    project.previewImage ? 'rounded-sm bg-raised/90 px-2.5 py-1 text-ink' : ''
                                }`}>
                                {`[ ${indexLabel} · ${project.shortTitle} ]`}
                            </span>

                            <span
                                className={`project-thumbnail-label-desktop relative z-10 hidden font-mono text-[0.6875rem] leading-4 font-medium tracking-[0.05em] text-muted uppercase lg:inline ${
                                    project.previewImage ? 'rounded-sm bg-raised/90 px-3 py-1.5 text-ink' : ''
                                }`}>
                                {`[ ${indexLabel} · ${project.title} ]`}
                            </span>
                        </button>
                    )
                })}
            </div>

            <div className="projects-grid-hint flex items-center justify-end">
                <span className="font-mono text-[0.6875rem] leading-4 font-medium tracking-[0.05em] text-muted uppercase md:hidden">
                    {labels.hintMobile}
                </span>
                <span className="hidden font-mono text-[0.6875rem] leading-4 font-medium tracking-[0.05em] text-muted uppercase md:inline lg:hidden">
                    {labels.hintTablet}
                </span>
                <span className="hidden font-mono text-[0.6875rem] leading-4 font-medium tracking-[0.05em] text-muted uppercase lg:inline">
                    {labels.hintDesktop}
                </span>
            </div>

            {selectedProject &&
                typeof document !== 'undefined' &&
                createPortal(
                    <div
                        className="project-detail-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-[2px] md:p-6"
                        onClick={(event) => {
                            if (event.target === event.currentTarget) closeModal()
                        }}>
                        <div
                            ref={dialogRef}
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="project-detail-modal-title"
                            className="project-detail-modal-dialog flex max-h-[90dvh] w-full max-w-md flex-col gap-4 overflow-y-auto overscroll-contain rounded-xl bg-raised p-6 shadow-overlay md:max-w-2xl lg:max-w-3xl lg:gap-6 lg:p-8">
                            <header className="project-detail-header flex items-start justify-between gap-2 md:gap-4">
                                <div className="flex min-w-0 flex-col gap-1">
                                    <span className="project-detail-classification font-mono text-[0.6875rem] leading-4 font-medium tracking-[0.05em] text-muted uppercase md:hidden">
                                        {
                                            (selectedProject.classificationShort ?? selectedProject.classification)[
                                                locale
                                            ]
                                        }
                                    </span>
                                    <span className="project-detail-classification hidden font-mono text-[0.6875rem] leading-4 font-medium tracking-[0.05em] text-muted uppercase md:inline">
                                        {selectedProject.classification[locale]}
                                    </span>
                                    <h2
                                        id="project-detail-modal-title"
                                        className="project-detail-title text-[1.625rem] leading-compact font-medium tracking-[-0.02em] text-ink md:text-[2.25rem]">
                                        {selectedProject.title}
                                    </h2>
                                </div>
                                <button
                                    ref={closeButtonRef}
                                    type="button"
                                    aria-label={labels.closeModal}
                                    onClick={closeModal}
                                    className="project-detail-close inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-panel text-ink transition-colors duration-(--motion-state-duration) ease-state hover:bg-canvas motion-reduce:transition-none lg:size-10">
                                    <X aria-hidden="true" size={18} className="lg:size-5" />
                                </button>
                            </header>

                            <div className="project-detail-preview relative flex h-32 w-full shrink-0 items-center justify-center overflow-hidden rounded-lg bg-panel wireframe-hatch md:h-40 lg:h-48">
                                {selectedProject.previewImage ? (
                                    <Image
                                        src={selectedProject.previewImage}
                                        alt={selectedProject.previewAlt[locale]}
                                        fill
                                        sizes="(max-width: 767px) 92vw, (max-width: 1023px) 672px, 768px"
                                        className="project-detail-preview-image object-cover object-center"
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
                                                strokeDasharray="2 2"
                                            />
                                            <line
                                                x1="100"
                                                y1="0"
                                                x2="0"
                                                y2="100"
                                                stroke="currentColor"
                                                strokeWidth="0.4"
                                                strokeDasharray="2 2"
                                            />
                                        </svg>
                                        <span className="relative z-10 rounded-sm bg-raised px-2 py-1 text-center font-mono text-[0.6875rem] leading-4 font-medium tracking-[0.05em] text-muted uppercase md:px-4 lg:hidden">
                                            {
                                                (selectedProject.previewLabelShort ?? selectedProject.previewLabel)[
                                                    locale
                                                ]
                                            }
                                        </span>
                                        <span className="relative z-10 hidden rounded-sm bg-raised px-4 py-1.5 text-center font-mono text-[0.6875rem] leading-4 font-medium tracking-[0.05em] text-muted uppercase lg:inline">
                                            {selectedProject.previewLabel[locale]}
                                        </span>
                                    </>
                                )}
                            </div>

                            <div className="project-detail-tags flex flex-wrap items-center gap-1 md:gap-1.5 lg:gap-2">
                                {selectedProject.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="project-detail-tag rounded-control bg-panel px-2.5 py-1 font-mono text-[0.6875rem] leading-4 font-medium tracking-[0.05em] text-muted uppercase lg:px-3">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <p className="project-detail-summary text-[0.875rem] leading-[1.57] text-pretty text-muted">
                                {selectedProject.summary[locale]}
                            </p>

                            <div aria-hidden="true" className="h-px w-full bg-line" />

                            <div className="project-detail-columns grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
                                <div className="project-detail-architecture flex flex-col gap-2 lg:col-span-6">
                                    <span className="font-mono text-[0.6875rem] leading-4 font-medium tracking-[0.05em] text-muted uppercase">
                                        {labels.architectureHeading}
                                    </span>
                                    <ul className="flex flex-col gap-2">
                                        {selectedProject.architectureHighlights.map((highlight, index) => (
                                            <li
                                                key={index}
                                                className="text-[0.875rem] leading-[1.57] text-pretty text-ink">
                                                &bull; {highlight[locale]}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="project-detail-role flex flex-col gap-2 rounded-lg bg-panel p-4 lg:col-span-6">
                                    <span className="font-mono text-[0.6875rem] leading-4 font-medium tracking-[0.05em] text-muted uppercase">
                                        {labels.roleHeading}
                                    </span>
                                    <p className="text-[0.875rem] leading-[1.57] text-pretty text-muted">
                                        <strong className="font-medium text-ink">{labels.roleTechnicalLabel}:</strong>{' '}
                                        {selectedProject.role.technical[locale]}
                                    </p>
                                    <p className="text-[0.875rem] leading-[1.57] text-pretty text-muted">
                                        <strong className="font-medium text-ink">
                                            {labels.roleOrganizationLabel}:
                                        </strong>{' '}
                                        {selectedProject.role.organization[locale]}
                                    </p>
                                </div>
                            </div>

                            <div className="project-detail-actions flex flex-col-reverse gap-2 pt-1 md:flex-row md:flex-wrap md:items-center md:justify-end">
                                <a
                                    href={selectedProject.secondaryAction.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="project-detail-secondary-link inline-flex w-full items-center justify-center gap-2 rounded-control bg-panel py-2.5 pr-2 pl-6 text-[0.875rem] leading-5 font-medium text-ink no-underline transition-colors duration-(--motion-state-duration) ease-state hover:bg-canvas motion-reduce:transition-none md:w-auto">
                                    <span>{secondaryActionLabel(selectedProject)}</span>
                                    <span
                                        aria-hidden="true"
                                        className="inline-flex size-6 items-center justify-center rounded-full bg-raised text-ink">
                                        <ArrowUpRight size={16} />
                                    </span>
                                </a>
                                <a
                                    href={selectedProject.githubUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="project-detail-source-link inline-flex w-full items-center justify-center gap-2 rounded-control bg-accent py-2.5 pr-2 pl-6 text-[0.875rem] leading-5 font-medium text-on-accent no-underline transition-colors duration-(--motion-state-duration) ease-state hover:bg-accent-pressed active:bg-accent-pressed motion-reduce:transition-none md:w-auto">
                                    <span>{labels.viewSourceCode}</span>
                                    <span
                                        aria-hidden="true"
                                        className="inline-flex size-6 items-center justify-center rounded-full bg-raised text-ink">
                                        <ArrowRight size={16} />
                                    </span>
                                </a>
                            </div>
                        </div>
                    </div>,
                    document.body
                )}
        </section>
    )
}
