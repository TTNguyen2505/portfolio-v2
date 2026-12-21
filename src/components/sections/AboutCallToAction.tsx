import {ArrowDownRight, ArrowRight} from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import type {Locale} from '@/content/projects'

type AboutCallToActionProps = {
    locale: Locale
    heading: string
    prompt: string
    contactLabel: string
    projectsLabel: string
    email: string
}

export function AboutCallToAction({
    locale,
    heading,
    prompt,
    contactLabel,
    projectsLabel,
    email
}: AboutCallToActionProps) {
    return (
        <section id="connect" aria-labelledby="connect-heading" className="grid-page scroll-mt-24 py-8 lg:py-12">
            <div className="col-text hero-frame flex flex-col gap-8">
                <header className="grid grid-cols-[auto_1fr] items-end gap-4 md:grid-cols-12 lg:gap-x-6">
                    <span
                        aria-hidden="true"
                        className="inline-flex size-8 shrink-0 items-center justify-center rounded-control bg-panel text-ink md:col-span-2 md:row-span-2 md:mb-1 md:size-12 md:justify-self-start">
                        <ArrowDownRight size={16} className="md:size-5 lg:size-6" />
                    </span>

                    <div className="flex items-center justify-end gap-2 md:col-span-10 md:gap-4 lg:gap-6">
                        <h2
                            id="connect-heading"
                            className="text-right text-headline-lg text-balance min-[22rem]:max-md:text-display-lg">
                            {heading}
                        </h2>
                        <div className="size-12 shrink-0 overflow-hidden rounded-control bg-panel md:size-16 lg:size-20">
                            <Image
                                src="/Image/hero-portrait.png"
                                alt=""
                                width={80}
                                height={80}
                                sizes="(min-width: 64rem) 5rem, (min-width: 48rem) 4rem, 3rem"
                                className="size-full object-cover"
                            />
                        </div>
                    </div>

                    <p className="col-span-full justify-self-end text-right text-body-sm text-pretty text-muted md:col-span-10 md:col-start-3 md:max-w-2xl lg:text-body-md">
                        {prompt}
                    </p>
                </header>

                <div className="relative flex items-center py-2">
                    <div aria-hidden="true" className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-line" />
                    <a
                        href="#contact"
                        className="relative z-10 ml-2 flex size-28 shrink-0 flex-col items-center justify-center gap-1 rounded-control bg-accent p-4 text-center text-label-compact text-on-accent no-underline state-colors hover:bg-accent-pressed active:bg-accent-pressed md:ml-6 md:size-36 lg:ml-12 lg:size-40">
                        <span className="text-balance">{contactLabel}</span>
                        <ArrowRight aria-hidden="true" size={16} className="shrink-0 lg:size-5" />
                    </a>
                </div>

                <div className="flex flex-col items-end gap-2 pt-2 md:flex-row md:flex-wrap md:items-center md:justify-end md:gap-4 md:pt-4">
                    <Link href={`/${locale}/projects`} className="action-secondary hero-action lg:gap-4">
                        {projectsLabel}
                        <span
                            aria-hidden="true"
                            className="grid size-5 shrink-0 place-items-center rounded-control bg-panel md:size-6">
                            <ArrowRight size={14} className="md:size-4" />
                        </span>
                    </Link>

                    <a
                        href={`mailto:${email}`}
                        className="inline-flex min-h-8 max-w-full items-center justify-center rounded-control bg-panel px-4 py-1 text-label-compact text-muted no-underline state-colors hover:bg-raised hover:text-ink active:bg-raised md:min-h-11 md:px-6 md:py-2">
                        {email}
                    </a>
                </div>
            </div>
        </section>
    )
}
