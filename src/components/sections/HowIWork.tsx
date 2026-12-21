type HowIWorkProps = {
    eyebrow: string
    heading: string
    intro: string
    principles: {id: string; heading: string; description: string}[]
}

export function HowIWork({eyebrow, heading, intro, principles}: HowIWorkProps) {
    return (
        <section id="how-i-work" aria-labelledby="how-i-work-heading" className="grid-page scroll-mt-24 py-8 lg:py-12">
            <div className="col-text hero-frame grid items-start gap-2 md:gap-4 lg:grid-cols-12 lg:gap-8">
                <p className="flex items-center gap-1 text-body-sm text-balance text-muted italic md:gap-2 lg:col-span-2 lg:flex-col lg:items-start lg:gap-1 lg:pt-2">
                    {eyebrow}
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        className="size-4 shrink-0 fill-none stroke-current md:size-5 lg:ml-4 lg:size-6">
                        <path
                            d="M4 4C5 12 10 17 19 18M19 18L15 14M19 18L15 21"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </p>
                <div className="flex flex-col gap-6 md:gap-8 lg:col-span-10">
                    <header className="flex flex-col gap-2 md:gap-4">
                        <h2
                            id="how-i-work-heading"
                            className="text-headline-lg text-balance min-[22rem]:max-md:text-display-lg">
                            {heading}
                        </h2>
                        <p className="max-w-2xl text-body-sm text-pretty text-muted lg:text-body-md">{intro}</p>
                    </header>
                    <ul role="list" className="grid gap-4">
                        {principles.map((principle) => (
                            <li
                                key={principle.id}
                                className="grid items-start gap-1 rounded-xl bg-raised p-4 md:grid-cols-12 md:gap-4 md:p-card lg:gap-6">
                                <h3 className="text-label-md leading-(--leading-title) text-balance md:col-span-5">
                                    {principle.heading}
                                </h3>
                                <p className="text-body-sm text-pretty text-muted md:col-span-7">
                                    {principle.description}
                                </p>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    )
}
