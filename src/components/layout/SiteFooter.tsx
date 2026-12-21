import {ArrowUp, CornerDownRight} from 'lucide-react'
import {getLocale, getTranslations} from 'next-intl/server'
import {LinkList, type LinkItem} from '@/components/composite/LinkList'
import {Button} from '@/components/ui/Button'
import {Eyebrow} from '@/components/ui/Eyebrow'
import {FooterCopyright} from '@/components/ui/FooterCopyright'
import {FooterLink} from '@/components/ui/FooterLink'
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
            <RollText as="h3" id={id} className="font-mono text-mono-sm text-muted uppercase md:text-label-lg">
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
        <footer id="contact" aria-labelledby="footer-heading" className="page-section overflow-clip bg-panel">
            <div className="col-text mx-auto flex w-full flex-col gap-content">
                <section className="grid grid-cols-[1fr_auto] items-center gap-4 md:items-start md:gap-x-8">
                    <Eyebrow className="justify-self-start">{navigation('contact')}</Eyebrow>
                    <Button scrollTarget="top" variant="secondary" icon={ArrowUp} className="md:row-span-2">
                        {t('backToTop')}
                    </Button>
                    <div className="col-span-full grid max-w-5xl gap-2 md:col-span-1 md:gap-4">
                        <RollText
                            as="h2"
                            id="footer-heading"
                            delay={60}
                            className="text-headline-md text-balance uppercase lg:text-headline-lg">
                            {t('headline')}
                        </RollText>
                        <RollText
                            as="p"
                            delay={140}
                            className="max-w-prose text-body-md text-pretty text-muted md:text-body-lg">
                            {t('invitation')}
                        </RollText>
                    </div>
                </section>

                <div className="grid grid-cols-2 gap-content py-4 font-mono uppercase md:grid-cols-[4fr_3fr_3fr] md:py-6 lg:grid-cols-3 lg:py-8">
                    <section className="col-span-full md:col-span-1" aria-labelledby="footer-identity">
                        <RollText
                            as="h3"
                            id="footer-identity"
                            className="font-mono text-mono-sm text-muted uppercase md:text-label-lg">
                            {t('identity')}
                        </RollText>
                        <div className="mt-2 grid gap-2 text-body-md text-ink md:mt-4 md:text-body-lg">
                            <RollText as="p" delay={40}>
                                {t('role')}
                            </RollText>
                            <p className="flex items-start gap-2">
                                <CornerDownRight
                                    aria-hidden="true"
                                    className="mt-1 size-icon-inline shrink-0 md:size-icon-control"
                                />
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

                <div className="flex flex-col gap-6 pt-4 md:gap-8 md:pt-6">
                    <FooterLink
                        href={`/${locale}`}
                        aria-label={`nathan tran - ${navigation('home')}`}
                        underlineThicknessClass="h-1"
                        className="self-center text-headline-lg leading-compact text-ink md:text-display-lg">
                        nathan tran
                    </FooterLink>
                    <div className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 rounded-frame bg-canvas px-4 py-2 font-mono text-label-md text-muted uppercase md:flex md:flex-wrap md:gap-6 md:rounded-control md:px-8 md:py-4 md:text-label-lg">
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
