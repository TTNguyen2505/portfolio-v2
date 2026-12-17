import {getTranslations} from 'next-intl/server'
import {Link} from '@/i18n/navigation'

export async function HomeFoundations() {
    const t = await getTranslations('Home.foundations')
    const pillars = [
        {heading: t('pillar1Heading'), copy: t('pillar1Copy')},
        {heading: t('pillar2Heading'), copy: t('pillar2Copy')},
        {heading: t('pillar3Heading'), copy: t('pillar3Copy')}
    ]

    return (
        <section
            id="foundations"
            aria-labelledby="foundations-heading"
            className="grid-page scroll-mt-24 gap-y-8 bg-panel py-section">
            <div className="col-text">
                <p className="font-mono text-mono-sm text-muted">{t('eyebrow')}</p>
                <h2 id="foundations-heading" className="mt-4 text-headline-lg">
                    {t('heading')}
                </h2>
                <p className="mt-4 max-w-prose text-body-lg text-muted">{t('intro')}</p>
            </div>

            <ol className="col-span-full grid gap-4 md:grid-cols-3">
                {pillars.map(({heading, copy}) => (
                    <li key={heading} className="rounded-card bg-raised p-card">
                        <h3 className="text-title-lg">{heading}</h3>
                        <p className="mt-4 text-body-md text-muted">{copy}</p>
                    </li>
                ))}
            </ol>

            <div className="col-text">
                <Link
                    href="/about"
                    className="inline-flex min-h-12 items-center rounded-control px-4 py-3 text-label-md text-accent-ink underline underline-offset-4 hover:bg-raised">
                    {t('action')}
                </Link>
            </div>
        </section>
    )
}
