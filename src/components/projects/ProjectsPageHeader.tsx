import {getTranslations} from 'next-intl/server'

export async function ProjectsPageHeader() {
    const t = await getTranslations('Projects')

    return (
        <section aria-labelledby="projects-heading" className="grid-page py-section">
            <div className="col-text">
                <p className="font-mono text-mono-sm text-muted">{t('eyebrow')}</p>
                <h1 id="projects-heading" className="mt-4 max-w-prose text-display-lg text-pretty">
                    {t('headline')}
                </h1>
                <p className="mt-6 max-w-prose text-body-lg text-muted">{t('intro')}</p>
            </div>
        </section>
    )
}
