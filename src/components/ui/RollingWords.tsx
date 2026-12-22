'use client'

import {clsx} from 'clsx'
import {motion} from 'motion/react'
import {Fragment} from 'react'

const EASE_ENTER = [0.16, 1, 0.3, 1] as const
const EASE_EXIT = [0.65, 0, 0.35, 1] as const

export const ROLLING_BLOCK_VARIANTS = {
    enter: {},
    visible: {},
    exit: {}
} as const

export type RollingWordsProps = {
    text: string
    direction: 1 | -1
    baseDelay: number
    maxSpread: number
    stepMs: number
    /** Keeps words masked at their hidden offset until the page transition gate opens. */
    revealed?: boolean
    className?: string
}

/**
 * Splits plain text into words wrapped in vertically masked spans so incoming
 * and outgoing text blocks roll smoothly upward or downward with full vertical
 * headroom for Vietnamese diacritics.
 */
export function RollingWords({
    text,
    direction,
    baseDelay,
    maxSpread,
    stepMs,
    revealed = true,
    className
}: RollingWordsProps) {
    const words = text.trim().split(/\s+/).filter(Boolean)
    const step = words.length > 1 ? Math.min(stepMs, maxSpread / (words.length - 1)) : 0

    return (
        <span className={clsx('inline-block', className)}>
            {words.map((word, index) => {
                const orderedIndex = direction === 1 ? index : words.length - 1 - index
                const delayS = baseDelay + orderedIndex * step
                const exitDelayS = orderedIndex * (step * 0.45)

                return (
                    <Fragment key={`${word}-${index}`}>
                        <span className="-my-[0.2em] inline-block overflow-hidden py-[0.2em] align-top">
                            <motion.span
                                className="inline-block will-change-transform"
                                variants={{
                                    enter: {
                                        y: direction === 1 ? '125%' : '-125%'
                                    },
                                    visible: {
                                        y: revealed ? '0%' : direction === 1 ? '125%' : '-125%',
                                        transition: {
                                            duration: 0.56,
                                            delay: revealed ? delayS : 0,
                                            ease: EASE_ENTER
                                        }
                                    },
                                    exit: (dir: 1 | -1 | undefined) => {
                                        const exitDir = dir ?? direction
                                        return {
                                            y: exitDir === 1 ? '-125%' : '125%',
                                            transition: {
                                                duration: 0.36,
                                                delay: exitDelayS,
                                                ease: EASE_EXIT
                                            }
                                        }
                                    }
                                }}>
                                {word}
                            </motion.span>
                        </span>
                        {index < words.length - 1 ? ' ' : null}
                    </Fragment>
                )
            })}
        </span>
    )
}
