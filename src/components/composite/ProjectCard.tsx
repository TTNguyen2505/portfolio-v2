import Link from 'next/link'
import {ArrowUpRight} from 'lucide-react'
import {ProjectPreviewFrame} from '@/components/ui/ProjectPreviewFrame'

type ProjectCardProps = {
    href: string
    index: number
    title: string
    summary: string
    previewLabel: string
}

/**
 * Interactive card linking to a project detail page with preview, index, and summary.
 */
export function ProjectCard({href, index, title, summary, previewLabel}: ProjectCardProps) {
    const formattedIndex = `[${String(index + 1).padStart(2, '0')}]`

    return (
        <Link
            href={href}
            className="flex min-h-72 flex-col justify-between inset-frame bg-raised text-left text-ink no-underline motion-safe:transition-transform motion-safe:duration-(--motion-lift-duration) motion-safe:ease-state motion-safe:hover:-translate-y-1 motion-safe:focus-visible:-translate-y-1">
            <ProjectPreviewFrame
                label={previewLabel}
                showCrosshairs={false}
                className="h-52 rounded-(--inner-radius)"
            />
            <div className="flex flex-1 flex-col items-start justify-between gap-4 p-4">
                <div className="min-w-0">
                    <p className="font-mono text-mono-sm text-muted">{formattedIndex}</p>
                    <h2 className="mt-2 text-title-lg wrap-anywhere">{title}</h2>
                    <p className="mt-2 line-clamp-3 text-body-md text-pretty text-muted">{summary}</p>
                </div>
                <span className="grid size-10 shrink-0 place-items-center self-end rounded-control bg-panel text-accent-ink">
                    <ArrowUpRight aria-hidden="true" size={20} />
                </span>
            </div>
        </Link>
    )
}
