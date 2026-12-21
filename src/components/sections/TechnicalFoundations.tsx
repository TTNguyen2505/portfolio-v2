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
        <section id="foundations" aria-label={content.eyebrow} className="grid-page w-full scroll-mt-24 py-8 lg:py-12">
            <div className="col-text hero-frame flex flex-col items-center gap-6 md:gap-8">
                <div className="flex max-w-2xl flex-col items-center gap-2 text-center md:gap-4 lg:max-w-3xl">
                    <p className="meta-badge rounded-full bg-panel">{content.eyebrow}</p>
                    <h2 className="text-headline-lg text-balance">{content.heading}</h2>
                    <p className="max-w-prose text-body-md text-pretty text-muted">{content.intro}</p>
                </div>

                <article className="flex min-h-90 w-full flex-col rounded-xl bg-panel pt-6 md:min-h-105 md:pt-8 lg:min-h-120">
                    <div className="relative mx-4 min-h-40 flex-1">
                        <Image
                            src={content.figureSrc}
                            alt={content.figureLabel}
                            fill
                            sizes="(min-width: 48rem) 32rem, (min-width: 28rem) 24rem, 100vw"
                            className="object-contain mix-blend-multiply"
                        />
                    </div>

                    <div className="flex max-w-lg flex-col gap-1 px-4 pt-2 pb-4 md:gap-2 md:px-card md:pt-4 md:pb-card lg:max-w-xl lg:px-8 lg:pb-8">
                        <p className="text-body-md text-pretty text-muted">{content.pillarParagraph}</p>
                        <h3 className="text-title-lg text-balance">{content.pillarHeading}</h3>
                    </div>
                </article>
            </div>
        </section>
    )
}
