import {ArrowRight} from 'lucide-react'
import Image from 'next/image'
import {Button} from '@/components/ui/Button'
import {Eyebrow} from '@/components/ui/Eyebrow'
import {RollText} from '@/components/ui/RollText'
import type {Locale} from '@/content/projects'
import type {Milestone} from '@/content/roadmap'

type MyPlanProps = {
    locale: Locale
    eyebrow: string
    heading: string
    subtitle: string
    context: string
    contactLabel: string
    milestones: Milestone[]
}

export function MyPlan({locale, eyebrow, heading, subtitle, context, contactLabel, milestones}: MyPlanProps) {
    return (
        <section id="my-plan" aria-labelledby="my-plan-heading" className="page-section">
            <div className="content-frame grid items-start gap-content md:grid-cols-12">
                <header className="flex flex-col items-start gap-2 md:top-anchor md:col-span-5 md:gap-4 lg:col-span-4 md:[@media(min-height:44rem)]:sticky">
                    <Eyebrow>{eyebrow}</Eyebrow>
                    <div className="grid gap-1">
                        <RollText
                            as="h2"
                            id="my-plan-heading"
                            delay={60}
                            className="text-headline-md text-balance md:text-title-lg">
                            {heading}
                        </RollText>
                        <RollText
                            as="p"
                            delay={120}
                            className="text-title-compact text-balance text-muted lg:text-body-lg">
                            {subtitle}
                        </RollText>
                    </div>
                    <RollText as="p" delay={180} className="text-body-sm text-pretty text-muted">
                        {context}
                    </RollText>
                    <Button scrollTarget="contact" icon={ArrowRight} className="mt-1">
                        {contactLabel}
                    </Button>
                </header>

                <ol role="list" className="grid gap-6 md:col-span-7 md:gap-8 lg:col-span-8 lg:gap-12">
                    {milestones.map(({id, period, imageSrc, imageAlt, title, description}, index) => (
                        <li
                            key={id}
                            className="relative grid grid-cols-[1.5rem_minmax(0,1fr)] items-start gap-x-6 not-last:before:absolute not-last:before:top-3 not-last:before:-bottom-9 not-last:before:left-3 not-last:before:w-0.5 not-last:before:-translate-x-1/2 not-last:before:bg-line md:grid-cols-[2rem_minmax(0,1fr)] md:gap-x-8 md:not-last:before:top-4 md:not-last:before:-bottom-12 md:not-last:before:left-4 lg:gap-x-12 lg:not-last:before:-bottom-16">
                            <span
                                aria-hidden="true"
                                className="relative z-10 grid size-6 place-items-center rounded-control bg-ink font-mono text-label-compact text-raised tabular-nums md:size-8">
                                {String(index + 1).padStart(2, '0')}
                            </span>
                            <article className="grid gap-4 rounded-frame bg-raised p-2 md:gap-6">
                                <div className="relative aspect-16/9 w-full overflow-hidden rounded-card bg-panel">
                                    <Image
                                        src={imageSrc}
                                        alt={imageAlt[locale]}
                                        fill
                                        sizes="(min-width: 90rem) 48rem, (min-width: 64rem) 42rem, (min-width: 48rem) 26rem, calc(100vw - 6rem)"
                                        className="object-cover"
                                    />
                                </div>
                                <div className="grid gap-1 px-2 pb-2 md:px-4 md:pb-4 lg:px-5 lg:pb-5">
                                    <RollText as="p" className="font-mono text-label-compact text-muted tabular-nums">
                                        {period}
                                    </RollText>
                                    <RollText as="h3" delay={60} className="text-title-compact text-balance">
                                        {title[locale]}
                                    </RollText>
                                    <RollText as="p" delay={120} className="text-body-sm text-pretty text-muted">
                                        {description[locale]}
                                    </RollText>
                                </div>
                            </article>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    )
}
