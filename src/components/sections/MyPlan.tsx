import {ArrowRight} from 'lucide-react'
import {Button} from '@/components/ui/Button'
import {MilestoneIllustration} from '@/components/ui/MilestoneIllustration'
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
                    <RollText as="p" className="meta-badge bg-panel text-label-compact">
                        {eyebrow}
                    </RollText>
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

                <ol
                    role="list"
                    className="relative grid gap-4 before:absolute before:inset-y-4 before:left-3 before:w-0.5 before:-translate-x-1/2 before:bg-line md:col-span-7 md:before:inset-y-6 md:before:left-3.5 lg:col-span-8 lg:gap-6">
                    {milestones.map(({id, period, title, description}, index) => (
                        <li key={id} className="relative pl-8">
                            <span
                                aria-hidden="true"
                                className="absolute top-4 left-0 grid size-6 place-items-center rounded-control bg-ink font-mono text-label-compact text-raised tabular-nums md:top-6 md:size-7 lg:top-8">
                                {String(index + 1).padStart(2, '0')}
                            </span>
                            <article className="grid gap-2 inset-frame bg-raised [--frame-inset:var(--card-padding-compact)] md:gap-4 lg:[--frame-inset:var(--card-padding)]">
                                <div className="grid h-24 place-items-center rounded-frame-inner bg-panel wireframe-hatch lg:h-28">
                                    <MilestoneIllustration id={id} />
                                </div>
                                <div className="grid gap-1">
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
