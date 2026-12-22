'use client'

import {useMotionValue, useSpring} from 'motion/react'
import {useSyncExternalStore, type PointerEvent as ReactPointerEvent} from 'react'
import {getReducedMotionServerSnapshot, getReducedMotionSnapshot, subscribeReducedMotion} from '@/lib/transitionState'

const DEFAULT_MAGNETIC_SPRING = {stiffness: 260, damping: 20, mass: 0.4}

export type MagneticOptions = {
    enabled?: boolean
    /** Maximum horizontal shift (px) applied to the outer container. */
    outerX?: number
    /** Maximum vertical shift (px) applied to the outer container. */
    outerY?: number
    /** Additional horizontal parallax shift (px) applied to the inner text/icon wrapper. */
    innerX?: number
    /** Additional vertical parallax shift (px) applied to the inner text/icon wrapper. */
    innerY?: number
}

/**
 * Dual-layer Motion magnetic hover hook moving an outer container toward the
 * pointer while pulling its inner content wrapper slightly further for depth.
 * Disabled on touch pointers and when `prefers-reduced-motion: reduce` is active.
 */
export function useMagnetic({enabled = true, outerX = 8, outerY = 5, innerX = 4, innerY = 3}: MagneticOptions = {}) {
    const prefersReducedMotion = useSyncExternalStore(
        subscribeReducedMotion,
        getReducedMotionSnapshot,
        getReducedMotionServerSnapshot
    )
    const active = enabled && !prefersReducedMotion

    const rawOuterX = useMotionValue(0)
    const rawOuterY = useMotionValue(0)
    const rawInnerX = useMotionValue(0)
    const rawInnerY = useMotionValue(0)

    const x = useSpring(rawOuterX, DEFAULT_MAGNETIC_SPRING)
    const y = useSpring(rawOuterY, DEFAULT_MAGNETIC_SPRING)
    const contentX = useSpring(rawInnerX, DEFAULT_MAGNETIC_SPRING)
    const contentY = useSpring(rawInnerY, DEFAULT_MAGNETIC_SPRING)

    function reset(immediate = false) {
        if (immediate) {
            rawOuterX.jump(0)
            rawOuterY.jump(0)
            rawInnerX.jump(0)
            rawInnerY.jump(0)
            x.jump(0)
            y.jump(0)
            contentX.jump(0)
            contentY.jump(0)
            return
        }
        rawOuterX.set(0)
        rawOuterY.set(0)
        rawInnerX.set(0)
        rawInnerY.set(0)
    }

    function handlePointerMove(event: ReactPointerEvent<HTMLElement>) {
        if (!active || event.pointerType === 'touch') return
        const rect = event.currentTarget.getBoundingClientRect()
        if (rect.width === 0 || rect.height === 0) return

        const normalizedX = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2))
        const normalizedY = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2))

        rawOuterX.set(normalizedX * outerX)
        rawOuterY.set(normalizedY * outerY)
        rawInnerX.set(normalizedX * innerX)
        rawInnerY.set(normalizedY * innerY)
    }

    function handlePointerLeave(event: ReactPointerEvent<HTMLElement>) {
        if (event.pointerType === 'touch') return
        reset(prefersReducedMotion)
    }

    return {
        outerStyle: active ? {x, y} : undefined,
        innerStyle: active ? {x: contentX, y: contentY} : undefined,
        handlePointerMove,
        handlePointerLeave,
        reset
    }
}
