type ProjectRoleCardProps = {
    heading: string
    technicalLabel: string
    technicalRole: string
    organizationLabel: string
    organizationRole: string
}

/**
 * Summarizes the author's technical and organizational contributions to a project.
 */
export function ProjectRoleCard({
    heading,
    technicalLabel,
    technicalRole,
    organizationLabel,
    organizationRole
}: ProjectRoleCardProps) {
    return (
        <section className="rounded-card bg-panel p-card">
            <h2 className="font-mono text-mono-sm text-muted uppercase">{heading}</h2>
            <p className="mt-4 text-body-md text-pretty">
                <strong>{technicalLabel}:</strong> {technicalRole}
            </p>
            <p className="mt-4 text-body-md text-pretty text-muted">
                <strong className="text-ink">{organizationLabel}:</strong> {organizationRole}
            </p>
        </section>
    )
}
