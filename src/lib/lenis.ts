import type Lenis from 'lenis'

let activeLenis: Lenis | null = null
let scrollLockCount = 0

export function setLenisInstance(instance: Lenis | null) {
    activeLenis = instance
    if (activeLenis && scrollLockCount > 0) {
        activeLenis.stop()
    }
}

export function stopLenis() {
    scrollLockCount += 1
    activeLenis?.stop()
}

export function startLenis() {
    scrollLockCount = Math.max(0, scrollLockCount - 1)
    if (scrollLockCount === 0) {
        activeLenis?.start()
    }
}

type LenisScrollOptions = {
    immediate?: boolean
    force?: boolean
    offset?: number
}

export function scrollWithLenis(target: number | HTMLElement, options: LenisScrollOptions = {}) {
    if (!activeLenis) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    activeLenis.scrollTo(target, {
        immediate: prefersReducedMotion || options.immediate,
        force: options.force,
        offset: options.offset
    })
}

export function scrollToTarget(targetId: string, options: LenisScrollOptions = {}) {
    if (targetId === 'top') {
        scrollWithLenis(0, options)
        return
    }

    const element = document.getElementById(targetId)
    if (!element) return
    scrollWithLenis(element, options)
}
