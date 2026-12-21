import {ArrowDownRight, ArrowRight} from 'lucide-react'
import Image from 'next/image'
import {Button} from '@/components/ui/Button'
import {RollText} from '@/components/ui/RollText'
import {ScrollButton} from '@/components/ui/ScrollButton'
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
        <section id="connect" aria-labelledby="connect-heading" className="page-section">
            <div className="content-frame flex flex-col gap-content">
                <header className="grid grid-cols-[auto_1fr] items-end gap-4 md:grid-cols-12 lg:gap-x-6">
                    <span
                        aria-hidden="true"
                        className="inline-flex size-8 shrink-0 items-center justify-center rounded-control bg-panel text-ink md:col-span-2 md:row-span-2 md:mb-1 md:size-12 md:justify-self-start">
                        <ArrowDownRight className="size-icon-inline md:size-icon-control lg:size-icon-large" />
                    </span>

                    <div className="flex items-center justify-end gap-2 md:col-span-10 md:gap-4 lg:gap-6">
                        <RollText as="h2" id="connect-heading" className="text-right about-heading">
                            {heading}
                        </RollText>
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

                    <RollText
                        as="p"
                        delay={100}
                        className="col-span-full section-copy justify-self-end text-right md:col-span-10 md:col-start-3">
                        {prompt}
                    </RollText>
                </header>

                <div className="relative flex items-center py-2">
                    <div aria-hidden="true" className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-line" />
                    <ScrollButton
                        target="contact"
                        className="relative z-10 ml-2 action-primary size-28 shrink-0 cursor-pointer flex-col gap-1 p-4 text-center text-balance md:ml-6 md:size-36 lg:ml-12 lg:size-40">
                        <span>{contactLabel}</span>
                        <ArrowRight aria-hidden="true" className="size-icon-inline shrink-0 lg:size-icon-control" />
                    </ScrollButton>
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
