'use client'

import {useMotionValue, type AnimationPlaybackControlsWithThen} from 'motion/react'
import {usePathname, useRouter} from 'next/navigation'
import {useEffect, useLayoutEffect, useRef, useState} from 'react'
import {scrollWithLenis} from '@/lib/lenis'
import {markPageTransitionEnd, markPageTransitionStart} from '@/lib/transitionState'
import {
    CurtainOverlay,
    PAGE_CURTAIN_EXIT_DURATION_S,
    PAGE_HOLD_DURATION_MS,
    animateCurtainEnter,
    animateCurtainExit,
    animateWordsEnter,
    animateWordsExit,
    getWordNodes,
    lockPageScroll,
    resetWordNodes
} from './CurtainOverlay'

const ROUTE_COMMIT_TIMEOUT_MS = 2500

type NavigationSegment = {
    href: string
    label: string
}

type ActiveTransition = {
    id: number
    label: string
    destination: string
    targetPathname: string
}

type PendingRouteWait = {
    targetPathname: string
    resolve: () => void
}

function normalizePathname(pathname: string) {
    return pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname
}

function resolveSegmentLabel(pathname: string, locale: string, segments: NavigationSegment[]) {
    const normalized = normalizePathname(pathname)
    const localeRoot = `/${locale}`
    if (normalized !== localeRoot && !normalized.startsWith(`${localeRoot}/`)) {
        return null
    }

    const matched = segments.find(
        ({href}) => normalized === href || (href !== localeRoot && normalized.startsWith(`${href}/`))
    )
    return matched?.label ?? segments.find(({href}) => href === localeRoot)?.label ?? null
}

type PageTransitionClientProps = {
    locale: string
    segments: NavigationSegment[]
}

export function PageTransitionClient({locale, segments}: PageTransitionClientProps) {
    const router = useRouter()
    const pathname = usePathname()
    const [activeTransition, setActiveTransition] = useState<ActiveTransition | null>(null)
    const [isPointerPassThrough, setIsPointerPassThrough] = useState(false)

    const messageRef = useRef<HTMLParagraphElement>(null)
    const curtainScaleX = useMotionValue(0)
    const curtainOriginX = useMotionValue(0)
    const transitionIdRef = useRef(0)
    const isTransitioningRef = useRef(false)
    const currentPathnameRef = useRef(pathname)
    const pendingRouteWaitRef = useRef<PendingRouteWait | null>(null)

    useEffect(() => {
        currentPathnameRef.current = pathname
        const pending = pendingRouteWaitRef.current
        if (pending && normalizePathname(pathname) === pending.targetPathname) {
            pendingRouteWaitRef.current = null
            pending.resolve()
        }
    }, [pathname])

    useEffect(() => {
        const handleDocumentClick = (event: MouseEvent) => {
            if (event.defaultPrevented || event.button !== 0) return
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

            const target = event.target
            if (!(target instanceof Element)) return

            const anchor = target.closest<HTMLAnchorElement>('a[href]')
            if (!anchor) return
            if (anchor.hasAttribute('download')) return
            if (anchor.target && anchor.target !== '_self') return

            const rawHref = anchor.getAttribute('href')
            if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) {
                return
            }

            let url: URL
            try {
                url = new URL(anchor.href, window.location.href)
            } catch {
                return
            }

            if (url.origin !== window.location.origin) return

            const currentPath = normalizePathname(window.location.pathname)
            const targetPath = normalizePathname(url.pathname)
            if (targetPath === currentPath) return

            const label = resolveSegmentLabel(targetPath, locale, segments)
            if (!label) return

            event.preventDefault()
            event.stopPropagation()

            if (isTransitioningRef.current) return

            const parentDialog = anchor.closest('dialog')
            if (parentDialog?.open) parentDialog.close()

            const destination = `${url.pathname}${url.search}`
            isTransitioningRef.current = true
            transitionIdRef.current += 1
            router.prefetch(destination)

            setIsPointerPassThrough(false)
            setActiveTransition({
                id: transitionIdRef.current,
                label,
                destination,
                targetPathname: targetPath
            })
        }

        document.addEventListener('click', handleDocumentClick, true)
        return () => {
            document.removeEventListener('click', handleDocumentClick, true)
        }
    }, [locale, router, segments])

    useLayoutEffect(() => {
        if (!activeTransition) return

        const wordNodes = getWordNodes(messageRef.current)
        let isCancelled = false
        let holdTimerId: number | undefined
        let routeTimeoutId: number | undefined
        let activeAnimation: AnimationPlaybackControlsWithThen | null = null
        const unlockScroll = lockPageScroll()
        markPageTransitionStart()

        curtainOriginX.jump(0)
        curtainScaleX.jump(0)
        resetWordNodes(wordNodes)

        const waitForRouteCommit = () =>
            new Promise<void>((resolve) => {
                if (normalizePathname(currentPathnameRef.current) === activeTransition.targetPathname) {
                    resolve()
                    return
                }

                const finish = () => {
                    if (routeTimeoutId !== undefined) window.clearTimeout(routeTimeoutId)
                    if (pendingRouteWaitRef.current?.targetPathname === activeTransition.targetPathname) {
                        pendingRouteWaitRef.current = null
                    }
                    resolve()
                }

                pendingRouteWaitRef.current = {
                    targetPathname: activeTransition.targetPathname,
                    resolve: finish
                }
                routeTimeoutId = window.setTimeout(finish, ROUTE_COMMIT_TIMEOUT_MS)
            })

        const runSequence = async () => {
            activeAnimation = animateCurtainEnter(curtainScaleX)
            await activeAnimation
            if (isCancelled) return

            const routeReady = waitForRouteCommit()
            router.push(activeTransition.destination, {scroll: false})

            if (wordNodes.length > 0) {
                activeAnimation = animateWordsEnter(wordNodes)
                await activeAnimation
                if (isCancelled) return
            }

            const holdReady = new Promise<void>((resolve) => {
                holdTimerId = window.setTimeout(resolve, PAGE_HOLD_DURATION_MS)
            })

            await Promise.all([holdReady, routeReady])
            if (isCancelled) return

            scrollWithLenis(0, {immediate: true, force: true})

            if (wordNodes.length > 0) {
                activeAnimation = animateWordsExit(wordNodes)
                await activeAnimation
                if (isCancelled) return
            }

            setIsPointerPassThrough(true)
            curtainScaleX.jump(1)
            curtainOriginX.jump(1)
            activeAnimation = animateCurtainExit(curtainScaleX, PAGE_CURTAIN_EXIT_DURATION_S)
            await activeAnimation
            if (isCancelled) return

            unlockScroll()
            isTransitioningRef.current = false
            markPageTransitionEnd()
            setActiveTransition(null)
        }

        void runSequence()

        return () => {
            isCancelled = true
            if (holdTimerId !== undefined) window.clearTimeout(holdTimerId)
            if (routeTimeoutId !== undefined) window.clearTimeout(routeTimeoutId)
            pendingRouteWaitRef.current = null
            activeAnimation?.stop()
            unlockScroll()
            markPageTransitionEnd()
            isTransitioningRef.current = false
        }
    }, [activeTransition, curtainOriginX, curtainScaleX, router])

    if (!activeTransition) return null

    return (
        <CurtainOverlay
            key={activeTransition.id}
            message={activeTransition.label}
            curtainScaleX={curtainScaleX}
            curtainOriginX={curtainOriginX}
            messageRef={messageRef}
            isPointerPassThrough={isPointerPassThrough}
            className="page-transition"
            curtainClassName="page-transition-curtain"
            messageClassName="page-transition-message"
        />
    )
}
