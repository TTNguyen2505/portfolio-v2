import type {Metadata} from 'next'
import {notFound} from 'next/navigation'
import {ArrowLeft} from 'lucide-react'
import {getLocale, getTranslations} from 'next-intl/server'
import {ProjectDetails} from '@/components/composite/ProjectDetails'
import {Button} from '@/components/ui/Button'
import {RollText} from '@/components/ui/RollText'
import {getProjectDetailLabels} from '@/i18n/projects'
import {getProjectBySlug, projects, type Locale} from '@/content/projects'

export function generateStaticParams() {
    return projects.map((project) => ({slug: project.slug}))
}

export const instant = false

export async function generateMetadata(props: PageProps<'/[locale]/projects/[slug]'>): Promise<Metadata> {
    const {slug} = await props.params
    const project = getProjectBySlug(slug)
    if (!project) return {}

    const locale = await getLocale()
    const projectLocale = locale as Locale
    return {
        title: `${project.title} | Portfolio`,
        description: project.summary[projectLocale]
    }
}

export default async function ProjectDetailPage(props: PageProps<'/[locale]/projects/[slug]'>) {
    const [locale, t, routeParams] = await Promise.all([getLocale(), getTranslations('Projects'), props.params])
    const project = getProjectBySlug(routeParams.slug)
    if (!project) notFound()

    const projectLocale = locale as Locale

    return (
        <main className="grid-page w-full flex-1 pt-section pb-section-inset">
            <article className="col-text flex flex-col gap-content">
                <Button
                    href={`/${locale}/projects`}
                    variant="secondary"
                    icon={ArrowLeft}
                    iconPosition="start"
                    className="self-start">
                    {t('backToProjects')}
                </Button>

                <header className="flex flex-col gap-4">
                    <RollText as="p" trigger="ready" delay={40} className="font-mono text-mono-sm text-muted uppercase">
                        {project.category[projectLocale]}
                    </RollText>
                    <RollText
                        as="h1"
                        trigger="ready"
                        delay={120}
                        className="text-display-lg text-balance wrap-anywhere">
                        {project.title}
                    </RollText>
                </header>

                <ProjectDetails
                    project={project}
                    locale={projectLocale}
                    labels={getProjectDetailLabels(t)}
                    variant="page"
                />
            </article>
        </main>
    )
}
