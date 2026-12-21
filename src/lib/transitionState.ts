const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

type TransitionState = {
    isSplashComplete: boolean
    isPageTransitionActive: boolean
}

let state: TransitionState = {
    isSplashComplete: false,
    isPageTransitionActive: false
}

const listeners = new Set<() => void>()

function emitChange() {
    for (const listener of listeners) {
        listener()
    }
}

export function subscribeTransitionState(listener: () => void) {
    listeners.add(listener)
    return () => {
        listeners.delete(listener)
    }
}

export function subscribeReducedMotion(listener: () => void) {
    const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY)
    mediaQuery.addEventListener('change', listener)
    return () => {
        mediaQuery.removeEventListener('change', listener)
    }
}

export function getReducedMotionSnapshot() {
    return window.matchMedia(REDUCED_MOTION_QUERY).matches
}

export function getReducedMotionServerSnapshot() {
    return false
}

export function isSplashDoneSnapshot() {
    return state.isSplashComplete || window.matchMedia(REDUCED_MOTION_QUERY).matches
}

export function isSplashDoneServerSnapshot() {
    return false
}

/**
 * Reports whether page-level hero and header text may start its entrance reveal.
 * Returns true once the initial splash screen has finished (or reduced motion is enabled)
 * and no client-side page transition curtain is currently covering the viewport.
 */
export function isRevealReadySnapshot() {
    if (window.matchMedia(REDUCED_MOTION_QUERY).matches) {
        return true
    }
    return state.isSplashComplete && !state.isPageTransitionActive
}

export function isRevealReadyServerSnapshot() {
    return false
}

export function markSplashComplete() {
    if (state.isSplashComplete) return
    state = {...state, isSplashComplete: true}
    emitChange()
}

export function markPageTransitionStart() {
    if (state.isPageTransitionActive) return
    state = {...state, isPageTransitionActive: true}
    emitChange()
}

export function markPageTransitionEnd() {
    if (!state.isPageTransitionActive) return
    state = {...state, isPageTransitionActive: false}
    emitChange()
}
