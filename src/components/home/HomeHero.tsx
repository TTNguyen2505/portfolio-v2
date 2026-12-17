import {ArrowUpRight, Mail} from 'lucide-react'
import Image from 'next/image'
import {getTranslations} from 'next-intl/server'
import {profile} from '@/content/profile'

export async function HomeHero() {
    const t = await getTranslations('Home.hero')

    return (
        <section aria-labelledby="home-heading" className="grid-page gap-y-10 py-section lg:items-center">
            <div className="col-text lg:col-intro">
                <p className="font-mono text-mono-sm text-muted">{t('eyebrow')}</p>
                <h1 id="home-heading" className="mt-4 text-display-lg text-pretty">
                    {t('headline')}
                </h1>
                <p className="mt-6 max-w-prose text-body-lg text-muted">{t('intro')}</p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                    <a href="#foundations" className="action-primary">
                        {t('scrollAction')}
                    </a>
                    {profile.resume && (
                        <a
                            href={profile.resume}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex min-h-12 items-center gap-2 rounded-control border border-line bg-raised px-5 py-3 text-label-md text-ink hover:bg-panel">
                            {t('resumeAction')}
                        </a>
                    )}
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-[auto_minmax(0,1fr)]">
                    <div className="rounded-card bg-panel px-5 py-4">
                        <p className="text-title-lg">{t('universityTitle')}</p>
                        <p className="mt-1 text-body-md text-muted">{t('universitySubtitle')}</p>
                    </div>
                    <blockquote className="rounded-card bg-raised p-card">
                        <p className="font-mono text-mono-sm text-muted">{t('quoteLabel')}</p>
                        <p className="mt-3 text-body-md">{t('quote')}</p>
                    </blockquote>
                </div>

                <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                    <li>
                        <a
                            href={'mailto:' + profile.email}
                            className="inline-flex min-h-10 items-center gap-2 text-accent-ink underline underline-offset-4">
                            <Mail aria-hidden="true" size={18} />
                            {t('email')}
                        </a>
                    </li>
                    {profile.github && (
                        <li>
                            <a
                                href={profile.github}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex min-h-10 items-center gap-2 text-accent-ink underline underline-offset-4">
                                {t('github')}
                                <ArrowUpRight aria-hidden="true" size={16} />
                            </a>
                        </li>
                    )}
                </ul>
            </div>

            <div className="col-span-full grid grid-cols-2 gap-4 lg:col-portrait lg:ml-4">
                <figure className="col-span-2 sm:col-span-1 sm:row-span-2">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-panel">
                        <Image
                            src={profile.portrait || '/portrait-placeholder.svg'}
                            alt={t('portraitAlt')}
                            fill
                            preload
                            sizes="(min-width: 64rem) 30vw, (min-width: 40rem) 44vw, 100vw"
                            className="object-cover"
                        />
                    </div>
                </figure>
                <figure>
                    <div className="relative aspect-[3/2] overflow-hidden rounded-card bg-panel">
                        <Image
                            src={profile.workspaceImagePath || '/workspace-placeholder.svg'}
                            alt={t('workspaceAlt')}
                            fill
                            sizes="(min-width: 64rem) 20vw, (min-width: 40rem) 44vw, 50vw"
                            className="object-cover"
                        />
                    </div>
                </figure>
                <figure>
                    <div className="relative aspect-[3/2] overflow-hidden rounded-card bg-panel">
                        <Image
                            src={profile.campusImagePath || '/campus-placeholder.svg'}
                            alt={t('campusAlt')}
                            fill
                            sizes="(min-width: 64rem) 20vw, (min-width: 40rem) 44vw, 50vw"
                            className="object-cover"
                        />
                    </div>
                </figure>
            </div>
        </section>
    )
}
