'use client'

import {Check, Menu, X} from 'lucide-react'
import Link from 'next/link'
import {usePathname, useRouter} from 'next/navigation'
import {useEffect, useRef, useState} from 'react'
import {createPortal} from 'react-dom'
import {locales} from '@/i18n/config'

type NavigationLabels = {
    brand: string
    home: string
    projects: string
    about: string
    contact: string
    language: string
    openMenu: string
    closeMenu: string
    navigation: string
}

type SiteNavbarClientProps = {
    locale: string
    labels: NavigationLabels
}

type NavigationItem = {
    id: 'home' | 'projects' | 'about' | 'contact'
    label: string
    href: string
}

function LanguageSwitcher({locale, label, onSelect}: {locale: string; label: string; onSelect?: () => void}) {
    const pathname = usePathname() ?? `/${locale}`
    const router = useRouter()

    function switchLanguage(nextLocale: string) {
        if (nextLocale === locale) return

        const localizedPathPrefix = `/${locale}`
        const unlocalizedPath = pathname.startsWith(localizedPathPrefix)
            ? pathname.slice(localizedPathPrefix.length)
            : pathname
        const nextPath = `/${nextLocale}${unlocalizedPath}`
        const destination = `${nextPath}${window.location.search}${window.location.hash}`

        onSelect?.()
        router.push(destination)
    }

    return (
        <div role="group" aria-label={label} className="inline-flex shrink-0 gap-1 rounded-control bg-panel p-1">
            {locales.map((code) => (
                <button
                    key={code}
                    type="button"
                    lang={code}
                    aria-pressed={locale === code}
                    onClick={() => switchLanguage(code)}
                    className="inline-flex min-h-10 min-w-12 items-center justify-center gap-2 rounded-control px-3 text-label-sm text-muted transition-colors hover:text-ink aria-pressed:text-ink motion-reduce:transition-none md:text-[0.875rem]">
                    {locale === code && (
                        <span className="grid size-5 place-items-center rounded-full bg-selection text-on-selection">
                            <Check aria-hidden="true" size={12} strokeWidth={3} />
                        </span>
                    )}
                    {code.toUpperCase()}
                </button>
            ))}
        </div>
    )
}

export function SiteNavbarClient({locale, labels}: SiteNavbarClientProps) {
    const pathname = usePathname() ?? `/${locale}`
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [currentHash, setCurrentHash] = useState('')
    const menuButtonRef = useRef<HTMLButtonElement>(null)
    const closeButtonRef = useRef<HTMLButtonElement>(null)
    const drawerRef = useRef<HTMLDivElement>(null)
    const localizedHomePath = `/${locale}`
    const isHomePage = pathname === localizedHomePath || pathname === `${localizedHomePath}/`
    const isProjectsPage = pathname.startsWith(`${localizedHomePath}/projects`)
    const isAboutPage = pathname === `${localizedHomePath}/about`
    const navigationItems: NavigationItem[] = [
        {id: 'home', label: labels.home, href: localizedHomePath},
        {id: 'projects', label: labels.projects, href: `${localizedHomePath}/projects`},
        {id: 'about', label: labels.about, href: `${localizedHomePath}/about`},
        {id: 'contact', label: labels.contact, href: '#contact'}
    ]
    const activeItemId =
        currentHash === '#contact' ? 'contact' : isProjectsPage ? 'projects' : isAboutPage ? 'about' : 'home'

    useEffect(() => {
        const updateScrollState = () => setIsScrolled(window.scrollY > 8)
        const updateHash = () => setCurrentHash(window.location.hash)

        updateScrollState()
        updateHash()
        window.addEventListener('scroll', updateScrollState, {passive: true})
        window.addEventListener('hashchange', updateHash)
        window.addEventListener('popstate', updateHash)

        return () => {
            window.removeEventListener('scroll', updateScrollState)
            window.removeEventListener('hashchange', updateHash)
            window.removeEventListener('popstate', updateHash)
        }
    }, [])

    useEffect(() => {
        if (!isMenuOpen) return

        const previousBodyOverflow = document.body.style.overflow
        const previousRootOverflow = document.documentElement.style.overflow
        document.body.style.overflow = 'hidden'
        document.documentElement.style.overflow = 'hidden'
        closeButtonRef.current?.focus()

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                event.preventDefault()
                closeMenu()
                return
            }

            if (event.key !== 'Tab' || !drawerRef.current) return

            const focusableElements = Array.from(
                drawerRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
            )
            const firstElement = focusableElements[0]
            const lastElement = focusableElements[focusableElements.length - 1]

            if (event.shiftKey && document.activeElement === firstElement) {
                event.preventDefault()
                lastElement?.focus()
            } else if (!event.shiftKey && document.activeElement === lastElement) {
                event.preventDefault()
                firstElement?.focus()
            }
        }

        const handleResize = () => {
            if (window.matchMedia('(min-width: 48rem)').matches) closeMenu(false)
        }

        document.addEventListener('keydown', handleKeyDown)
        window.addEventListener('resize', handleResize)

        return () => {
            document.body.style.overflow = previousBodyOverflow
            document.documentElement.style.overflow = previousRootOverflow
            document.removeEventListener('keydown', handleKeyDown)
            window.removeEventListener('resize', handleResize)
        }
    }, [isMenuOpen])

    function closeMenu(restoreFocus = true) {
        setIsMenuOpen(false)
        if (restoreFocus && window.matchMedia('(max-width: 47.999rem)').matches) {
            window.requestAnimationFrame(() => menuButtonRef.current?.focus())
        }
    }

    function handleNavigationClick(item: NavigationItem) {
        setCurrentHash(item.id === 'contact' ? '#contact' : '')
        closeMenu()
    }

    function getCurrentPage(item: NavigationItem) {
        if (item.id === 'home') return isHomePage && activeItemId === 'home' ? 'page' : undefined
        if (item.id === 'contact') return activeItemId === 'contact' ? 'location' : undefined
        if (item.id === 'projects') return isProjectsPage ? 'page' : undefined
        return isAboutPage ? 'page' : undefined
    }

    const navigationLinks = (mobile = false) => (
        <ul className={mobile ? 'grid gap-2' : 'flex items-center gap-1'}>
            {navigationItems.map((item) => (
                <li key={item.id}>
                    <Link
                        href={item.href}
                        lang={locale}
                        aria-current={getCurrentPage(item)}
                        onClick={() => handleNavigationClick(item)}
                        className={`flex min-h-11 items-center rounded-control px-4 text-label-sm text-muted no-underline transition-colors hover:bg-panel hover:text-ink aria-[current]:bg-selection aria-[current]:text-on-selection motion-reduce:transition-none md:px-3 md:text-[0.875rem] ${mobile ? 'w-full justify-between' : ''}`}>
                        {getCurrentPage(item) && (
                            <Check aria-hidden="true" className="mr-2 inline size-4" strokeWidth={3} />
                        )}
                        {item.label}
                    </Link>
                </li>
            ))}
        </ul>
    )

    return (
        <header
            className={`sticky top-0 z-50 w-full border-b transition-[background-color,border-color,backdrop-filter] duration-300 motion-reduce:transition-none ${isScrolled || isMenuOpen ? 'border-line/70 bg-canvas/90 shadow-[0_2px_8px_rgb(31_30_28_/_0.04)] backdrop-blur-md' : 'border-transparent bg-canvas/80 backdrop-blur-sm'}`}>
            <div className="grid-page">
                <div className="col-text flex min-h-16 items-center justify-between gap-4 md:min-h-20">
                    <Link
                        href={localizedHomePath}
                        aria-current={isHomePage ? 'page' : undefined}
                        onClick={() => setCurrentHash('')}
                        className="shrink-0 rounded-control text-label-md font-medium tracking-[-0.02em] text-ink hover:text-accent-ink">
                        {labels.brand}
                    </Link>

                    <div className="hidden items-center gap-3 md:flex">
                        <nav aria-label={labels.navigation} className="rounded-control bg-raised p-1">
                            {navigationLinks()}
                        </nav>
                        <LanguageSwitcher locale={locale} label={labels.language} />
                    </div>

                    <button
                        ref={menuButtonRef}
                        type="button"
                        aria-label={isMenuOpen ? labels.closeMenu : labels.openMenu}
                        aria-expanded={isMenuOpen}
                        aria-controls={isMenuOpen ? 'mobile-navigation-drawer' : undefined}
                        onClick={() => setIsMenuOpen((open) => !open)}
                        className="grid size-11 shrink-0 place-items-center rounded-control bg-raised text-ink transition-colors hover:bg-panel focus-visible:outline-offset-2 md:hidden">
                        {isMenuOpen ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
                    </button>
                </div>
            </div>

            {isMenuOpen &&
                typeof document !== 'undefined' &&
                createPortal(
                    <div className="fixed inset-0 z-[60] md:hidden">
                        <button
                            type="button"
                            aria-label={labels.closeMenu}
                            tabIndex={-1}
                            onClick={() => closeMenu()}
                            className="absolute inset-0 cursor-default bg-ink/35 backdrop-blur-[2px]"
                        />
                        <div
                            id="mobile-navigation-drawer"
                            ref={drawerRef}
                            role="dialog"
                            aria-modal="true"
                            aria-label={labels.navigation}
                            className="absolute inset-y-0 right-0 flex w-[min(22rem,calc(100vw-1rem))] flex-col gap-8 bg-raised p-6 shadow-[0_2px_4px_rgb(31_30_28_/_0.06),0_4px_8px_rgb(31_30_28_/_0.03)] sm:w-[min(26rem,calc(100vw-2rem))]">
                            <div className="flex items-center justify-between gap-4">
                                <Link
                                    href={localizedHomePath}
                                    onClick={() => handleNavigationClick(navigationItems[0])}
                                    className="text-label-md font-medium text-ink">
                                    {labels.brand}
                                </Link>
                                <button
                                    ref={closeButtonRef}
                                    type="button"
                                    aria-label={labels.closeMenu}
                                    onClick={() => closeMenu()}
                                    className="grid size-11 shrink-0 place-items-center rounded-control bg-panel text-ink hover:bg-canvas">
                                    <X aria-hidden="true" size={22} />
                                </button>
                            </div>

                            <nav aria-label={labels.navigation}>{navigationLinks(true)}</nav>

                            <div className="mt-auto border-t border-line pt-6">
                                <p className="mb-3 font-mono text-[0.75rem] leading-5 tracking-[0.04em] text-muted uppercase">
                                    {labels.language}
                                </p>
                                <LanguageSwitcher
                                    locale={locale}
                                    label={labels.language}
                                    onSelect={() => closeMenu(false)}
                                />
                            </div>
                        </div>
                    </div>,
                    document.body
                )}
        </header>
    )
}
