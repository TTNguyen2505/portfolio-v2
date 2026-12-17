import Image from 'next/image'
import {getTranslations} from 'next-intl/server'
import {profile} from '@/content/profile'

export async function AboutStory() {
    const t = await getTranslations('About')

    return (
        <section aria-labelledby="about-heading" className="grid-page gap-y-8 bg-panel py-section">
            <div className="col-text lg:col-intro">
                <p className="font-mono text-mono-sm text-muted">{t('eyebrow')}</p>
                <h1 id="about-heading" className="leading-display mt-4 max-w-prose text-display-lg text-pretty">
                    {t('headline')}
                </h1>
                <div className="mt-8 max-w-prose space-y-6 text-body-lg text-muted">
                    <p>{t('storyParagraph1')}</p>
                    <p>{t('storyParagraph2')}</p>
                </div>
            </div>

            <figure className="col-span-full lg:col-portrait lg:ml-4">
                <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-raised">
                    <Image
                        src={profile.portrait || '/portrait-placeholder.svg'}
                        alt={t('portraitAlt')}
                        fill
                        priority
                        sizes="(min-width: 64rem) 40vw, 100vw"
                        className="object-cover"
                    />
                </div>
            </figure>
        </section>
    )
}
