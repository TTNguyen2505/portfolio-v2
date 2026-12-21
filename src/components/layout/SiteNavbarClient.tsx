'use client'

import {Menu, X} from 'lucide-react'
import {
    AnimatePresence,
    animate,
    motion,
    useMotionValue,
    useMotionValueEvent,
    useReducedMotion,
    useScroll,
    useTransform,
    type AnimationPlaybackControlsWithThen,
    type Transition
} from 'motion/react'
import {usePathname, useRouter} from 'next/navigation'
import {
    useEffect,
    useLayoutEffect,
    useRef,
    useState,
    type KeyboardEvent as ReactKeyboardEvent,
    type PointerEvent as ReactPointerEvent,
    type RefObject
} from 'react'
import type {LinkItem} from '@/components/composite/LinkList'
import {SiteLink} from '@/components/ui/SiteLink'
import {locales} from '@/i18n/config'

const languageTabs = [...locales].sort()

const TOP_REVEAL_SCROLL_Y = 16
const SCROLL_DOWN_HIDE_DELTA = 12
const SCROLL_UP_SHOW_DELTA = 8

/**
 * Mirrors `--motion-ease-overshoot`, `--motion-ease-exit`, `--motion-ease-curtain`,
 * `--motion-nav-enter-duration`, `--motion-nav-exit-duration`, and
 * `--motion-curtain-duration` in `src/styles/tokens.css`.
 */
const EASE_OVERSHOOT = [0.34, 1.38, 0.64, 1] as const
const EASE_EXIT = [0.36, 0, 0.66, -0.22] as const
const EASE_CURTAIN = [0.65, 0, 0.35, 1] as const
const NAV_ENTER_DURATION_S = 0.36
const NAV_EXIT_DURATION_S = 0.24
const CURTAIN_DURATION_S = 0.52

const THUMB_SLIDE_TRANSITION: Transition = {
    duration: NAV_ENTER_DURATION_S,
    ease: EASE_OVERSHOOT
}

const NAV_ZOOM_IN_TRANSITION: Transition = {
    duration: NAV_ENTER_DURATION_S,
    ease: EASE_OVERSHOOT
}

const NAV_ZOOM_OUT_TRANSITION: Transition = {
    duration: NAV_EXIT_DURATION_S,
    ease: EASE_EXIT
}

const CURTAIN_MAX_CTRL = 70

/**
 * Generates a full-frame `100 × 100` SVG curtain path whose leading edge
 * morphs smoothly between a flat horizontal line (`bow = 0`) and an
 * upward-curving parabola (`bow = 1`).
 *
 * - `0 → 1` (hover in): fills upward from bottom (`y = 100`) to top (`y = 0`).
 * - `1 → 0` (hover out): recedes downward from top (`y = 0`) to bottom (`y = 100`).
 */
function buildCurtainPath(progress: number): string {
    if (progress <= 0) {
        return 'M 0,100 L 100,100 L 100,100 L 0,100 Z'
    }

    const clamped = Math.min(1, progress)
    const yEdge = 100 * (1 - clamped)
    const bow = Math.sin(Math.PI * clamped)
    const yControl = yEdge - CURTAIN_MAX_CTRL * bow
    return `M 0,${yEdge} Q 50,${yControl} 100,${yEdge} L 100,100 L 0,100 Z`
}

function getCurtainTransition(from: number, to: number): Transition {
    const distance = Math.abs(to - from)
    const factor = Math.min(1, Math.max(0.25, distance))
    return {duration: CURTAIN_DURATION_S * factor, ease: EASE_CURTAIN}
}

const INSTANT_TRANSITION: Transition = {duration: 0}

/**
 * Preserves live thumb position across Next.js `[locale]`
 * root-parameter segment swaps and React `<Activity>` reactivations.
 */
const sharedThumbStore: {percent: number | null} = {percent: null}

function readSharedThumbPercent(): number | null {
    return sharedThumbStore.percent
}

function writeSharedThumbPercent(percent: number) {
    sharedThumbStore.percent = percent
}

type NavigationLabels = {
    language: string
    openMenu: string
    closeMenu: string
    navigation: string
}

type SiteNavbarClientProps = {
    locale: string
    items: LinkItem[]
    labels: NavigationLabels
}

function LanguageSwitcher({
    locale,
    label,
    prefersReducedMotion
}: {
    locale: string
    label: string
    prefersReducedMotion: boolean
}) {
    const pathname = usePathname() ?? `/${locale}`
    const router = useRouter()
    const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
    const activeAnimationRef = useRef<AnimationPlaybackControlsWithThen | null>(null)

    const selectedIndex = Math.max(0, languageTabs.indexOf(locale))
    const targetPercent = selectedIndex * 100
    const thumbPercent = useMotionValue(targetPercent)
    const thumbTranslateX = useTransform(thumbPercent, (value) => `${value}%`)

    useMotionValueEvent(thumbPercent, 'change', (latest) => {
        writeSharedThumbPercent(latest)
    })

    useLayoutEffect(() => {
        activeAnimationRef.current?.stop()
        const snapshotPercent = readSharedThumbPercent()

        if (snapshotPercent === null || prefersReducedMotion) {
            thumbPercent.jump(targetPercent)
            writeSharedThumbPercent(targetPercent)
            return
        }

        if (Math.abs(snapshotPercent - targetPercent) <= 0.01) {
            thumbPercent.jump(targetPercent)
            writeSharedThumbPercent(targetPercent)
            return
        }

        thumbPercent.jump(snapshotPercent)
        const controls = animate(thumbPercent, targetPercent, THUMB_SLIDE_TRANSITION)
        activeAnimationRef.current = controls

        return () => {
            controls.stop()
        }
    }, [prefersReducedMotion, targetPercent, thumbPercent])

    function switchLanguage(nextLocale: string) {
        if (nextLocale === locale) return

        const nextIndex = Math.max(0, languageTabs.indexOf(nextLocale))
        const nextPercent = nextIndex * 100

        activeAnimationRef.current?.stop()
        if (prefersReducedMotion) {
            thumbPercent.jump(nextPercent)
            writeSharedThumbPercent(nextPercent)
        } else {
            writeSharedThumbPercent(thumbPercent.get())
            activeAnimationRef.current = animate(thumbPercent, nextPercent, THUMB_SLIDE_TRANSITION)
        }

        const localizedPathPrefix = `/${locale}`
        const unlocalizedPath = pathname.startsWith(localizedPathPrefix)
            ? pathname.slice(localizedPathPrefix.length)
            : pathname
        const nextPath = `/${nextLocale}${unlocalizedPath}`
        const destination = `${nextPath}${window.location.search}${window.location.hash}`

        router.push(destination)
    }

    function handleTabKeyDown(event: ReactKeyboardEvent<HTMLButtonElement>, currentIndex: number) {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return

        event.preventDefault()
        const direction = event.key === 'ArrowRight' ? 1 : -1
        const nextIndex = (currentIndex + direction + languageTabs.length) % languageTabs.length
        tabRefs.current[nextIndex]?.focus()
    }

    return (
        <div
            role="tablist"
            aria-label={label}
            className="language-switcher relative grid h-nav-control shrink-0 grid-cols-2 items-center rounded-control bg-inverse p-1 [&:has(>[aria-selected=true]:active)>.language-switcher-thumb]:bg-selection-pressed">
            <motion.span
                aria-hidden="true"
                style={{x: thumbTranslateX}}
                className="language-switcher-thumb pointer-events-none absolute inset-y-1 left-1 z-0 w-[calc(50%-0.25rem)] rounded-control bg-selection state-colors"
            />
            {languageTabs.map((code, index) => {
                const isSelected = locale === code

                return (
                    <button
                        key={code}
                        ref={(element) => {
                            tabRefs.current[index] = element
                        }}
                        id={`language-tab-${code}`}
                        type="button"
                        role="tab"
                        lang={code}
                        aria-selected={isSelected}
                        tabIndex={isSelected ? 0 : -1}
                        onClick={() => switchLanguage(code)}
                        onKeyDown={(event) => handleTabKeyDown(event, index)}
                        className="language-switcher-tab relative z-10 inline-flex h-full min-w-14 cursor-pointer items-center justify-center rounded-control px-4 text-label-lg text-on-inverse-muted state-colors hover:text-on-inverse active:text-on-inverse aria-selected:cursor-default aria-selected:text-on-selection md:min-w-18 md:px-6">
                        {code.toUpperCase()}
                    </button>
                )
            })}
        </div>
    )
}

type HamburgerMenuButtonProps = {
    buttonRef: RefObject<HTMLButtonElement | null>
    isOpen: boolean
    openLabel: string
    closeLabel: string
    prefersReducedMotion: boolean
    onToggle: () => void
}

function HamburgerMenuButton({
    buttonRef,
    isOpen,
    openLabel,
    closeLabel,
    prefersReducedMotion,
    onToggle
}: HamburgerMenuButtonProps) {
    const [isHovered, setIsHovered] = useState(false)
    const curtainProgress = useMotionValue(0)
    const curtainPath = useTransform(curtainProgress, buildCurtainPath)
    const curtainAnimationRef = useRef<AnimationPlaybackControlsWithThen | null>(null)

    useEffect(() => () => curtainAnimationRef.current?.stop(), [])

    function handlePointerEnter(event: ReactPointerEvent<HTMLButtonElement>) {
        if (event.pointerType === 'touch') return
        setIsHovered(true)
        curtainAnimationRef.current?.stop()

        if (prefersReducedMotion) {
            curtainProgress.jump(1)
            return
        }

        curtainAnimationRef.current = animate(curtainProgress, 1, getCurtainTransition(curtainProgress.get(), 1))
    }

    function handlePointerLeave(event: ReactPointerEvent<HTMLButtonElement>) {
        if (event.pointerType === 'touch') return
        setIsHovered(false)
        curtainAnimationRef.current?.stop()

        if (prefersReducedMotion) {
            curtainProgress.jump(0)
            return
        }

        curtainAnimationRef.current = animate(curtainProgress, 0, getCurtainTransition(curtainProgress.get(), 0))
    }

    return (
        <button
            ref={buttonRef}
            id="nav-menu-toggle"
            type="button"
            aria-label={isOpen ? closeLabel : openLabel}
            aria-expanded={isOpen}
            aria-controls="nav-dropdown-menu"
            onClick={onToggle}
            onPointerEnter={handlePointerEnter}
            onPointerLeave={handlePointerLeave}
            className={`group nav-menu-toggle relative inline-flex size-nav-control shrink-0 cursor-pointer items-center justify-center rounded-control bg-inverse transition-colors duration-(--motion-curtain-duration) ease-curtain active:bg-inverse-pressed motion-reduce:transition-none ${
                isHovered ? 'text-on-accent' : 'text-on-inverse'
            }`}>
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-control">
                <svg
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    className="size-full fill-accent group-active:fill-accent-pressed">
                    <motion.path d={curtainPath} />
                </svg>
            </span>
            {isOpen ? (
                <X aria-hidden="true" className="relative z-10 size-icon-nav" />
            ) : (
                <Menu aria-hidden="true" className="relative z-10 size-icon-nav" />
            )}
        </button>
    )
}

const MENU_CURTAIN_TRANSITION: Transition = {
    duration: CURTAIN_DURATION_S,
    ease: EASE_CURTAIN
}

type NavMenuLinkProps = {
    item: LinkItem
    isCurrent: boolean
    isAnchor: boolean
    prefersReducedMotion: boolean
    onNavigate: (href: string) => void
}

function NavMenuLink({item, isCurrent, isAnchor, prefersReducedMotion, onNavigate}: NavMenuLinkProps) {
    const [isHovered, setIsHovered] = useState(false)
    const scaleX = useMotionValue(0)
    const originX = useMotionValue(0)
    const animationRef = useRef<AnimationPlaybackControlsWithThen | null>(null)
    const isHoveredRef = useRef(false)

    useEffect(() => () => animationRef.current?.stop(), [])

    function handlePointerEnter(event: ReactPointerEvent<HTMLAnchorElement>) {
        if (event.pointerType === 'touch') return
        isHoveredRef.current = true
        setIsHovered(true)
        animationRef.current?.stop()

        if (prefersReducedMotion) {
            originX.jump(0)
            scaleX.jump(1)
            return
        }

        const current = scaleX.get()
        if (originX.get() === 1 && current > 0.02) {
            const finishExit = animate(scaleX, 0, {
                duration: CURTAIN_DURATION_S * Math.max(0.15, current),
                ease: EASE_CURTAIN
            })
            animationRef.current = finishExit
            void finishExit.then(() => {
                if (isHoveredRef.current && animationRef.current === finishExit) {
                    originX.jump(0)
                    animationRef.current = animate(scaleX, 1, MENU_CURTAIN_TRANSITION)
                }
            })
            return
        }

        originX.jump(0)
        animationRef.current = animate(scaleX, 1, {
            duration: CURTAIN_DURATION_S * Math.max(0.2, 1 - current),
            ease: EASE_CURTAIN
        })
    }

    function handlePointerLeave(event: ReactPointerEvent<HTMLAnchorElement>) {
        if (event.pointerType === 'touch') return
        isHoveredRef.current = false
        setIsHovered(false)
        animationRef.current?.stop()

        if (prefersReducedMotion) {
            originX.jump(1)
            scaleX.jump(0)
            return
        }

        const current = scaleX.get()
        if (current <= 0.02) {
            scaleX.jump(0)
            return
        }

        if (originX.get() === 0 && current < 0.98) {
            const finishEnter = animate(scaleX, 1, {
                duration: CURTAIN_DURATION_S * Math.max(0.15, 1 - current),
                ease: EASE_CURTAIN
            })
            animationRef.current = finishEnter
            void finishEnter.then(() => {
                if (!isHoveredRef.current && animationRef.current === finishEnter) {
                    originX.jump(1)
                    animationRef.current = animate(scaleX, 0, MENU_CURTAIN_TRANSITION)
                }
            })
            return
        }

        originX.jump(1)
        animationRef.current = animate(scaleX, 0, {
            duration: CURTAIN_DURATION_S * Math.max(0.2, current),
            ease: EASE_CURTAIN
        })
    }

    return (
        <li>
            <SiteLink
                href={item.href}
                aria-current={isCurrent ? (isAnchor ? 'location' : 'page') : undefined}
                onClick={() => onNavigate(item.href)}
                onPointerEnter={handlePointerEnter}
                onPointerLeave={handlePointerLeave}
                className={`group nav-dropdown-link relative flex w-full cursor-pointer items-center rounded-frame-inner px-4 py-2 text-label-compact no-underline transition-colors duration-(--motion-curtain-duration) ease-curtain motion-reduce:transition-none ${
                    isHovered ? 'text-on-accent' : 'text-on-inverse-muted'
                }`}>
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 overflow-hidden rounded-frame-inner">
                    <motion.span
                        style={{scaleX, originX}}
                        transformTemplate={(_, generated) =>
                            generated === 'none' ? 'skewX(-24deg)' : `skewX(-24deg) ${generated}`
                        }
                        className="absolute -inset-x-4 inset-y-0 bg-accent will-change-transform group-active:bg-accent-pressed"
                    />
                </span>
                <span className="relative z-10">{item.label}</span>
            </SiteLink>
        </li>
    )
}

export function SiteNavbarClient({locale, items, labels}: SiteNavbarClientProps) {
    const pathname = usePathname() ?? `/${locale}`
    const prefersReducedMotion = Boolean(useReducedMotion())
    const {scrollY} = useScroll()

    const [lastPathname, setLastPathname] = useState(pathname)
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isControlsVisible, setIsControlsVisible] = useState(true)
    const [currentHash, setCurrentHash] = useState('')

    const navRef = useRef<HTMLElement>(null)
    const menuButtonRef = useRef<HTMLButtonElement>(null)
    const lastScrollYRef = useRef(0)
    const scrollAnchorYRef = useRef(0)
    const scrollDirectionRef = useRef<'up' | 'down' | null>(null)

    if (lastPathname !== pathname) {
        setLastPathname(pathname)
        setIsControlsVisible(true)
        setIsMenuOpen(false)
    }

    const currentPage = items.find(
        ({href}) => pathname === href || (href !== `/${locale}` && pathname.startsWith(`${href}/`))
    )

    useLayoutEffect(() => {
        const initialY = window.scrollY
        lastScrollYRef.current = initialY
        scrollAnchorYRef.current = initialY
        scrollDirectionRef.current = null
    }, [locale, pathname])

    useMotionValueEvent(scrollY, 'change', (latest) => {
        const clampedY = Math.max(0, latest)
        const previousY = lastScrollYRef.current
        const frameDelta = clampedY - previousY
        lastScrollYRef.current = clampedY

        if (clampedY <= TOP_REVEAL_SCROLL_Y) {
            scrollAnchorYRef.current = clampedY
            scrollDirectionRef.current = null
            setIsControlsVisible(true)
            return
        }

        if (frameDelta > 0) {
            if (scrollDirectionRef.current !== 'down') {
                scrollDirectionRef.current = 'down'
                scrollAnchorYRef.current = previousY
            }
            if (clampedY - scrollAnchorYRef.current >= SCROLL_DOWN_HIDE_DELTA) {
                setIsControlsVisible(false)
                setIsMenuOpen(false)
            }
        } else if (frameDelta < 0) {
            if (scrollDirectionRef.current !== 'up') {
                scrollDirectionRef.current = 'up'
                scrollAnchorYRef.current = previousY
            }
            if (scrollAnchorYRef.current - clampedY >= SCROLL_UP_SHOW_DELTA) {
                setIsControlsVisible(true)
            }
        }
    })

    useEffect(() => {
        const updateHash = () => setCurrentHash(window.location.hash)
        updateHash()
        window.addEventListener('hashchange', updateHash)
        window.addEventListener('popstate', updateHash)

        return () => {
            window.removeEventListener('hashchange', updateHash)
            window.removeEventListener('popstate', updateHash)
        }
    }, [pathname])

    useEffect(() => {
        if (!isMenuOpen) return

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                event.preventDefault()
                setIsMenuOpen(false)
                menuButtonRef.current?.focus()
            }
        }

        const handlePointerDown = (event: PointerEvent) => {
            if (!navRef.current?.contains(event.target as Node)) {
                setIsMenuOpen(false)
            }
        }

        document.addEventListener('keydown', handleKeyDown)
        document.addEventListener('pointerdown', handlePointerDown)

        return () => {
            document.removeEventListener('keydown', handleKeyDown)
            document.removeEventListener('pointerdown', handlePointerDown)
        }
    }, [isMenuOpen])

    function handleNavigationClick(href: string) {
        setCurrentHash(href.startsWith('#') ? href : '')
        setIsMenuOpen(false)
    }

    const enterTransition = prefersReducedMotion ? INSTANT_TRANSITION : NAV_ZOOM_IN_TRANSITION
    const exitTransition = prefersReducedMotion ? INSTANT_TRANSITION : NAV_ZOOM_OUT_TRANSITION
    const hiddenScale = prefersReducedMotion ? 1 : 0

    return (
        <header className="site-header pointer-events-none sticky top-0 z-50 grid-page w-full">
            <div className="site-header-inner content-frame box-content flex h-nav-control items-center justify-between gap-2 pt-4 pb-2 md:gap-4 md:pt-6 md:pb-2 lg:pb-6">
                <AnimatePresence initial={false}>
                    {isControlsVisible && (
                        <motion.div
                            key="language-switcher"
                            initial={{scale: hiddenScale}}
                            animate={{scale: 1}}
                            exit={{scale: hiddenScale, transition: exitTransition}}
                            transition={enterTransition}
                            className="language-switcher-motion pointer-events-auto origin-center">
                            <LanguageSwitcher
                                locale={locale}
                                label={labels.language}
                                prefersReducedMotion={prefersReducedMotion}
                            />
                        </motion.div>
                    )}
                </AnimatePresence>

                <AnimatePresence initial={false}>
                    {isControlsVisible && (
                        <motion.nav
                            key="site-navigation"
                            ref={navRef}
                            aria-label={labels.navigation}
                            initial={{scale: hiddenScale}}
                            animate={{scale: 1}}
                            exit={{scale: hiddenScale, transition: exitTransition}}
                            transition={enterTransition}
                            className="site-navigation pointer-events-auto relative flex origin-center items-center">
                            <HamburgerMenuButton
                                buttonRef={menuButtonRef}
                                isOpen={isMenuOpen}
                                openLabel={labels.openMenu}
                                closeLabel={labels.closeMenu}
                                prefersReducedMotion={prefersReducedMotion}
                                onToggle={() => setIsMenuOpen((open) => !open)}
                            />

                            <AnimatePresence>
                                {isMenuOpen && (
                                    <motion.div
                                        key="nav-dropdown-menu"
                                        id="nav-dropdown-menu"
                                        initial={{scale: hiddenScale}}
                                        animate={{scale: 1}}
                                        exit={{scale: hiddenScale, transition: exitTransition}}
                                        transition={enterTransition}
                                        className="nav-dropdown-menu absolute top-full right-0 z-30 mt-2 w-52 origin-top-right inset-frame bg-inverse text-on-inverse [--frame-radius:var(--card-radius)] md:w-56">
                                        <ul className="nav-dropdown-list flex flex-col gap-1">
                                            {items.map((item) => {
                                                const activeHref =
                                                    currentHash === '#contact' ? currentHash : currentPage?.href
                                                return (
                                                    <NavMenuLink
                                                        key={item.href}
                                                        item={item}
                                                        isCurrent={activeHref === item.href}
                                                        isAnchor={item.href.startsWith('#')}
                                                        prefersReducedMotion={prefersReducedMotion}
                                                        onNavigate={handleNavigationClick}
                                                    />
                                                )
                                            })}
                                        </ul>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.nav>
                    )}
                </AnimatePresence>
            </div>
        </header>
    )
}
