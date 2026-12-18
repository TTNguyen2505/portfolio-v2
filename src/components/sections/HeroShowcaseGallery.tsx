'use client'

import {CodeXml, Mail} from 'lucide-react'
import Image from 'next/image'
import {
    useCallback,
    useRef,
    useState,
    type KeyboardEvent as ReactKeyboardEvent,
    type PointerEvent as ReactPointerEvent
} from 'react'

export type HeroShowcaseSlide = {
    id: 'portrait' | 'workspace' | 'campus'
    src: string
    alt: string
    fit: 'cover' | 'contain'
    backdropStyle?: string
    buttonLabel: string
}

export type HeroShowcaseGalleryProps = {
    galleryLabel: string
    slides: HeroShowcaseSlide[]
    universityTitle: string
    universitySubtitle: string
    quoteLabel: string
    quoteText: string
    emailLabel: string
    emailHref: string
    githubLabel: string
    githubHref: string
}

const SWIPE_THRESHOLD_PX = 48
const RESISTANCE_FACTOR = 0.28

/**
 * Interactive Hero showcase gallery matching Stitch Desktop (1280px),
 * Tablet (768px), and Mobile (390px) layouts with smooth mouse drag
 * and touch swipe gestures.
 */
export function HeroShowcaseGallery({
    galleryLabel,
    slides,
    universityTitle,
    universitySubtitle,
    quoteLabel,
    quoteText,
    emailLabel,
    emailHref,
    githubLabel,
    githubHref
}: HeroShowcaseGalleryProps) {
    const [activeIndex, setActiveIndex] = useState(0)
    const [dragOffsetPx, setDragOffsetPx] = useState(0)
    const [isDragging, setIsDragging] = useState(false)
    const dragStartXRef = useRef<number | null>(null)
    const pointerIdRef = useRef<number | null>(null)
    const maxIndex = slides.length - 1

    const clampSlideIndex = useCallback((index: number) => Math.max(0, Math.min(maxIndex, index)), [maxIndex])

    function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
        if (event.button !== 0 && event.pointerType === 'mouse') return
        if ((event.target as HTMLElement).closest('button, a')) return

        pointerIdRef.current = event.pointerId
        dragStartXRef.current = event.clientX
        setIsDragging(true)
        event.currentTarget.setPointerCapture(event.pointerId)
    }

    function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
        if (!isDragging || dragStartXRef.current === null || pointerIdRef.current !== event.pointerId) return

        const rawDelta = event.clientX - dragStartXRef.current
        const isPullingPastStart = activeIndex === 0 && rawDelta > 0
        const isPullingPastEnd = activeIndex === maxIndex && rawDelta < 0
        const nextOffset = isPullingPastStart || isPullingPastEnd ? rawDelta * RESISTANCE_FACTOR : rawDelta

        setDragOffsetPx(nextOffset)
    }

    function finishDrag(event: ReactPointerEvent<HTMLDivElement>) {
        if (!isDragging || pointerIdRef.current !== event.pointerId) return

        if (dragOffsetPx <= -SWIPE_THRESHOLD_PX && activeIndex < maxIndex) {
            setActiveIndex((index) => clampSlideIndex(index + 1))
        } else if (dragOffsetPx >= SWIPE_THRESHOLD_PX && activeIndex > 0) {
            setActiveIndex((index) => clampSlideIndex(index - 1))
        }

        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId)
        }

        pointerIdRef.current = null
        dragStartXRef.current = null
        setDragOffsetPx(0)
        setIsDragging(false)
    }

    function handleKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
        if (event.key === 'ArrowRight') {
            event.preventDefault()
            setActiveIndex((index) => clampSlideIndex(index + 1))
        } else if (event.key === 'ArrowLeft') {
            event.preventDefault()
            setActiveIndex((index) => clampSlideIndex(index - 1))
        }
    }

    return (
        <section aria-label={galleryLabel} className="hero-gallery-section w-full">
            <div className="hero-gallery-showcase relative flex w-full flex-col overflow-hidden rounded-xl bg-panel md:h-[480px] lg:h-[520px]">
                <div
                    tabIndex={0}
                    role="region"
                    aria-roledescription="carousel"
                    aria-label={galleryLabel}
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={finishDrag}
                    onPointerCancel={finishDrag}
                    onKeyDown={handleKeyDown}
                    style={{touchAction: 'pan-y'}}
                    className="hero-gallery-viewport relative h-[240px] w-full cursor-grab overflow-hidden select-none active:cursor-grabbing md:h-full">
                    <div
                        className={`hero-gallery-track flex h-full w-full ${
                            isDragging
                                ? 'transition-none'
                                : 'transition-transform duration-(--motion-enter-duration) ease-enter motion-reduce:transition-none'
                        }`}
                        style={{
                            transform: `translate3d(calc(-${activeIndex * 100}% + ${dragOffsetPx}px), 0, 0)`
                        }}>
                        {slides.map((slide, index) => (
                            <div
                                key={slide.id}
                                role="group"
                                aria-roledescription="slide"
                                aria-label={`${index + 1} / ${slides.length}`}
                                style={slide.backdropStyle ? {backgroundColor: slide.backdropStyle} : undefined}
                                className="hero-gallery-slide relative flex h-full w-full shrink-0 items-center justify-center overflow-hidden bg-panel">
                                <Image
                                    src={slide.src}
                                    alt={slide.alt}
                                    fill
                                    priority={index === 0}
                                    draggable={false}
                                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 896px, 1152px"
                                    className={`hero-gallery-image pointer-events-none select-none ${
                                        slide.fit === 'contain' ? 'object-contain' : 'object-cover object-center'
                                    }`}
                                />
                            </div>
                        ))}
                    </div>

                    <div className="hero-gallery-pagination absolute bottom-2 left-1/2 z-20 flex -translate-x-1/2 items-center gap-0.5 rounded-control bg-raised/90 px-1.5 py-0.5 shadow-overlay backdrop-blur-sm md:bottom-5 md:left-6 md:translate-x-0">
                        {slides.map((slide, index) => {
                            const isActive = index === activeIndex

                            return (
                                <button
                                    key={slide.id}
                                    type="button"
                                    aria-label={slide.buttonLabel}
                                    aria-pressed={isActive}
                                    onClick={() => setActiveIndex(index)}
                                    className="hero-gallery-dot inline-flex h-6 min-w-6 items-center justify-center rounded-full px-1">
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
                </div>

                <div className="hero-gallery-overlays flex flex-col gap-2 px-4 pt-4 pb-6 md:contents md:p-0">
                    <article className="hero-university-card relative z-10 rounded-lg bg-raised p-4 shadow-overlay md:absolute md:top-6 md:left-6 md:max-w-[220px] lg:max-w-[240px]">
                        <header className="mb-1">
                            <h2 className="hero-university-title text-[1.5rem] leading-[1.3] font-medium tracking-[-0.015em] text-ink">
                                {universityTitle}
                            </h2>
                        </header>
                        <p className="hero-university-subtitle text-[0.75rem] leading-[1.5] text-muted md:text-[0.8125rem]">
                            {universitySubtitle}
                        </p>
                    </article>

                    <article className="hero-quote-card relative z-10 rounded-lg bg-raised p-4 shadow-overlay md:absolute md:right-6 md:bottom-20 md:max-w-[260px] lg:bottom-8 lg:max-w-[280px]">
                        <header className="mb-1">
                            <h2 className="hero-quote-label text-[1.125rem] leading-[1.35] font-medium text-ink">
                                {quoteLabel}
                            </h2>
                        </header>
                        <p className="hero-quote-text text-[0.75rem] leading-[1.5] text-muted italic md:text-[0.8125rem]">
                            {quoteText}
                        </p>
                    </article>
                </div>

                <div className="hero-contact-dock-wrap relative z-10 flex justify-center md:absolute md:bottom-0 md:left-1/2 md:-translate-x-1/2">
                    <div className="hero-contact-dock inline-flex items-center gap-4 rounded-t-xl bg-canvas px-6 py-2.5 shadow-overlay md:bg-raised md:py-3">
                        <a
                            href={emailHref}
                            className="hero-contact-email inline-flex items-center justify-center gap-2 rounded-control px-4 py-1.5 text-[0.875rem] leading-5 font-medium text-ink no-underline transition-colors duration-(--motion-state-duration) ease-state hover:bg-panel motion-reduce:transition-none">
                            <Mail aria-hidden="true" size={18} />
                            <span>{emailLabel}</span>
                        </a>
                        <a
                            href={githubHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hero-contact-github inline-flex items-center justify-center gap-2 rounded-control px-4 py-1.5 text-[0.875rem] leading-5 font-medium text-ink no-underline transition-colors duration-(--motion-state-duration) ease-state hover:bg-panel motion-reduce:transition-none">
                            <CodeXml aria-hidden="true" size={18} />
                            <span>{githubLabel}</span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}
