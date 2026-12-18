export type AboutBeyondCodeContent = {
    eyebrow: string
    heading: string
    paragraph: string
}

/**
 * Renders the personal note section beyond coursework and coding.
 */
export function AboutBeyondCode({content}: {content: AboutBeyondCodeContent}) {
    return (
        <section id="beyond-code" aria-labelledby="about-beyond-heading" className="grid-page py-section">
            <div className="col-text max-w-prose">
                <div className="inline-flex items-center rounded-control bg-raised px-4 py-1">
                    <span className="font-mono text-mono-sm text-muted uppercase">{content.eyebrow}</span>
                </div>
                <h2 id="about-beyond-heading" className="mt-4 text-headline-lg text-balance">
                    {content.heading}
                </h2>
                <p className="mt-4 text-body-md text-pretty text-muted md:text-body-lg">{content.paragraph}</p>
            </div>
        </section>
    )
}
