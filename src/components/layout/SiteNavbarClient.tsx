'use client'

import {Menu, X} from 'lucide-react'
import {
    AnimatePresence,
    animate,
    motion,
    useMotionValue,
    useMotionValueEvent,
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
    useSyncExternalStore,
    type KeyboardEvent as ReactKeyboardEvent,
    type RefObject
} from 'react'
import type {LinkItem} from '@/components/composite/LinkList'
import {SkewCurtain, useHoverCurtain} from '@/components/ui/HoverCurtain'
import {SiteLink} from '@/components/ui/SiteLink'
import {useMagnetic} from '@/components/ui/useMagnetic'
import {locales} from '@/i18n/config'
import {scrollToTarget} from '@/lib/lenis'
import {getReducedMotionServerSnapshot, getReducedMotionSnapshot, subscribeReducedMotion} from '@/lib/transitionState'

const MotionSiteLink = motion.create(SiteLink)

const languageTabs = [...locales].sort()

const TOP_REVEAL_SCROLL_Y = 16
const SCROLL_DOWN_HIDE_DELTA = 12
const SCROLL_UP_SHOW_DELTA = 8

/**
 * Mirrors `--motion-ease-overshoot`, `--motion-ease-exit`,
 * `--motion-nav-enter-duration`, and `--motion-nav-exit-duration`
 * in `src/styles/tokens.css`.
 */
const EASE_OVERSHOOT = [0.34, 1.38, 0.64, 1] as const
const EASE_EXIT = [0.36, 0, 0.66, -0.22] as const
const NAV_ENTER_DURATION_S = 0.36
const NAV_EXIT_DURATION_S = 0.24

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

function LanguageTabButton({
    code,
    isSelected,
    buttonRef,
    onSelect,
    onKeyDown
}: {
    code: string
    isSelected: boolean
    buttonRef: (element: HTMLButtonElement | null) => void
    onSelect: () => void
    onKeyDown: (event: ReactKeyboardEvent<HTMLButtonElement>) => void
}) {
    const magnetic = useMagnetic({outerX: 0, outerY: 0, innerX: 5, innerY: 3})

    return (
        <button
            ref={buttonRef}
            id={`language-tab-${code}`}
            type="button"
            role="tab"
            lang={code}
            aria-selected={isSelected}
            tabIndex={isSelected ? 0 : -1}
            onClick={onSelect}
            onKeyDown={onKeyDown}
            onPointerMove={magnetic.handlePointerMove}
            onPointerLeave={magnetic.handlePointerLeave}
            className="language-switcher-tab relative z-10 inline-flex h-full min-w-14 cursor-pointer items-center justify-center rounded-control px-4 text-label-lg text-on-inverse-muted state-colors hover:text-on-inverse active:text-on-inverse aria-selected:cursor-default aria-selected:text-on-selection md:min-w-18 md:px-6">
            <motion.span style={magnetic.innerStyle} className="inline-block will-change-transform">
                {code.toUpperCase()}
            </motion.span>
        </button>
    )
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
        const destination = `${nextPath}${window.location.search}`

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
            {languageTabs.map((code, index) => (
                <LanguageTabButton
                    key={code}
                    code={code}
                    isSelected={locale === code}
                    buttonRef={(element) => {
                        tabRefs.current[index] = element
                    }}
                    onSelect={() => switchLanguage(code)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                />
            ))}
        </div>
    )
}

type HamburgerMenuButtonProps = {
    buttonRef: RefObject<HTMLButtonElement | null>
    isOpen: boolean
    openLabel: string
    closeLabel: string
    onToggle: () => void
}

function HamburgerMenuButton({buttonRef, isOpen, openLabel, closeLabel, onToggle}: HamburgerMenuButtonProps) {
    const curtain = useHoverCurtain()
    const magnetic = useMagnetic({outerX: 6, outerY: 6, innerX: 4, innerY: 4})

    return (
        <motion.button
            ref={buttonRef}
            id="nav-menu-toggle"
            type="button"
            aria-label={isOpen ? closeLabel : openLabel}
            aria-expanded={isOpen}
            aria-controls="nav-dropdown-menu"
            style={magnetic.outerStyle}
            data-hovered={curtain.isHovered ? 'true' : undefined}
            onClick={onToggle}
            onPointerEnter={curtain.handlePointerEnter}
            onPointerMove={magnetic.handlePointerMove}
            onPointerLeave={(event) => {
                curtain.handlePointerLeave(event)
                magnetic.handlePointerLeave(event)
            }}
            className="group nav-menu-toggle relative inline-flex size-nav-control shrink-0 cursor-pointer items-center justify-center rounded-control bg-inverse text-on-inverse transition-colors duration-(--motion-curtain-duration) ease-curtain active:bg-inverse-pressed data-[hovered=true]:text-on-accent motion-reduce:transition-none">
            <SkewCurtain scaleX={curtain.scaleX} originX={curtain.originX} radiusClass="rounded-control" />
            <motion.span
                style={magnetic.innerStyle}
                className="relative z-10 grid place-items-center will-change-transform">
                {isOpen ? (
                    <X aria-hidden="true" className="size-icon-nav" />
                ) : (
                    <Menu aria-hidden="true" className="size-icon-nav" />
                )}
            </motion.span>
        </motion.button>
    )
}

type NavMenuLinkProps = {
    item: LinkItem
    isCurrent: boolean
    onNavigate: () => void
}

function NavMenuLink({item, isCurrent, onNavigate}: NavMenuLinkProps) {
    const curtain = useHoverCurtain()
    const magnetic = useMagnetic({outerX: 5, outerY: 2, innerX: 5, innerY: 2})
    const linkClassName =
        'group nav-dropdown-link relative flex w-full cursor-pointer items-center rounded-frame-inner px-4 py-2 text-label-compact text-on-inverse-muted no-underline transition-colors duration-(--motion-curtain-duration) ease-curtain data-[hovered=true]:text-on-accent motion-reduce:transition-none'

    return (
        <li>
            {item.href ? (
                <MotionSiteLink
                    href={item.href}
                    aria-current={isCurrent ? 'page' : undefined}
                    style={magnetic.outerStyle}
                    data-hovered={curtain.isHovered ? 'true' : undefined}
                    onClick={onNavigate}
                    onPointerEnter={curtain.handlePointerEnter}
                    onPointerMove={magnetic.handlePointerMove}
                    onPointerLeave={(event) => {
                        curtain.handlePointerLeave(event)
                        magnetic.handlePointerLeave(event)
                    }}
                    className={linkClassName}>
                    <SkewCurtain
                        scaleX={curtain.scaleX}
                        originX={curtain.originX}
                        radiusClass="rounded-frame-inner"
                        bleedClass="-inset-x-4"
                    />
                    <motion.span
                        style={magnetic.innerStyle}
                        className="relative z-10 inline-block will-change-transform">
                        {item.label}
                    </motion.span>
                </MotionSiteLink>
            ) : (
                <motion.button
                    type="button"
                    data-scroll-target={item.scrollTarget}
                    style={magnetic.outerStyle}
                    data-hovered={curtain.isHovered ? 'true' : undefined}
                    onClick={() => {
                        onNavigate()
                        if (item.scrollTarget) scrollToTarget(item.scrollTarget)
                    }}
                    onPointerEnter={curtain.handlePointerEnter}
                    onPointerMove={magnetic.handlePointerMove}
                    onPointerLeave={(event) => {
                        curtain.handlePointerLeave(event)
                        magnetic.handlePointerLeave(event)
                    }}
                    className={linkClassName}>
                    <SkewCurtain
                        scaleX={curtain.scaleX}
                        originX={curtain.originX}
                        radiusClass="rounded-frame-inner"
                        bleedClass="-inset-x-4"
                    />
                    <motion.span
                        style={magnetic.innerStyle}
                        className="relative z-10 inline-block will-change-transform">
                        {item.label}
                    </motion.span>
                </motion.button>
            )}
        </li>
    )
}

export function SiteNavbarClient({locale, items, labels}: SiteNavbarClientProps) {
    const pathname = usePathname() ?? `/${locale}`
    const prefersReducedMotion = useSyncExternalStore(
        subscribeReducedMotion,
        getReducedMotionSnapshot,
        getReducedMotionServerSnapshot
    )
    const {scrollY} = useScroll()

    const [lastPathname, setLastPathname] = useState(pathname)
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isControlsVisible, setIsControlsVisible] = useState(true)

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
        (item) =>
            item.href !== undefined &&
            (pathname === item.href || (item.href !== `/${locale}` && pathname.startsWith(`${item.href}/`)))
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

    function handleNavigationClick() {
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
                                            {items.map((item) => (
                                                <NavMenuLink
                                                    key={item.href ?? item.scrollTarget}
                                                    item={item}
                                                    isCurrent={
                                                        item.href !== undefined && currentPage?.href === item.href
                                                    }
                                                    onNavigate={handleNavigationClick}
                                                />
                                            ))}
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
