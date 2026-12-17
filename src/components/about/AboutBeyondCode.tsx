import {getTranslations} from 'next-intl/server'

export async function AboutBeyondCode() {
    const t = await getTranslations('About.beyond')

    return (
        <section aria-labelledby="beyond-heading" className="grid-page gap-y-8 py-section">
            <div className="col-text max-w-prose">
                <p className="font-mono text-mono-sm text-muted">{t('eyebrow')}</p>
                <h2 id="beyond-heading" className="mt-4 text-headline-lg">
                    {t('heading')}
                </h2>
                <p className="mt-4 text-body-lg text-muted">{t('paragraph')}</p>
            </div>
        </section>
    )
}
