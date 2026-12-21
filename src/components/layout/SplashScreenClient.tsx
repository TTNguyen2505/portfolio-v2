'use client'

import {useMotionValue, type AnimationPlaybackControlsWithThen} from 'motion/react'
import {useLayoutEffect, useRef, useState, useSyncExternalStore} from 'react'
import {
    isSplashDoneServerSnapshot,
    isSplashDoneSnapshot,
    markSplashComplete,
    subscribeTransitionState
} from '@/lib/transitionState'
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

type SplashScreenClientProps = {
    message: string
}

export function SplashScreenClient({message}: SplashScreenClientProps) {
    const isDone = useSyncExternalStore(subscribeTransitionState, isSplashDoneSnapshot, isSplashDoneServerSnapshot)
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
