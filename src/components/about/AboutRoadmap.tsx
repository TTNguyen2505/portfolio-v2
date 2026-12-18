import {ArrowRight, Check} from 'lucide-react'
import type {LocalizedRoadmapMilestone} from '@/content/roadmap'

export type AboutRoadmapContent = {
    eyebrow: string
    heading: string
    subtitle: string
    contextNote: string
    currentFocus: string
    contact: string
}

function MilestoneIllustration({id}: {id: string}) {
    if (id === '2026-2027') {
        return (
            <svg className="h-16 w-36 text-ink" viewBox="0 0 144 64" fill="none" aria-hidden="true">
                <rect x="52" y="4" width="40" height="16" rx="4" stroke="currentColor" strokeWidth="1.5" />
                <path
                    d="M72 20V32M72 32H28V42M72 32V42M72 32H116V42"
                    stroke="var(--text-secondary)"
                    strokeWidth="1.2"
                />
                <rect x="10" y="42" width="36" height="16" rx="4" fill="var(--bg-container)" />
                <rect x="54" y="42" width="36" height="16" rx="4" fill="currentColor" />
                <rect x="98" y="42" width="36" height="16" rx="4" fill="var(--bg-container)" />
            </svg>
        )
    }

    if (id === '2027-2028') {
        return (
            <svg className="h-16 w-36 text-ink" viewBox="0 0 144 64" fill="none" aria-hidden="true">
                <rect x="30" y="10" width="54" height="24" rx="5" fill="currentColor" />
                <line x1="40" y1="18" x2="72" y2="18" stroke="var(--bg-page)" strokeWidth="2" strokeLinecap="round" />
                <line x1="40" y1="25" x2="60" y2="25" stroke="var(--bg-page)" strokeWidth="1.5" strokeLinecap="round" />
                <rect
                    x="60"
                    y="28"
                    width="54"
                    height="24"
                    rx="5"
                    fill="var(--bg-container-high)"
                    stroke="currentColor"
                    strokeWidth="1.5"
                />
                <line x1="70" y1="37" x2="102" y2="37" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <line
                    x1="70"
                    y1="43"
                    x2="92"
                    y2="43"
                    stroke="var(--text-secondary)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                />
            </svg>
        )
    }

    return (
        <svg className="h-16 w-36 text-ink" viewBox="0 0 144 64" fill="none" aria-hidden="true">
            <rect x="24" y="22" width="32" height="20" rx="10" fill="currentColor" />
            <circle cx="46" cy="32" r="5" fill="var(--bg-page)" />
            <path
                d="M56 32H88M74 32L90 16H96M74 32L90 48H96"
                stroke="var(--text-secondary)"
                strokeWidth="1.5"
                strokeLinecap="round"
            />
            <rect x="96" y="8" width="24" height="14" rx="3" fill="var(--bg-container)" />
            <rect x="96" y="25" width="24" height="14" rx="3" fill="var(--bg-container)" />
            <rect x="96" y="42" width="24" height="14" rx="3" fill="var(--bg-container)" />
        </svg>
    )
}

/**
 * Renders the career roadmap section with a sticky intro column, vertical timeline, and active milestone highlight.
 */
export function AboutRoadmap({
    content,
    milestones
}: {
    content: AboutRoadmapContent
    milestones: LocalizedRoadmapMilestone[]
}) {
    return (
        <section id="roadmap" aria-labelledby="about-roadmap-heading" className="grid-page bg-panel py-section">
            <div className="col-text grid grid-cols-1 items-start gap-8 md:grid-cols-12 md:gap-6 lg:gap-8">
                <div className="flex flex-col items-start gap-4 md:sticky md:top-6 md:col-span-5 lg:top-8 lg:col-span-4">
                    <div className="inline-flex items-center rounded-control bg-raised px-4 py-1">
                        <span className="font-mono text-mono-sm text-muted uppercase">{content.eyebrow}</span>
                    </div>

                    <div className="flex flex-col gap-2">
                        <h2 id="about-roadmap-heading" className="text-headline-md text-balance">
                            {content.heading}
                        </h2>
                        <p className="text-body-md text-balance text-muted lg:text-body-lg">{content.subtitle}</p>
                    </div>

                    <p className="max-w-prose text-body-md text-pretty text-muted">{content.contextNote}</p>

                    <div className="pt-2">
                        <a href="#contact" className="action-primary">
                            {content.contact}
                            <ArrowRight aria-hidden="true" size={20} />
                        </a>
                    </div>
                </div>

                <ol className="relative flex flex-col gap-4 pl-10 md:col-span-7 md:pl-12 lg:col-span-8 lg:gap-6">
                    <span
                        aria-hidden="true"
                        className="absolute top-4 bottom-4 left-3 w-0.5 bg-line md:top-6 md:bottom-6 md:left-3.5"
                    />

                    {milestones.map((milestone, index) => (
                        <li
                            key={milestone.id}
                            className="relative flex flex-col gap-4 rounded-xl bg-raised p-4 md:p-card">
                            <span
                                aria-hidden="true"
                                className="absolute top-4 -left-10 flex size-6 items-center justify-center rounded-full bg-ink font-mono text-xs text-canvas tabular-nums md:top-6 md:-left-12 md:size-7">
                                {String(index + 1).padStart(2, '0')}
                            </span>

                            <div className="flex h-24 w-full items-center justify-center rounded-lg bg-canvas wireframe-hatch md:h-28">
                                <MilestoneIllustration id={milestone.id} />
                            </div>

                            <div className="flex flex-col items-start gap-2">
                                {milestone.active ? (
                                    <span
                                        data-active-milestone="true"
                                        className="inline-flex items-center gap-2 rounded-control border border-outline bg-selection px-4 py-1 font-mono text-mono-sm text-on-selection tabular-nums">
                                        <Check aria-hidden="true" size={16} strokeWidth={2.5} />
                                        {milestone.period}
                                        <span className="sr-only"> ({content.currentFocus})</span>
                                    </span>
                                ) : (
                                    <span className="font-mono text-mono-sm text-muted uppercase tabular-nums">
                                        {milestone.period}
                                    </span>
                                )}
                                <h3 className="text-body-lg leading-(--leading-title) font-medium text-balance">
                                    {milestone.title}
                                </h3>
                                <p className="text-body-md text-pretty text-muted">{milestone.description}</p>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    )
}
