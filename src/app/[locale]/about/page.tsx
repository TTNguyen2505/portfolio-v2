import type {Metadata} from 'next'
import {getTranslations} from 'next-intl/server'
import {AboutBeyondCode} from '@/components/about/AboutBeyondCode'
import {AboutCallToAction} from '@/components/about/AboutCallToAction'
import {AboutRoadmap} from '@/components/about/AboutRoadmap'
import {AboutStory} from '@/components/about/AboutStory'
import {AboutWorkflow} from '@/components/about/AboutWorkflow'

export async function generateMetadata(): Promise<Metadata> {
    const t = await getTranslations('About')
    return {
        title: t('headline') + ' | Portfolio',
        description: t('storyParagraph1')
    }
}

export default function AboutPage() {
    return (
        <main className="flex-1">
            <AboutStory />
            <AboutWorkflow />
            <AboutRoadmap />
            <AboutBeyondCode />
            <AboutCallToAction />
        </main>
    )
}
