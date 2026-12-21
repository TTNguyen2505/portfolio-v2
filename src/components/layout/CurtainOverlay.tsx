'use client'

import {animate, motion, stagger, type AnimationPlaybackControlsWithThen, type MotionValue} from 'motion/react'
import {Fragment, type RefObject} from 'react'
import {CURTAIN_SKEW_TRANSFORM, EASE_CURTAIN} from '@/components/ui/HoverCurtain'
import {startLenis, stopLenis} from '@/lib/lenis'

/**
 * Mirrors `--motion-ease-enter` and `--motion-sequence-step` in `src/styles/tokens.css`.
 */
export const EASE_ENTER = [0.16, 1, 0.3, 1] as const
export const TEXT_ENTER_DELAY_S = 0.05
export const WORD_ENTER_STAGGER_S = 0.06
export const WORD_ENTER_DURATION_S = 0.55
export const TEXT_HOLD_DURATION_MS = 500
export const PAGE_HOLD_DURATION_MS = 320
export const WORD_EXIT_STAGGER_S = 0.04
export const WORD_EXIT_DURATION_S = 0.38
export const CURTAIN_ENTER_DURATION_S = 0.58
export const CURTAIN_EXIT_DURATION_S = 0.72
export const PAGE_CURTAIN_EXIT_DURATION_S = 0.62
export const HIDDEN_WORD_Y = '135%'

const BLOCKED_SCROLL_KEYS = new Set(['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '])

export function lockPageScroll() {
    const root = document.documentElement
    const body = document.body
    const previousRootOverflow = root.style.overflow
    const previousBodyOverflow = body.style.overflow
    const previousRootOverscroll = root.style.overscrollBehavior
    const previousBodyOverscroll = body.style.overscrollBehavior

    root.style.overflow = 'hidden'
    body.style.overflow = 'hidden'
    root.style.overscrollBehavior = 'none'
    body.style.overscrollBehavior = 'none'
    stopLenis()

    const preventScrollEvent = (event: Event) => {
        event.preventDefault()
    }

    const preventScrollKey = (event: KeyboardEvent) => {
        if (BLOCKED_SCROLL_KEYS.has(event.key)) {
            event.preventDefault()
        }
    }

    window.addEventListener('wheel', preventScrollEvent, {passive: false})
    window.addEventListener('touchmove', preventScrollEvent, {passive: false})
    window.addEventListener('keydown', preventScrollKey)

    return () => {
        root.style.overflow = previousRootOverflow
        body.style.overflow = previousBodyOverflow
        root.style.overscrollBehavior = previousRootOverscroll
        body.style.overscrollBehavior = previousBodyOverscroll
        window.removeEventListener('wheel', preventScrollEvent)
        window.removeEventListener('touchmove', preventScrollEvent)
        window.removeEventListener('keydown', preventScrollKey)
        startLenis()
    }
}

export function getWordNodes(container: HTMLElement | null) {
    return Array.from(container?.querySelectorAll<HTMLElement>('[data-curtain-word]') ?? [])
}

export function resetWordNodes(wordNodes: HTMLElement[]) {
    for (const node of wordNodes) {
        node.style.transform = `translateY(${HIDDEN_WORD_Y})`
    }
}

export function animateWordsEnter(wordNodes: HTMLElement[]): AnimationPlaybackControlsWithThen {
    return animate(
        wordNodes,
        {y: [HIDDEN_WORD_Y, '0%']},
        {
            duration: WORD_ENTER_DURATION_S,
            delay: stagger(WORD_ENTER_STAGGER_S, {startDelay: TEXT_ENTER_DELAY_S}),
            ease: EASE_ENTER
        }
    )
}

export function animateWordsExit(wordNodes: HTMLElement[]): AnimationPlaybackControlsWithThen {
    return animate(
        wordNodes,
        {y: ['0%', HIDDEN_WORD_Y]},
        {
            duration: WORD_EXIT_DURATION_S,
            delay: stagger(WORD_EXIT_STAGGER_S),
            ease: EASE_CURTAIN
        }
    )
}

export function animateCurtainEnter(scaleX: MotionValue<number>): AnimationPlaybackControlsWithThen {
    return animate(scaleX, 1, {
        duration: CURTAIN_ENTER_DURATION_S,
        ease: EASE_CURTAIN
    })
}

export function animateCurtainExit(
    scaleX: MotionValue<number>,
    duration = CURTAIN_EXIT_DURATION_S
): AnimationPlaybackControlsWithThen {
    return animate(scaleX, 0, {
        duration,
        ease: EASE_CURTAIN
    })
}

type CurtainOverlayProps = {
    message: string
    curtainScaleX: MotionValue<number>
    curtainOriginX: MotionValue<number>
    messageRef: RefObject<HTMLParagraphElement | null>
    isPointerPassThrough: boolean
    className: string
    curtainClassName: string
    messageClassName: string
}

export function CurtainOverlay({
    message,
    curtainScaleX,
    curtainOriginX,
    messageRef,
    isPointerPassThrough,
    className,
    curtainClassName,
    messageClassName
}: CurtainOverlayProps) {
    const words = message.trim().split(/\s+/).filter(Boolean)

    return (
        <div
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className={`${className} fixed inset-0 z-100 flex items-center justify-center overflow-hidden select-none motion-reduce:hidden ${
                isPointerPassThrough ? 'pointer-events-none' : 'pointer-events-auto'
            }`}>
            <motion.span
                aria-hidden="true"
                data-curtain-surface=""
                style={{scaleX: curtainScaleX, originX: curtainOriginX}}
                transformTemplate={(_, generated) =>
                    generated === 'none' ? CURTAIN_SKEW_TRANSFORM : `${CURTAIN_SKEW_TRANSFORM} ${generated}`
                }
                className={`${curtainClassName} absolute -inset-x-[23dvh] inset-y-0 bg-inverse will-change-transform`}
            />
            <div className="relative z-10 max-w-text px-gutter text-center">
                <p
                    ref={messageRef}
                    aria-label={message}
                    className={`${messageClassName} text-headline-md text-balance text-on-inverse lg:text-headline-lg`}>
                    {words.map((word, index) => (
                        <Fragment key={`${word}-${index}`}>
                            <span
                                aria-hidden="true"
                                className="curtain-word-mask -my-[0.15em] inline-block overflow-hidden py-[0.15em] align-top">
                                <span
                                    data-curtain-word=""
                                    data-splash-word={className === 'splash-screen' ? '' : undefined}
                                    style={{transform: `translateY(${HIDDEN_WORD_Y})`}}
                                    className="curtain-word inline-block will-change-transform">
                                    {word}
                                </span>
                            </span>
                            {index < words.length - 1 ? ' ' : null}
                        </Fragment>
                    ))}
                </p>
            </div>
        </div>
    )
}
