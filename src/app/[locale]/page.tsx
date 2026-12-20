import {ArrowUpRight, CodeXml} from 'lucide-react'
import type {Metadata} from 'next'
import {getTranslations} from 'next-intl/server'
import {TechnicalFoundations} from '@/components/sections/TechnicalFoundations'
import {FeaturedProjects} from '@/components/sections/FeaturedProjects'
import {WorkspaceIllustration} from '@/components/ui/WorkspaceIllustration'
import {profile} from '@/content/profile'
import {projects, type Locale} from '@/content/projects'
import {getLocale} from 'next-intl/server'

export async function generateMetadata(): Promise<Metadata> {
    const t = await getTranslations('Home')
    return {title: `${t('greeting')} | Portfolio`, description: t('description', {name: t('name')})}
}

export default async function Home() {
    const [locale, t] = await Promise.all([getLocale(), getTranslations('Home')])

    return (
        <>
            <main className="grid-page flex-1 content-center items-center gap-y-12 pt-section lg:py-12">
                <div className="col-text lg:col-intro">
                    <p className="flex items-center gap-2 font-mono text-mono-sm">
                        <CodeXml aria-hidden="true" size={24} />
                        {t('role')}
                    </p>
                    <h1 className="enter-heading py-4 text-display-lg leading-compact">{t('greeting')}</h1>
                    <p className="max-w-prose text-body-lg text-pretty text-muted lg:pr-8">
                        {t('description', {name: t('name')})}
                    </p>
                    <a className="mt-8 action-primary" href={`mailto:${profile.email}`}>
                        {t('email')}
                        <ArrowUpRight aria-hidden="true" size={24} />
                    </a>
                </div>
                <figure className="col-span-full flex flex-col items-center bg-panel px-4 py-8 lg:col-portrait lg:ml-4 lg:rounded-s-panel lg:py-12">
                    <WorkspaceIllustration />
                    <figcaption className="mt-4 -rotate-3 font-hand text-annotation">{t('note')}</figcaption>
                </figure>
            </main>
            <TechnicalFoundations
                content={{
                    eyebrow: t('foundationsEyebrow'),
                    heading: t('foundationsHeading'),
                    intro: t('foundationsIntro'),
                    figureLabel: t('foundationsFigureLabel'),
                    pillarParagraph: t('foundationsPillarParagraph'),
                    pillarHeading: t('foundationsPillarHeading')
                }}
            />
            <FeaturedProjects
                locale={locale as Locale}
                eyebrow={t('featuredEyebrow')}
                heading={t('featuredHeading')}
                subtitle={t('featuredSubtitle')}
                inspectLabel={t('featuredInspect')}
                viewAllLabel={t('featuredViewAll')}
                projects={projects}
            />
        </>
    )
}
