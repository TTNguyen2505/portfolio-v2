import type {Metadata} from 'next'
import {getLocale, getTranslations} from 'next-intl/server'
import {AboutCallToAction} from '@/components/sections/AboutCallToAction'
import {AboutStory} from '@/components/sections/AboutStory'
import {HowIWork} from '@/components/sections/HowIWork'
import {MyPlan} from '@/components/sections/MyPlan'
import {profile} from '@/content/profile'
import {roadmap} from '@/content/roadmap'
import {locales} from '@/i18n/config'

const workflowPrinciples = ['conventions', 'boundaries', 'reviews'] as const

export async function generateMetadata(): Promise<Metadata> {
    const [locale, t] = await Promise.all([getLocale(), getTranslations()])

    return {
        title: `${t('Navigation.about')} | ${t('Navigation.brand')}`,
        description: t('About.education'),
        alternates: {
            canonical: `/${locale}/about`,
            languages: Object.fromEntries(locales.map((code) => [code, `/${code}/about`]))
        }
    }
}

export default async function AboutPage() {
    const [locale, t] = await Promise.all([getLocale(), getTranslations()])
    const currentLocale = locale === 'vi' ? 'vi' : 'en'

    return (
        <main className="flex-1">
            <AboutStory
                content={{
                    eyebrow: t('Navigation.about'),
                    headline: t('About.headline'),
                    motivation: t('About.motivation'),
                    education: t('About.education'),
                    byline: t('About.byline', {name: t('Navigation.brand')}),
                    alternateName: t('Footer.alternateName'),
                    alternateLang: locale === 'en' ? 'vi' : 'en',
                    workspaceAlt: t('About.workspaceAlt')
                }}
            />
            <HowIWork
                eyebrow={t('About.workflow.eyebrow')}
                heading={t('About.workflow.heading')}
                intro={t('About.workflow.intro')}
                principles={workflowPrinciples.map((id) => ({
                    id,
                    heading: t(`About.workflow.${id}.heading`),
                    description: t(`About.workflow.${id}.description`)
                }))}
            />
            <MyPlan
                locale={currentLocale}
                eyebrow={t('About.plan.eyebrow')}
                heading={t('About.plan.heading')}
                subtitle={t('About.plan.subtitle')}
                context={t('About.plan.context')}
                contactLabel={t('About.contact')}
                milestones={roadmap}
            />
            <AboutCallToAction
                locale={currentLocale}
                heading={t('About.cta.heading')}
                prompt={t('About.cta.prompt')}
                messageLabel={t('About.cta.message')}
                telegramHref={profile.social.telegram}
                projectsLabel={t('About.cta.projects')}
            />
        </main>
    )
}
