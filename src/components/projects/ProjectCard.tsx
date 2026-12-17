import {ArrowUpRight} from 'lucide-react'
import {ProjectPreview} from './ProjectPreview'

export type ProjectAction = {
    label: string
    href: string
}

export type ProjectCardContent = {
    id: string
    title: string
    classification: string
    tags: string[]
    summary: string
    previewImagePath: string
    previewAlt: string
    architectureLabel: string
    architectureHighlights: [string, string]
    roleLabel: string
    roleDetails: [string, string]
    actions: ProjectAction[]
}

export function ProjectCard({
    id,
    title,
    classification,
    tags,
    summary,
    previewImagePath,
    previewAlt,
    architectureLabel,
    architectureHighlights,
    roleLabel,
    roleDetails,
    actions
}: ProjectCardContent) {
    return (
        <article id={id} aria-labelledby={id + '-title'} className="scroll-mt-8 rounded-card bg-raised p-card md:p-8">
            <header>
                <h2 id={id + '-title'} className="text-headline-md">
                    {title}
                </h2>
                <p className="mt-3 text-body-md text-muted">{classification}</p>
                <ul aria-label={title} className="mt-4 flex flex-wrap gap-2">
                    {tags.map((tag) => (
                        <li key={tag} className="rounded-control bg-panel px-3 py-2 text-label-sm text-muted">
                            {tag}
                        </li>
                    ))}
                </ul>
            </header>

            <div className="mt-6 grid gap-6">
                <p className="max-w-prose text-body-md">{summary}</p>
                <ProjectPreview imagePath={previewImagePath} alt={previewAlt} />
            </div>

            <section aria-labelledby={id + '-architecture'} className="mt-8">
                <h3 id={id + '-architecture'} className="text-title-lg">
                    {architectureLabel}
                </h3>
                <ul className="mt-4 list-disc space-y-3 pl-6 text-body-md text-muted marker:text-ink">
                    {architectureHighlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                    ))}
                </ul>
            </section>

            <section aria-labelledby={id + '-role'} className="mt-8">
                <h3 id={id + '-role'} className="text-title-lg">
                    {roleLabel}
                </h3>
                <div className="mt-4 space-y-4 text-body-md text-muted">
                    {roleDetails.map((detail) => (
                        <p key={detail}>{detail}</p>
                    ))}
                </div>
            </section>

            {actions.length > 0 && (
                <div className="mt-8 flex flex-wrap gap-3">
                    {actions.map(({label, href}) => (
                        <a
                            key={label}
                            href={href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex min-h-12 items-center gap-2 rounded-control border border-outline px-4 py-3 text-label-md text-accent-ink hover:bg-panel">
                            {label}
                            <ArrowUpRight aria-hidden="true" size={18} />
                        </a>
                    ))}
                </div>
            )}
        </article>
    )
}
