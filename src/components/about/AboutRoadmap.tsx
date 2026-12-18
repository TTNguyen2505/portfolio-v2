import {Check} from 'lucide-react'
import type {LocalizedRoadmapMilestone} from '@/content/roadmap'

export type AboutRoadmapContent = {
    eyebrow: string
    heading: string
    subtitle: string
    contextNote: string
    currentFocus: string
}

/**
 * Renders the career roadmap section with a single lime-highlighted active milestone.
 */
export function AboutRoadmap({
    content,
    milestones
}: {
    content: AboutRoadmapContent
    milestones: LocalizedRoadmapMilestone[]
}) {
    return (
        <section
            id="roadmap"
            aria-labelledby="about-roadmap-heading"
            className="grid-page gap-y-8 bg-panel py-section md:gap-y-12">
            <div className="col-text max-w-prose">
                <div className="inline-flex items-center rounded-control bg-raised px-4 py-1">
                    <span className="font-mono text-mono-sm text-muted uppercase">{content.eyebrow}</span>
                </div>
                <h2 id="about-roadmap-heading" className="mt-4 text-headline-lg text-balance">
                    {content.heading}
                </h2>
                <p className="mt-4 text-body-md text-pretty text-muted md:text-body-lg">{content.subtitle}</p>
            </div>

            <p className="col-text max-w-prose rounded-card bg-raised p-card text-body-md text-pretty text-ink">
                {content.contextNote}
            </p>

            <ol className="col-text grid gap-4 lg:grid-cols-3">
                {milestones.map((milestone) => (
                    <li key={milestone.id} className="flex flex-col items-start gap-4 rounded-card bg-raised p-card">
                        {milestone.active ? (
                            <span
                                data-active-milestone="true"
                                className="inline-flex items-center gap-2 rounded-control border border-outline bg-selection px-4 py-1.5 font-mono text-mono-sm text-on-selection">
                                <Check aria-hidden="true" size={16} strokeWidth={2.5} />
                                {milestone.period}
                                <span className="sr-only"> ({content.currentFocus})</span>
                            </span>
                        ) : (
                            <span className="inline-flex items-center rounded-control bg-panel px-4 py-1.5 font-mono text-mono-sm text-muted">
                                {milestone.period}
                            </span>
                        )}
                        <h3 className="text-title-lg text-balance">{milestone.title}</h3>
                        <p className="text-body-md text-pretty text-muted">{milestone.description}</p>
                    </li>
                ))}
            </ol>
        </section>
    )
}
