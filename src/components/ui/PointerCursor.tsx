'use client'

import {AnimatePresence, motion, useMotionValue, useSpring, type MotionValue, type Transition} from 'motion/react'
import {useState, useSyncExternalStore, type RefObject} from 'react'
import {getReducedMotionServerSnapshot, getReducedMotionSnapshot, subscribeReducedMotion} from '@/lib/transitionState'
import {cn} from '@/lib/utils'

const EASE_OVERSHOOT = [0.34, 1.24, 0.64, 1] as const
const EASE_EXIT = [0.36, 0, 0.66, -0.22] as const
const CURSOR_ENTER_TRANSITION: Transition = {duration: 0.42, ease: EASE_OVERSHOOT}
const CURSOR_EXIT_TRANSITION: Transition = {duration: 0.28, ease: EASE_EXIT}
const CURSOR_SPRING = {stiffness: 180, damping: 26, mass: 0.5}
const INSTANT_TRANSITION: Transition = {duration: 0}

/**
 * Tracks a pointer relative to `containerRef` with spring-smoothed coordinates
 * for rendering a floating `PointerCursor` inside that container.
 */
export function usePointerCursor(containerRef: RefObject<HTMLElement | null>) {
    const [isVisible, setIsVisible] = useState(false)
    const rawX = useMotionValue(0)
    const rawY = useMotionValue(0)
    const x = useSpring(rawX, CURSOR_SPRING)
    const y = useSpring(rawY, CURSOR_SPRING)

    function updatePosition(clientX: number, clientY: number, jump = false) {
        const rect = containerRef.current?.getBoundingClientRect()
        if (!rect) return
        const nextX = clientX - rect.left
        const nextY = clientY - rect.top
        if (jump) {
            rawX.jump(nextX)
            rawY.jump(nextY)
            x.jump(nextX)
            y.jump(nextY)
            return
        }
        rawX.set(nextX)
        rawY.set(nextY)
    }

    function show(clientX: number, clientY: number, jump = true) {
        updatePosition(clientX, clientY, jump)
        setIsVisible(true)
    }

    function move(clientX: number, clientY: number) {
        if (!isVisible) {
            show(clientX, clientY, true)
            return
        }
        updatePosition(clientX, clientY)
    }

    function hide() {
        setIsVisible(false)
    }

    function isPointerInside(clientX: number, clientY: number) {
        const rect = containerRef.current?.getBoundingClientRect()
        if (!rect) return false
        return clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom
    }

    return {
        x,
        y,
        isVisible,
        setIsVisible,
        updatePosition,
        show,
        move,
        hide,
        isPointerInside
    }
}

export type PointerCursorProps = {
    label: string
    visible: boolean
    x: MotionValue<number>
    y: MotionValue<number>
    pressed?: boolean
    cursorKey?: string
    className?: string
}

/**
 * Circular `surface-inverse` custom pointer cursor driven by Motion springs
 * and pure `scale` zoom transitions. Respects `prefers-reduced-motion: reduce`.
 */
export function PointerCursor({
    label,
    visible,
    x,
    y,
    pressed = false,
    cursorKey = 'pointer-cursor',
    className
}: PointerCursorProps) {
    const prefersReducedMotion = useSyncExternalStore(
        subscribeReducedMotion,
        getReducedMotionSnapshot,
        getReducedMotionServerSnapshot
    )

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    key={cursorKey}
                    aria-hidden="true"
                    style={{x, y}}
                    initial={{scale: prefersReducedMotion ? 1 : 0}}
                    animate={{scale: pressed && !prefersReducedMotion ? 0.88 : 1}}
                    exit={{
                        scale: prefersReducedMotion ? 1 : 0,
                        transition: prefersReducedMotion ? INSTANT_TRANSITION : CURSOR_EXIT_TRANSITION
                    }}
                    transition={prefersReducedMotion ? INSTANT_TRANSITION : CURSOR_ENTER_TRANSITION}
                    className={cn(
                        'pointer-events-none absolute top-0 left-0 z-30 -mt-11 -ml-11 grid size-22 place-items-center rounded-control bg-inverse font-mono text-label-compact tracking-wide text-on-inverse uppercase will-change-transform',
                        className
                    )}>
                    {label}
                </motion.div>
            )}
        </AnimatePresence>
    )
}
