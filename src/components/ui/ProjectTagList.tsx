import {cn} from '@/lib/utils'

type ProjectTagListProps = {
    tags: string[]
    ariaLabel?: string
    className?: string
}

/**
 * Displays a wrapped list of technology or domain tags for a project.
 */
export function ProjectTagList({tags, ariaLabel, className}: ProjectTagListProps) {
    if (tags.length === 0) return null

    return (
        <ul aria-label={ariaLabel} className={cn('flex flex-wrap gap-2', className)}>
            {tags.map((tag) => (
                <li key={tag} className="meta-badge bg-raised">
                    {tag}
                </li>
            ))}
        </ul>
    )
}
