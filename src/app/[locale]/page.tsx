import {ArrowDown, ArrowUpRight} from 'lucide-react'
import type {Metadata} from 'next'
import {getLocale, getTranslations} from 'next-intl/server'
import {FeaturedProjects} from '@/components/sections/FeaturedProjects'
import {HeroShowcaseGallery} from '@/components/sections/HeroShowcaseGallery'
import {TechnicalFoundations} from '@/components/sections/TechnicalFoundations'
import {profile} from '@/content/profile'
import {projects, type Locale} from '@/content/projects'

export async function generateMetadata(): Promise<Metadata> {
    const t = await getTranslations('Home')
    return {title: `${t('greeting')} | Portfolio`, description: t('description')}
}

export default async function Home() {
    const [rawLocale, t] = await Promise.all([getLocale(), getTranslations('Home')])
    const locale: Locale = rawLocale === 'vi' ? 'vi' : 'en'
    const resumeHref = profile.social.resume ?? '#cv'
    const isExternalResume = resumeHref.startsWith('http')

    return (
        <>
            <main className="hero-section mx-auto flex w-full max-w-md flex-1 flex-col items-center px-4 pt-4 pb-8 md:max-w-4xl md:px-6 md:pt-6 md:pb-8 lg:max-w-6xl lg:pt-8 lg:pb-12">
                <section className="hero-intro-section mx-auto mb-8 flex w-full max-w-4xl flex-col items-center gap-4 text-center md:gap-5 lg:gap-4">
                    <div className="hero-eyebrow-badge inline-flex items-center rounded-control bg-panel px-4 py-1.5 md:py-2 lg:py-1.5">
                        <span className="hero-eyebrow-text-mobile font-mono text-[0.6875rem] leading-4 font-medium tracking-[0.05em] text-muted uppercase md:hidden">
                            {t('eyebrowShort')}
                        </span>
                        <span className="hero-eyebrow-text-desktop hidden font-mono text-[0.6875rem] leading-4 font-medium tracking-[0.05em] text-muted uppercase md:inline">
                            {t('eyebrow')}
                        </span>
                    </div>

                    <h1 className="hero-display-headline enter-heading py-1 text-[2rem] leading-compact font-medium tracking-[-0.025em] text-balance text-ink md:text-[3.5rem] lg:text-[4.75rem]">
                        {t('greeting')}
                    </h1>

                    <p className="hero-intro-copy max-w-2xl text-[0.875rem] leading-[1.57] text-pretty text-muted md:text-[1.125rem] md:leading-[1.55]">
                        {t('description')}
                    </p>

                    <div className="hero-action-group flex flex-col items-center gap-2 pt-1 md:flex-row md:flex-wrap md:justify-center md:gap-4 lg:gap-2">
                        <a
                            href="#foundations"
                            className="hero-primary-cta inline-flex max-w-full items-center justify-center gap-2 rounded-control bg-accent py-1.5 pr-2 pl-4 text-[0.8125rem] leading-5 font-medium text-on-accent no-underline transition-colors duration-(--motion-state-duration) ease-state hover:bg-accent-pressed active:bg-accent-pressed motion-reduce:transition-none md:gap-4 md:py-2.5 md:pr-2.5 md:pl-6 md:text-[0.875rem] lg:gap-2 lg:pr-2">
                            <span>{t('ctaPrimary')}</span>
                            <span
                                aria-hidden="true"
                                className="hero-cta-icon-circle inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-raised text-ink md:size-6">
                                <ArrowDown size={14} className="md:size-4" />
                            </span>
                        </a>

                        <a
                            href={resumeHref}
                            {...(isExternalResume ? {target: '_blank', rel: 'noopener noreferrer'} : {})}
                            className="hero-secondary-cta inline-flex max-w-full items-center justify-center gap-2 rounded-control bg-panel py-1.5 pr-2 pl-4 text-[0.8125rem] leading-5 font-medium text-ink no-underline transition-colors duration-(--motion-state-duration) ease-state hover:bg-raised motion-reduce:transition-none md:gap-4 md:py-2.5 md:pr-2.5 md:pl-6 md:text-[0.875rem] lg:gap-2 lg:pr-2">
                            <span>{t('ctaSecondary')}</span>
                            <span
                                aria-hidden="true"
                                className="hero-cta-icon-circle inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-raised text-ink md:size-6">
                                <ArrowUpRight size={14} className="md:size-4" />
                            </span>
                        </a>
                    </div>
                </section>

                <HeroShowcaseGallery
                    galleryLabel={t('galleryLabel')}
                    slides={[
                        {
                            id: 'portrait',
                            src: '/Image/hero-portrait.png',
                            alt: t('gallerySlides.portrait'),
                            fit: 'contain',
                            backdropStyle: '#3e7fb2',
                            buttonLabel: t('gallerySlideLabel', {index: 1})
                        },
                        {
                            id: 'workspace',
                            src: '/Image/hero-workspace.jpeg',
                            alt: t('gallerySlides.workspace'),
                            fit: 'contain',
                            backdropStyle: '#eaeaea',
                            buttonLabel: t('gallerySlideLabel', {index: 2})
                        },
                        {
                            id: 'campus',
                            src: '/Image/hero-campus.jpeg',
                            alt: t('gallerySlides.campus'),
                            fit: 'cover',
                            buttonLabel: t('gallerySlideLabel', {index: 3})
                        }
                    ]}
                    universityTitle={t('universityTitle')}
                    universitySubtitle={t('universitySubtitle')}
                    quoteLabel={t('quoteLabel')}
                    quoteText={t('quoteText')}
                    emailLabel={t('quickContactEmail')}
                    emailHref={`mailto:${profile.email}`}
                    githubLabel={t('quickContactGithub')}
                    githubHref={profile.social.github}
                />
            </main>

            <TechnicalFoundations
                content={{
                    eyebrow: t('foundationsEyebrow'),
                    heading: t('foundationsHeading'),
                    intro: t('foundationsIntro'),
                    figureLabel: t('foundationsFigureLabel'),
                    figureSrc: '/Image/hero-systems.png',
                    pillarParagraph: t('foundationsPillarParagraph'),
                    pillarHeading: t('foundationsPillarHeading')
                }}
            />

            <FeaturedProjects
                locale={locale}
                eyebrow={t('featuredEyebrow')}
                heading={t('featuredHeading')}
                subtitle={t('featuredSubtitle')}
                inspectLabel={t('featuredInspect')}
                viewAllLabel={t('featuredViewAll')}
                previousLabel={t('featuredPrevious')}
                nextLabel={t('featuredNext')}
                projects={projects}
            />
        </>
    )
}
