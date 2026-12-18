export type TechnicalFoundationsContent = {
    eyebrow: string
    heading: string
    intro: string
    figureLabel: string
    pillarParagraph: string
    pillarHeading: string
}

export function TechnicalFoundations({content}: {content: TechnicalFoundationsContent}) {
    return (
        <section
            id="foundations"
            aria-label={content.eyebrow}
            className="grid-page w-full flex-1 scroll-mt-24 items-center py-section">
            <div className="col-text flex w-full flex-col items-center gap-8 md:gap-12">
                <div className="mx-auto flex max-w-prose flex-col items-center gap-4 text-center">
                    <div className="inline-flex items-center rounded-control bg-raised px-4 py-1">
                        <span className="font-mono text-mono-sm text-muted uppercase">{content.eyebrow}</span>
                    </div>
                    <h2 className="text-headline-lg text-balance">{content.heading}</h2>
                    <p className="max-w-prose text-body-md text-pretty text-muted md:text-body-lg">{content.intro}</p>
                </div>

                <article className="relative flex min-h-90 w-full flex-col justify-between overflow-hidden rounded-xl bg-panel wireframe-hatch md:min-h-105 lg:min-h-120">
                    <svg
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 h-full w-full text-line"
                        preserveAspectRatio="none"
                        viewBox="0 0 100 100">
                        <line
                            x1="0"
                            y1="0"
                            x2="100"
                            y2="100"
                            stroke="currentColor"
                            strokeWidth="0.4"
                            strokeDasharray="2 2"
                        />
                        <line
                            x1="100"
                            y1="0"
                            x2="0"
                            y2="100"
                            stroke="currentColor"
                            strokeWidth="0.4"
                            strokeDasharray="2 2"
                        />
                    </svg>

                    <div className="relative z-10 flex flex-1 items-center justify-center px-4 pt-6 md:pt-8">
                        <div className="inline-flex items-center rounded-sm bg-raised px-4 py-2">
                            <span className="font-mono text-mono-sm text-muted uppercase">{content.figureLabel}</span>
                        </div>
                    </div>

                    <div className="relative z-10 flex max-w-prose flex-col gap-2 p-card pt-2 md:pt-4">
                        <p className="text-body-md text-pretty text-muted">{content.pillarParagraph}</p>
                        <h3 className="text-title-lg text-balance">{content.pillarHeading}</h3>
                    </div>
                </article>
            </div>
        </section>
    )
}
