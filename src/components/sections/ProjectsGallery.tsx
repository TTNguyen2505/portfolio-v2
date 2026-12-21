'use client'

import {useEffect, useRef, useState} from 'react'
import Link from 'next/link'
import {AnimatePresence, motion, useReducedMotion, type Transition} from 'motion/react'
import {ArrowRight, ArrowUpRight, X} from 'lucide-react'
import {projects, type Locale, type Project} from '@/content/projects'

type ProjectsGalleryLabels = {
    thumbnailGallery: string
    thumbnailAction: string
    thumbnailHint: string
    closeDetails: string
    fullDetails: string
    architecture: string
    role: string
    technical: string
    organization: string
    source: string
    release: string
    live: string
}

type ProjectsGalleryProps = {
    locale: Locale
    labels: ProjectsGalleryLabels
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
                    <path
                        d="M22 26h50M22 40h68M22 54h28"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                    />
                    <rect x="22" y="58" width="28" height="6" rx="3" fill="currentColor" />
                </>
            ) : (
                <>
                    <path
                        d="M20 26h44M20 40h68M20 54h32"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                    />
                </>
            )}
        </svg>
    )
}

function ProjectPreview({project, locale}: {project: Project; locale: Locale}) {
    return (
        <div
            role="img"
            aria-label={project.previewAlt[locale]}
            className="relative flex h-32 w-full shrink-0 items-center justify-center overflow-hidden rounded-card bg-panel wireframe-hatch md:h-40 lg:h-48">
            <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full text-line"
                preserveAspectRatio="none"
                viewBox="0 0 100 100">
                <line x1="0" y1="0" x2="100" y2="100" stroke="currentColor" strokeWidth="0.4" strokeDasharray="2 2" />
                <line x1="100" y1="0" x2="0" y2="100" stroke="currentColor" strokeWidth="0.4" strokeDasharray="2 2" />
            </svg>
            <span className="relative z-10 rounded-badge bg-raised px-4 py-2 text-center font-mono text-label-compact text-muted uppercase">
                {project.previewLabel[locale]}
            </span>
        </div>
    )
}

function ProjectDetails({
    project,
    locale,
    labels,
    transition,
    onClose
}: {
    project: Project
    locale: Locale
    labels: ProjectsGalleryLabels
    transition: Transition
    onClose: () => void
}) {
    return (
        <motion.section
            aria-labelledby="project-details-heading"
            initial={{opacity: 0, y: 20, scale: 0.98}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: 12, scale: 0.98}}
            transition={transition}
            className="flex max-h-[calc(100dvh-2rem)] w-full max-w-md flex-col gap-4 overflow-y-auto overscroll-contain rounded-xl bg-raised p-6 text-ink shadow-overlay sm:max-h-[calc(100dvh-3rem)] sm:max-w-2xl lg:max-w-3xl lg:gap-6 lg:p-8">
            <header className="flex items-start justify-between gap-2 sm:gap-4">
                <div className="flex min-w-0 flex-col gap-1">
                    <p className="font-mono text-body-sm wrap-anywhere text-muted uppercase">
                        {project.categoryCompact ? (
                            <>
                                <span className="sm:hidden">{project.categoryCompact[locale]}</span>
                                <span className="hidden sm:inline">{project.category[locale]}</span>
                            </>
                        ) : (
                            project.category[locale]
                        )}
                    </p>
                    <h2 id="project-details-heading" className="text-headline-md text-balance wrap-anywhere">
                        {project.title}
                    </h2>
                </div>
                <button
                    type="button"
                    aria-label={labels.closeDetails}
                    onClick={onClose}
                    className="action-secondary size-10 min-h-10 shrink-0 rounded-full p-0">
                    <X aria-hidden="true" size={20} />
                </button>
            </header>

            <ProjectPreview project={project} locale={locale} />

            <ul className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                    <li
                        key={tag}
                        className="inline-flex items-center rounded-control bg-panel px-3 py-1 font-mono text-label-compact text-muted uppercase">
                        {tag}
                    </li>
                ))}
            </ul>

            <p className="text-body-sm text-pretty text-muted">{project.summary[locale]}</p>

            <div aria-hidden="true" className="h-px w-full shrink-0 bg-line" />

            <div className="grid gap-4 lg:grid-cols-2 lg:gap-6">
                <section className="flex flex-col gap-2">
                    <h3 className="font-mono text-label-compact text-muted uppercase">{labels.architecture}</h3>
                    <ul className="flex flex-col gap-2">
                        {project.architecture.map((highlight) => (
                            <li key={highlight[locale]} className="text-body-sm text-pretty">
                                <span aria-hidden="true">• </span>
                                {highlight[locale]}
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="flex flex-col gap-2 rounded-card bg-panel p-4">
                    <h3 className="font-mono text-label-compact text-muted uppercase">{labels.role}</h3>
                    <p className="text-body-sm text-pretty text-muted">
                        <strong className="text-ink">{labels.technical}:</strong> {project.role.technical[locale]}
                    </p>
                    <p className="text-body-sm text-pretty text-muted">
                        <strong className="text-ink">{labels.organization}:</strong> {project.role.organization[locale]}
                    </p>
                </section>
            </div>

            <footer className="flex flex-col gap-2 pt-1 md:flex-row md:flex-wrap md:items-center md:justify-end">
                {project.liveUrl && (
                    <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="action-primary w-full md:w-auto">
                        {labels.live}
                        <ArrowUpRight aria-hidden="true" size={20} />
                    </a>
                )}
                {project.sourceUrl && (
                    <a
                        href={project.sourceUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={
                            project.liveUrl ? 'action-secondary w-full md:w-auto' : 'action-primary w-full md:w-auto'
                        }>
                        {labels.source}
                        <ArrowUpRight aria-hidden="true" size={20} />
                    </a>
                )}
                {project.releaseUrl && (
                    <a
                        href={project.releaseUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="action-secondary w-full md:w-auto">
                        {labels.release}
                        <ArrowUpRight aria-hidden="true" size={20} />
                    </a>
                )}
                <Link
                    href={`/${locale}/projects/${project.slug}`}
                    className={
                        project.sourceUrl || project.releaseUrl || project.liveUrl
                            ? 'action-secondary w-full md:w-auto'
                            : 'action-primary w-full md:w-auto'
                    }>
                    {labels.fullDetails}
                    <ArrowRight aria-hidden="true" size={20} />
                </Link>
            </footer>
        </motion.section>
    )
}

export function ProjectsGallery({locale, labels}: ProjectsGalleryProps) {
    const dialogRef = useRef<HTMLDialogElement>(null)
    const [selectedProject, setSelectedProject] = useState<Project | null>(null)
    const prefersReducedMotion = useReducedMotion()
    const transition: Transition = prefersReducedMotion
        ? {duration: 0}
        : {type: 'spring', stiffness: 320, damping: 34, mass: 0.8}

    useEffect(() => {
        const dialog = dialogRef.current
        if (selectedProject && dialog && !dialog.open) dialog.showModal()
    }, [selectedProject])

    useEffect(
        () => () => {
            const dialog = dialogRef.current
            if (dialog?.open) dialog.close()
        },
        []
    )

    function openDetails(project: Project) {
        setSelectedProject(project)
    }

    function closeDetails() {
        setSelectedProject(null)
    }

    return (
        <>
            <section aria-label={labels.thumbnailGallery} className="col-text w-full">
                <ul className="flex snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain py-1 md:gap-4">
                    {projects.map((project, index) => (
                        <li
                            key={project.id}
                            className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[calc((100%_-_2rem)/3)]">
                            <button
                                type="button"
                                aria-label={`${labels.thumbnailAction}: ${project.title}`}
                                onClick={() => openDetails(project)}
                                className="group flex h-52 w-full flex-col items-center justify-center gap-4 rounded-card bg-panel wireframe-hatch p-4 text-ink state-colors hover:bg-raised md:h-80 md:gap-6 md:p-6 lg:h-[440px]">
                                <ProjectThumbnailIllustration projectId={project.id} />
                                <span className="flex flex-col items-center gap-2 font-mono text-mono-sm text-muted uppercase">
                                    <span>{String(index + 1).padStart(2, '0')}</span>
                                    <span className="text-center">{project.title}</span>
                                </span>
                            </button>
                        </li>
                    ))}
                </ul>
                <p className="mt-4 flex items-center justify-end gap-2 text-right font-mono text-body-sm text-muted uppercase">
                    {labels.thumbnailHint}
                    <ArrowRight aria-hidden="true" size={16} />
                </p>
            </section>

            <dialog
                ref={dialogRef}
                aria-labelledby="project-details-heading"
                onClick={(event) => {
                    if (event.target === event.currentTarget) closeDetails()
                }}
                onCancel={(event) => {
                    event.preventDefault()
                    closeDetails()
                }}
                className="fixed inset-0 m-0 h-dvh max-h-dvh w-screen max-w-none overflow-hidden border-0 bg-transparent p-0 text-ink backdrop:bg-transparent">
                <AnimatePresence
                    onExitComplete={() => {
                        const dialog = dialogRef.current
                        if (dialog?.open) dialog.close()
                    }}>
                    {selectedProject && (
                        <motion.div
                            key={selectedProject.id}
                            initial={{opacity: 0}}
                            animate={{opacity: 1}}
                            exit={{opacity: 0}}
                            transition={transition}
                            onClick={closeDetails}
                            className="flex h-full w-full items-center justify-center overflow-y-auto bg-ink/40 p-4 sm:p-6">
                            <div onClick={(event) => event.stopPropagation()}>
                                <ProjectDetails
                                    project={selectedProject}
                                    locale={locale}
                                    labels={labels}
                                    transition={transition}
                                    onClose={closeDetails}
                                />
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </dialog>
        </>
    )
}
