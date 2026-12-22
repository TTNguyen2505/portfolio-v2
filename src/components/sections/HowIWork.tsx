import {RollText} from '@/components/ui/RollText'

type HowIWorkProps = {
    eyebrow: string
    heading: string
    intro: string
    principles: {id: string; heading: string; description: string}[]
}

export function HowIWork({eyebrow, heading, intro, principles}: HowIWorkProps) {
    return (
        <section id="how-i-work" aria-labelledby="how-i-work-heading" className="page-section">
            <div className="content-frame grid items-start gap-2 md:gap-4 lg:grid-cols-12 lg:gap-8">
                <p className="flex items-center gap-1 text-body-sm text-balance text-muted italic md:gap-2 lg:col-span-2 lg:flex-col lg:items-start lg:gap-1 lg:pt-2">
                    <RollText>{eyebrow}</RollText>
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        className="size-icon-inline shrink-0 fill-none stroke-current md:size-icon-control lg:ml-4 lg:size-icon-large">
                        <path
                            d="M4 4C5 12 10 17 19 18M19 18L15 14M19 18L15 21"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </p>
                <div className="flex flex-col gap-content lg:col-span-10">
                    <header className="flex flex-col gap-2 md:gap-4">
                        <RollText as="h2" id="how-i-work-heading" delay={60} className="about-heading">
                            {heading}
                        </RollText>
                        <RollText as="p" delay={140} className="section-copy">
                            {intro}
                        </RollText>
                    </header>
                    <ul role="list" className="divide-y divide-line">
                        {principles.map((principle) => (
                            <li
                                key={principle.id}
                                className="grid items-start gap-2 py-6 first:pt-0 last:pb-0 md:grid-cols-12 md:gap-4 md:py-8 lg:gap-6">
                                <RollText
                                    as="h3"
                                    className="text-title-lg text-balance text-ink md:col-span-5 md:text-body-lg md:leading-(--leading-title) md:font-heading lg:text-title-lg">
                                    {principle.heading}
                                </RollText>
                                <RollText
                                    as="p"
                                    delay={80}
                                    className="text-body-md text-pretty text-ink md:col-span-7 lg:text-body-lg">
                                    {principle.description}
                                </RollText>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    )
}
