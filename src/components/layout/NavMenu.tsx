'use client'

import {Check, Menu, X} from 'lucide-react'
import Link from 'next/link'
import {useEffect, useId, useRef, useState} from 'react'

export type NavMenuItem = {
    label: string
    href: string
    isCurrent?: boolean
}

type NavMenuProps = {
    items: NavMenuItem[]
    primaryNavLabel: string
    openLabel: string
    closeLabel: string
}

/**
 * Renders the expandable primary navigation menu with keyboard Escape support and focus return.
 */
export function NavMenu({items, primaryNavLabel, openLabel, closeLabel}: NavMenuProps) {
    const [isOpen, setIsOpen] = useState(false)
    const menuId = useId()
    const containerRef = useRef<HTMLElement>(null)
    const buttonRef = useRef<HTMLButtonElement>(null)

    useEffect(() => {
        if (!isOpen) return

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === 'Escape') {
                setIsOpen(false)
                buttonRef.current?.focus()
            }
        }

        function handlePointerDown(event: PointerEvent) {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false)
            }
        }

        document.addEventListener('keydown', handleKeyDown)
        document.addEventListener('pointerdown', handlePointerDown)
        return () => {
            document.removeEventListener('keydown', handleKeyDown)
            document.removeEventListener('pointerdown', handlePointerDown)
        }
    }, [isOpen])

    return (
        <nav ref={containerRef} aria-label={primaryNavLabel} className="relative flex items-center">
            <button
                ref={buttonRef}
                type="button"
                aria-label={isOpen ? closeLabel : openLabel}
                aria-expanded={isOpen}
                aria-controls={menuId}
                onClick={() => setIsOpen((previous) => !previous)}
                className="inline-flex size-10 items-center justify-center rounded-control border border-outline bg-raised text-ink transition-colors duration-(--motion-state-duration) ease-state hover:bg-panel active:bg-panel">
                {isOpen ? (
                    <X aria-hidden="true" size={20} strokeWidth={2} />
                ) : (
                    <Menu aria-hidden="true" size={20} strokeWidth={2} />
                )}
            </button>

            {isOpen && (
                <div
                    id={menuId}
                    className="absolute top-full right-0 z-30 mt-2 w-48 rounded-card border border-line bg-raised p-2 shadow-[0_2px_4px_rgba(31,30,28,0.06),0_4px_8px_rgba(31,30,28,0.03)]">
                    <ul className="flex flex-col gap-1">
                        {items.map((item) => (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    aria-current={item.isCurrent ? 'page' : undefined}
                                    onClick={() => setIsOpen(false)}
                                    className="flex items-center justify-between gap-2 rounded-lg px-4 py-2 text-label-md text-muted no-underline transition-colors duration-(--motion-state-duration) ease-state hover:bg-panel hover:text-ink aria-[current=page]:bg-selection aria-[current=page]:text-on-selection aria-[current=page]:active:bg-selection-pressed">
                                    <span>{item.label}</span>
                                    {item.isCurrent && <Check aria-hidden="true" size={16} strokeWidth={2.5} />}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </nav>
    )
}
