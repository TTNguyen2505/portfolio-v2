'use client'

import {Check, Menu, X} from 'lucide-react'
import Link from 'next/link'
import {usePathname, useRouter} from 'next/navigation'
import {useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent} from 'react'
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

function LanguageSwitcher({locale, label}: {locale: string; label: string}) {
    const pathname = usePathname() ?? `/${locale}`
    const router = useRouter()
    const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

    function switchLanguage(nextLocale: string) {
        if (nextLocale === locale) return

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
        const nextIndex = (currentIndex + direction + locales.length) % locales.length
        tabRefs.current[nextIndex]?.focus()
    }

    return (
        <div
            role="tablist"
            aria-label={label}
            className="language-switcher inline-flex shrink-0 items-center gap-1 rounded-control bg-panel p-1">
            {locales.map((code, index) => {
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
                        className="language-switcher-tab inline-flex min-h-9 min-w-12 items-center justify-center gap-1.5 rounded-control px-3 py-1.5 text-label-sm text-muted transition-colors duration-(--motion-state-duration) ease-state hover:bg-raised hover:text-ink aria-selected:bg-raised aria-selected:text-ink motion-reduce:transition-none">
                        {isSelected && (
                            <span className="language-switcher-check grid size-4 place-items-center rounded-full bg-selection text-on-selection">
                                <Check aria-hidden="true" size={11} strokeWidth={3} />
                            </span>
                        )}
                        {code.toUpperCase()}
                    </button>
                )
            })}
        </div>
    )
}

export function SiteNavbarClient({locale, labels}: SiteNavbarClientProps) {
    const pathname = usePathname() ?? `/${locale}`
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [currentHash, setCurrentHash] = useState('')
    const navRef = useRef<HTMLElement>(null)
    const menuButtonRef = useRef<HTMLButtonElement>(null)
    const localizedHomePath = `/${locale}`
    const isHomePage = pathname === localizedHomePath || pathname === `${localizedHomePath}/`

    const navigationItems: NavigationItem[] = [
        {id: 'home', label: labels.home, href: '#top'},
        {id: 'projects', label: labels.projects, href: '#projects'},
        {id: 'about', label: labels.about, href: '#about'},
        {id: 'contact', label: labels.contact, href: '#contact'}
    ]

    const activeItemId = currentHash === '#contact' ? 'contact' : isHomePage ? 'home' : 'home'

    useEffect(() => {
        const updateHash = () => setCurrentHash(window.location.hash)
        updateHash()
        window.addEventListener('hashchange', updateHash)
        window.addEventListener('popstate', updateHash)

        return () => {
            window.removeEventListener('hashchange', updateHash)
            window.removeEventListener('popstate', updateHash)
        }
    }, [])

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

    function handleNavigationClick(item: NavigationItem) {
        setCurrentHash(item.id === 'contact' ? '#contact' : '')
        setIsMenuOpen(false)
    }

    function getAriaCurrent(item: NavigationItem) {
        if (item.id === 'home') return isHomePage && activeItemId === 'home' ? 'page' : undefined
        if (item.id === 'contact') return activeItemId === 'contact' ? 'location' : undefined
        return undefined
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
        <header className="site-header sticky top-0 z-50 w-full bg-canvas/90 backdrop-blur-sm">
            <div className="site-header-inner mx-auto flex w-full max-w-md items-center justify-between gap-2 px-4 pt-4 pb-2 md:max-w-4xl md:gap-4 md:px-6 md:pt-6 md:pb-2 lg:max-w-6xl lg:pb-4">
                <LanguageSwitcher locale={locale} label={labels.language} />

                <nav ref={navRef} aria-label={labels.navigation} className="site-navigation relative flex items-center">
                    <button
                        ref={menuButtonRef}
                        id="nav-menu-toggle"
                        type="button"
                        aria-label={isMenuOpen ? labels.closeMenu : labels.openMenu}
                        aria-expanded={isMenuOpen}
                        aria-controls="nav-dropdown-menu"
                        onClick={() => setIsMenuOpen((open) => !open)}
                        className="nav-menu-toggle inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-panel text-ink transition-colors duration-(--motion-state-duration) ease-state hover:bg-raised motion-reduce:transition-none lg:size-10">
                        {isMenuOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
                    </button>

                    {isMenuOpen && (
                        <div
                            id="nav-dropdown-menu"
                            className="nav-dropdown-menu absolute top-full right-0 z-30 mt-2 w-48 rounded-lg bg-raised p-2 shadow-overlay">
                            <ul className="nav-dropdown-list flex flex-col gap-1">
                                {navigationItems.map((item) => (
                                    <li key={item.id}>
                                        <Link
                                            href={item.id === 'home' ? localizedHomePath : item.href}
                                            aria-current={getAriaCurrent(item)}
                                            onClick={() => handleNavigationClick(item)}
                                            className="nav-dropdown-link flex min-h-10 w-full items-center justify-between rounded-sm px-4 py-2 text-label-md text-muted no-underline transition-colors duration-(--motion-state-duration) ease-state hover:bg-panel hover:text-ink aria-[current]:bg-selection aria-[current]:text-on-selection motion-reduce:transition-none">
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </nav>
            </div>
        </header>
    )
}
