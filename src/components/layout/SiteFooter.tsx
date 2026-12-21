import {ArrowUp, CornerDownRight} from 'lucide-react'
import Link from 'next/link'
import {getLocale, getTranslations} from 'next-intl/server'
import {LinkList, type LinkItem} from '@/components/composite/LinkList'
import {Button} from '@/components/ui/Button'
import {FooterCopyright} from '@/components/ui/FooterCopyright'
import {LocalTime} from '@/components/ui/LocalTime'
import {RollText} from '@/components/ui/RollText'
import {profile} from '@/content/profile'
import {getNavigationItems} from '@/i18n/navigation'

type FooterDirectoryProps = {
    id: string
    heading: string
    items: LinkItem[]
}

function FooterDirectory({id, heading, items}: FooterDirectoryProps) {
    return (
        <nav aria-labelledby={id}>
            <RollText as="h3" id={id}>
                {heading}
            </RollText>
            <LinkList variant="footer" items={items} />
        </nav>
    )
}

export async function SiteFooter() {
    const [locale, t, navigation] = await Promise.all([
        getLocale(),
        getTranslations('Footer'),
        getTranslations('Navigation')
    ])
    const profileLinks = [
        {label: t('email'), href: `mailto:${profile.email}`},
        {label: t('github'), href: profile.social.github},
        ...(profile.social.telegram ? [{label: t('telegram'), href: profile.social.telegram}] : []),
        ...(profile.social.resume ? [{label: t('resume'), href: profile.social.resume}] : [])
    ]

    return (
        <footer
            id="contact"
            aria-labelledby="footer-heading"
            className="relative isolate page-section overflow-clip bg-panel wireframe-hatch">
            <svg
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 -z-10 size-110 -translate-1/2 overflow-visible fill-raised/70 stroke-line md:size-170 lg:size-220">
                <circle cx="50%" cy="50%" r="50%" strokeDasharray="4 8" />
            </svg>

            <div className="content-frame flex flex-col gap-content">
                <section className="grid grid-cols-[1fr_auto] items-center gap-2 md:items-start md:gap-x-6">
                    <RollText as="p" className="meta-badge justify-self-start bg-canvas text-label-compact">
                        {navigation('contact')}
                    </RollText>
                    <Button scrollTarget="top" variant="secondary" icon={ArrowUp} className="md:row-span-2">
                        {t('backToTop')}
                    </Button>
                    <div className="col-span-full grid max-w-prose gap-2 md:col-span-1">
                        <RollText
                            as="h2"
                            id="footer-heading"
                            delay={60}
                            className="text-title-lg text-balance uppercase">
                            {t('headline')}
                        </RollText>
                        <RollText
                            as="p"
                            delay={140}
                            className="text-body-sm text-pretty text-muted md:max-w-lg lg:max-w-prose">
                            {t('invitation')}
                        </RollText>
                    </div>
                </section>

                <div className="grid grid-cols-2 gap-content py-2 font-mono text-label-compact uppercase md:grid-cols-[4fr_3fr_3fr] md:py-4 lg:grid-cols-3 lg:py-6">
                    <section className="col-span-full md:col-span-1" aria-labelledby="footer-identity">
                        <RollText as="h3" id="footer-identity">
                            {t('identity')}
                        </RollText>
                        <div className="mt-1 grid gap-1 text-muted md:mt-2">
                            <RollText as="p" delay={40}>
                                {t('role')}
                            </RollText>
                            <p className="flex items-start gap-1">
                                <CornerDownRight aria-hidden="true" className="size-icon-compact shrink-0" />
                                <RollText delay={80}>{t('affiliation')}</RollText>
                            </p>
                            <RollText as="p" delay={120}>
                                {t('location')}
                            </RollText>
                        </div>
                    </section>

                    <FooterDirectory
                        id="footer-navigation"
                        heading={t('navigation')}
                        items={getNavigationItems(locale, navigation)}
                    />
                    <FooterDirectory id="footer-profiles" heading={t('profiles')} items={profileLinks} />
                </div>

                <div className="flex flex-col gap-4 pt-2 md:gap-6 md:pt-4">
                    <Link
                        href={`/${locale}`}
                        aria-label={`nathan tran - ${navigation('home')}`}
                        className="self-center text-headline-md text-ink md:text-headline-lg">
                        <RollText>nathan tran</RollText>
                    </Link>
                    <div className="grid grid-cols-[1fr_auto] items-center gap-x-2 gap-y-1 rounded-frame bg-canvas px-4 py-2 font-mono text-label-compact text-muted uppercase md:flex md:flex-wrap md:gap-4 md:rounded-control md:px-6">
                        <p className="text-ink">
                            <FooterCopyright template={t('copyright', {year: '__YEAR__'})} />
                        </p>
                        <RollText as="p" className="col-start-1 row-start-2" lang={locale === 'en' ? 'vi' : 'en'}>
                            {t('alternateName')}
                        </RollText>
                        <p className="col-start-2 row-start-1 ml-auto tabular-nums">
                            <RollText className="hidden md:inline">{`${t('localTime')} ·`}</RollText>
                            <span className="hidden md:inline"> </span>
                            <RollText>{t('timeZone')}</RollText>
                            <span className="ml-2 hidden text-ink md:inline">
                                <LocalTime />
                            </span>
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    )
}
