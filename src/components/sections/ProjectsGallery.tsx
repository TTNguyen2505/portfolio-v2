'use client'

import {useEffect, useRef, useState} from 'react'
import {AnimatePresence, motion, useReducedMotion, type Transition} from 'motion/react'
import {ArrowRight, X} from 'lucide-react'
import {ProjectDetails} from '@/components/composite/ProjectDetails'
import {projects, type Locale, type Project} from '@/content/projects'
import type {ProjectDetailLabels} from '@/i18n/projects'

type ProjectsGalleryLabels = ProjectDetailLabels & {
    thumbnailGallery: string
    thumbnailAction: string
    thumbnailHint: string
    closeDetails: string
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

function ProjectDialogPanel({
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

            <ProjectDetails project={project} locale={locale} labels={labels} variant="dialog" />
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
                                <ProjectDialogPanel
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
