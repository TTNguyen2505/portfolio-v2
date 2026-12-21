import {ArrowRight} from 'lucide-react'
import {MilestoneIllustration} from '@/components/ui/MilestoneIllustration'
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
        <section id="my-plan" aria-labelledby="my-plan-heading" className="grid-page scroll-mt-24 py-8 lg:py-12">
            <div className="col-text hero-frame grid items-start gap-8 md:grid-cols-12 md:gap-6 lg:gap-8">
                <header className="flex flex-col items-start gap-2 md:top-28 md:col-span-5 md:gap-4 lg:top-32 lg:col-span-4 md:[@media(min-height:44rem)]:sticky">
                    <p className="meta-badge bg-panel text-label-compact">{eyebrow}</p>
                    <div className="grid gap-1">
                        <h2 id="my-plan-heading" className="text-headline-md text-balance md:text-title-lg">
                            {heading}
                        </h2>
                        <p className="text-label-md leading-(--leading-title) text-balance text-muted lg:text-body-lg">
                            {subtitle}
                        </p>
                    </div>
                    <p className="text-body-sm text-pretty text-muted">{context}</p>
                    <a href="#contact" className="mt-1 action-primary hero-action lg:gap-4">
                        {contactLabel}
                        <span
                            aria-hidden="true"
                            className="grid size-5 shrink-0 place-items-center rounded-control bg-raised text-ink md:size-6">
                            <ArrowRight size={14} className="md:size-4" />
                        </span>
                    </a>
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
                            <article className="grid gap-2 inset-frame bg-raised [--frame-inset:--spacing(4)] md:gap-4 lg:[--frame-inset:var(--card-padding)]">
                                <div className="grid h-24 place-items-center rounded-(--inner-radius) bg-panel wireframe-hatch lg:h-28">
                                    <MilestoneIllustration id={id} />
                                </div>
                                <div className="grid gap-1">
                                    <p className="font-mono text-label-compact text-muted tabular-nums">{period}</p>
                                    <h3 className="text-label-md leading-(--leading-title) text-balance">
                                        {title[locale]}
                                    </h3>
                                    <p className="text-body-sm text-pretty text-muted">{description[locale]}</p>
                                </div>
                            </article>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    )
}
