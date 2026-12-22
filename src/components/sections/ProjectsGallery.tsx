'use client'

import {useEffect, useRef, useState, useSyncExternalStore, type PointerEvent as ReactPointerEvent} from 'react'
import {AnimatePresence, motion, useAnimationFrame, useMotionValue, type Transition} from 'motion/react'
import Image from 'next/image'
import {ArrowRight, X} from 'lucide-react'
import {ProjectDetails} from '@/components/composite/ProjectDetails'
import {SkewCurtain, useHoverCurtain} from '@/components/ui/HoverCurtain'
import {PointerCursor, usePointerCursor} from '@/components/ui/PointerCursor'
import {RollText} from '@/components/ui/RollText'
import {useMagnetic} from '@/components/ui/useMagnetic'
import {projects, type Locale, type Project} from '@/content/projects'
import type {ProjectDetailLabels} from '@/i18n/projects'
import {getReducedMotionServerSnapshot, getReducedMotionSnapshot, subscribeReducedMotion} from '@/lib/transitionState'

type ProjectsGalleryLabels = ProjectDetailLabels & {
    thumbnailGallery: string
    thumbnailAction: string
    thumbnailHint: string
    cursorView: string
    closeDetails: string
}

type ProjectsGalleryProps = {
    locale: Locale
    labels: ProjectsGalleryLabels
}

const MARQUEE_SPEED_PX_PER_S = 64
const SPEED_LERP_RATE = 6
const MAX_FRAME_DELTA_MS = 50
const COPIES_PER_LOOP_GROUP = 2
const CARD_ZOOM_TRANSITION: Transition = {duration: 0.36, ease: [0.16, 1, 0.3, 1]}
/**
 * Mirrors `--motion-ease-overshoot`, `--motion-ease-exit`,
 * `--motion-nav-enter-duration`, and `--motion-nav-exit-duration`
 * in `src/styles/tokens.css` for navigation-matched pure zoom.
 */
const MODAL_EASE_OVERSHOOT = [0.34, 1.38, 0.64, 1] as const
const MODAL_EASE_EXIT = [0.36, 0, 0.66, -0.22] as const
const MODAL_ENTER_DURATION_S = 0.36
const MODAL_EXIT_DURATION_S = 0.24
const MODAL_TEXT_DELAY_MS = 340
const INSTANT_TRANSITION: Transition = {duration: 0}
const CARD_SURFACE_CLASS =
    'group flex h-full w-full flex-col gap-2 inset-frame bg-inverse text-left text-on-inverse transition-colors duration-(--motion-enter-duration) ease-enter hover:bg-accent hover:text-on-accent focus-visible:bg-accent focus-visible:text-on-accent motion-reduce:transition-none md:gap-4'

/**
 * Mirrors `HamburgerMenuButton`'s skewed violet hover curtain and dual-layer
 * magnetic pull for dismissing the project details dialog.
 */
function ModalCloseButton({label, onClick}: {label: string; onClick: () => void}) {
    const curtain = useHoverCurtain()
    const magnetic = useMagnetic({outerX: 6, outerY: 6, innerX: 4, innerY: 4})

    return (
        <motion.button
            type="button"
            aria-label={label}
            style={magnetic.outerStyle}
            data-hovered={curtain.isHovered ? 'true' : undefined}
            onClick={onClick}
            onPointerEnter={curtain.handlePointerEnter}
            onPointerMove={magnetic.handlePointerMove}
            onPointerLeave={(event) => {
                curtain.handlePointerLeave(event)
                magnetic.handlePointerLeave(event)
            }}
            className="group relative inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-control bg-inverse text-on-inverse transition-colors duration-(--motion-curtain-duration) ease-curtain active:bg-inverse-pressed data-[hovered=true]:text-on-accent motion-reduce:transition-none md:size-12">
            <SkewCurtain scaleX={curtain.scaleX} originX={curtain.originX} radiusClass="rounded-control" />
            <motion.span
                style={magnetic.innerStyle}
                className="relative z-10 grid place-items-center will-change-transform">
                <X aria-hidden="true" className="size-icon-control md:size-icon-large" />
            </motion.span>
        </motion.button>
    )
}

function ProjectDialogPanel({
    project,
    locale,
    labels,
    prefersReducedMotion,
    onClose
}: {
    project: Project
    locale: Locale
    labels: ProjectsGalleryLabels
    prefersReducedMotion: boolean
    onClose: () => void
}) {
    const revealDelay = prefersReducedMotion ? 0 : MODAL_TEXT_DELAY_MS
    const hiddenScale = prefersReducedMotion ? 1 : 0
    const enterTransition: Transition = prefersReducedMotion
        ? INSTANT_TRANSITION
        : {duration: MODAL_ENTER_DURATION_S, ease: MODAL_EASE_OVERSHOOT}
    const exitTransition: Transition = prefersReducedMotion
        ? INSTANT_TRANSITION
        : {duration: MODAL_EXIT_DURATION_S, ease: MODAL_EASE_EXIT}

    return (
        <motion.section
            aria-labelledby="project-details-heading"
            initial={{scale: hiddenScale}}
            animate={{scale: 1, transition: enterTransition}}
            exit={{scale: hiddenScale, transition: exitTransition}}
            className="flex max-h-full w-full max-w-md origin-center flex-col gap-4 overflow-y-auto overscroll-contain rounded-frame bg-raised p-card text-ink shadow-overlay will-change-transform sm:max-w-2xl lg:max-w-3xl lg:gap-6 lg:p-8">
            <header className="flex items-start justify-between gap-2 sm:gap-4">
                <div className="flex min-w-0 flex-col gap-1">
                    <p className="font-mono text-body-sm wrap-anywhere text-muted uppercase">
                        {project.categoryCompact ? (
                            <>
                                <RollText trigger="immediate" delay={revealDelay} className="sm:hidden">
                                    {project.categoryCompact[locale]}
                                </RollText>
                                <RollText trigger="immediate" delay={revealDelay} className="hidden sm:inline">
                                    {project.category[locale]}
                                </RollText>
                            </>
                        ) : (
                            <RollText trigger="immediate" delay={revealDelay}>
                                {project.category[locale]}
                            </RollText>
                        )}
                    </p>
                    <RollText
                        as="h2"
                        id="project-details-heading"
                        trigger="immediate"
                        delay={revealDelay + 60}
                        className="text-headline-md text-balance wrap-anywhere">
                        {project.title}
                    </RollText>
                </div>
                <ModalCloseButton label={labels.closeDetails} onClick={onClose} />
            </header>

            <ProjectDetails project={project} locale={locale} labels={labels} revealDelay={revealDelay} />
        </motion.section>
    )
}

function ProjectCardContent({project, isClone}: {project: Project; isClone: boolean}) {
    return (
        <>
            <div className="relative aspect-16/10 w-full overflow-hidden rounded-frame-inner bg-canvas">
                <Image
                    src={project.thumbnailSrc}
                    alt=""
                    fill
                    loading="eager"
                    draggable={false}
                    sizes="(min-width: 80rem) 32rem, (min-width: 64rem) 28rem, (min-width: 40rem) 24rem, 18rem"
                    className={`pointer-events-none object-cover transition-transform duration-(--motion-enter-duration) ease-enter select-none group-hover:scale-[1.05] group-focus-visible:scale-[1.05] motion-reduce:transition-none ${project.thumbnailPosition === 'top' ? 'object-top' : 'object-center'}`}
                />
            </div>
            <span className="flex items-center px-2 pb-2 font-mono text-mono-sm text-current uppercase md:px-4 md:pb-2">
                {isClone ? (
                    <span>{project.title}</span>
                ) : (
                    <RollText trigger="ready" delay={60}>
                        {project.title}
                    </RollText>
                )}
            </span>
        </>
    )
}

function ProjectMarqueeCard({
    project,
    isClone,
    actionLabel,
    cursorActive,
    prefersReducedMotion,
    onOpen,
    onPointerEnter,
    onPointerMove,
    onPointerLeave
}: {
    project: Project
    isClone: boolean
    actionLabel: string
    cursorActive: boolean
    prefersReducedMotion: boolean
    onOpen: (project: Project) => void
    onPointerEnter: (event: ReactPointerEvent<HTMLElement>) => void
    onPointerMove: (event: ReactPointerEvent<HTMLElement>) => void
    onPointerLeave: (event: ReactPointerEvent<HTMLElement>) => void
}) {
    const hoverScale = prefersReducedMotion ? undefined : {scale: 1.025}
    const cursorClass = cursorActive ? 'cursor-none' : 'cursor-pointer'

    if (isClone) {
        return (
            <motion.div
                role="presentation"
                whileHover={hoverScale}
                transition={CARD_ZOOM_TRANSITION}
                onClick={() => onOpen(project)}
                onPointerEnter={onPointerEnter}
                onPointerMove={onPointerMove}
                onPointerLeave={onPointerLeave}
                className={`${CARD_SURFACE_CLASS} ${cursorClass}`}>
                <ProjectCardContent project={project} isClone />
            </motion.div>
        )
    }

    return (
        <motion.button
            type="button"
            aria-label={`${actionLabel}: ${project.title}`}
            whileHover={hoverScale}
            transition={CARD_ZOOM_TRANSITION}
            onClick={() => onOpen(project)}
            onPointerEnter={onPointerEnter}
            onPointerMove={onPointerMove}
            onPointerLeave={onPointerLeave}
            className={`${CARD_SURFACE_CLASS} ${cursorClass}`}>
            <ProjectCardContent project={project} isClone={false} />
        </motion.button>
    )
}

/**
 * Projects showcase rendered as a smooth, continuous, infinite marquee carousel
 * with dark containers, electric violet hover zoom states, a shared Motion
 * `PointerCursor` ("View" / "Xem"), and a modal details dialog.
 */
export function ProjectsGallery({locale, labels}: ProjectsGalleryProps) {
    const dialogRef = useRef<HTMLDialogElement>(null)
    const viewportRef = useRef<HTMLDivElement>(null)
    const loopGroupRef = useRef<HTMLUListElement>(null)
    const loopWidthRef = useRef(0)
    const currentSpeedRef = useRef(MARQUEE_SPEED_PX_PER_S)

    const [selectedProject, setSelectedProject] = useState<Project | null>(null)
    const [isCardHovered, setIsCardHovered] = useState(false)
    const [isFocusedWithin, setIsFocusedWithin] = useState(false)

    const prefersReducedMotion = useSyncExternalStore(
        subscribeReducedMotion,
        getReducedMotionSnapshot,
        getReducedMotionServerSnapshot
    )
    const cursor = usePointerCursor(viewportRef)
    const trackX = useMotionValue(0)

    const isPaused = isCardHovered || isFocusedWithin || selectedProject !== null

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

    useEffect(() => {
        if (prefersReducedMotion) {
            trackX.jump(0)
            currentSpeedRef.current = 0
            return
        }

        const groupElement = loopGroupRef.current
        if (!groupElement) return

        const updateWidth = () => {
            loopWidthRef.current = groupElement.offsetWidth
        }

        updateWidth()
        const observer = new ResizeObserver(updateWidth)
        observer.observe(groupElement)

        return () => {
            observer.disconnect()
        }
    }, [prefersReducedMotion, trackX])

    useAnimationFrame((_, delta) => {
        if (prefersReducedMotion) return

        const loopWidth = loopWidthRef.current
        if (loopWidth <= 0) return

        const dt = Math.min(delta, MAX_FRAME_DELTA_MS) / 1000
        const targetSpeed = isPaused ? 0 : MARQUEE_SPEED_PX_PER_S
        const smoothing = 1 - Math.exp(-dt * SPEED_LERP_RATE)
        currentSpeedRef.current += (targetSpeed - currentSpeedRef.current) * smoothing

        if (currentSpeedRef.current < 0.05 && targetSpeed === 0) {
            currentSpeedRef.current = 0
            return
        }

        let nextX = trackX.get() - currentSpeedRef.current * dt
        if (nextX <= -loopWidth) {
            nextX += loopWidth * Math.floor(-nextX / loopWidth)
        }
        trackX.set(nextX)
    })

    function openDetails(project: Project) {
        cursor.hide()
        setIsCardHovered(false)
        setSelectedProject(project)
    }

    function closeDetails() {
        setIsCardHovered(false)
        setSelectedProject(null)
    }

    function handleCardPointerEnter(event: ReactPointerEvent<HTMLElement>) {
        if (event.pointerType === 'touch') return
        setIsCardHovered(true)
        cursor.show(event.clientX, event.clientY, true)
    }

    function handleCardPointerMove(event: ReactPointerEvent<HTMLElement>) {
        if (event.pointerType === 'touch') return
        cursor.move(event.clientX, event.clientY)
    }

    function handleCardPointerLeave(event: ReactPointerEvent<HTMLElement>) {
        if (event.pointerType === 'touch') return
        setIsCardHovered(false)
        cursor.hide()
    }

    function renderLoopItems(groupIndex: number) {
        const items: {project: Project; isClone: boolean; key: string}[] = []
        for (let copy = 0; copy < COPIES_PER_LOOP_GROUP; copy += 1) {
            const isClone = groupIndex > 0 || copy > 0
            for (const project of projects) {
                items.push({
                    project,
                    isClone,
                    key: `g${groupIndex}-c${copy}-${project.id}`
                })
            }
        }
        return items
    }

    return (
        <>
            <section aria-label={labels.thumbnailGallery} className="col-span-full w-full">
                <div
                    ref={viewportRef}
                    onPointerLeave={handleCardPointerLeave}
                    onFocusCapture={() => setIsFocusedWithin(true)}
                    onBlurCapture={(event) => {
                        if (!event.currentTarget.contains(event.relatedTarget)) {
                            setIsFocusedWithin(false)
                        }
                    }}
                    className={`relative w-full py-6 md:py-8 ${prefersReducedMotion ? '' : 'overflow-x-clip'}`}>
                    {prefersReducedMotion ? (
                        <div className="grid-page w-full">
                            <ul className="content-frame grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
                                {projects.map((project) => (
                                    <li key={project.id} className="min-w-0">
                                        <ProjectMarqueeCard
                                            project={project}
                                            isClone={false}
                                            actionLabel={labels.thumbnailAction}
                                            cursorActive={cursor.isVisible}
                                            prefersReducedMotion
                                            onOpen={openDetails}
                                            onPointerEnter={handleCardPointerEnter}
                                            onPointerMove={handleCardPointerMove}
                                            onPointerLeave={handleCardPointerLeave}
                                        />
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ) : (
                        <motion.div style={{x: trackX}} className="flex w-max will-change-transform">
                            <ul ref={loopGroupRef} className="flex shrink-0 gap-4 pr-4 md:gap-6 md:pr-6">
                                {renderLoopItems(0).map(({project, isClone, key}) => (
                                    <li
                                        key={key}
                                        aria-hidden={isClone || undefined}
                                        className="w-72 shrink-0 sm:w-96 lg:w-112 xl:w-128">
                                        <ProjectMarqueeCard
                                            project={project}
                                            isClone={isClone}
                                            actionLabel={labels.thumbnailAction}
                                            cursorActive={cursor.isVisible}
                                            prefersReducedMotion={false}
                                            onOpen={openDetails}
                                            onPointerEnter={handleCardPointerEnter}
                                            onPointerMove={handleCardPointerMove}
                                            onPointerLeave={handleCardPointerLeave}
                                        />
                                    </li>
                                ))}
                            </ul>
                            <ul aria-hidden="true" className="flex shrink-0 gap-4 pr-4 md:gap-6 md:pr-6">
                                {renderLoopItems(1).map(({project, key}) => (
                                    <li key={key} className="w-72 shrink-0 sm:w-96 lg:w-112 xl:w-128">
                                        <ProjectMarqueeCard
                                            project={project}
                                            isClone
                                            actionLabel={labels.thumbnailAction}
                                            cursorActive={cursor.isVisible}
                                            prefersReducedMotion={false}
                                            onOpen={openDetails}
                                            onPointerEnter={handleCardPointerEnter}
                                            onPointerMove={handleCardPointerMove}
                                            onPointerLeave={handleCardPointerLeave}
                                        />
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    )}

                    <PointerCursor
                        label={labels.cursorView}
                        visible={cursor.isVisible}
                        x={cursor.x}
                        y={cursor.y}
                        cursorKey="projects-view-cursor"
                        className="projects-view-cursor"
                    />
                </div>

                <div className="mt-4 grid-page w-full">
                    <p className="content-frame flex items-center justify-end gap-2 text-right font-mono text-body-sm text-muted uppercase">
                        <RollText>{labels.thumbnailHint}</RollText>
                        <ArrowRight aria-hidden="true" className="size-icon-inline shrink-0" />
                    </p>
                </div>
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
                            initial={{opacity: prefersReducedMotion ? 1 : 0}}
                            animate={{
                                opacity: 1,
                                transition: prefersReducedMotion
                                    ? INSTANT_TRANSITION
                                    : {duration: MODAL_ENTER_DURATION_S, ease: [0.22, 1, 0.36, 1]}
                            }}
                            exit={{
                                opacity: prefersReducedMotion ? 1 : 0,
                                transition: prefersReducedMotion
                                    ? INSTANT_TRANSITION
                                    : {duration: MODAL_EXIT_DURATION_S, ease: MODAL_EASE_EXIT}
                            }}
                            onClick={(event) => {
                                if (event.target === event.currentTarget) closeDetails()
                            }}
                            className="flex h-full w-full items-center justify-center bg-ink/40 p-gutter">
                            <ProjectDialogPanel
                                project={selectedProject}
                                locale={locale}
                                labels={labels}
                                prefersReducedMotion={prefersReducedMotion}
                                onClose={closeDetails}
                            />
                        </motion.div>
                    )}
                </AnimatePresence>
            </dialog>
        </>
    )
}
