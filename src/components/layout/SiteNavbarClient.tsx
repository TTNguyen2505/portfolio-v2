'use client'

import {Menu, X} from 'lucide-react'
import {usePathname, useRouter} from 'next/navigation'
import {useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent} from 'react'
import {LinkList, type LinkItem} from '@/components/composite/LinkList'
import {locales} from '@/i18n/config'

const languageTabs = [...locales].sort()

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

export function SiteNavbarClient({locale, items, labels}: SiteNavbarClientProps) {
    const pathname = usePathname() ?? `/${locale}`
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [currentHash, setCurrentHash] = useState('')
    const navRef = useRef<HTMLElement>(null)
    const menuButtonRef = useRef<HTMLButtonElement>(null)
    const currentPage = items.find(
        ({href}) => pathname === href || (href !== `/${locale}` && pathname.startsWith(`${href}/`))
    )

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

    return (
        <header className="site-header sticky top-0 z-50 grid-page w-full bg-canvas/90 backdrop-blur-sm">
            <div className="site-header-inner content-frame flex items-center justify-between gap-2 pt-4 pb-2 md:gap-4 md:pt-6 md:pb-4 lg:pb-8">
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
                        {isMenuOpen ? (
                            <X aria-hidden="true" className="size-icon-control" />
                        ) : (
                            <Menu aria-hidden="true" className="size-icon-control" />
                        )}
                    </button>

                    {isMenuOpen && (
                        <div
                            id="nav-dropdown-menu"
                            className="nav-dropdown-menu absolute top-full right-0 z-30 mt-2 w-48 inset-frame bg-raised shadow-overlay [--frame-radius:var(--card-radius)]">
                            <LinkList
                                items={items}
                                variant="menu"
                                currentHref={currentHash === '#contact' ? currentHash : currentPage?.href}
                                onNavigate={handleNavigationClick}
                            />
                        </div>
                    )}
                </nav>
            </div>
        </header>
    )
}
