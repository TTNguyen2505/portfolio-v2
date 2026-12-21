'use client'

import {useEffect, useRef, useState} from 'react'
import {AnimatePresence, motion, useReducedMotion, type Transition} from 'motion/react'
import Image from 'next/image'
import {ArrowRight, X} from 'lucide-react'
import {ProjectDetails} from '@/components/composite/ProjectDetails'
import {RollText} from '@/components/ui/RollText'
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
            className="flex max-h-full w-full max-w-md flex-col gap-4 overflow-y-auto overscroll-contain rounded-frame bg-raised p-card text-ink shadow-overlay sm:max-w-2xl lg:max-w-3xl lg:gap-6 lg:p-8">
            <header className="flex items-start justify-between gap-2 sm:gap-4">
                <div className="flex min-w-0 flex-col gap-1">
                    <p className="font-mono text-body-sm wrap-anywhere text-muted uppercase">
                        {project.categoryCompact ? (
                            <>
                                <RollText trigger="immediate" className="sm:hidden">
                                    {project.categoryCompact[locale]}
                                </RollText>
                                <RollText trigger="immediate" className="hidden sm:inline">
                                    {project.category[locale]}
                                </RollText>
                            </>
                        ) : (
                            <RollText trigger="immediate">{project.category[locale]}</RollText>
                        )}
                    </p>
                    <RollText
                        as="h2"
                        id="project-details-heading"
                        trigger="immediate"
                        delay={60}
                        className="text-headline-md text-balance wrap-anywhere">
                        {project.title}
                    </RollText>
                </div>
                <button
                    type="button"
                    aria-label={labels.closeDetails}
                    onClick={onClose}
                    className="action-secondary size-10 shrink-0 p-0">
                    <X aria-hidden="true" className="size-icon-control" />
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
                <ul className="flex snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain py-1 md:gap-4 lg:grid lg:grid-cols-3">
                    {projects.map((project, index) => (
                        <li key={project.id} className="w-5/6 shrink-0 snap-start sm:w-[46%] lg:w-auto">
                            <button
                                type="button"
                                aria-label={`${labels.thumbnailAction}: ${project.title}`}
                                onClick={() => openDetails(project)}
                                className="group flex h-full w-full flex-col gap-2 inset-frame bg-panel text-left text-ink state-colors hover:bg-raised md:gap-4">
                                <div className="relative aspect-16/10 w-full overflow-hidden rounded-frame-inner bg-canvas">
                                    <Image
                                        src={project.thumbnailSrc}
                                        alt=""
                                        fill
                                        sizes="(min-width: 64rem) 30vw, (min-width: 40rem) 46vw, 84vw"
                                        className={`object-cover transition-transform duration-(--motion-enter-duration) ease-enter group-hover:scale-[1.03] motion-reduce:transition-none ${project.thumbnailPosition === 'top' ? 'object-top' : 'object-center'}`}
                                    />
                                </div>
                                <span className="flex items-baseline justify-between gap-2 px-2 pb-2 font-mono text-mono-sm text-muted uppercase md:px-4 md:pb-2">
                                    <RollText delay={60} className="text-ink">
                                        {project.title}
                                    </RollText>
                                    <RollText className="shrink-0">{String(index + 1).padStart(2, '0')}</RollText>
                                </span>
                            </button>
                        </li>
                    ))}
                </ul>
                <p className="mt-4 flex items-center justify-end gap-2 text-right font-mono text-body-sm text-muted uppercase">
                    <RollText>{labels.thumbnailHint}</RollText>
                    <ArrowRight aria-hidden="true" className="size-icon-inline" />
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
                            onClick={(event) => {
                                if (event.target === event.currentTarget) closeDetails()
                            }}
                            className="flex h-full w-full items-center justify-center bg-ink/40 p-gutter">
                            <ProjectDialogPanel
                                project={selectedProject}
                                locale={locale}
                                labels={labels}
                                transition={transition}
                                onClose={closeDetails}
                            />
                        </motion.div>
                    )}
                </AnimatePresence>
            </dialog>
        </>
    )
}
