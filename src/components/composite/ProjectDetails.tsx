import {clsx} from 'clsx'
import {ArrowRight, ArrowUpRight} from 'lucide-react'
import {Button} from '@/components/ui/Button'
import {RollText} from '@/components/ui/RollText'
import type {Locale, Project} from '@/content/projects'
import type {ProjectDetailLabels} from '@/i18n/projects'
import {ProjectPreview} from './ProjectPreview'

type ProjectDetailsProps = {
    project: Project
    locale: Locale
    labels: ProjectDetailLabels
    variant: 'page' | 'dialog'
}

function ProjectActions({project, locale, labels, variant}: ProjectDetailsProps) {
    const dialog = variant === 'dialog'
    const actions = [
        {href: project.liveUrl, label: labels.live, icon: ArrowUpRight},
        {href: project.sourceUrl, label: labels.source, icon: ArrowUpRight},
        {href: project.releaseUrl, label: labels.release, icon: ArrowUpRight},
        {href: dialog ? `/${locale}/projects/${project.slug}` : null, label: labels.fullDetails, icon: ArrowRight}
    ].filter(({href}) => href)

    if (!actions.length) return null

    return (
        <footer
            className={clsx(
                'flex flex-col gap-2 md:flex-row md:flex-wrap md:items-center md:justify-end',
                dialog ? 'pt-1' : 'md:gap-4'
            )}>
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

export function ProjectDetails(props: ProjectDetailsProps) {
    const {project, locale, labels, variant} = props
    const dialog = variant === 'dialog'
    const textTrigger = dialog ? 'immediate' : 'inView'
    const Heading = dialog ? 'h3' : 'h2'
    const headingClass = clsx('font-mono text-muted uppercase', dialog ? 'text-label-compact' : 'text-mono-sm')

    return (
        <>
            <ProjectPreview
                src={project.thumbnailSrc}
                alt={project.previewAlt[locale]}
                variant={variant}
                objectPosition={project.thumbnailPosition}
                priority={!dialog}
            />
            <ul className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                    <RollText
                        as="li"
                        key={tag}
                        trigger={textTrigger}
                        className={clsx('meta-badge', dialog ? 'bg-panel px-2 text-label-compact' : 'bg-raised')}>
                        {tag}
                    </RollText>
                ))}
            </ul>
            <RollText
                as="p"
                trigger={textTrigger}
                delay={60}
                className={clsx('text-pretty text-muted', dialog ? 'text-body-sm' : 'max-w-prose text-body-lg')}>
                {project.summary[locale]}
            </RollText>
            <div
                className={clsx(
                    'grid gap-4 border-t border-line',
                    dialog ? 'pt-4 lg:grid-cols-2 lg:gap-6 lg:pt-6' : 'pt-6 md:grid-cols-2'
                )}>
                <section className={clsx('flex flex-col', dialog ? 'gap-2' : 'gap-4')}>
                    <RollText as={Heading} trigger={textTrigger} className={headingClass}>
                        {labels.architecture}
                    </RollText>
                    <ul className={clsx('grid', dialog ? 'gap-2 text-body-sm' : 'gap-4 text-body-md')}>
                        {project.architecture.map((highlight) => (
                            <li key={highlight.en} className="text-pretty">
                                <span aria-hidden="true">• </span>
                                <RollText trigger={textTrigger} delay={60}>
                                    {highlight[locale]}
                                </RollText>
                            </li>
                        ))}
                    </ul>
                </section>
                <section
                    className={clsx(
                        'flex flex-col rounded-card bg-panel text-pretty',
                        dialog ? 'gap-2 p-card-compact text-body-sm' : 'gap-4 p-card text-body-md'
                    )}>
                    <RollText as={Heading} trigger={textTrigger} className={headingClass}>
                        {labels.role}
                    </RollText>
                    <p className={dialog ? 'text-muted' : undefined}>
                        <RollText as="strong" trigger={textTrigger} delay={60} className="text-ink">
                            {`${labels.technical}:`}
                        </RollText>{' '}
                        <RollText trigger={textTrigger} delay={80}>
                            {project.role.technical[locale]}
                        </RollText>
                    </p>
                    <p className="text-muted">
                        <RollText as="strong" trigger={textTrigger} delay={80} className="text-ink">
                            {`${labels.organization}:`}
                        </RollText>{' '}
                        <RollText trigger={textTrigger} delay={100}>
                            {project.role.organization[locale]}
                        </RollText>
                    </p>
                </section>
            </div>
            <ProjectActions {...props} />
        </>
    )
}
