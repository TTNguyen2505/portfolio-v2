'use client'

import {Menu, X} from 'lucide-react'
import Link from 'next/link'
import {usePathname, useRouter} from 'next/navigation'
import {useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent} from 'react'
import {locales} from '@/i18n/config'

const languageTabs = [...locales].sort()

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
        const nextIndex = (currentIndex + direction + languageTabs.length) % languageTabs.length
        tabRefs.current[nextIndex]?.focus()
    }

    return (
        <div
            role="tablist"
            aria-label={label}
            className="language-switcher inline-flex shrink-0 items-center gap-1 rounded-control bg-panel p-1">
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
                        className="language-switcher-tab inline-flex min-h-7 min-w-10 items-center justify-center rounded-control px-2 py-1 text-label-compact text-muted state-colors hover:bg-raised hover:text-ink aria-selected:bg-selection aria-selected:text-on-selection aria-selected:active:bg-selection-pressed">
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
    const projectsPath = `${localizedHomePath}/projects`
    const isProjectsPage = pathname === projectsPath || pathname.startsWith(`${projectsPath}/`)

    const navigationItems: NavigationItem[] = [
        {id: 'home', label: labels.home, href: localizedHomePath},
        {id: 'projects', label: labels.projects, href: projectsPath},
        {id: 'about', label: labels.about, href: `${localizedHomePath}#about`},
        {id: 'contact', label: labels.contact, href: '#contact'}
    ]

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

    function handleNavigationClick(item: NavigationItem) {
        setCurrentHash(new URL(item.href, window.location.href).hash)
        setIsMenuOpen(false)
    }

    function getAriaCurrent(item: NavigationItem) {
        if (currentHash === '#contact' || currentHash === '#about') {
            return currentHash === `#${item.id}` ? 'location' : undefined
        }
        return item.id === (isProjectsPage ? 'projects' : 'home') ? 'page' : undefined
    }

    return (
        <header className="site-header sticky top-0 z-50 grid-page w-full bg-canvas/90 backdrop-blur-sm">
            <div className="site-header-inner col-text hero-frame flex items-center justify-between gap-2 pt-4 pb-2 md:gap-4 md:pt-6 md:pb-4 lg:pb-8">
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
                        className="nav-menu-toggle inline-flex size-11 shrink-0 items-center justify-center rounded-control bg-panel text-ink state-colors hover:bg-raised lg:size-10">
                        {isMenuOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
                    </button>

                    {isMenuOpen && (
                        <div
                            id="nav-dropdown-menu"
                            className="nav-dropdown-menu absolute top-full right-0 z-30 mt-2 w-48 inset-frame bg-raised shadow-overlay [--frame-radius:var(--card-radius)]">
                            <ul className="nav-dropdown-list flex flex-col gap-1">
                                {navigationItems.map((item) => (
                                    <li key={item.id}>
                                        <Link
                                            href={item.href}
                                            aria-current={getAriaCurrent(item)}
                                            onClick={() => handleNavigationClick(item)}
                                            className="nav-dropdown-link flex w-full items-center rounded-(--inner-radius) px-4 py-2 text-label-compact text-muted no-underline state-colors hover:bg-panel hover:text-ink aria-[current]:text-ink">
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
