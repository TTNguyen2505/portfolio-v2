import type {Metadata} from 'next'
import {getLocale, getTranslations} from 'next-intl/server'
import {ProjectsHeader} from '@/components/sections/ProjectsHeader'
import {ProjectsGallery} from '@/components/sections/ProjectsGallery'
import {projects} from '@/content/projects'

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

            <div className="grid-page w-full py-section">
                <ProjectsGallery
                    locale={locale as 'en' | 'vi'}
                    labels={{
                        thumbnailGallery: t('thumbnailGallery'),
                        thumbnailAction: t('thumbnailAction'),
                        thumbnailHint: t('thumbnailHint'),
                        closeDetails: t('closeDetails'),
                        fullDetails: t('fullDetails'),
                        architecture: t('architecture'),
                        role: t('role'),
                        technical: t('technical'),
                        organization: t('organization'),
                        source: t('source'),
                        release: t('release'),
                        live: t('live')
                    }}
                />
            </div>
        </main>
    )
}
