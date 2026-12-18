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
            className="grid-page w-full flex-1 items-center py-12 md:py-16 lg:py-24">
            <div className="col-text flex w-full flex-col items-center gap-8 md:gap-12">
                <div className="mx-auto flex max-w-prose flex-col items-center gap-4 text-center">
                    <div className="inline-flex items-center rounded-full bg-raised px-4 py-1.5">
                        <span className="font-mono text-mono-sm text-muted uppercase">{content.eyebrow}</span>
                    </div>
                    <h2 className="text-[32px] leading-[38px] font-medium tracking-[-0.025em] text-balance md:text-[76px] md:leading-[82px] md:tracking-[-0.02em]">
                        {content.heading}
                    </h2>
                    <p className="max-w-prose text-body-md text-pretty text-muted md:text-body-lg">{content.intro}</p>
                </div>

                <article className="relative flex min-h-[360px] w-full flex-col justify-between overflow-hidden rounded-[24px] bg-foundation-panel wireframe-hatch md:min-h-[420px] lg:min-h-[480px]">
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
                        <div className="inline-flex items-center rounded bg-raised px-4 py-2">
                            <span className="font-mono text-mono-sm text-muted uppercase">{content.figureLabel}</span>
                        </div>
                    </div>

                    <div className="relative z-10 flex max-w-xl flex-col gap-2 p-4 pt-2 md:max-w-lg md:p-6 md:pt-4 lg:p-8 lg:pt-4">
                        <p className="text-body-md text-pretty text-muted">{content.pillarParagraph}</p>
                        <h3 className="text-[26px] leading-[34px] font-medium tracking-[-0.02em] text-balance md:text-[36px] md:leading-[44px] [html[lang='vi']_&]:leading-[1.6]">
                            {content.pillarHeading}
                        </h3>
                    </div>
                </article>
            </div>
        </section>
    )
}
