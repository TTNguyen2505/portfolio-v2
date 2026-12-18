export type WorkflowPrinciple = {
    index: string
    heading: string
    description: string
}

export type AboutWorkflowContent = {
    eyebrow: string
    heading: string
    intro: string
    principles: WorkflowPrinciple[]
    diagramAlt: string
    diagramCaption: string
}

/**
 * Renders the team collaboration principles and modular workflow diagram.
 */
export function AboutWorkflow({content}: {content: AboutWorkflowContent}) {
    return (
        <section
            id="workflow"
            aria-labelledby="about-workflow-heading"
            className="grid-page gap-y-8 py-section lg:gap-y-12">
            <div className="col-text grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-start lg:gap-8">
                <div className="flex items-center gap-2 lg:col-span-2 lg:flex-col lg:items-start lg:gap-1 lg:pt-2">
                    <span className="font-hand text-body-md text-muted">{content.eyebrow}</span>
                    <svg
                        aria-hidden="true"
                        className="size-4 shrink-0 text-muted md:size-5 lg:ml-4 lg:size-6"
                        viewBox="0 0 24 24"
                        fill="none">
                        <path
                            d="M4 4C5 12 10 17 19 18M19 18L15 14M19 18L15 21"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </div>

                <div className="flex flex-col gap-4 lg:col-span-10">
                    <h2 id="about-workflow-heading" className="text-headline-lg text-balance">
                        {content.heading}
                    </h2>
                    <p className="max-w-prose text-body-md text-pretty text-muted lg:text-body-lg">{content.intro}</p>
                </div>
            </div>

            <div className="col-text grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="flex flex-col gap-6 lg:col-span-10 lg:col-start-3 lg:gap-8">
                    <ol className="flex flex-col gap-4">
                        {content.principles.map((principle) => (
                            <li
                                key={principle.index}
                                className="grid grid-cols-1 gap-2 rounded-card bg-raised p-4 md:grid-cols-12 md:items-start md:gap-6 md:p-card">
                                <h3 className="min-w-0 text-body-lg leading-(--leading-title) font-medium text-balance md:col-span-5">
                                    {principle.heading}
                                </h3>
                                <p className="min-w-0 text-body-md text-pretty text-muted md:col-span-7">
                                    {principle.description}
                                </p>
                            </li>
                        ))}
                    </ol>

                    <figure className="rounded-xl bg-panel p-card md:p-8">
                        <svg
                            role="img"
                            aria-label={content.diagramAlt}
                            viewBox="0 0 840 220"
                            className="media-fit"
                            fill="none">
                            <rect x="20" y="36" width="196" height="148" rx="16" fill="var(--bg-container-high)" />
                            <rect x="44" y="60" width="44" height="22" rx="11" fill="var(--bg-accent)" />
                            <path d="M56 71h20" stroke="var(--text-on-accent)" strokeWidth="3" strokeLinecap="round" />
                            <rect x="44" y="102" width="140" height="12" rx="6" fill="var(--text-primary)" />
                            <rect x="44" y="126" width="112" height="10" rx="5" fill="var(--text-secondary)" />
                            <rect x="44" y="148" width="128" height="10" rx="5" fill="var(--border-subtle)" />

                            <path
                                d="M228 110h68m-12-12 12 12-12 12"
                                stroke="var(--text-primary)"
                                strokeWidth="3.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />

                            <rect x="308" y="20" width="224" height="52" rx="12" fill="var(--bg-container-high)" />
                            <circle cx="332" cy="46" r="7" fill="var(--bg-accent)" />
                            <rect x="352" y="40" width="148" height="12" rx="6" fill="var(--text-primary)" />

                            <rect x="308" y="84" width="224" height="52" rx="12" fill="var(--bg-container-high)" />
                            <circle
                                cx="332"
                                cy="110"
                                r="7"
                                fill="var(--bg-selection)"
                                stroke="var(--border-strong)"
                                strokeWidth="2"
                            />
                            <rect x="352" y="104" width="132" height="12" rx="6" fill="var(--text-primary)" />

                            <rect x="308" y="148" width="224" height="52" rx="12" fill="var(--bg-container-high)" />
                            <circle cx="332" cy="174" r="7" fill="var(--text-primary)" />
                            <rect x="352" y="168" width="156" height="12" rx="6" fill="var(--text-primary)" />

                            <path
                                d="M544 110h68m-12-12 12 12-12 12"
                                stroke="var(--text-primary)"
                                strokeWidth="3.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />

                            <rect x="624" y="36" width="196" height="148" rx="16" fill="var(--bg-container-high)" />
                            <rect
                                x="648"
                                y="60"
                                width="48"
                                height="22"
                                rx="11"
                                fill="var(--bg-selection)"
                                stroke="var(--border-strong)"
                                strokeWidth="2"
                            />
                            <path
                                d="M663 71l5 5 11-11"
                                stroke="var(--text-on-selection)"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <rect x="648" y="102" width="144" height="12" rx="6" fill="var(--text-primary)" />
                            <rect x="648" y="126" width="118" height="10" rx="5" fill="var(--text-secondary)" />
                            <rect x="648" y="148" width="132" height="10" rx="5" fill="var(--border-subtle)" />
                        </svg>
                        <figcaption className="mt-4 font-mono text-mono-sm text-muted">
                            {content.diagramCaption}
                        </figcaption>
                    </figure>
                </div>
            </div>
        </section>
    )
}
