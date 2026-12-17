import {ArrowUpRight} from 'lucide-react'
import {getTranslations} from 'next-intl/server'

export async function ProjectsCallToAction() {
    const t = await getTranslations('Projects.cta')

    return (
        <section aria-labelledby="projects-connect-heading" className="grid-page pb-section">
            <div className="col-text flex flex-col items-start gap-6 rounded-card bg-raised p-card md:p-8">
                <div className="max-w-prose">
                    <h2 id="projects-connect-heading" className="text-headline-lg">
                        {t('heading')}
                    </h2>
                    <p className="mt-4 text-body-lg text-muted">{t('prompt')}</p>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                    <a href="#contact" className="action-primary">
                        {t('contact')}
                        <ArrowUpRight aria-hidden="true" size={20} />
                    </a>
                    <a
                        href="#projects"
                        className="inline-flex min-h-12 items-center gap-2 rounded-control px-4 py-3 text-label-md text-accent-ink underline underline-offset-4 hover:text-accent-pressed">
                        {t('explore')}
                    </a>
                </div>
            </div>
        </section>
    )
}
