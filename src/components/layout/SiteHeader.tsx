'use client'

import {Menu, X} from 'lucide-react'
import {useTranslations} from 'next-intl'
import {useState} from 'react'
import {Link, usePathname} from '@/i18n/navigation'
import {LocaleSwitcher} from './LocaleSwitcher'

export function SiteHeader() {
    const pathname = usePathname()
    const t = useTranslations('Navigation')
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    return (
        <header className="grid-page">
            <div className="relative col-text flex flex-wrap items-center justify-between gap-4 border-b border-line py-4 md:py-6">
                <Link href="/" className="text-title-lg" onClick={() => setIsMenuOpen(false)}>
                    {t('brand')}
                </Link>

                <div className="hidden items-center gap-6 md:flex">
                    <nav aria-label={t('primary')}>
                        <ul className="flex flex-wrap items-center gap-2">
                            <li>
                                <Link
                                    href="/"
                                    aria-current={pathname === '/' ? 'page' : undefined}
                                    className="rounded-control px-3 py-2 text-label-sm hover:underline">
                                    {t('home')}
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/projects"
                                    aria-current={pathname === '/projects' ? 'page' : undefined}
                                    className="rounded-control px-3 py-2 text-label-sm hover:underline">
                                    {t('projects')}
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/about"
                                    aria-current={pathname === '/about' ? 'page' : undefined}
                                    className="rounded-control px-3 py-2 text-label-sm hover:underline">
                                    {t('about')}
                                </Link>
                            </li>
                            <li>
                                <a href="#contact" className="rounded-control px-3 py-2 text-label-sm hover:underline">
                                    {t('contact')}
                                </a>
                            </li>
                        </ul>
                    </nav>
                    <LocaleSwitcher />
                </div>

                <div className="relative ml-auto flex items-center gap-2 md:hidden">
                    <LocaleSwitcher />
                    <button
                        type="button"
                        aria-label={isMenuOpen ? t('closeMenu') : t('openMenu')}
                        aria-expanded={isMenuOpen}
                        aria-controls="mobile-navigation"
                        onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
                        className="inline-flex size-11 items-center justify-center rounded-control bg-raised text-ink">
                        {isMenuOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
                    </button>
                    <nav
                        id="mobile-navigation"
                        aria-label={t('primary')}
                        hidden={!isMenuOpen}
                        className="absolute top-full right-0 z-20 mt-2 w-[min(18rem,calc(100vw-3rem))] rounded-card bg-raised p-2 shadow-[0_2px_4px_rgb(31_30_28_/_6%),0_4px_8px_rgb(31_30_28_/_3%)]">
                        <ul className="flex flex-col gap-1">
                            <li>
                                <Link
                                    href="/"
                                    aria-current={pathname === '/' ? 'page' : undefined}
                                    onClick={() => setIsMenuOpen(false)}
                                    className="block rounded-card px-4 py-3 text-label-sm hover:bg-panel">
                                    {t('home')}
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/projects"
                                    aria-current={pathname === '/projects' ? 'page' : undefined}
                                    onClick={() => setIsMenuOpen(false)}
                                    className="block rounded-card px-4 py-3 text-label-sm hover:bg-panel">
                                    {t('projects')}
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/about"
                                    aria-current={pathname === '/about' ? 'page' : undefined}
                                    onClick={() => setIsMenuOpen(false)}
                                    className="block rounded-card px-4 py-3 text-label-sm hover:bg-panel">
                                    {t('about')}
                                </Link>
                            </li>
                            <li>
                                <a
                                    href="#contact"
                                    onClick={() => setIsMenuOpen(false)}
                                    className="block rounded-card px-4 py-3 text-label-sm hover:bg-panel">
                                    {t('contact')}
                                </a>
                            </li>
                        </ul>
                    </nav>
                </div>
            </div>
        </header>
    )
}
