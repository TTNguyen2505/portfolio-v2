import {ArrowUpRight} from 'lucide-react'
import {Button} from '@/components/ui/Button'
import {RollText} from '@/components/ui/RollText'
import type {Locale, Project} from '@/content/projects'
import type {ProjectDetailLabels} from '@/i18n/projects'
import {ProjectPreview} from './ProjectPreview'

type ProjectDetailsProps = {
    project: Project
    locale: Locale
    labels: ProjectDetailLabels
    /** Delay in milliseconds before modal body text starts rolling in after entrance. */
    revealDelay?: number
}

function ProjectActions({project, labels}: Pick<ProjectDetailsProps, 'project' | 'labels'>) {
    const actions = [
        {href: project.liveUrl, label: labels.live, icon: ArrowUpRight},
        {href: project.sourceUrl, label: labels.source, icon: ArrowUpRight},
        {href: project.releaseUrl, label: labels.release, icon: ArrowUpRight}
    ].filter(({href}) => href)

    if (!actions.length) return null

    return (
        <footer className="flex flex-col gap-2 pt-1 md:flex-row md:flex-wrap md:items-center md:justify-end">
            {actions.map(({href, label, icon}, index) => (
                <Button
                    key={label}
                    href={href}
                    icon={icon}
                    variant={index === 0 ? 'primary' : 'secondary'}
                    className="w-full md:w-auto">
                    {label}
                </Button>
            ))}
        </footer>
    )
}

export function ProjectDetails({project, locale, labels, revealDelay = 0}: ProjectDetailsProps) {
    const headingClass = 'font-mono text-label-compact text-muted uppercase'

    return (
        <>
            <ProjectPreview
                src={project.thumbnailSrc}
                alt={project.previewAlt[locale]}
                variant="dialog"
                objectPosition={project.thumbnailPosition}
            />
            <ul className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                    <RollText
                        as="li"
                        key={tag}
                        trigger="immediate"
                        delay={revealDelay}
                        className="meta-badge bg-panel px-2 text-label-compact">
                        {tag}
                    </RollText>
                ))}
            </ul>
            <RollText
                as="p"
                trigger="immediate"
                delay={revealDelay + 60}
                className="text-body-sm text-pretty text-muted">
                {project.summary[locale]}
            </RollText>
            <div className="grid gap-4 border-t border-line pt-4 lg:grid-cols-2 lg:gap-6 lg:pt-6">
                <section className="flex flex-col gap-2">
                    <RollText as="h3" trigger="immediate" delay={revealDelay} className={headingClass}>
                        {labels.architecture}
                    </RollText>
                    <ul className="grid gap-2 text-body-sm">
                        {project.architecture.map((highlight) => (
                            <li key={highlight.en} className="text-pretty">
                                <span aria-hidden="true">• </span>
                                <RollText trigger="immediate" delay={revealDelay + 60}>
                                    {highlight[locale]}
                                </RollText>
                            </li>
                        ))}
                    </ul>
                </section>
                <section className="flex flex-col gap-2 rounded-card bg-panel p-card-compact text-body-sm text-pretty">
                    <RollText as="h3" trigger="immediate" delay={revealDelay} className={headingClass}>
                        {labels.role}
                    </RollText>
                    <p className="text-muted">
                        <RollText as="strong" trigger="immediate" delay={revealDelay + 60} className="text-ink">
                            {`${labels.technical}:`}
                        </RollText>{' '}
                        <RollText trigger="immediate" delay={revealDelay + 80}>
                            {project.role.technical[locale]}
                        </RollText>
                    </p>
                    <p className="text-muted">
                        <RollText as="strong" trigger="immediate" delay={revealDelay + 80} className="text-ink">
                            {`${labels.organization}:`}
                        </RollText>{' '}
                        <RollText trigger="immediate" delay={revealDelay + 100}>
                            {project.role.organization[locale]}
                        </RollText>
                    </p>
                </section>
            </div>
            <ProjectActions project={project} labels={labels} />
        </>
    )
}
