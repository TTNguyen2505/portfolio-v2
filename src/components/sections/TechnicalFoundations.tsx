import Image from 'next/image'

export type TechnicalFoundationsContent = {
    eyebrow: string
    heading: string
    intro: string
    figureLabel: string
    figureSrc: string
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

                <article className="foundations-figure-card relative flex w-full flex-col overflow-hidden rounded-xl bg-panel">
                    <div className="foundations-figure-media relative aspect-video w-full overflow-hidden bg-[#e5e6e8]">
                        <Image
                            src={content.figureSrc}
                            alt={content.figureLabel}
                            fill
                            sizes="(max-width: 767px) 100vw, (max-width: 1440px) 92vw, 1440px"
                            className="foundations-figure-image object-contain"
                        />
                    </div>

                    <div className="relative z-10 flex max-w-prose flex-col gap-2 p-card">
                        <p className="text-body-md text-pretty text-muted">{content.pillarParagraph}</p>
                        <h3 className="text-title-lg text-balance">{content.pillarHeading}</h3>
                    </div>
                </article>
            </div>
        </section>
    )
}
