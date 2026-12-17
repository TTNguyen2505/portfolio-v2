import {Link} from '@/i18n/navigation'

export type HomeProjectCardProps = {
    id: string
    title: string
    tags: string
    summary: string
    linkLabel: string
}

export function HomeProjectCard({id, title, tags, summary, linkLabel}: HomeProjectCardProps) {
    return (
        <article
            aria-labelledby={`home-project-${id}-title`}
            className="flex h-full flex-col rounded-card bg-raised p-card">
            <h3 id={`home-project-${id}-title`} className="text-title-lg">
                {title}
            </h3>
            <p className="mt-3 text-label-sm text-muted">{tags}</p>
            <p className="mt-5 flex-1 text-body-md text-muted">{summary}</p>
            <Link
                href={`/projects#${id}`}
                className="mt-6 inline-flex min-h-12 items-center self-start rounded-control px-3 py-2 text-label-md text-accent-ink underline underline-offset-4 hover:bg-panel">
                {linkLabel}
            </Link>
        </article>
    )
}
