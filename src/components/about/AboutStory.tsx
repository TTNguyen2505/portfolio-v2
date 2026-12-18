import {User} from 'lucide-react'

export type AboutStoryContent = {
    eyebrow: string
    headline: string
    paragraph1: string
    paragraph2: string
    signaturePrimary: string
    signatureSecondary: string
    portraitAlt: string
    portraitFrameLabel: string
}

/**
 * Renders the About page header, asymmetric engineering story, avatar callout, and tilted workspace visual.
 */
export function AboutStory({content}: {content: AboutStoryContent}) {
    return (
        <section
            id="engineering-story"
            aria-labelledby="about-story-heading"
            className="grid-page gap-y-8 overflow-x-clip pt-6 pb-section md:pt-8 lg:gap-y-12 lg:pt-12">
            <div className="col-text flex flex-col gap-4">
                <div className="inline-flex items-center self-start rounded-control bg-raised px-4 py-1">
                    <span className="font-mono text-mono-sm text-muted uppercase">{content.eyebrow}</span>
                </div>
                <h1 id="about-story-heading" className="enter-heading py-2 text-display-lg text-balance">
                    {content.headline}
                </h1>
            </div>

            <div className="col-text grid grid-cols-1 items-center gap-8 md:grid-cols-12 lg:gap-12">
                <div className="flex flex-col gap-6 md:col-span-6 lg:col-span-5">
                    <div className="max-w-prose space-y-4 text-body-md text-pretty text-muted">
                        <p>{content.paragraph1}</p>
                        <p>{content.paragraph2}</p>
                    </div>

                    <div className="flex items-center gap-4 pt-2 lg:flex-col lg:items-start lg:gap-2 lg:pl-4">
                        <div className="relative size-16 shrink-0 md:size-20 lg:size-24">
                            <div
                                aria-hidden="true"
                                className="absolute -top-1 left-0 size-16 rounded-full bg-line md:-top-1.5 md:size-20 lg:-top-2 lg:size-24"
                            />
                            <div className="relative flex size-16 items-center justify-center rounded-full border border-line bg-raised wireframe-hatch md:size-20 lg:size-24">
                                <User
                                    aria-hidden="true"
                                    className="size-7 text-muted md:size-8 lg:size-10"
                                    strokeWidth={1.5}
                                />
                            </div>
                        </div>

                        <div className="flex items-start gap-2 lg:pl-4">
                            <svg
                                aria-hidden="true"
                                className="mt-1 size-4 shrink-0 text-muted lg:size-5"
                                viewBox="0 0 24 24"
                                fill="none">
                                <path
                                    d="M18 18C12 17 8 13 7 6M7 6L4 10M7 6L11 9"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                            <div className="flex flex-col font-hand text-annotation">
                                <span className="text-ink">{content.signaturePrimary}</span>
                                <span className="text-muted">{content.signatureSecondary}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="relative flex items-center justify-center py-4 md:col-span-6 lg:col-span-7 lg:py-6">
                    <svg
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1/2 left-1/2 size-80 -translate-x-1/2 -translate-y-1/2 text-line md:size-96 lg:size-135"
                        viewBox="0 0 560 560"
                        fill="none">
                        <circle
                            cx="280"
                            cy="280"
                            r="250"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeDasharray="3 9"
                        />
                        <circle
                            cx="280"
                            cy="280"
                            r="190"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeDasharray="3 11"
                        />
                    </svg>

                    <figure
                        aria-label={content.portraitAlt}
                        className="relative z-10 flex h-56 w-full max-w-xl -rotate-1 items-center justify-center overflow-hidden rounded-xl bg-panel wireframe-hatch md:h-75 md:-rotate-2 lg:h-95">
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
                        <div className="relative z-10 mx-4 inline-flex items-center rounded-sm bg-raised px-3 py-1.5 md:px-4 md:py-2">
                            <span className="text-center font-mono text-mono-sm text-balance text-muted uppercase">
                                {content.portraitFrameLabel}
                            </span>
                        </div>
                    </figure>
                </div>
            </div>
        </section>
    )
}
