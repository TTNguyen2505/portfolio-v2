import Image from 'next/image'

export type AboutStoryContent = {
    eyebrow: string
    headline: string
    paragraph1: string
    paragraph2: string
    portraitAlt: string
    portraitCaption: string
}

/**
 * Renders the About page header, engineering story, and workspace visual.
 */
export function AboutStory({content}: {content: AboutStoryContent}) {
    return (
        <section
            id="engineering-story"
            aria-labelledby="about-story-heading"
            className="grid-page items-center gap-y-8 py-section lg:gap-y-12">
            <div className="col-text lg:col-intro lg:pr-8">
                <div className="inline-flex items-center rounded-control bg-raised px-4 py-1">
                    <span className="font-mono text-mono-sm text-muted uppercase">{content.eyebrow}</span>
                </div>
                <h1
                    id="about-story-heading"
                    className="enter-heading mt-4 max-w-prose py-2 text-display-lg text-pretty">
                    {content.headline}
                </h1>
                <div className="mt-6 max-w-prose space-y-6 text-body-md text-pretty text-muted md:text-body-lg">
                    <p>{content.paragraph1}</p>
                    <p>{content.paragraph2}</p>
                </div>
            </div>

            <figure className="col-span-full flex flex-col items-center bg-panel px-4 py-8 lg:col-portrait lg:ml-4 lg:rounded-s-panel lg:px-8 lg:py-12">
                <Image
                    src="/images/about-workspace.svg"
                    alt={content.portraitAlt}
                    width={720}
                    height={540}
                    priority
                    className="media-fit max-w-xl rounded-card"
                />
                <figcaption className="mt-4 -rotate-2 font-hand text-annotation text-ink">
                    {content.portraitCaption}
                </figcaption>
            </figure>
        </section>
    )
}
