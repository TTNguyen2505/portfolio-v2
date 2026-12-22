import type {Metadata} from 'next'
import {getLocale, getTranslations} from 'next-intl/server'
import {ProjectsHeader} from '@/components/sections/ProjectsHeader'
import {ProjectsGallery} from '@/components/sections/ProjectsGallery'
import {projects, type Locale} from '@/content/projects'
import {getProjectDetailLabels} from '@/i18n/projects'

export async function generateMetadata(): Promise<Metadata> {
    const t = await getTranslations('Projects')
    return {
        title: `${t('heading')} | Portfolio`,
        description: t('intro')
    }
}

export default async function ProjectsPage() {
    const [locale, t] = await Promise.all([getLocale(), getTranslations('Projects')])

    return (
        <main className="w-full flex-1">
            <ProjectsHeader title={t('eyebrow')} count={projects.length} subtitle={t('heading')} intro={t('intro')} />

            <div className="grid-page w-full py-section-inset">
                <ProjectsGallery
                    locale={locale as Locale}
                    labels={{
                        thumbnailGallery: t('thumbnailGallery'),
                        thumbnailAction: t('thumbnailAction'),
                        thumbnailHint: t('thumbnailHint'),
                        cursorView: t('cursorView'),
                        closeDetails: t('closeDetails'),
                        ...getProjectDetailLabels(t)
                    }}
                />
            </div>
        </main>
    )
}
