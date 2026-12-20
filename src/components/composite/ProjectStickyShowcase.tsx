'use client'

import Link from 'next/link'
import {ArrowUpRight, Check, Eye} from 'lucide-react'
import {useEffect, useState} from 'react'
import {ProjectInteractivePreview} from '@/components/composite/ProjectInteractivePreview'
import {ProjectPreviewFrame} from '@/components/ui/ProjectPreviewFrame'
import {ProjectTagList} from '@/components/ui/ProjectTagList'
import type {Locale, Project} from '@/content/projects'
import {cn} from '@/lib/utils'

type ProjectStickyShowcaseProps = {
    locale: Locale
    projects: Project[]
    sectionLabel: string
    labels: {
        selectedBadge: string
        selectProject: string
        inspectDetail: string
        openPreview: string
        architecture: string
        source: string
        release: string
        live: string
    }
}

function getSlugFromHash(projects: Project[], fallbackSlug: string): string {
    if (typeof window === 'undefined') return fallbackSlug
    const hash = window.location.hash.replace(/^#/, '')
    return projects.some((project) => project.slug === hash) ? hash : fallbackSlug
}

/**
 * Sticky list and interactive preview showcase for the Projects page.
 * Syncs the selected project with the URL hash and keeps keyboard focus distinct from selection.
 */
export function ProjectStickyShowcase({locale, projects, sectionLabel, labels}: ProjectStickyShowcaseProps) {
    const defaultSlug = projects[0]?.slug ?? ''
    const [selectedSlug, setSelectedSlug] = useState(defaultSlug)

    useEffect(() => {
        const syncFromHash = () => {
            setSelectedSlug(getSlugFromHash(projects, defaultSlug))
        }

        syncFromHash()
        window.addEventListener('hashchange', syncFromHash)
        window.addEventListener('popstate', syncFromHash)
        return () => {
            window.removeEventListener('hashchange', syncFromHash)
            window.removeEventListener('popstate', syncFromHash)
        }
    }, [projects, defaultSlug])

    const activeProject = projects.find((project) => project.slug === selectedSlug) ?? projects[0]

    function handleSelect(slug: string) {
        setSelectedSlug(slug)
        if (typeof window !== 'undefined' && window.location.hash !== `#${slug}`) {
            window.history.pushState(null, '', `#${slug}`)
        }
    }

    if (!activeProject) return null

    return (
        <section
            aria-label={sectionLabel}
            className="grid w-full grid-cols-1 items-start gap-8 text-left lg:grid-cols-12">
            <div className="flex flex-col gap-4 lg:col-span-5">
                {projects.map((project, index) => {
                    const isSelected = project.slug === activeProject.slug
                    const formattedIndex = `[${String(index + 1).padStart(2, '0')}]`

                    return (
                        <div
                            key={project.id}
                            id={project.slug}
                            className={cn(
                                'scroll-mt-24 rounded-card p-card state-colors',
                                isSelected ? 'bg-raised' : 'bg-panel hover:bg-raised'
                            )}>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="font-mono text-mono-sm text-muted">{formattedIndex}</span>
                                {isSelected && (
                                    <span className="inline-flex items-center gap-1 rounded-badge bg-selection px-2.5 py-1 text-label-compact text-on-selection">
                                        <Check aria-hidden="true" size={14} />
                                        {labels.selectedBadge}
                                    </span>
                                )}
                            </div>

                            <div className="mt-3 flex flex-col gap-2">
                                <p className="font-mono text-mono-sm text-muted uppercase">
                                    {project.category[locale]}
                                </p>
                                <h2 className="text-title-lg wrap-anywhere">
                                    <Link
                                        href={`/${locale}/projects/${project.slug}`}
                                        className="text-ink no-underline hover:text-accent-ink">
                                        {project.title}
                                    </Link>
                                </h2>
                                <p className="text-body-md text-pretty text-muted">{project.summary[locale]}</p>
                            </div>

                            <ProjectTagList tags={project.tags} className="mt-4" />

                            <div className="mt-4 lg:hidden">
                                <ProjectPreviewFrame
                                    label={project.previewLabel[locale]}
                                    alt={project.previewAlt[locale]}
                                    className="h-48 rounded-card"
                                />
                            </div>

                            <div className="mt-4 flex flex-wrap items-center gap-2 pt-2">
                                <button
                                    type="button"
                                    aria-pressed={isSelected}
                                    onClick={() => handleSelect(project.slug)}
                                    className={cn(
                                        'hidden lg:inline-flex',
                                        isSelected
                                            ? 'action-base bg-selection text-on-selection hover:bg-selection-pressed'
                                            : 'action-secondary bg-canvas hover:bg-raised'
                                    )}>
                                    {isSelected ? (
                                        <>
                                            <Check aria-hidden="true" size={16} />
                                            {labels.selectedBadge}
                                        </>
                                    ) : (
                                        labels.selectProject.replace('{title}', project.title)
                                    )}
                                </button>

                                <Link
                                    href={`/${locale}/projects/${project.slug}`}
                                    className="action-secondary bg-canvas hover:bg-raised">
                                    {labels.inspectDetail}
                                    <ArrowUpRight aria-hidden="true" size={16} />
                                </Link>

                                <Link
                                    href={`/${locale}/projects/${project.slug}/preview`}
                                    className="action-secondary bg-canvas hover:bg-raised">
                                    <Eye aria-hidden="true" size={16} />
                                    {labels.openPreview}
                                </Link>
                            </div>
                        </div>
                    )
                })}
            </div>

            <div className="hidden lg:sticky lg:top-24 lg:col-span-7 lg:block">
                <ProjectInteractivePreview
                    locale={locale}
                    project={activeProject}
                    labels={{
                        architecture: labels.architecture,
                        inspectDetail: labels.inspectDetail,
                        openPreview: labels.openPreview,
                        source: labels.source,
                        release: labels.release,
                        live: labels.live
                    }}
                />
            </div>
        </section>
    )
}
