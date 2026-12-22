'use client'

import {CodeXml, Mail, Send, type LucideIcon} from 'lucide-react'
import {AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, type Transition} from 'motion/react'
import Image from 'next/image'
import {
    useCallback,
    useEffect,
    useRef,
    useState,
    type CSSProperties,
    type KeyboardEvent as ReactKeyboardEvent,
    type PointerEvent as ReactPointerEvent
} from 'react'
import {RollText} from '@/components/ui/RollText'
import {SiteLink} from '@/components/ui/SiteLink'
import {useMagnetic} from '@/components/ui/useMagnetic'

const MotionSiteLink = motion.create(SiteLink)

export type HeroShowcaseSlide = {
    id: 'portrait' | 'workspace' | 'campus'
    src: string
    alt: string
    fit: 'cover' | 'contain'
    buttonLabel: string
}

export type HeroShowcaseGalleryProps = {
    galleryLabel: string
    dragLabel: string
    slides: HeroShowcaseSlide[]
    universityTitle: string
    universitySubtitle: string
    quoteLabel: string
    quoteText: string
    emailLabel: string
    emailHref: string
    githubLabel: string
    githubHref: string
    telegramLabel: string
    telegramHref: string | null
}

type SlideTransitionMeta = {
    direction: 1 | -1
    releaseOffsetPercent: number
}

const SWIPE_THRESHOLD_PX = 48
const AUTOPLAY_INTERVAL_MS = 4500
const SLIDE_DURATION_S = 0.85
const EASE_SLIDE = [0.22, 1, 0.36, 1] as const
const EASE_OVERSHOOT = [0.34, 1.24, 0.64, 1] as const
const EASE_EXIT = [0.36, 0, 0.66, -0.22] as const
const CURSOR_ENTER_TRANSITION: Transition = {duration: 0.42, ease: EASE_OVERSHOOT}
const CURSOR_EXIT_TRANSITION: Transition = {duration: 0.28, ease: EASE_EXIT}
const CURSOR_SPRING = {stiffness: 180, damping: 26, mass: 0.5}
const INSTANT_TRANSITION: Transition = {duration: 0}

const DOCK_ROLL_TRANSITION_CLASS =
    'transition-transform duration-(--motion-nav-enter-duration) ease-curtain will-change-transform motion-reduce:transition-none'

function wrapIndex(index: number, length: number) {
    return ((index % length) + length) % length
}

function createDockRollDelay(enterStep: number, exitStep: number): CSSProperties {
    return {
        '--roll-delay-in': `calc(var(--motion-sequence-step) * ${enterStep})`,
        '--roll-delay-out': `calc(var(--motion-sequence-step) * ${exitStep})`
    } as CSSProperties
}

function DockArcWing({side}: {side: 'left' | 'right'}) {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 64 56"
            preserveAspectRatio="none"
            className={`hero-contact-dock-arc pointer-events-none h-full w-14 shrink-0 fill-canvas md:w-18 ${
                side === 'left' ? '-mr-px' : '-ml-px -scale-x-100'
            }`}>
            <path d="M64 0C28 0 36 56 0 56h64V0Z" />
        </svg>
    )
}

function HeroContactLink({href, label, icon: Icon}: {href: string; label: string; icon: LucideIcon}) {
    const iconDelay = createDockRollDelay(0, 2)
    const labelDelay = createDockRollDelay(2, 0)
    const rollPairClass = `${DOCK_ROLL_TRANSITION_CLASS} delay-(--roll-delay-out) group-hover:delay-(--roll-delay-in)`
    const magnetic = useMagnetic({outerX: 6, outerY: 4, innerX: 4, innerY: 3})

    return (
        <MotionSiteLink
            href={href}
            style={magnetic.outerStyle}
            onPointerMove={magnetic.handlePointerMove}
            onPointerLeave={magnetic.handlePointerLeave}
            className="group action-base size-10 p-0 text-ink no-underline will-change-transform md:size-auto md:min-h-10 md:px-3">
            <motion.span
                style={magnetic.innerStyle}
                className="inline-flex items-center justify-center gap-2 will-change-transform">
                <span className="sr-only">{label}</span>
                <span aria-hidden="true" className="grid size-icon-control shrink-0 overflow-hidden">
                    <span
                        style={iconDelay}
                        className={`col-start-1 row-start-1 grid size-full place-items-center group-hover:-translate-y-full motion-reduce:group-hover:translate-y-0 ${rollPairClass}`}>
                        <Icon className="size-icon-control" />
                    </span>
                    <span
                        style={iconDelay}
                        className={`col-start-1 row-start-1 grid size-full translate-y-full place-items-center group-hover:translate-y-0 motion-reduce:hidden ${rollPairClass}`}>
                        <Icon className="size-icon-control" />
                    </span>
                </span>
                <span aria-hidden="true" className="-my-[0.15em] hidden overflow-hidden md:inline-grid">
                    <span
                        style={labelDelay}
                        className={`col-start-1 row-start-1 py-[0.15em] whitespace-nowrap group-hover:-translate-y-full motion-reduce:group-hover:translate-y-0 ${rollPairClass}`}>
                        {label}
                    </span>
                    <span
                        style={labelDelay}
                        className={`col-start-1 row-start-1 translate-y-full py-[0.15em] whitespace-nowrap group-hover:translate-y-0 motion-reduce:hidden ${rollPairClass}`}>
                        {label}
                    </span>
                </span>
            </motion.span>
        </MotionSiteLink>
    )
}

/**
 * Interactive Hero showcase gallery featuring infinite right-to-left slide
 * auto-advance, seamless infinite pointer drag, keyboard navigation, and a
 * smooth Motion-driven circular drag cursor.
 */
export function HeroShowcaseGallery({
    galleryLabel,
    dragLabel,
    slides,
    universityTitle,
    universitySubtitle,
    quoteLabel,
    quoteText,
    emailLabel,
    emailHref,
    githubLabel,
    githubHref,
    telegramLabel,
    telegramHref
}: HeroShowcaseGalleryProps) {
    const prefersReducedMotion = Boolean(useReducedMotion())
    const slideCount = slides.length
    const [activeIndex, setActiveIndex] = useState(0)
    const [transitionMeta, setTransitionMeta] = useState<SlideTransitionMeta>({
        direction: 1,
        releaseOffsetPercent: 0
    })
    const [dragOffsetPx, setDragOffsetPx] = useState(0)
    const [isDragging, setIsDragging] = useState(false)
    const [isCursorVisible, setIsCursorVisible] = useState(false)

    const viewportRef = useRef<HTMLDivElement>(null)
    const dragStartXRef = useRef<number | null>(null)
    const pointerIdRef = useRef<number | null>(null)

    const rawCursorX = useMotionValue(0)
    const rawCursorY = useMotionValue(0)
    const cursorX = useSpring(rawCursorX, CURSOR_SPRING)
    const cursorY = useSpring(rawCursorY, CURSOR_SPRING)

    const stepSlide = useCallback(
        (delta: 1 | -1, releaseOffsetPercent = 0) => {
            if (slideCount <= 1) return
            setTransitionMeta({direction: delta, releaseOffsetPercent})
            setActiveIndex((index) => wrapIndex(index + delta, slideCount))
        },
        [slideCount]
    )

    useEffect(() => {
        if (prefersReducedMotion || isDragging || slideCount <= 1) return

        const timerId = window.setInterval(() => {
            stepSlide(1, 0)
        }, AUTOPLAY_INTERVAL_MS)

        return () => {
            window.clearInterval(timerId)
        }
    }, [activeIndex, isDragging, prefersReducedMotion, slideCount, stepSlide])

    function updateCursorPosition(clientX: number, clientY: number, jump = false) {
        const rect = viewportRef.current?.getBoundingClientRect()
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

    function handlePointerEnter(event: ReactPointerEvent<HTMLDivElement>) {
        if (event.pointerType === 'touch') return
        updateCursorPosition(event.clientX, event.clientY, true)
        setIsCursorVisible(true)
    }

    function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
        if (event.pointerType !== 'touch') {
            if (!isCursorVisible) {
                updateCursorPosition(event.clientX, event.clientY, true)
                setIsCursorVisible(true)
            } else {
                updateCursorPosition(event.clientX, event.clientY)
            }
        }

        if (!isDragging || dragStartXRef.current === null || pointerIdRef.current !== event.pointerId) return
        setDragOffsetPx(event.clientX - dragStartXRef.current)
    }

    function handlePointerLeave(event: ReactPointerEvent<HTMLDivElement>) {
        if (event.pointerType === 'touch') return
        if (!isDragging) {
            setIsCursorVisible(false)
        }
    }

    function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
        if (event.button !== 0 && event.pointerType === 'mouse') return
        if ((event.target as HTMLElement).closest('button, a')) return

        pointerIdRef.current = event.pointerId
        dragStartXRef.current = event.clientX
        setIsDragging(true)
        if (event.pointerType !== 'touch') {
            updateCursorPosition(event.clientX, event.clientY, !isCursorVisible)
            setIsCursorVisible(true)
        }
        event.currentTarget.setPointerCapture(event.pointerId)
    }

    function finishDrag(event: ReactPointerEvent<HTMLDivElement>) {
        if (!isDragging || pointerIdRef.current !== event.pointerId) return

        const rect = viewportRef.current?.getBoundingClientRect()
        const width = rect?.width ?? 0
        const releasePercent = width > 0 ? Math.max(-95, Math.min(95, (dragOffsetPx / width) * 100)) : 0

        if (dragOffsetPx <= -SWIPE_THRESHOLD_PX) {
            stepSlide(1, releasePercent)
        } else if (dragOffsetPx >= SWIPE_THRESHOLD_PX) {
            stepSlide(-1, releasePercent)
        }

        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId)
        }

        if (event.pointerType !== 'touch' && rect) {
            const inside =
                event.clientX >= rect.left &&
                event.clientX <= rect.right &&
                event.clientY >= rect.top &&
                event.clientY <= rect.bottom
            setIsCursorVisible(inside)
        }

        pointerIdRef.current = null
        dragStartXRef.current = null
        setDragOffsetPx(0)
        setIsDragging(false)
    }

    function handleKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
        if (event.key === 'ArrowRight') {
            event.preventDefault()
            stepSlide(1, 0)
        } else if (event.key === 'ArrowLeft') {
            event.preventDefault()
            stepSlide(-1, 0)
        }
    }

    const activeSlide = slides[activeIndex]
    const slideTransition: Transition = prefersReducedMotion
        ? INSTANT_TRANSITION
        : {duration: SLIDE_DURATION_S, ease: EASE_SLIDE}

    const peekIndex =
        isDragging && dragOffsetPx !== 0 && slideCount > 1
            ? wrapIndex(activeIndex + (dragOffsetPx < 0 ? 1 : -1), slideCount)
            : null
    const peekSlide = peekIndex !== null ? slides[peekIndex] : null

    const slideVariants = {
        enter: ({direction, releaseOffsetPercent}: SlideTransitionMeta) => ({
            x: prefersReducedMotion ? 0 : `${(direction > 0 ? 100 : -100) + releaseOffsetPercent}%`
        }),
        center: {
            x: '0%'
        },
        exit: ({direction, releaseOffsetPercent}: SlideTransitionMeta) => ({
            x: prefersReducedMotion ? 0 : [`${releaseOffsetPercent}%`, `${direction > 0 ? -100 : 100}%`]
        })
    }

    return (
        <section aria-label={galleryLabel} className="hero-gallery-section content-frame">
            <div className="hero-gallery-showcase relative flex w-full flex-col rounded-frame bg-panel md:aspect-16/9">
                <div
                    ref={viewportRef}
                    tabIndex={0}
                    role="region"
                    aria-roledescription="carousel"
                    aria-label={galleryLabel}
                    onPointerEnter={handlePointerEnter}
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={finishDrag}
                    onPointerCancel={finishDrag}
                    onPointerLeave={handlePointerLeave}
                    onKeyDown={handleKeyDown}
                    className={`hero-gallery-viewport relative aspect-16/9 w-full touch-pan-y overflow-hidden rounded-t-frame select-none md:h-full md:rounded-frame ${
                        isCursorVisible ? 'cursor-none' : 'cursor-grab active:cursor-grabbing'
                    }`}>
                    {slides.map((slide) => (
                        <div
                            key={`preload-${slide.id}`}
                            aria-hidden="true"
                            className="pointer-events-none invisible absolute inset-0">
                            <Image
                                src={slide.src}
                                alt=""
                                fill
                                loading="eager"
                                sizes="(min-width: 1536px) 1440px, (min-width: 1200px) calc(100vw - 96px), (min-width: 768px) calc(100vw - 48px), (min-width: 448px) 448px, calc(100vw - 32px)"
                                className={slide.fit === 'contain' ? 'object-contain' : 'object-cover object-center'}
                            />
                        </div>
                    ))}

                    {peekSlide && (
                        <div
                            aria-hidden="true"
                            className={`hero-gallery-peek absolute inset-y-0 flex h-full w-full items-center justify-center bg-panel will-change-transform ${
                                dragOffsetPx < 0 ? 'left-full' : '-left-full'
                            }`}
                            style={{transform: `translate3d(${dragOffsetPx}px, 0, 0)`}}>
                            <Image
                                src={peekSlide.src}
                                alt=""
                                fill
                                loading="eager"
                                draggable={false}
                                sizes="(min-width: 1536px) 1440px, (min-width: 1200px) calc(100vw - 96px), (min-width: 768px) calc(100vw - 48px), (min-width: 448px) 448px, calc(100vw - 32px)"
                                className={`hero-gallery-image pointer-events-none select-none ${
                                    peekSlide.fit === 'contain' ? 'object-contain' : 'object-cover object-center'
                                }`}
                            />
                        </div>
                    )}

                    <AnimatePresence initial={false} custom={transitionMeta} mode="sync">
                        <motion.div
                            key={activeSlide.id}
                            custom={transitionMeta}
                            variants={slideVariants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={slideTransition}
                            role="group"
                            aria-roledescription="slide"
                            aria-label={`${activeIndex + 1} / ${slideCount}`}
                            className="hero-gallery-slide absolute inset-0 flex h-full w-full items-center justify-center overflow-hidden will-change-transform">
                            <div
                                className="relative h-full w-full bg-panel"
                                style={{
                                    transform: isDragging ? `translate3d(${dragOffsetPx}px, 0, 0)` : undefined,
                                    transition: isDragging ? 'none' : undefined
                                }}>
                                <Image
                                    src={activeSlide.src}
                                    alt={activeSlide.alt}
                                    fill
                                    priority={activeIndex === 0}
                                    loading="eager"
                                    draggable={false}
                                    sizes="(min-width: 1536px) 1440px, (min-width: 1200px) calc(100vw - 96px), (min-width: 768px) calc(100vw - 48px), (min-width: 448px) 448px, calc(100vw - 32px)"
                                    className={`hero-gallery-image pointer-events-none select-none ${
                                        activeSlide.fit === 'contain' ? 'object-contain' : 'object-cover object-center'
                                    }`}
                                />
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    <AnimatePresence>
                        {isCursorVisible && (
                            <motion.div
                                key="hero-drag-cursor"
                                aria-hidden="true"
                                style={{x: cursorX, y: cursorY}}
                                initial={{scale: prefersReducedMotion ? 1 : 0}}
                                animate={{scale: isDragging && !prefersReducedMotion ? 0.88 : 1}}
                                exit={{
                                    scale: prefersReducedMotion ? 1 : 0,
                                    transition: prefersReducedMotion ? INSTANT_TRANSITION : CURSOR_EXIT_TRANSITION
                                }}
                                transition={prefersReducedMotion ? INSTANT_TRANSITION : CURSOR_ENTER_TRANSITION}
                                className="hero-drag-cursor pointer-events-none absolute top-0 left-0 z-30 -mt-11 -ml-11 grid size-22 place-items-center rounded-control bg-inverse font-mono text-label-compact tracking-wide text-on-inverse uppercase will-change-transform">
                                {dragLabel}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <div
                    onPointerEnter={() => setIsCursorVisible(false)}
                    className="hero-gallery-overlays flex flex-col gap-2 px-card-compact pt-card-compact pb-card md:contents">
                    <article
                        onPointerEnter={() => setIsCursorVisible(false)}
                        className="hero-university-card rounded-card bg-inverse p-card-compact md:absolute md:top-6 md:left-6 md:max-w-55 lg:max-w-60">
                        <header className="mb-1">
                            <RollText
                                as="h2"
                                trigger="ready"
                                delay={360}
                                className="hero-university-title text-title-lg text-on-inverse md:text-body-lg md:leading-(--leading-title) md:font-heading">
                                {universityTitle}
                            </RollText>
                        </header>
                        <RollText
                            as="p"
                            trigger="ready"
                            delay={420}
                            className="hero-university-subtitle text-body-sm text-balance text-on-inverse-muted">
                            {universitySubtitle}
                        </RollText>
                    </article>

                    <article
                        onPointerEnter={() => setIsCursorVisible(false)}
                        className="hero-quote-card rounded-card bg-selection p-card-compact md:absolute md:right-6 md:bottom-20 md:max-w-65 lg:bottom-8 lg:max-w-70">
                        <header className="mb-1">
                            <RollText
                                as="h2"
                                trigger="ready"
                                delay={400}
                                className="hero-quote-label text-label-md text-on-selection">
                                {quoteLabel}
                            </RollText>
                        </header>
                        <RollText
                            as="p"
                            trigger="ready"
                            delay={460}
                            className="hero-quote-text font-hand text-body-md leading-(--leading-annotation) text-balance text-on-selection">
                            {quoteText}
                        </RollText>
                    </article>
                </div>

                <div
                    onPointerEnter={() => setIsCursorVisible(false)}
                    className="hero-contact-dock-wrap relative -bottom-px z-10 flex items-stretch justify-center md:absolute md:-bottom-px md:left-1/2 md:-translate-x-1/2">
                    <div className="flex h-14 items-stretch md:h-15">
                        <DockArcWing side="left" />
                        <div className="hero-contact-dock inline-flex items-center justify-center gap-2 bg-canvas px-4 py-2 md:gap-6 md:px-6">
                            <HeroContactLink href={emailHref} label={emailLabel} icon={Mail} />
                            <HeroContactLink href={githubHref} label={githubLabel} icon={CodeXml} />
                            {telegramHref ? (
                                <HeroContactLink href={telegramHref} label={telegramLabel} icon={Send} />
                            ) : null}
                        </div>
                        <DockArcWing side="right" />
                    </div>
                </div>
            </div>
        </section>
    )
}
