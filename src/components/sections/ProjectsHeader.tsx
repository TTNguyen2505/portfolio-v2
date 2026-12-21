type ProjectsHeaderProps = {
    title: string
    count: number
    subtitle: string
    intro: string
}

export function ProjectsHeader({title, count, subtitle, intro}: ProjectsHeaderProps) {
    const formattedCount = String(count).padStart(2, '0')

    return (
        <section
            id="projects-header"
            aria-labelledby="projects-heading"
            className="grid-page w-full scroll-mt-24 pt-4 pb-8 md:pt-6 md:pb-12">
            <div className="col-text hero-frame flex min-h-[calc(100svh-5rem)] flex-col items-center justify-between gap-6 md:min-h-[calc(100svh-6rem)] lg:min-h-[calc(100svh-7rem)]">
                <div aria-hidden="true" className="h-4 shrink-0 md:h-6" />

                <header className="relative flex min-h-64 w-full flex-col items-center justify-center py-8 md:min-h-84 md:py-12 lg:min-h-96">
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-line"
                    />
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-line"
                    />

                    <svg
                        aria-hidden="true"
                        viewBox="0 0 384 384"
                        className="pointer-events-none absolute top-1/2 left-1/2 size-64 -translate-1/2 fill-none text-line md:size-84 lg:size-96">
                        <circle
                            cx="192"
                            cy="192"
                            r="176"
                            stroke="currentColor"
                            strokeWidth="1"
                            strokeDasharray="2 14"
                            vectorEffect="non-scaling-stroke"
                        />
                        <circle
                            cx="192"
                            cy="192"
                            r="158"
                            stroke="currentColor"
                            strokeWidth="6"
                            strokeDasharray="1 18"
                            vectorEffect="non-scaling-stroke"
                        />
                    </svg>

                    <div className="relative z-10 flex flex-col items-center gap-4 text-center">
                        <div className="inline-flex items-start justify-center gap-1 bg-canvas px-2 md:px-4">
                            <h1 id="projects-heading" className="text-display-lg wrap-anywhere text-ink">
                                {title}
                            </h1>
                            <span
                                aria-hidden="true"
                                className="font-mono text-label-md text-muted tabular-nums md:text-body-lg">
                                {formattedCount}
                            </span>
                        </div>

                        <p className="max-w-xl bg-canvas px-2 text-label-md leading-(--leading-title) font-medium text-balance text-ink md:px-4 md:text-body-lg lg:max-w-2xl">
                            {subtitle}
                        </p>
                    </div>
                </header>

                <div className="relative z-10 flex w-full flex-col items-center pb-4 text-center md:pb-6">
                    <p className="max-w-prose text-body-sm text-pretty text-muted lg:text-body-md">{intro}</p>
                </div>
            </div>
        </section>
    )
}
