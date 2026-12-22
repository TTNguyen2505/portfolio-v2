import {ArrowDown, ArrowUpRight} from 'lucide-react'
import type {Metadata} from 'next'
import {getLocale, getTranslations} from 'next-intl/server'
import {HeroShowcaseGallery} from '@/components/sections/HeroShowcaseGallery'
import {TechnicalFoundations} from '@/components/sections/TechnicalFoundations'
import {FeaturedProjects} from '@/components/sections/FeaturedProjects'
import {Button} from '@/components/ui/Button'
import {Eyebrow} from '@/components/ui/Eyebrow'
import {RollText} from '@/components/ui/RollText'
import {profile} from '@/content/profile'
import {getFeaturedProjects, type Locale} from '@/content/projects'
import {createPageMetadata} from '@/lib/metadata'

export async function generateMetadata(): Promise<Metadata> {
    const [locale, t] = await Promise.all([getLocale(), getTranslations()])
    return createPageMetadata({
        locale,
        pathname: '',
        title: `${t('Home.greeting')} | Portfolio`,
        description: t('Home.description'),
        siteName: t('Navigation.brand')
    })
}

export default async function Home() {
    const [locale, t] = await Promise.all([getLocale(), getTranslations('Home')])
    const projectLocale = locale as Locale

    return (
        <>
            <main className="hero-section grid-page w-full flex-1 gap-y-content pt-4 pb-section-inset md:pt-6 lg:pt-8">
                <section
                    id="about"
                    className="hero-intro-section content-frame flex flex-col items-center gap-4 text-center md:gap-2 lg:gap-1">
                    <Eyebrow
                        trigger="ready"
                        delay={40}
                        compactChildren={t('eyebrowShort')}
                        className="hero-eyebrow-badge">
                        {t('eyebrow')}
                    </Eyebrow>

                    <RollText
                        as="h1"
                        trigger="ready"
                        delay={120}
                        className="hero-display-headline max-w-5xl py-2 text-headline-md leading-compact text-balance text-ink md:text-headline-lg">
                        {t('greeting')}
                    </RollText>

                    <RollText
                        as="p"
                        trigger="ready"
                        delay={240}
                        className="hero-intro-copy max-w-prose text-body-sm text-pretty text-muted md:text-body-md">
                        {t('description')}
                    </RollText>

                    <div className="hero-action-group flex flex-wrap items-center justify-center gap-4 pt-4 md:gap-6 md:pt-8 lg:gap-8 lg:pt-12">
                        <Button scrollTarget="foundations" icon={ArrowDown} className="hero-primary-cta">
                            {t('ctaPrimary')}
                        </Button>
                        <Button
                            href={profile.social.resume}
                            variant="secondary"
                            icon={ArrowUpRight}
                            className="hero-secondary-cta">
                            {t('ctaSecondary')}
                        </Button>
                    </div>
                </section>

                <HeroShowcaseGallery
                    galleryLabel={t('galleryLabel')}
                    dragLabel={t('galleryDrag')}
                    slides={[
                        {
                            id: 'portrait',
                            src: '/Image/avatar-vector.svg',
                            alt: t('gallerySlides.portrait'),
                            fit: 'cover',
                            buttonLabel: t('gallerySlideLabel', {index: 1})
                        },
                        {
                            id: 'workspace',
                            src: '/Image/hero-workspace.webp',
                            alt: t('gallerySlides.workspace'),
                            fit: 'cover',
                            buttonLabel: t('gallerySlideLabel', {index: 2})
                        },
                        {
                            id: 'campus',
                            src: '/Image/hero-campus.webp',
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
                    telegramLabel={t('quickContactTelegram')}
                    telegramHref={profile.social.telegram}
                />
            </main>

            <TechnicalFoundations
                content={{
                    eyebrow: t('foundationsEyebrow'),
                    heading: t('foundationsHeading'),
                    intro: t('foundationsIntro'),
                    pillars: [
                        {
                            id: 'systems',
                            heading: t('foundationsPillars.systems.heading'),
                            paragraph: t('foundationsPillars.systems.paragraph'),
                            figureLabel: t('foundationsPillars.systems.figureLabel'),
                            figureSrc: '/Image/hero-systems.png'
                        },
                        {
                            id: 'architecture',
                            heading: t('foundationsPillars.architecture.heading'),
                            paragraph: t('foundationsPillars.architecture.paragraph'),
                            figureLabel: t('foundationsPillars.architecture.figureLabel'),
                            figureSrc: '/Image/hero-architecture.jpg'
                        },
                        {
                            id: 'applications',
                            heading: t('foundationsPillars.applications.heading'),
                            paragraph: t('foundationsPillars.applications.paragraph'),
                            figureLabel: t('foundationsPillars.applications.figureLabel'),
                            figureSrc: '/Image/hero-applications.jpg'
                        }
                    ]
                }}
            />
            <FeaturedProjects
                locale={projectLocale}
                eyebrow={t('featuredEyebrow')}
                heading={t('featuredHeading')}
                subtitle={t('featuredSubtitle')}
                viewAllLabel={t('featuredViewAll')}
                dragLabel={t('galleryDrag')}
                projects={getFeaturedProjects(projectLocale)}
            />
        </>
    )
}
