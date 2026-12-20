type ProjectArchitectureProps = {
    heading: string
    items: string[]
}

/**
 * Displays the key architectural highlights for a project.
 */
export function ProjectArchitecture({heading, items}: ProjectArchitectureProps) {
    return (
        <section className="flex flex-col gap-4">
            <h2 className="font-mono text-mono-sm text-muted uppercase">{heading}</h2>
            <ul className="grid gap-4">
                {items.map((item) => (
                    <li key={item} className="text-body-md text-pretty">
                        <span aria-hidden="true">• </span>
                        {item}
                    </li>
                ))}
            </ul>
        </section>
    )
}
