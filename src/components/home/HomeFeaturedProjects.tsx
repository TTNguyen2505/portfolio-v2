import {getTranslations} from 'next-intl/server'
import {HomeProjectCard} from '@/components/home/HomeProjectCard'
import {projectResources} from '@/content/projects'
import {Link} from '@/i18n/navigation'

export async function HomeFeaturedProjects() {
    const t = await getTranslations('Home.projects')
    const projects = [
        {
            id: projectResources.bmp24Processor.id,
            title: t('bmp24.title'),
            tags: t('bmp24.tags'),
            summary: t('bmp24.summary'),
            linkLabel: t('cardLink')
        },
        {
            id: projectResources.wordSprint.id,
            title: t('wordSprint.title'),
            tags: t('wordSprint.tags'),
            summary: t('wordSprint.summary'),
            linkLabel: t('cardLink')
        },
        {
            id: projectResources.personalPortfolio.id,
            title: t('personalPortfolio.title'),
            tags: t('personalPortfolio.tags'),
            summary: t('personalPortfolio.summary'),
            linkLabel: t('cardLink')
        }
    ]

    return (
        <section aria-labelledby="featured-projects-heading" className="grid-page gap-y-8 py-section">
            <div className="col-text">
                <p className="font-mono text-mono-sm text-muted">{t('eyebrow')}</p>
                <h2 id="featured-projects-heading" className="mt-4 text-headline-lg">
                    {t('heading')}
                </h2>
                <p className="mt-4 max-w-prose text-body-lg text-muted">{t('subtitle')}</p>
            </div>

            <ol className="col-span-full grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {projects.map((project) => (
                    <li key={project.id}>
                        <HomeProjectCard {...project} />
                    </li>
                ))}
            </ol>

            <div className="col-text">
                <Link
                    href="/projects"
                    className="inline-flex min-h-12 items-center rounded-control px-4 py-3 text-label-md text-accent-ink underline underline-offset-4 hover:bg-panel">
                    {t('allProjectsAction')}
                </Link>
            </div>
        </section>
    )
}
