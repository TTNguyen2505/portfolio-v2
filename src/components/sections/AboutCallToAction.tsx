import {ArrowDownRight, ArrowRight} from 'lucide-react'
import Image from 'next/image'
import {Button} from '@/components/ui/Button'
import {SiteLink} from '@/components/ui/SiteLink'
import type {Locale} from '@/content/projects'

type AboutCallToActionProps = {
    locale: Locale
    heading: string
    prompt: string
    contactLabel: string
    projectsLabel: string
}

export function AboutCallToAction({locale, heading, prompt, contactLabel, projectsLabel}: AboutCallToActionProps) {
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
                    <SiteLink
                        href="#contact"
                        className="relative z-10 ml-2 action-primary size-28 shrink-0 flex-col gap-1 p-4 text-center text-balance md:ml-6 md:size-36 lg:ml-12 lg:size-40">
                        <span>{contactLabel}</span>
                        <ArrowRight aria-hidden="true" size={16} className="shrink-0 lg:size-5" />
                    </SiteLink>
                </div>

                <div className="flex flex-col items-end gap-2 pt-2 md:flex-row md:flex-wrap md:items-center md:justify-end md:gap-4 md:pt-4">
                    <Button href={`/${locale}/projects`} variant="secondary" icon={ArrowRight}>
                        {projectsLabel}
                    </Button>
                </div>
            </div>
        </section>
    )
}
