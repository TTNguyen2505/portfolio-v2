import type {Metadata} from 'next'
import {getTranslations} from 'next-intl/server'
import {HomeFeaturedProjects} from '@/components/home/HomeFeaturedProjects'
import {HomeFoundations} from '@/components/home/HomeFoundations'
import {HomeHero} from '@/components/home/HomeHero'

export async function generateMetadata(): Promise<Metadata> {
    const t = await getTranslations('Home.hero')
    return {title: `${t('headline')} | Portfolio`, description: t('intro')}
}

export default function Home() {
    return (
        <main className="flex-1">
            <HomeHero />
            <HomeFoundations />
            <HomeFeaturedProjects />
        </main>
    )
}
