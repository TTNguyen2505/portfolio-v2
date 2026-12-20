import {ArrowUpRight} from 'lucide-react'

type ProjectActionLinksProps = {
    sourceUrl: string | null
    releaseUrl: string | null
    liveUrl: string | null
    labels: {
        source: string
        release: string
        live: string
    }
}

/**
 * Renders external links for a project's release, source repository, or live site.
 */
export function ProjectActionLinks({sourceUrl, releaseUrl, liveUrl, labels}: ProjectActionLinksProps) {
    if (!sourceUrl && !releaseUrl && !liveUrl) return null

    return (
        <div className="flex flex-wrap justify-end gap-4">
            {releaseUrl && (
                <a href={releaseUrl} target="_blank" rel="noreferrer" className="action-secondary">
                    {labels.release}
                    <ArrowUpRight aria-hidden="true" size={20} />
                </a>
            )}
            {sourceUrl && (
                <a href={sourceUrl} target="_blank" rel="noreferrer" className="action-primary">
                    {labels.source}
                    <ArrowUpRight aria-hidden="true" size={20} />
                </a>
            )}
            {liveUrl && (
                <a href={liveUrl} target="_blank" rel="noreferrer" className="action-primary">
                    {labels.live}
                    <ArrowUpRight aria-hidden="true" size={20} />
                </a>
            )}
        </div>
    )
}
