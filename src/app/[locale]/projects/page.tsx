import type {Metadata} from 'next'
import {getTranslations} from 'next-intl/server'
import {ProjectCard, type ProjectAction, type ProjectCardContent} from '@/components/projects/ProjectCard'
import {ProjectsCallToAction} from '@/components/projects/ProjectsCallToAction'
import {ProjectsPageHeader} from '@/components/projects/ProjectsPageHeader'
import {ProjectNavigation} from '@/components/projects/ProjectNavigation'
import {projectResources} from '@/content/projects'

export async function generateMetadata(): Promise<Metadata> {
    const t = await getTranslations('Projects')
    return {
        title: t('headline') + ' | Portfolio',
        description: t('intro')
    }
}

export default async function ProjectsPage() {
    const t = await getTranslations('Projects')
    const projectCards: ProjectCardContent[] = [
        {
            id: projectResources.bmp24Processor.id,
            title: t('bmp24Processor.title'),
            classification: t('bmp24Processor.classification'),
            tags: [
                t('bmp24Processor.tag1'),
                t('bmp24Processor.tag2'),
                t('bmp24Processor.tag3'),
                t('bmp24Processor.tag4'),
                t('bmp24Processor.tag5')
            ],
            summary: t('bmp24Processor.summary'),
            previewImagePath: projectResources.bmp24Processor.previewImagePath,
            previewAlt: t('bmp24Processor.previewAlt'),
            architectureLabel: t('architectureLabel'),
            architectureHighlights: [t('bmp24Processor.architecture1'), t('bmp24Processor.architecture2')],
            roleLabel: t('roleLabel'),
            roleDetails: [t('bmp24Processor.roleTechnical'), t('bmp24Processor.roleOrganization')],
            actions: [
                {
                    label: t('actions.sourceCode'),
                    href: projectResources.bmp24Processor.sourceCodeUrl
                },
                {
                    label: t('actions.desktopRelease'),
                    href: projectResources.bmp24Processor.desktopReleaseUrl
                }
            ].filter(hasProjectAction)
        },
        {
            id: projectResources.wordSprint.id,
            title: t('wordSprint.title'),
            classification: t('wordSprint.classification'),
            tags: [
                t('wordSprint.tag1'),
                t('wordSprint.tag2'),
                t('wordSprint.tag3'),
                t('wordSprint.tag4'),
                t('wordSprint.tag5')
            ],
            summary: t('wordSprint.summary'),
            previewImagePath: projectResources.wordSprint.previewImagePath,
            previewAlt: t('wordSprint.previewAlt'),
            architectureLabel: t('architectureLabel'),
            architectureHighlights: [t('wordSprint.architecture1'), t('wordSprint.architecture2')],
            roleLabel: t('roleLabel'),
            roleDetails: [t('wordSprint.roleTechnical'), t('wordSprint.roleOrganization')],
            actions: [
                {
                    label: t('actions.sourceCode'),
                    href: projectResources.wordSprint.sourceCodeUrl
                },
                {
                    label: t('actions.desktopRelease'),
                    href: projectResources.wordSprint.desktopReleaseUrl
                }
            ].filter(hasProjectAction)
        },
        {
            id: projectResources.personalPortfolio.id,
            title: t('personalPortfolio.title'),
            classification: t('personalPortfolio.classification'),
            tags: [t('personalPortfolio.tag1'), t('personalPortfolio.tag2'), t('personalPortfolio.tag3')],
            summary: t('personalPortfolio.summary'),
            previewImagePath: projectResources.personalPortfolio.previewImagePath,
            previewAlt: t('personalPortfolio.previewAlt'),
            architectureLabel: t('architectureLabel'),
            architectureHighlights: [t('personalPortfolio.architecture1'), t('personalPortfolio.architecture2')],
            roleLabel: t('roleLabel'),
            roleDetails: [t('personalPortfolio.roleTechnical'), t('personalPortfolio.roleOrganization')],
            actions: [
                {
                    label: t('actions.sourceCode'),
                    href: projectResources.personalPortfolio.sourceCodeUrl
                },
                {
                    label: t('actions.liveWebsite'),
                    href: projectResources.personalPortfolio.liveWebsiteUrl
                }
            ].filter(hasProjectAction)
        }
    ]

    const navigationItems = projectCards.map(({id, title}) => ({id, title}))

    return (
        <main className="flex-1">
            <ProjectsPageHeader />
            <section id="projects" className="grid-page gap-y-8 pb-section lg:items-start">
                <ProjectNavigation
                    items={navigationItems}
                    label={t('navigationLabel')}
                    className="col-text lg:sticky lg:top-6 lg:col-intro lg:self-start"
                />
                <ol className="col-text grid gap-8 lg:col-portrait lg:ml-4">
                    {projectCards.map((project) => (
                        <li key={project.id}>
                            <ProjectCard {...project} />
                        </li>
                    ))}
                </ol>
            </section>
            <ProjectsCallToAction />
        </main>
    )
}

function hasProjectAction(action: ProjectAction): boolean {
    return action.href.length > 0
}
