import {ArrowDown, ArrowUpRight} from 'lucide-react'
import type {Metadata} from 'next'
import {getLocale, getTranslations} from 'next-intl/server'
import {HeroShowcaseGallery} from '@/components/sections/HeroShowcaseGallery'
import {TechnicalFoundations} from '@/components/sections/TechnicalFoundations'
import {FeaturedProjects} from '@/components/sections/FeaturedProjects'
import {profile} from '@/content/profile'
import {projects, type Locale} from '@/content/projects'

export async function generateMetadata(): Promise<Metadata> {
    const t = await getTranslations('Home')
    return {title: `${t('greeting')} | Portfolio`, description: t('description')}
}

export default async function Home() {
    const [locale, t] = await Promise.all([getLocale(), getTranslations('Home')])
    const resumeHref = profile.social.resume ?? '#cv'
    const isExternalResume = resumeHref.startsWith('http')

    return (
        <>
            <main className="hero-section grid-page w-full flex-1 gap-y-8 pt-4 pb-8 md:pt-6 lg:pt-8 lg:pb-12">
                <section
                    id="about"
                    className="hero-intro-section col-text hero-frame flex scroll-mt-24 flex-col items-center gap-4 text-center md:gap-2 lg:gap-1">
                    <div className="hero-eyebrow-badge meta-badge bg-panel px-2 text-label-compact text-balance md:px-4 md:py-2 lg:py-1">
                        <span className="hero-eyebrow-text-mobile md:hidden">{t('eyebrowShort')}</span>
                        <span className="hero-eyebrow-text-desktop hidden md:inline">{t('eyebrow')}</span>
                    </div>

                    <h1 className="hero-display-headline enter-heading max-w-180 py-2 text-headline-md leading-compact text-balance text-ink md:text-headline-lg">
                        {t('greeting')}
                    </h1>

                    <p className="hero-intro-copy max-w-2xl text-body-sm text-pretty text-muted md:text-body-md">
                        {t('description')}
                    </p>

                    <div className="hero-action-group flex flex-wrap items-center justify-center gap-2 pt-1 md:gap-4 md:pt-4 lg:gap-2 lg:pt-2">
                        <a href="#foundations" className="hero-primary-cta action-primary hero-action">
                            <span>{t('ctaPrimary')}</span>
                            <span
                                aria-hidden="true"
                                className="hero-cta-icon-circle inline-flex size-5 shrink-0 items-center justify-center rounded-control bg-raised text-ink md:size-6">
                                <ArrowDown size={14} className="md:size-4" />
                            </span>
                        </a>

                        <a
                            href={resumeHref}
                            {...(isExternalResume ? {target: '_blank', rel: 'noopener noreferrer'} : {})}
                            className="hero-secondary-cta action-base hero-action bg-panel text-ink hover:bg-raised active:bg-raised">
                            <span>{t('ctaSecondary')}</span>
                            <span
                                aria-hidden="true"
                                className="hero-cta-icon-circle inline-flex size-5 shrink-0 items-center justify-center rounded-control bg-raised text-ink md:size-6">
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
                            buttonLabel: t('gallerySlideLabel', {index: 1})
                        },
                        {
                            id: 'workspace',
                            src: '/Image/hero-workspace.jpeg',
                            alt: t('gallerySlides.workspace'),
                            fit: 'contain',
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
