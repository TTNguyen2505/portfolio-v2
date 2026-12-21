import Image from 'next/image'
import {RollText} from '@/components/ui/RollText'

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
        <section id="foundations" aria-label={content.eyebrow} className="page-section">
            <div className="content-frame flex flex-col items-center gap-content">
                <div className="flex max-w-prose flex-col items-center gap-2 text-center md:gap-4">
                    <RollText as="p" className="meta-badge bg-panel">
                        {content.eyebrow}
                    </RollText>
                    <RollText as="h2" delay={60} className="text-headline-lg text-balance">
                        {content.heading}
                    </RollText>
                    <RollText as="p" delay={140} className="text-body-md text-pretty text-muted">
                        {content.intro}
                    </RollText>
                </div>

                <article className="flex min-h-90 w-full flex-col rounded-frame bg-panel pt-content md:min-h-105 lg:min-h-120">
                    <div className="relative mx-4 min-h-40 flex-1">
                        <Image
                            src={content.figureSrc}
                            alt={content.figureLabel}
                            fill
                            sizes="(min-width: 48rem) 32rem, (min-width: 28rem) 24rem, 100vw"
                            className="object-contain mix-blend-multiply"
                        />
                    </div>

                    <div className="flex max-w-lg flex-col gap-1 px-card-compact pt-2 pb-card-compact md:gap-2 md:px-card md:pt-4 md:pb-card lg:max-w-xl lg:px-8 lg:pb-8">
                        <RollText as="p" className="text-body-md text-pretty text-muted">
                            {content.pillarParagraph}
                        </RollText>
                        <RollText as="h3" delay={80} className="text-title-lg text-balance">
                            {content.pillarHeading}
                        </RollText>
                    </div>
                </article>
            </div>
        </section>
    )
}
