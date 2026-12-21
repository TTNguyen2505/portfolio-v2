'use client'

import {useMotionValue, type AnimationPlaybackControlsWithThen} from 'motion/react'
import {useLayoutEffect, useRef, useState, useSyncExternalStore} from 'react'
import {
    CurtainOverlay,
    TEXT_HOLD_DURATION_MS,
    animateCurtainExit,
    animateWordsEnter,
    animateWordsExit,
    getWordNodes,
    lockPageScroll,
    resetWordNodes
} from './CurtainOverlay'

/**
 * Tracks completion in memory so client-side navigation and Next.js `[locale]`
 * segment swaps do not replay the splash screen while full reloads still do.
 */
let hasPlayedSplash = false
const splashListeners = new Set<() => void>()

function subscribeToSplash(listener: () => void) {
    splashListeners.add(listener)
    return () => {
        splashListeners.delete(listener)
    }
}

function getSplashDoneSnapshot() {
    return hasPlayedSplash || window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function getSplashDoneServerSnapshot() {
    return false
}

function markSplashComplete() {
    if (hasPlayedSplash) return
    hasPlayedSplash = true
    for (const listener of splashListeners) listener()
}

type SplashScreenClientProps = {
    message: string
}

export function SplashScreenClient({message}: SplashScreenClientProps) {
    const isDone = useSyncExternalStore(subscribeToSplash, getSplashDoneSnapshot, getSplashDoneServerSnapshot)
    const [isExitingCurtain, setIsExitingCurtain] = useState(false)
    const messageRef = useRef<HTMLParagraphElement>(null)
    const curtainScaleX = useMotionValue(1)
    const curtainOriginX = useMotionValue(1)

    useLayoutEffect(() => {
        if (isDone) return

        const wordNodes = getWordNodes(messageRef.current)
        let isCancelled = false
        let holdTimerId: number | undefined
        let activeAnimation: AnimationPlaybackControlsWithThen | null = null
        const unlockScroll = lockPageScroll()

        curtainOriginX.jump(1)
        curtainScaleX.jump(1)
        resetWordNodes(wordNodes)

        const runSequence = async () => {
            if (wordNodes.length > 0) {
                activeAnimation = animateWordsEnter(wordNodes)
                await activeAnimation
                if (isCancelled) return

                await new Promise<void>((resolve) => {
                    holdTimerId = window.setTimeout(resolve, TEXT_HOLD_DURATION_MS)
                })
                if (isCancelled) return

                activeAnimation = animateWordsExit(wordNodes)
                await activeAnimation
                if (isCancelled) return
            }

            setIsExitingCurtain(true)
            activeAnimation = animateCurtainExit(curtainScaleX)
            await activeAnimation
            if (isCancelled) return

            unlockScroll()
            markSplashComplete()
        }

        void runSequence()

        return () => {
            isCancelled = true
            if (holdTimerId !== undefined) window.clearTimeout(holdTimerId)
            activeAnimation?.stop()
            unlockScroll()
        }
    }, [curtainOriginX, curtainScaleX, isDone, message])

    if (isDone) return null

    return (
        <CurtainOverlay
            message={message}
            curtainScaleX={curtainScaleX}
            curtainOriginX={curtainOriginX}
            messageRef={messageRef}
            isPointerPassThrough={isExitingCurtain}
            className="splash-screen"
            curtainClassName="splash-curtain"
            messageClassName="splash-message"
        />
    )
}
