import {getTranslations} from 'next-intl/server'

export async function AboutRoadmap() {
    const t = await getTranslations('About.roadmap')
    const milestones = [
        {period: t('milestone1Period'), title: t('milestone1Title'), copy: t('milestone1Copy')},
        {period: t('milestone2Period'), title: t('milestone2Title'), copy: t('milestone2Copy')},
        {period: t('milestone3Period'), title: t('milestone3Title'), copy: t('milestone3Copy')}
    ]

    return (
        <section aria-labelledby="roadmap-heading" className="grid-page gap-y-8 bg-panel py-section">
            <div className="col-text">
                <p className="font-mono text-mono-sm text-muted">{t('eyebrow')}</p>
                <h2 id="roadmap-heading" className="mt-4 text-headline-lg">
                    {t('heading')}
                </h2>
                <p className="mt-4 max-w-prose text-body-lg text-muted">{t('subtitle')}</p>
            </div>

            <p className="col-text max-w-prose rounded-card bg-raised p-card text-body-md text-muted">{t('context')}</p>

            <ol className="col-text grid gap-4 lg:grid-cols-3">
                {milestones.map(({period, title, copy}, index) => (
                    <li key={period} className="rounded-card bg-raised p-card">
                        <span
                            className={
                                index === 0
                                    ? 'inline-flex rounded-control border border-ink bg-selection px-3 py-2 font-mono text-mono-sm text-on-selection'
                                    : 'inline-flex rounded-control bg-panel px-3 py-2 font-mono text-mono-sm text-muted'
                            }>
                            {period}
                        </span>
                        <h3 className="mt-5 text-title-lg">{title}</h3>
                        <p className="mt-4 text-body-md text-muted">{copy}</p>
                    </li>
                ))}
            </ol>
        </section>
    )
}
