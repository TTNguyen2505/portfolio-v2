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
        <section aria-label={galleryLabel} className="hero-gallery-section col-text hero-frame">
            <div className="hero-gallery-showcase relative flex w-full flex-col rounded-xl bg-panel md:h-120 lg:h-130">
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
                    className="hero-gallery-viewport relative h-60 w-full cursor-grab touch-pan-y overflow-hidden rounded-t-xl select-none active:cursor-grabbing md:h-full md:rounded-xl">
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
                                className="hero-gallery-slide relative flex h-full w-full shrink-0 items-center justify-center overflow-hidden bg-panel">
                                <Image
                                    src={slide.src}
                                    alt={slide.alt}
                                    fill
                                    priority={index === 0}
                                    draggable={false}
                                    sizes="(min-width: 1152px) 1104px, (min-width: 896px) and (max-width: 1023px) 848px, (min-width: 768px) calc(100vw - 48px), (min-width: 448px) 416px, calc(100vw - 32px)"
                                    className={`hero-gallery-image pointer-events-none select-none ${
                                        slide.fit === 'contain' ? 'object-contain' : 'object-cover object-center'
                                    }`}
                                />
                            </div>
                        ))}
                    </div>

                    <div className="hero-gallery-pagination absolute bottom-2 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1 rounded-control bg-raised px-2 py-1 shadow-overlay md:bottom-6 md:left-6 md:translate-x-0">
                        {slides.map((slide, index) => {
                            const isActive = index === activeIndex

                            return (
                                <button
                                    key={slide.id}
                                    type="button"
                                    aria-label={slide.buttonLabel}
                                    aria-pressed={isActive}
                                    onClick={() => setActiveIndex(index)}
                                    className="hero-gallery-dot inline-flex h-6 min-w-6 items-center justify-center rounded-control px-1">
                                    <span
                                        aria-hidden="true"
                                        className={`h-2 rounded-control transition-[width,background-color] duration-(--motion-state-duration) ease-state motion-reduce:transition-none ${
                                            isActive ? 'w-6 bg-accent' : 'w-2 bg-outline'
                                        }`}
                                    />
                                </button>
                            )
                        })}
                    </div>
                </div>

                <div className="hero-gallery-overlays flex flex-col gap-2 px-4 pt-4 pb-6 md:contents">
                    <article className="hero-university-card rounded-card bg-raised p-4 md:absolute md:top-6 md:left-6 md:max-w-55 md:shadow-overlay lg:max-w-60">
                        <header className="mb-1">
                            <h2 className="hero-university-title text-title-lg text-ink md:text-body-lg md:leading-(--leading-title) md:font-(--weight-heading)">
                                {universityTitle}
                            </h2>
                        </header>
                        <p className="hero-university-subtitle text-body-sm text-balance text-muted">
                            {universitySubtitle}
                        </p>
                    </article>

                    <article className="hero-quote-card rounded-card bg-raised p-4 md:absolute md:right-6 md:bottom-20 md:max-w-65 md:shadow-overlay lg:bottom-8 lg:max-w-70">
                        <header className="mb-1">
                            <h2 className="hero-quote-label text-label-md text-ink">{quoteLabel}</h2>
                        </header>
                        <p className="hero-quote-text font-hand text-body-md leading-(--leading-annotation) text-balance text-muted">
                            {quoteText}
                        </p>
                    </article>
                </div>

                <div className="hero-contact-dock-wrap relative z-10 flex justify-center md:absolute md:bottom-0 md:left-1/2 md:-translate-x-1/2">
                    <div className="hero-contact-dock inline-flex flex-wrap justify-center gap-4 rounded-t-xl bg-canvas px-6 py-2 md:bg-raised md:shadow-overlay">
                        <a
                            href={emailHref}
                            className="hero-contact-email action-base min-h-10 py-1 text-label-compact text-ink hover:bg-panel">
                            <Mail aria-hidden="true" size={20} />
                            <span>{emailLabel}</span>
                        </a>
                        <a
                            href={githubHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hero-contact-github action-base min-h-10 py-1 text-label-compact text-ink hover:bg-panel">
                            <CodeXml aria-hidden="true" size={20} />
                            <span>{githubLabel}</span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}
