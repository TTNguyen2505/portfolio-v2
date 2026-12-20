import Link from 'next/link'
import {ArrowUpRight, Eye} from 'lucide-react'
import {ProjectActionLinks} from '@/components/composite/ProjectActionLinks'
import {ProjectPreviewFrame} from '@/components/ui/ProjectPreviewFrame'
import {ProjectTagList} from '@/components/ui/ProjectTagList'
import type {Locale, Project} from '@/content/projects'

type ProjectInteractivePreviewProps = {
    locale: Locale
    project: Project
    labels: {
        architecture: string
        inspectDetail: string
        openPreview: string
        source: string
        release: string
        live: string
    }
}

/**
 * Displays the active project's visual preview, metadata, architecture highlights, and actions.
 */
export function ProjectInteractivePreview({locale, project, labels}: ProjectInteractivePreviewProps) {
    return (
        <article aria-live="polite" className="flex flex-col gap-6 inset-frame bg-raised p-card">
            <ProjectPreviewFrame
                label={project.previewLabel[locale]}
                alt={project.previewAlt[locale]}
                labelSurfaceClassName="bg-raised"
                className="min-h-64 rounded-(--inner-radius)"
            />

            <div className="flex flex-col gap-4">
                <p className="font-mono text-mono-sm text-muted uppercase">{project.category[locale]}</p>
                <h2 className="text-title-lg wrap-anywhere">{project.title}</h2>
                <ProjectTagList tags={project.tags} />
                <p className="text-body-md text-pretty text-muted">{project.summary[locale]}</p>
            </div>

            <div className="border-t border-line pt-4">
                <h3 className="font-mono text-mono-sm text-muted uppercase">{labels.architecture}</h3>
                <ul className="mt-3 grid gap-2">
                    {project.architecture.map((item) => (
                        <li key={item.en} className="text-body-md text-pretty">
                            <span aria-hidden="true">• </span>
                            {item[locale]}
                        </li>
                    ))}
                </ul>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link href={`/${locale}/projects/${project.slug}`} className="action-primary">
                    {labels.inspectDetail}
                    <ArrowUpRight aria-hidden="true" size={20} />
                </Link>
                <Link
                    href={`/${locale}/projects/${project.slug}/preview`}
                    className="action-secondary bg-panel hover:bg-canvas">
                    <Eye aria-hidden="true" size={20} />
                    {labels.openPreview}
                </Link>
            </div>

            <ProjectActionLinks
                sourceUrl={project.sourceUrl}
                releaseUrl={project.releaseUrl}
                liveUrl={project.liveUrl}
                labels={{
                    source: labels.source,
                    release: labels.release,
                    live: labels.live
                }}
            />
        </article>
    )
}
