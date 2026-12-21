'use client'

import {ArrowRight, ArrowUpRight} from 'lucide-react'
import {
    AnimatePresence,
    animate,
    motion,
    useDragControls,
    useMotionValue,
    useReducedMotion,
    useSpring,
    useTransform,
    type MotionValue,
    type PanInfo,
    type Transition
} from 'motion/react'
import Image from 'next/image'
import {useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent} from 'react'
import {ProjectPreview} from '@/components/composite/ProjectPreview'
import {Button} from '@/components/ui/Button'
import {Eyebrow} from '@/components/ui/Eyebrow'
import {RollText} from '@/components/ui/RollText'
import type {FeaturedProject, Locale} from '@/content/projects'

type FeaturedProjectsProps = {
    locale: Locale
    eyebrow: string
    heading: string
    subtitle: string
    inspectLabel: string
    viewAllLabel: string
    dragLabel: string
    projects: FeaturedProject[]
}

const SWIPE_THRESHOLD_PX = 80
const SWIPE_VELOCITY_THRESHOLD = 450
const CURSOR_SPRING = {stiffness: 180, damping: 26, mass: 0.5}
const DECK_SPRING: Transition = {type: 'spring', stiffness: 320, damping: 30, mass: 0.85}
const CURSOR_ENTER_TRANSITION: Transition = {duration: 0.42, ease: [0.34, 1.24, 0.64, 1]}
const CURSOR_EXIT_TRANSITION: Transition = {duration: 0.28, ease: [0.36, 0, 0.66, -0.22]}
const INSTANT_TRANSITION: Transition = {duration: 0}

function wrapIndex(index: number, length: number) {
    return ((index % length) + length) % length
}

function isInteractiveTarget(target: EventTarget | null) {
    return target instanceof HTMLElement && Boolean(target.closest('a, button'))
}

function ProjectSideCard({
    project,
    side,
    dragX,
    prefersReducedMotion
}: {
    project: FeaturedProject
    side: 'left' | 'right'
    dragX: MotionValue<number>
    prefersReducedMotion: boolean
}) {
    const position = side === 'left' ? 'left-0 -rotate-6 text-left' : 'right-0 rotate-6 text-right'
    const x = useTransform(dragX, [-240, 0, 240], side === 'left' ? [-16, 0, 28] : [-28, 0, 16])
    const rotate = useTransform(dragX, [-240, 0, 240], side === 'left' ? [-10, -6, -1] : [1, 6, 10])
    const scale = useTransform(dragX, [-240, 0, 240], side === 'left' ? [0.94, 1, 1.05] : [1.05, 1, 0.94])

    return (
        <motion.button
            type="button"
            disabled
            tabIndex={-1}
            style={prefersReducedMotion ? undefined : {x, rotate, scale}}
            transition={prefersReducedMotion ? INSTANT_TRANSITION : DECK_SPRING}
            className={`pointer-events-none absolute z-10 flex h-60 w-28 flex-col justify-between gap-2 rounded-frame bg-panel p-frame-inset text-ink will-change-transform select-none md:h-75 md:w-40 md:gap-4 md:p-card lg:h-85 lg:w-64 ${position}`}>
            <RollText className="hidden font-mono text-body-sm text-muted uppercase md:inline">
                {project.platform}
            </RollText>
            <div className="relative w-full flex-1 overflow-hidden rounded-card bg-canvas">
                <Image
                    src={project.thumbnailSrc}
                    alt=""
                    fill
                    draggable={false}
                    sizes="(min-width: 64rem) 14rem, (min-width: 48rem) 8rem, 6rem"
                    className={`pointer-events-none object-cover opacity-80 select-none ${project.thumbnailPosition === 'top' ? 'object-top' : 'object-center'}`}
                />
            </div>
            <RollText className="text-label-compact">{project.title}</RollText>
        </motion.button>
    )
}

/**
 * Interactive featured projects deck with horizontal drag-to-reorder physics,
 * reactive side cards, keyboard navigation, and a Motion-driven circular drag cursor.
 */
export function FeaturedProjects({
    locale,
    eyebrow,
    heading,
    subtitle,
    inspectLabel,
    viewAllLabel,
    dragLabel,
    projects
}: FeaturedProjectsProps) {
    const prefersReducedMotion = Boolean(useReducedMotion())
    const projectCount = projects.length
    const [activeIndex, setActiveIndex] = useState(0)
    const [isDragging, setIsDragging] = useState(false)
    const [isCursorVisible, setIsCursorVisible] = useState(false)

    const deckRef = useRef<HTMLDivElement>(null)
    const dragControls = useDragControls()

    const dragX = useMotionValue(0)
    const cardRotate = useTransform(dragX, [-260, 0, 260], [-8, 0, 8])

    const rawCursorX = useMotionValue(0)
    const rawCursorY = useMotionValue(0)
    const cursorX = useSpring(rawCursorX, CURSOR_SPRING)
    const cursorY = useSpring(rawCursorY, CURSOR_SPRING)

    const activeProject = projects[activeIndex]
    const previousIndex = wrapIndex(activeIndex - 1, projectCount)
    const nextIndex = wrapIndex(activeIndex + 1, projectCount)
    const headingWords = heading.trim().split(/\s+/)
    const midpoint = Math.ceil(headingWords.length / 2)

    function reorderTo(targetIndex: number, incomingFrom: -1 | 1) {
        if (projectCount <= 1 || targetIndex === activeIndex) return
        setActiveIndex(targetIndex)
        if (prefersReducedMotion) {
            dragX.jump(0)
            return
        }
        dragX.set(incomingFrom > 0 ? -160 : 160)
        animate(dragX, 0, DECK_SPRING)
    }

    function updateCursorPosition(clientX: number, clientY: number, jump = false) {
        const rect = deckRef.current?.getBoundingClientRect()
        if (!rect) return
        const nextX = clientX - rect.left
        const nextY = clientY - rect.top
        if (jump) {
            rawCursorX.jump(nextX)
            rawCursorY.jump(nextY)
            cursorX.jump(nextX)
            cursorY.jump(nextY)
            return
        }
        rawCursorX.set(nextX)
        rawCursorY.set(nextY)
    }

    function handleCardPointerEnter(event: ReactPointerEvent<HTMLElement>) {
        if (event.pointerType === 'touch') return
        if (!isDragging && isInteractiveTarget(event.target)) {
            setIsCursorVisible(false)
            return
        }
        updateCursorPosition(event.clientX, event.clientY, true)
        setIsCursorVisible(true)
    }

    function handleCardPointerMove(event: ReactPointerEvent<HTMLElement>) {
        if (event.pointerType === 'touch') return
        if (!isDragging && isInteractiveTarget(event.target)) {
            setIsCursorVisible(false)
            return
        }
        if (!isCursorVisible) {
            updateCursorPosition(event.clientX, event.clientY, true)
            setIsCursorVisible(true)
            return
        }
        updateCursorPosition(event.clientX, event.clientY)
    }

    function handleCardPointerLeave(event: ReactPointerEvent<HTMLElement>) {
        if (event.pointerType === 'touch') return
        if (!isDragging) {
            setIsCursorVisible(false)
        }
    }

    function handleCardPointerDown(event: ReactPointerEvent<HTMLElement>) {
        if (event.button !== 0 && event.pointerType === 'mouse') return
        if (isInteractiveTarget(event.target)) return
        if (projectCount <= 1 || prefersReducedMotion) return

        if (event.pointerType !== 'touch') {
            updateCursorPosition(event.clientX, event.clientY, !isCursorVisible)
            setIsCursorVisible(true)
        }
        dragControls.start(event)
    }

    function handleDragStart(event: MouseEvent | TouchEvent | PointerEvent) {
        setIsDragging(true)
        if ('pointerType' in event && event.pointerType === 'touch') return
        if ('clientX' in event && 'clientY' in event) {
            updateCursorPosition(event.clientX, event.clientY, !isCursorVisible)
            setIsCursorVisible(true)
        }
    }

    function handleDrag(event: MouseEvent | TouchEvent | PointerEvent) {
        if ('pointerType' in event && event.pointerType === 'touch') return
        if ('clientX' in event && 'clientY' in event) {
            updateCursorPosition(event.clientX, event.clientY)
        }
    }

    function handleDragEnd(event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) {
        setIsDragging(false)

        if (info.offset.x <= -SWIPE_THRESHOLD_PX || info.velocity.x <= -SWIPE_VELOCITY_THRESHOLD) {
            reorderTo(previousIndex, -1)
        } else if (info.offset.x >= SWIPE_THRESHOLD_PX || info.velocity.x >= SWIPE_VELOCITY_THRESHOLD) {
            reorderTo(nextIndex, 1)
        }

        if ('pointerType' in event && event.pointerType === 'touch') return
        const rect = deckRef.current?.getBoundingClientRect()
        if (rect && 'clientX' in event && 'clientY' in event) {
            const inside =
                event.clientX >= rect.left &&
                event.clientX <= rect.right &&
                event.clientY >= rect.top &&
                event.clientY <= rect.bottom
            setIsCursorVisible(inside && !isInteractiveTarget(event.target))
        }
    }

    function handleDeckKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
        if (event.key === 'ArrowRight') {
            event.preventDefault()
            reorderTo(previousIndex, -1)
        } else if (event.key === 'ArrowLeft') {
            event.preventDefault()
            reorderTo(nextIndex, 1)
        }
    }

    return (
        <section
            id="featured-projects"
            aria-labelledby="featured-projects-heading"
            className="page-section overflow-x-hidden">
            <div className="relative col-text flex flex-col items-center gap-section-inset">
                <header className="relative z-10 flex w-full flex-col items-center gap-4 text-center">
                    <Eyebrow>{eyebrow}</Eyebrow>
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
                            className="max-w-prose font-hand text-annotation text-pretty text-muted md:max-w-md">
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
                    ref={deckRef}
                    role="group"
                    onKeyDown={handleDeckKeyDown}
                    className="relative flex w-screen max-w-94 items-center justify-center md:w-full md:max-w-4xl lg:max-w-6xl"
                    aria-label={heading}>
                    <ProjectSideCard
                        project={projects[nextIndex]}
                        side="left"
                        dragX={dragX}
                        prefersReducedMotion={prefersReducedMotion}
                    />

                    <motion.article
                        drag={prefersReducedMotion || projectCount <= 1 ? false : 'x'}
                        dragControls={dragControls}
                        dragListener={false}
                        dragConstraints={{left: 0, right: 0}}
                        dragElastic={0.85}
                        dragMomentum={false}
                        dragTransition={{bounceStiffness: 320, bounceDamping: 28}}
                        style={prefersReducedMotion ? undefined : {x: dragX, rotate: cardRotate}}
                        onPointerEnter={handleCardPointerEnter}
                        onPointerMove={handleCardPointerMove}
                        onPointerLeave={handleCardPointerLeave}
                        onPointerDown={handleCardPointerDown}
                        onDragStart={handleDragStart}
                        onDrag={handleDrag}
                        onDragEnd={handleDragEnd}
                        className={`relative z-20 flex w-66 shrink-0 touch-pan-y flex-col gap-frame-inset inset-frame bg-selection text-on-selection will-change-transform select-none md:w-full md:max-w-xl lg:w-3/4 lg:max-w-3xl ${
                            isCursorVisible ? 'cursor-none' : 'cursor-grab active:cursor-grabbing'
                        }`}>
                        <ProjectPreview
                            src={activeProject.thumbnailSrc}
                            alt={activeProject.previewAlt}
                            variant="featured"
                            objectPosition={activeProject.thumbnailPosition}
                        />

                        <div key={activeProject.slug} className="flex flex-col gap-2 p-frame-inset md:gap-4 md:p-card">
                            <div className="max-w-xl min-w-0">
                                <RollText as="p" className="font-mono text-mono-sm text-on-selection uppercase">
                                    {activeProject.tags.join(' · ')}
                                </RollText>
                                <RollText as="h3" delay={60} className="mt-2 text-title-lg">
                                    {activeProject.title}
                                </RollText>
                                <RollText
                                    as="p"
                                    delay={120}
                                    className="mt-2 text-body-md text-pretty text-on-selection">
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
                    </motion.article>

                    <ProjectSideCard
                        project={projects[previousIndex]}
                        side="right"
                        dragX={dragX}
                        prefersReducedMotion={prefersReducedMotion}
                    />

                    <AnimatePresence>
                        {isCursorVisible && (
                            <motion.div
                                key="featured-drag-cursor"
                                aria-hidden="true"
                                style={{x: cursorX, y: cursorY}}
                                initial={{scale: prefersReducedMotion ? 1 : 0}}
                                animate={{scale: isDragging && !prefersReducedMotion ? 0.88 : 1}}
                                exit={{
                                    scale: prefersReducedMotion ? 1 : 0,
                                    transition: prefersReducedMotion ? INSTANT_TRANSITION : CURSOR_EXIT_TRANSITION
                                }}
                                transition={prefersReducedMotion ? INSTANT_TRANSITION : CURSOR_ENTER_TRANSITION}
                                className="pointer-events-none absolute top-0 left-0 z-40 -mt-11 -ml-11 grid size-22 place-items-center rounded-control bg-inverse font-mono text-label-compact tracking-wide text-on-inverse uppercase will-change-transform">
                                {dragLabel}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <Button href={`/${locale}/projects`} icon={ArrowRight}>
                    {viewAllLabel}
                </Button>
            </div>
        </section>
    )
}
