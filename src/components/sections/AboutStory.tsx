'use client'

import {clsx} from 'clsx'
import {AnimatePresence, motion, useScroll} from 'motion/react'
import Image from 'next/image'
import {useEffect, useRef, useState, useSyncExternalStore} from 'react'
import {Eyebrow} from '@/components/ui/Eyebrow'
import {ROLLING_BLOCK_VARIANTS, RollingWords} from '@/components/ui/RollingWords'
import {RollText} from '@/components/ui/RollText'
import {
    getReducedMotionServerSnapshot,
    getReducedMotionSnapshot,
    isRevealReadyServerSnapshot,
    isRevealReadySnapshot,
    subscribeReducedMotion,
    subscribeTransitionState
} from '@/lib/transitionState'

const STACK_HEIGHT_QUERY = '(40rem <= height <= 75rem)'
const STACK_ENTER_PROGRESS = 0.35
const STACK_EXIT_PROGRESS = 0.25

type AboutStoryContent = {
    eyebrow: string
    headline: string
    motivation: string
    education: string
    byline: string
    alternateName: string
    alternateLang: string
    workspaceAlt: string
}

function subscribeStackHeight(listener: () => void) {
    const mediaQuery = window.matchMedia(STACK_HEIGHT_QUERY)
    mediaQuery.addEventListener('change', listener)
    return () => {
        mediaQuery.removeEventListener('change', listener)
    }
}

function getStackHeightSnapshot() {
    return window.matchMedia(STACK_HEIGHT_QUERY).matches
}

function getStackHeightServerSnapshot() {
    return false
}

function WorkspacePhoto({alt}: {alt: string}) {
    return (
        <div className="relative flex justify-center py-2 md:col-span-6 md:py-4 lg:col-span-7 lg:py-6">
            <svg
                aria-hidden="true"
                viewBox="0 0 560 560"
                className="pointer-events-none absolute top-1/2 left-1/2 size-80 -translate-1/2 fill-none stroke-line md:size-95 lg:size-140">
                <circle cx="280" cy="280" r="250" strokeDasharray="2 10" vectorEffect="non-scaling-stroke" />
                <circle cx="280" cy="280" r="190" strokeDasharray="2 12" vectorEffect="non-scaling-stroke" />
            </svg>
            <figure className="relative h-55 w-full max-w-xl -rotate-1 overflow-hidden rounded-frame bg-panel md:h-75 md:-rotate-2 lg:h-95">
                <Image
                    src="/Image/hero-workspace.webp"
                    alt={alt}
                    fill
                    preload
                    fetchPriority="high"
                    loading="eager"
                    sizes="(min-width: 64rem) 36rem, (min-width: 48rem) 50vw, (min-width: 28rem) 26rem, 100vw"
                    className="object-cover"
                />
            </figure>
        </div>
    )
}

export function AboutStory({content}: {content: AboutStoryContent}) {
    const sectionRef = useRef<HTMLElement>(null)
    const [activeState, setActiveState] = useState<{index: 0 | 1; direction: 1 | -1}>({
        index: 0,
        direction: 1
    })

    const prefersReducedMotion = useSyncExternalStore(
        subscribeReducedMotion,
        getReducedMotionSnapshot,
        getReducedMotionServerSnapshot
    )
    const isStackHeight = useSyncExternalStore(
        subscribeStackHeight,
        getStackHeightSnapshot,
        getStackHeightServerSnapshot
    )
    const isRevealReady = useSyncExternalStore(
        subscribeTransitionState,
        isRevealReadySnapshot,
        isRevealReadyServerSnapshot
    )

    const useInteractiveStack = !prefersReducedMotion && isStackHeight

    const {scrollYProgress} = useScroll({
        target: sectionRef,
        offset: ['start start', 'end end']
    })

    useEffect(() => {
        if (!useInteractiveStack) return

        const updateFromProgress = (latest: number) => {
            setActiveState((prev) => {
                if (prev.index === 0 && latest >= STACK_ENTER_PROGRESS) {
                    return {index: 1, direction: 1}
                }
                if (prev.index === 1 && latest <= STACK_EXIT_PROGRESS) {
                    return {index: 0, direction: -1}
                }
                return prev
            })
        }

        const frame = window.requestAnimationFrame(() => {
            updateFromProgress(scrollYProgress.get())
        })
        const unsubscribe = scrollYProgress.on('change', updateFromProgress)

        return () => {
            window.cancelAnimationFrame(frame)
            unsubscribe()
        }
    }, [scrollYProgress, useInteractiveStack])

    const paragraphs = [
        {id: 'motivation', text: content.motivation},
        {id: 'education', text: content.education}
    ] as const
    const activeParagraph = paragraphs[activeState.index]
    const direction = activeState.direction

    return (
        <section
            ref={sectionRef}
            id="engineering-story"
            aria-labelledby="about-heading"
            className={clsx('overflow-x-clip', useInteractiveStack ? 'relative' : 'page-section')}>
            <div className={clsx('grid-page py-section-inset', useInteractiveStack && 'sticky top-0')}>
                <div className="content-frame flex flex-col gap-content">
                    <header className="flex max-w-5xl flex-col items-start gap-2 md:gap-4">
                        <Eyebrow trigger="ready" delay={40}>
                            {content.eyebrow}
                        </Eyebrow>
                        <RollText
                            as="h1"
                            id="about-heading"
                            trigger="ready"
                            delay={120}
                            className="about-heading leading-compact wrap-anywhere">
                            {content.headline}
                        </RollText>
                    </header>

                    <div className="grid grid-cols-1 items-center gap-content md:grid-cols-12">
                        <div className="flex flex-col gap-content md:col-span-6 lg:col-span-5">
                            {useInteractiveStack ? (
                                <div className="story-copy grid min-h-28 section-copy items-start md:min-h-32 lg:min-h-40">
                                    <AnimatePresence mode="wait" custom={direction}>
                                        <motion.p
                                            key={activeParagraph.id}
                                            variants={ROLLING_BLOCK_VARIANTS}
                                            initial="enter"
                                            animate="visible"
                                            exit="exit"
                                            data-revealed={isRevealReady ? 'true' : 'false'}
                                            className="col-start-1 row-start-1">
                                            <RollingWords
                                                text={activeParagraph.text}
                                                direction={direction}
                                                baseDelay={0.02}
                                                maxSpread={0.18}
                                                stepMs={0.014}
                                                revealed={isRevealReady}
                                            />
                                        </motion.p>
                                    </AnimatePresence>
                                </div>
                            ) : (
                                <div className="story-copy grid section-copy gap-4">
                                    <RollText as="p" trigger="ready" delay={240}>
                                        {content.motivation}
                                    </RollText>
                                    <RollText as="p" trigger="ready" delay={240}>
                                        {content.education}
                                    </RollText>
                                </div>
                            )}
                            <div className="flex items-center gap-4 md:pt-1 lg:flex-col lg:items-start lg:gap-2 lg:pt-2 lg:pl-4">
                                <div className="relative size-16 shrink-0 overflow-hidden rounded-control bg-panel md:size-20 lg:size-24">
                                    <Image
                                        src="/Image/avatar-vector.svg"
                                        alt=""
                                        fill
                                        sizes="(min-width: 64rem) 6rem, (min-width: 48rem) 5rem, 4rem"
                                        className="object-cover object-[51%_55%]"
                                    />
                                </div>
                                <div className="flex items-start gap-1 text-body-sm italic lg:gap-2 lg:pl-4">
                                    <svg
                                        aria-hidden="true"
                                        viewBox="0 0 24 24"
                                        className="size-icon-inline shrink-0 fill-none stroke-muted lg:size-icon-control">
                                        <path
                                            d="M18 18C12 17 8 13 7 6M7 6L4 10M7 6L11 9"
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                    <p>
                                        <RollText trigger="ready" delay={360}>
                                            {content.byline}
                                        </RollText>
                                        <RollText
                                            trigger="ready"
                                            delay={420}
                                            lang={content.alternateLang}
                                            className="block text-muted">
                                            {`(${content.alternateName})`}
                                        </RollText>
                                    </p>
                                </div>
                            </div>
                        </div>
                        <WorkspacePhoto alt={content.workspaceAlt} />
                    </div>
                </div>
            </div>
            {useInteractiveStack ? <div aria-hidden="true" className="h-[45svh]" /> : null}
        </section>
    )
}
