import {getTranslations} from 'next-intl/server'

export async function AboutWorkflow() {
    const t = await getTranslations('About.workflow')
    const principles = [
        {heading: t('principle1Heading'), copy: t('principle1Copy')},
        {heading: t('principle2Heading'), copy: t('principle2Copy')},
        {heading: t('principle3Heading'), copy: t('principle3Copy')}
    ]

    return (
        <section aria-labelledby="workflow-heading" className="grid-page gap-y-8 py-section">
            <div className="col-text">
                <p className="font-mono text-mono-sm text-muted">{t('eyebrow')}</p>
                <h2 id="workflow-heading" className="mt-4 text-headline-lg">
                    {t('heading')}
                </h2>
                <p className="mt-4 max-w-prose text-body-lg text-muted">{t('intro')}</p>
            </div>

            <ol className="col-text grid gap-4 md:grid-cols-3">
                {principles.map(({heading, copy}) => (
                    <li key={heading} className="rounded-card bg-raised p-card">
                        <h3 className="text-title-lg">{heading}</h3>
                        <p className="mt-4 text-body-md text-muted">{copy}</p>
                    </li>
                ))}
            </ol>

            <figure className="col-text mx-auto w-full max-w-prose rounded-card bg-panel p-card">
                <svg
                    role="img"
                    aria-label={t('diagramAlt')}
                    viewBox="0 0 720 176"
                    className="media-fit text-muted"
                    fill="none">
                    <rect x="12" y="28" width="168" height="120" rx="16" fill="var(--bg-container-high)" />
                    <rect x="276" y="28" width="168" height="120" rx="16" fill="var(--bg-container-high)" />
                    <rect x="540" y="28" width="168" height="120" rx="16" fill="var(--bg-container-high)" />
                    <path
                        d="M194 88h68m-12-12 12 12-12 12M458 88h68m-12-12 12 12-12 12"
                        stroke="currentColor"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path
                        d="M48 64h96M48 88h72M48 112h80M312 64h96M312 88h72M312 112h80M576 64h96M576 88h72M576 112h80"
                        stroke="var(--border-subtle)"
                        strokeWidth="8"
                        strokeLinecap="round"
                    />
                    <circle cx="36" cy="36" r="5" fill="var(--text-accent)" />
                    <circle cx="300" cy="36" r="5" fill="var(--text-accent)" />
                    <circle cx="564" cy="36" r="5" fill="var(--text-accent)" />
                </svg>
            </figure>
        </section>
    )
}
