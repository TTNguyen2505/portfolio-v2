import {ArrowRight} from 'lucide-react'
import Link from 'next/link'

export type AboutCallToActionContent = {
    heading: string
    prompt: string
    contact: string
    projects: string
}

/**
 * Renders the closing call-to-action banner linking to contact and projects.
 */
export function AboutCallToAction({content, projectsHref}: {content: AboutCallToActionContent; projectsHref: string}) {
    return (
        <section id="cta" aria-labelledby="about-cta-heading" className="grid-page pb-section">
            <div className="col-text flex flex-col items-start gap-6 rounded-xl bg-raised p-card md:p-12">
                <div className="max-w-prose">
                    <h2 id="about-cta-heading" className="text-headline-lg text-balance">
                        {content.heading}
                    </h2>
                    <p className="mt-4 text-body-md text-pretty text-muted md:text-body-lg">{content.prompt}</p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                    <a href="#contact" className="action-primary">
                        {content.contact}
                        <ArrowRight aria-hidden="true" size={20} />
                    </a>
                    <Link
                        href={projectsHref}
                        className="inline-flex max-w-full items-center justify-center gap-3 rounded-control border border-outline bg-canvas px-6 py-4 text-label-md text-ink transition-colors duration-(--motion-state-duration) ease-state hover:bg-panel active:bg-panel">
                        {content.projects}
                        <ArrowRight aria-hidden="true" size={20} />
                    </Link>
                </div>
            </div>
        </section>
    )
}
