import {ArrowDownRight, ArrowRight, User} from 'lucide-react'
import Link from 'next/link'

export type AboutCallToActionContent = {
    heading: string
    prompt: string
    contact: string
    projects: string
}

/**
 * Renders the asymmetric closing call-to-action with circular contact trigger, projects link, and direct email.
 */
export function AboutCallToAction({
    content,
    projectsHref,
    email
}: {
    content: AboutCallToActionContent
    projectsHref: string
    email: string
}) {
    return (
        <section id="cta" aria-labelledby="about-cta-heading" className="grid-page py-section">
            <div className="col-text flex flex-col gap-8 md:gap-12">
                <div className="grid grid-cols-12 items-end gap-4 md:gap-6">
                    <div className="col-span-2 flex items-end justify-start pb-1 md:row-span-2">
                        <span
                            aria-hidden="true"
                            className="inline-flex size-9 items-center justify-center rounded-full bg-panel text-ink md:size-11 lg:size-12">
                            <ArrowDownRight size={20} strokeWidth={1.75} className="lg:size-6" />
                        </span>
                    </div>

                    <div className="col-span-10 flex items-center justify-end gap-3 text-right md:gap-4 lg:gap-6">
                        <h2 id="about-cta-heading" className="text-headline-lg text-balance">
                            {content.heading}
                        </h2>
                        <div
                            aria-hidden="true"
                            className="flex size-12 shrink-0 items-center justify-center rounded-full border border-line bg-raised wireframe-hatch md:size-16 lg:size-20">
                            <User className="size-5 text-muted md:size-7 lg:size-8" strokeWidth={1.5} />
                        </div>
                    </div>

                    <p className="col-span-12 max-w-prose justify-self-end text-right text-body-md text-pretty text-muted md:col-span-10 md:col-start-3 lg:text-body-lg">
                        {content.prompt}
                    </p>
                </div>

                <div className="relative flex min-h-36 items-center md:min-h-44 lg:min-h-48">
                    <div aria-hidden="true" className="h-px w-full bg-line" />
                    <a
                        href="#contact"
                        className="absolute left-2 flex size-36 flex-col items-center justify-center gap-1 rounded-full bg-accent px-4 text-center text-label-md text-balance text-on-accent transition-colors duration-(--motion-state-duration) ease-state hover:bg-accent-pressed active:bg-accent-pressed md:left-6 md:size-44 lg:left-12 lg:size-48">
                        <span>{content.contact}</span>
                        <ArrowRight aria-hidden="true" size={20} />
                    </a>
                </div>

                <div className="flex flex-col items-end gap-3 md:flex-row md:flex-wrap md:items-center md:justify-end md:gap-4">
                    <Link
                        href={projectsHref}
                        className="inline-flex max-w-full items-center justify-center gap-3 rounded-control border border-outline bg-raised px-6 py-3.5 text-label-md text-ink transition-colors duration-(--motion-state-duration) ease-state hover:bg-panel active:bg-panel">
                        <span>{content.projects}</span>
                        <ArrowRight aria-hidden="true" size={18} />
                    </Link>

                    <a
                        href={`mailto:${email}`}
                        className="inline-flex max-w-full items-center justify-center rounded-control border border-line bg-panel px-6 py-3.5 text-label-md text-ink transition-colors duration-(--motion-state-duration) ease-state hover:bg-raised active:bg-raised">
                        {email}
                    </a>
                </div>
            </div>
        </section>
    )
}
