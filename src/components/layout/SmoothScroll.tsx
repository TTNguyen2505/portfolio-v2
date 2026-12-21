'use client'

import Lenis from 'lenis'
import {useEffect} from 'react'
import {scrollToTarget, setLenisInstance} from '@/lib/lenis'

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

export function SmoothScroll() {
    useEffect(() => {
        const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY)
        let lenis: Lenis | null = null

        const destroyLenis = () => {
            if (!lenis) return
            setLenisInstance(null)
            lenis.destroy()
            lenis = null
        }

        const createLenis = () => {
            destroyLenis()
            const prefersReducedMotion = mediaQuery.matches
            lenis = new Lenis({
                autoRaf: true,
                anchors: false,
                allowNestedScroll: true,
                smoothWheel: !prefersReducedMotion,
                lerp: prefersReducedMotion ? 1 : 0.1,
                prevent: (node) => Boolean(node.closest('dialog'))
            })
            setLenisInstance(lenis)
        }

        createLenis()

        if (window.location.hash) {
            const targetId = decodeURIComponent(window.location.hash.slice(1))
            window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`)
            if (targetId) {
                scrollToTarget(targetId, {immediate: true})
            }
        }

        mediaQuery.addEventListener('change', createLenis)

        return () => {
            mediaQuery.removeEventListener('change', createLenis)
            destroyLenis()
        }
    }, [])

    return null
}
