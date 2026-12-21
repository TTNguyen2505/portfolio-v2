'use client'

import {clsx} from 'clsx'
import {useInView} from 'motion/react'
import {
    Fragment,
    useEffect,
    useRef,
    useState,
    useSyncExternalStore,
    type CSSProperties,
    type HTMLAttributes
} from 'react'
import {
    getReducedMotionServerSnapshot,
    getReducedMotionSnapshot,
    isRevealReadyServerSnapshot,
    isRevealReadySnapshot,
    subscribeReducedMotion,
    subscribeTransitionState
} from '@/lib/transitionState'

const DEFAULT_STAGGER_STEP_MS = 48
const MAX_STAGGER_SPREAD_MS = 420

type RollTextTag = 'span' | 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'li' | 'strong'

export type RollTextProps = Omit<HTMLAttributes<HTMLElement>, 'children'> & {
    children: string
    as?: RollTextTag
    /**
     * `inView` waits until both the transition gate is open and the text enters the viewport.
     * `ready` starts immediately once the splash screen or page transition finishes (for hero/header text).
     * `immediate` animates as soon as the element mounts (for dynamic overlays such as modals).
     */
    trigger?: 'inView' | 'ready' | 'immediate'
    /** Extra delay in milliseconds before the first word starts rolling in. */
    delay?: number
    /** Target step in milliseconds between consecutive words before capping the total spread. */
    staggerStep?: number
    /** Maximum total stagger spread in milliseconds so long paragraphs stay crisp. */
    maxSpread?: number
}

function splitLines(text: string): string[][] {
    return text.split('\n').map((line) => line.trim().split(/\s+/).filter(Boolean))
}

function computeWordStep(wordCount: number, staggerStep: number, maxSpread: number): number {
    if (wordCount <= 1) return 0
    return Math.min(staggerStep, maxSpread / (wordCount - 1))
}

function buildDelayStyle(delayMs: number): CSSProperties {
    return {'--roll-delay': `${Math.round(delayMs)}ms`} as CSSProperties
}

/**
 * Splits plain text into words wrapped in vertically masked spans that smoothly
 * roll upward into view when entering the viewport or after page transitions finish.
 */
export function RollText({
    children,
    as = 'span',
    trigger = 'inView',
    delay = 0,
    staggerStep = DEFAULT_STAGGER_STEP_MS,
    maxSpread = MAX_STAGGER_SPREAD_MS,
    className,
    ...rest
}: RollTextProps) {
    const elementRef = useRef<HTMLElement | null>(null)
    const prefersReducedMotion = useSyncExternalStore(
        subscribeReducedMotion,
        getReducedMotionSnapshot,
        getReducedMotionServerSnapshot
    )
    const isRevealReady = useSyncExternalStore(
        subscribeTransitionState,
        isRevealReadySnapshot,
        isRevealReadyServerSnapshot
    )
    const isInView = useInView(elementRef, {once: true, amount: 'some'})

    const shouldReveal =
        prefersReducedMotion ||
        (trigger === 'immediate' ? true : trigger === 'ready' ? isRevealReady : isRevealReady && isInView)

    const [hasRevealed, setHasRevealed] = useState(false)

    useEffect(() => {
        if (!shouldReveal || prefersReducedMotion || hasRevealed) return

        let innerRaf = 0
        const outerRaf = window.requestAnimationFrame(() => {
            innerRaf = window.requestAnimationFrame(() => {
                setHasRevealed(true)
            })
        })

        return () => {
            window.cancelAnimationFrame(outerRaf)
            if (innerRaf) window.cancelAnimationFrame(innerRaf)
        }
    }, [hasRevealed, prefersReducedMotion, shouldReveal])

    const isRevealed = prefersReducedMotion || hasRevealed
    const lines = splitLines(children)
    const totalWords = lines.reduce((sum, words) => sum + words.length, 0)
    const stepMs = computeWordStep(totalWords, staggerStep, maxSpread)
    const lineOffsets = lines.map((_, lineIndex) =>
        lines.slice(0, lineIndex).reduce((sum, words) => sum + words.length, 0)
    )

    const Tag = as

    return (
        <Tag
            ref={elementRef as never}
            data-revealed={isRevealed ? 'true' : 'false'}
            className={clsx('roll-text', className)}
            {...rest}>
            {lines.map((words, lineIndex) => (
                <Fragment key={`line-${lineIndex}`}>
                    {lineIndex > 0 ? <br /> : null}
                    {words.map((word, wordIndex) => {
                        const wordDelay = delay + (lineOffsets[lineIndex] + wordIndex) * stepMs

                        return (
                            <Fragment key={`${lineIndex}-${wordIndex}-${word}`}>
                                <span className="roll-word-mask">
                                    <span className="roll-word" style={buildDelayStyle(wordDelay)}>
                                        {word}
                                    </span>
                                </span>
                                {wordIndex < words.length - 1 ? ' ' : null}
                            </Fragment>
                        )
                    })}
                </Fragment>
            ))}
        </Tag>
    )
}
