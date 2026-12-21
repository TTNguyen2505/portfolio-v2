import {ArrowUp, CornerDownRight} from 'lucide-react'
import Link from 'next/link'
import {getLocale, getTranslations} from 'next-intl/server'
import {FooterCopyright} from '@/components/ui/FooterCopyright'
import {LocalTime} from '@/components/ui/LocalTime'
import {profile} from '@/content/profile'
import {getNavigationItems} from '@/i18n/navigation'

const linkListClassName = 'mt-1 grid gap-x-4 gap-y-1 md:mt-2 md:grid-cols-2 lg:gap-x-6'
const linkClassName = 'inline-flex min-h-6 items-center text-accent-ink no-underline hover:underline'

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
            className="relative isolate grid-page scroll-mt-24 overflow-clip bg-panel wireframe-hatch py-8 md:py-12">
            <svg
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 -z-10 size-110 -translate-1/2 overflow-visible fill-raised/70 stroke-line md:size-170 lg:size-220">
                <circle cx="50%" cy="50%" r="50%" strokeDasharray="4 8" />
            </svg>

            <div className="col-text hero-frame flex flex-col gap-6 md:gap-8">
                <section className="grid grid-cols-[1fr_auto] items-center gap-2 md:items-start md:gap-x-6">
                    <p className="meta-badge justify-self-start bg-canvas text-label-compact">
                        {navigation('contact')}
                    </p>
                    <a
                        href="#top"
                        className="action-base hero-action bg-canvas text-ink hover:bg-raised active:bg-raised md:row-span-2 lg:gap-4">
                        {t('backToTop')}
                        <span className="grid size-5 shrink-0 place-items-center rounded-control bg-raised md:size-6">
                            <ArrowUp aria-hidden="true" size={14} className="md:size-4" />
                        </span>
                    </a>
                    <div className="col-span-full grid max-w-2xl gap-2 md:col-span-1">
                        <h2 id="footer-heading" className="text-title-lg text-balance whitespace-pre-line uppercase">
                            {t('headline')}
                        </h2>
                        <p className="text-body-sm text-pretty text-muted md:max-w-lg lg:max-w-2xl">
                            {t('invitation')}
                        </p>
                    </div>
                </section>

                <div className="grid grid-cols-2 gap-6 py-2 font-mono text-label-compact uppercase md:grid-cols-[4fr_3fr_3fr] md:py-4 lg:grid-cols-3 lg:gap-8 lg:py-6">
                    <section className="col-span-full md:col-span-1" aria-labelledby="footer-identity">
                        <h3 id="footer-identity">{t('identity')}</h3>
                        <div className="mt-1 grid gap-1 text-muted md:mt-2">
                            <p>{t('role')}</p>
                            <p className="flex items-start gap-1">
                                <CornerDownRight aria-hidden="true" size={14} className="shrink-0" />
                                {t('affiliation')}
                            </p>
                            <p>{t('location')}</p>
                        </div>
                    </section>

                    <nav aria-labelledby="footer-navigation">
                        <h3 id="footer-navigation">{t('navigation')}</h3>
                        <ul className={linkListClassName}>
                            {getNavigationItems(locale).map(({id, href}) => (
                                <li key={id}>
                                    <Link href={href} className={linkClassName}>
                                        {navigation(id)}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <nav aria-labelledby="footer-profiles">
                        <h3 id="footer-profiles">{t('profiles')}</h3>
                        <ul className={linkListClassName}>
                            {profileLinks.map(({label, href}) => (
                                <li key={label}>
                                    <a
                                        href={href}
                                        {...(href.startsWith('mailto:') ? {} : {target: '_blank', rel: 'noreferrer'})}
                                        className={linkClassName}>
                                        {label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>

                <div className="flex flex-col gap-4 pt-2 md:gap-6 md:pt-4">
                    <Link
                        href={`/${locale}`}
                        aria-label={`nathan tran - ${navigation('home')}`}
                        className="self-center text-headline-md text-ink md:text-headline-lg">
                        nathan tran
                    </Link>
                    <div className="grid grid-cols-[1fr_auto] items-center gap-x-2 gap-y-1 rounded-xl bg-canvas px-4 py-2 font-mono text-label-compact text-muted uppercase md:flex md:flex-wrap md:gap-4 md:rounded-control md:px-6">
                        <p className="text-ink">
                            <FooterCopyright template={t('copyright', {year: '__YEAR__'})} />
                        </p>
                        <p className="col-start-1 row-start-2" lang={locale === 'en' ? 'vi' : 'en'}>
                            {t('alternateName')}
                        </p>
                        <p className="col-start-2 row-start-1 ml-auto tabular-nums">
                            <span className="hidden md:inline">{t('localTime')} · </span>
                            {t('timeZone')}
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
