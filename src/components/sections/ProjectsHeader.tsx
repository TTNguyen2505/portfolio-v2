import {RollText} from '@/components/ui/RollText'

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
            className="grid-page w-full pt-4 pb-section-inset md:pt-6">
            <div className="content-frame flex min-h-[calc(100svh-var(--layout-anchor-offset))] flex-col items-center justify-between gap-content">
                <div aria-hidden="true" className="h-4 shrink-0 md:h-6" />

                <header className="relative grid w-full place-items-center">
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
                        className="pointer-events-none col-start-1 row-start-1 size-64 fill-none text-line md:size-84 lg:size-96">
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

                    <div className="relative z-10 col-start-1 row-start-1 flex flex-col items-center gap-4 py-section-inset text-center">
                        <div className="inline-flex items-start justify-center gap-1 bg-canvas px-2 md:px-4">
                            <RollText
                                as="h1"
                                id="projects-heading"
                                trigger="ready"
                                delay={60}
                                className="text-display-lg wrap-anywhere text-ink">
                                {title}
                            </RollText>
                            <RollText
                                trigger="ready"
                                delay={140}
                                aria-hidden="true"
                                className="font-mono text-label-md text-muted tabular-nums md:text-body-lg">
                                {formattedCount}
                            </RollText>
                        </div>

                        <RollText
                            as="p"
                            trigger="ready"
                            delay={180}
                            className="max-w-xl bg-canvas px-2 text-title-compact text-balance text-ink md:px-4 md:text-body-lg md:font-heading lg:max-w-prose">
                            {subtitle}
                        </RollText>
                    </div>
                </header>

                <div className="relative z-10 flex w-full flex-col items-center pb-4 text-center md:pb-6">
                    <RollText as="p" trigger="ready" delay={280} className="section-copy">
                        {intro}
                    </RollText>
                </div>
            </div>
        </section>
    )
}
