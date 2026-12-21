'use client'

import {clsx} from 'clsx'
import {AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform, type MotionValue} from 'motion/react'
import Image from 'next/image'
import {Fragment, useEffect, useRef, useState, useSyncExternalStore} from 'react'
import {RollText} from '@/components/ui/RollText'
import {scrollWithLenis} from '@/lib/lenis'
import {getReducedMotionServerSnapshot, getReducedMotionSnapshot, subscribeReducedMotion} from '@/lib/transitionState'

export type FoundationPillar = {
    id: 'systems' | 'architecture' | 'applications'
    heading: string
    paragraph: string
    figureLabel: string
    figureSrc: string
}

export type TechnicalFoundationsContent = {
    eyebrow: string
    heading: string
    intro: string
    pillars: FoundationPillar[]
}

const EASE_ENTER = [0.16, 1, 0.3, 1] as const
const EASE_EXIT = [0.65, 0, 0.35, 1] as const
const SNAP_STOPS = [0.04, 0.49, 0.96] as const
const SNAP_DEBOUNCE_MS = 140
const SNAP_EPSILON_PX = 8
const SNAP_LOCK_MS = 700

function RollingWords({
    text,
    direction,
    baseDelay,
    maxSpread,
    stepMs,
    className
}: {
    text: string
    direction: 1 | -1
    baseDelay: number
    maxSpread: number
    stepMs: number
    className?: string
}) {
    const words = text.trim().split(/\s+/).filter(Boolean)
    const step = words.length > 1 ? Math.min(stepMs, maxSpread / (words.length - 1)) : 0

    return (
        <span className={clsx('inline-block', className)}>
            {words.map((word, index) => {
                const orderedIndex = direction === 1 ? index : words.length - 1 - index
                const delayS = baseDelay + orderedIndex * step

                return (
                    <Fragment key={`${word}-${index}`}>
                        <span className="-my-[0.2em] inline-block overflow-hidden py-[0.2em] align-top">
                            <motion.span
                                className="inline-block will-change-transform"
                                initial={{y: direction === 1 ? '125%' : '-125%'}}
                                animate={{
                                    y: '0%',
                                    transition: {duration: 0.56, delay: delayS, ease: EASE_ENTER}
                                }}
                                exit={{
                                    y: direction === 1 ? '-125%' : '125%',
                                    transition: {duration: 0.36, delay: orderedIndex * (step * 0.45), ease: EASE_EXIT}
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

function StackedDiagramCard({
    pillar,
    index,
    total,
    progress
}: {
    pillar: FoundationPillar
    index: number
    total: number
    progress: MotionValue<number>
}) {
    const enterStart = index === 0 ? 0 : (index - 1) * 0.38 + 0.16
    const enterEnd = index === 0 ? 0 : enterStart + 0.28
    const recede1Start = index * 0.38 + 0.16
    const recede1End = recede1Start + 0.28
    const recede2Start = (index + 1) * 0.38 + 0.16
    const recede2End = recede2Start + 0.28

    const hasRecede1 = index < total - 1
    const hasRecede2 = index < total - 2

    const inputRange =
        index === 0
            ? hasRecede2
                ? [0, recede1Start, recede1End, recede2Start, recede2End]
                : [0, recede1Start, recede1End]
            : hasRecede1
              ? [enterStart, enterEnd, recede1Start, recede1End]
              : [enterStart, enterEnd]

    const yRange =
        index === 0
            ? hasRecede2
                ? ['0%', '0%', '-4%', '-4%', '-8%']
                : ['0%', '0%', '-4%']
            : hasRecede1
              ? ['108%', '0%', '0%', '-4%']
              : ['108%', '0%']

    const scaleRange =
        index === 0 ? (hasRecede2 ? [1, 1, 0.94, 0.94, 0.88] : [1, 1, 0.94]) : hasRecede1 ? [1, 1, 1, 0.94] : [1, 1]

    const opacityRange =
        index === 0 ? (hasRecede2 ? [1, 1, 0.38, 0.38, 0.14] : [1, 1, 0.38]) : hasRecede1 ? [1, 1, 1, 0.38] : [1, 1]

    const y = useTransform(progress, inputRange, yRange)
    const scale = useTransform(progress, inputRange, scaleRange)
    const opacity = useTransform(progress, inputRange, opacityRange)

    return (
        <motion.div
            style={{y, scale, opacity, zIndex: index + 1}}
            className="absolute inset-0 flex origin-top items-center justify-center overflow-hidden rounded-frame border border-line/70 bg-raised will-change-transform">
            <div className="relative size-full">
                <Image
                    src={pillar.figureSrc}
                    alt={pillar.figureLabel}
                    fill
                    priority={index === 0}
                    sizes="(min-width: 90rem) 58rem, (min-width: 64rem) 50rem, (min-width: 48rem) 36rem, 100vw"
                    className="object-cover"
                />
            </div>
        </motion.div>
    )
}

function StaticPillarCard({pillar, index}: {pillar: FoundationPillar; index: number}) {
    return (
        <article className="flex w-full flex-col gap-4 md:grid md:grid-cols-12 md:items-stretch lg:gap-6">
            <div className="order-2 flex flex-col justify-end gap-2 rounded-frame bg-panel p-card-compact md:order-1 md:col-span-5 md:p-card lg:col-span-4 lg:p-8">
                <RollText as="p" className="text-body-sm text-pretty text-muted lg:text-body-md">
                    {pillar.paragraph}
                </RollText>
                <RollText as="h3" delay={80} className="text-title-lg text-balance">
                    {pillar.heading}
                </RollText>
            </div>

            <div className="order-1 md:order-2 md:col-span-7 lg:col-span-8">
                <div className="relative aspect-16/9 w-full overflow-hidden rounded-frame border border-line/70 bg-raised">
                    <Image
                        src={pillar.figureSrc}
                        alt={pillar.figureLabel}
                        fill
                        priority={index === 0}
                        sizes="(min-width: 90rem) 58rem, (min-width: 64rem) 50rem, (min-width: 48rem) 36rem, 100vw"
                        className="object-cover"
                    />
                </div>
            </div>
        </article>
    )
}

function findNearestStop(progress: number, stops: readonly number[]): number {
    let closest = stops[0]
    let minDistance = Math.abs(progress - closest)

    for (const stop of stops) {
        const distance = Math.abs(progress - stop)
        if (distance < minDistance) {
            minDistance = distance
            closest = stop
        }
    }

    return closest
}

function InteractiveFoundationsStack({pillars}: {pillars: FoundationPillar[]}) {
    const trackRef = useRef<HTMLDivElement>(null)
    const snapTimerRef = useRef<number | undefined>(undefined)
    const snapLockTimerRef = useRef<number | undefined>(undefined)
    const isSnappingRef = useRef(false)
    const [activeState, setActiveState] = useState<{index: number; direction: 1 | -1}>({
        index: 0,
        direction: 1
    })

    const {scrollYProgress} = useScroll({
        target: trackRef,
        offset: ['start start', 'end end']
    })

    const progressScaleX = useTransform(scrollYProgress, [0, 1], [1 / pillars.length, 1])

    useEffect(() => {
        return () => {
            if (snapTimerRef.current !== undefined) window.clearTimeout(snapTimerRef.current)
            if (snapLockTimerRef.current !== undefined) window.clearTimeout(snapLockTimerRef.current)
        }
    }, [])

    useMotionValueEvent(scrollYProgress, 'change', (latest) => {
        const nextIndex = latest < 0.3 ? 0 : latest < 0.68 ? 1 : pillars.length - 1
        setActiveState((prev) => {
            if (prev.index === nextIndex) return prev
            return {index: nextIndex, direction: nextIndex > prev.index ? 1 : -1}
        })

        if (isSnappingRef.current) return
        if (snapTimerRef.current !== undefined) window.clearTimeout(snapTimerRef.current)

        snapTimerRef.current = window.setTimeout(() => {
            const track = trackRef.current
            if (!track) return

            const rect = track.getBoundingClientRect()
            const scrollable = track.offsetHeight - window.innerHeight
            if (scrollable <= 0) return

            const isInsideTrack = rect.top <= 4 && rect.bottom >= window.innerHeight - 4
            if (!isInsideTrack) return

            const currentProgress = Math.max(0, Math.min(1, -rect.top / scrollable))
            if (currentProgress <= 0.01 || currentProgress >= 0.99) return

            const targetStop = findNearestStop(currentProgress, SNAP_STOPS)
            const targetTop = window.scrollY + rect.top + scrollable * targetStop
            if (Math.abs(targetTop - window.scrollY) <= SNAP_EPSILON_PX) return

            isSnappingRef.current = true
            scrollWithLenis(targetTop)

            if (snapLockTimerRef.current !== undefined) window.clearTimeout(snapLockTimerRef.current)
            snapLockTimerRef.current = window.setTimeout(() => {
                isSnappingRef.current = false
            }, SNAP_LOCK_MS)
        }, SNAP_DEBOUNCE_MS)
    })

    const activePillar = pillars[activeState.index]
    const direction = activeState.direction

    return (
        <div ref={trackRef} className="foundations-stack-track relative h-[260svh] w-full lg:h-[280svh]">
            <div className="sticky top-anchor flex items-center py-2">
                <article className="foundations-stack-card flex w-full flex-col gap-3 md:grid md:grid-cols-12 md:items-stretch md:gap-4 lg:gap-6">
                    <div className="order-2 flex flex-col justify-between gap-4 rounded-frame bg-panel p-card-compact md:order-1 md:col-span-5 md:gap-8 md:p-card lg:col-span-4 lg:p-8">
                        <div aria-hidden="true" className="h-1 w-full overflow-hidden rounded-control bg-line">
                            <motion.div
                                style={{scaleX: progressScaleX}}
                                className="h-full origin-left rounded-control bg-ink will-change-transform"
                            />
                        </div>

                        <div className="relative grid min-h-40 items-end md:min-h-48 lg:min-h-56">
                            <AnimatePresence mode="sync" initial={false} custom={direction}>
                                <motion.div
                                    key={activePillar.id}
                                    className="col-start-1 row-start-1 flex flex-col gap-1 md:gap-2">
                                    <p className="text-body-sm text-pretty text-muted lg:text-body-md">
                                        <RollingWords
                                            text={activePillar.paragraph}
                                            direction={direction}
                                            baseDelay={direction === 1 ? 0.02 : 0.1}
                                            maxSpread={0.22}
                                            stepMs={0.018}
                                        />
                                    </p>
                                    <h3 className="text-title-lg text-balance">
                                        <RollingWords
                                            text={activePillar.heading}
                                            direction={direction}
                                            baseDelay={direction === 1 ? 0.1 : 0.02}
                                            maxSpread={0.18}
                                            stepMs={0.035}
                                        />
                                    </h3>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>

                    <div className="order-1 md:order-2 md:col-span-7 md:self-center lg:col-span-8">
                        <div className="relative aspect-16/9 w-full overflow-hidden rounded-frame">
                            {pillars.map((pillar, index) => (
                                <StackedDiagramCard
                                    key={pillar.id}
                                    pillar={pillar}
                                    index={index}
                                    total={pillars.length}
                                    progress={scrollYProgress}
                                />
                            ))}
                        </div>
                    </div>
                </article>
            </div>
        </div>
    )
}

export function TechnicalFoundations({content}: {content: TechnicalFoundationsContent}) {
    const prefersReducedMotion = useSyncExternalStore(
        subscribeReducedMotion,
        getReducedMotionSnapshot,
        getReducedMotionServerSnapshot
    )

    const useInteractiveStack = !prefersReducedMotion

    return (
        <section id="foundations" aria-label={content.eyebrow} className="page-section">
            <div className="content-frame flex flex-col items-center gap-content">
                <div className="flex max-w-prose flex-col items-center gap-2 text-center md:gap-4">
                    <RollText as="p" className="meta-badge bg-panel">
                        {content.eyebrow}
                    </RollText>
                    <RollText as="h2" delay={60} className="text-headline-lg text-balance">
                        {content.heading}
                    </RollText>
                    <RollText as="p" delay={140} className="text-body-md text-pretty text-muted">
                        {content.intro}
                    </RollText>
                </div>

                {useInteractiveStack ? (
                    <InteractiveFoundationsStack pillars={content.pillars} />
                ) : (
                    <div className="flex w-full flex-col gap-6">
                        {content.pillars.map((pillar, index) => (
                            <StaticPillarCard key={pillar.id} pillar={pillar} index={index} />
                        ))}
                    </div>
                )}
            </div>
        </section>
    )
}
