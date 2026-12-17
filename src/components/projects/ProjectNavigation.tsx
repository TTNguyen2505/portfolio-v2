'use client'

import {Check} from 'lucide-react'
import {useEffect, useState} from 'react'

export type ProjectNavigationItem = {
    id: string
    title: string
}

export function ProjectNavigation({
    items,
    label,
    className
}: {
    items: ProjectNavigationItem[]
    label: string
    className?: string
}) {
    const [activeProjectId, setActiveProjectId] = useState(items[0]?.id ?? '')

    useEffect(() => {
        const projectCards = items
            .map(({id}) => document.getElementById(id))
            .filter((card): card is HTMLElement => card instanceof HTMLElement)

        if (projectCards.length === 0) return

        const observer = new IntersectionObserver(
            (entries) => {
                const visibleCards = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((first, second) => first.boundingClientRect.top - second.boundingClientRect.top)

                if (visibleCards[0]) setActiveProjectId(visibleCards[0].target.id)
            },
            {rootMargin: '-15% 0px -65% 0px', threshold: 0}
        )

        projectCards.forEach((card) => observer.observe(card))
        return () => observer.disconnect()
    }, [items])

    return (
        <nav aria-label={label} className={className}>
            <ul className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
                {items.map(({id, title}) => {
                    const isActive = id === activeProjectId

                    return (
                        <li key={id} className="shrink-0">
                            <a
                                href={'#' + id}
                                aria-current={isActive ? 'location' : undefined}
                                className={
                                    isActive
                                        ? 'inline-flex min-h-12 items-center gap-3 rounded-card border border-ink bg-selection px-4 py-3 text-label-md text-on-selection'
                                        : 'inline-flex min-h-12 items-center gap-3 rounded-card border border-transparent px-4 py-3 text-label-md text-muted hover:bg-raised'
                                }>
                                {isActive && <Check aria-hidden="true" size={16} strokeWidth={3} />}
                                {title}
                            </a>
                        </li>
                    )
                })}
            </ul>
        </nav>
    )
}
