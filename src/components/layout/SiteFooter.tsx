import {ArrowUp, ArrowUpRight} from 'lucide-react'
import Link from 'next/link'
import {getLocale, getTranslations} from 'next-intl/server'
import {profile} from '@/content/profile'
import {FooterCopyright} from '@/components/ui/FooterCopyright'
import {LocalTime} from '@/components/ui/LocalTime'

export async function SiteFooter() {
    const [locale, t] = await Promise.all([getLocale(), getTranslations('Footer')])
    const directoryLabelClassName = 'font-mono text-[0.75rem] leading-5 tracking-[0.04em] uppercase'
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
            className="relative isolate grid-page scroll-mt-24 overflow-hidden bg-panel wireframe-hatch py-12 md:py-20 lg:py-24">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-1/2 z-0 size-[34rem] -translate-x-1/2 -translate-y-1/4 rounded-full border border-dashed border-outline/30 md:size-[44rem] lg:size-[56rem]"
            />

            <section className="relative z-10 col-text">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <p className={`${directoryLabelClassName} text-muted`}>{t('contact')}</p>
                    <a
                        href="#top"
                        className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-canvas px-5 text-[0.875rem] leading-5 text-ink transition-colors hover:bg-raised focus-visible:outline-offset-4 motion-reduce:transition-none">
                        {t('backToTop')}
                        <span className="grid size-8 place-items-center rounded-full bg-raised text-accent-ink transition-transform group-hover:-translate-y-0.5">
                            <ArrowUp aria-hidden="true" size={16} />
                        </span>
                    </a>
                </div>

                <h2 id="footer-heading" className="mt-6 max-w-5xl text-title-lg text-pretty text-ink uppercase">
                    {t('headline')}
                </h2>
                <p className="mt-6 max-w-prose text-body-md text-pretty text-muted">{t('invitation')}</p>
            </section>

            <div className="relative z-10 col-text mt-12 grid grid-cols-1 gap-x-8 gap-y-10 border-t border-line pt-8 sm:grid-cols-2 md:grid-cols-3">
                <section className="sm:col-span-2 md:col-span-1" aria-labelledby="footer-identity">
                    <h3 id="footer-identity" className={`${directoryLabelClassName} text-ink`}>
                        {t('identity')}
                    </h3>
                    <p className={`mt-2 ${directoryLabelClassName} text-muted`}>{t('role')}</p>
                    <p className={`mt-4 ${directoryLabelClassName} text-muted`}>{t('affiliation')}</p>
                    <p className={`mt-2 ${directoryLabelClassName} text-muted`}>{t('location')}</p>
                </section>

                <nav aria-labelledby="footer-navigation">
                    <h3 id="footer-navigation" className={`${directoryLabelClassName} text-muted`}>
                        {t('navigation')}
                    </h3>
                    <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2">
                        <li>
                            <Link
                                href={`/${locale}`}
                                className={`${directoryLabelClassName} text-accent-ink hover:underline`}>
                                {t('home')}
                                <ArrowUpRight aria-hidden="true" className="ml-1 inline" size={14} />
                            </Link>
                        </li>
                        <li>
                            <Link
                                href={`/${locale}#foundations`}
                                className={`${directoryLabelClassName} text-accent-ink hover:underline`}>
                                {t('foundations')}
                                <ArrowUpRight aria-hidden="true" className="ml-1 inline" size={14} />
                            </Link>
                        </li>
                        <li>
                            <a href="#contact" className={`${directoryLabelClassName} text-accent-ink hover:underline`}>
                                {t('contactLink')}
                            </a>
                        </li>
                    </ul>
                </nav>

                <nav aria-labelledby="footer-profiles">
                    <h3 id="footer-profiles" className={`${directoryLabelClassName} text-muted`}>
                        {t('profiles')}
                    </h3>
                    <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2">
                        {profileLinks.map(({label, href}) => (
                            <li key={label}>
                                <a
                                    href={href}
                                    {...(href.startsWith('mailto:') ? {} : {target: '_blank', rel: 'noreferrer'})}
                                    className={`${directoryLabelClassName} text-accent-ink hover:underline`}>
                                    {label}
                                    {!href.startsWith('mailto:') && (
                                        <ArrowUpRight aria-hidden="true" className="ml-1 inline" size={14} />
                                    )}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>

            <div className="relative z-10 col-text mt-12">
                <Link
                    href={`/${locale}`}
                    aria-label={`nathan tran — ${t('home')}`}
                    className="block text-center text-[2rem] leading-[1.2] font-medium tracking-[-0.025em] text-ink lowercase md:text-[clamp(2rem,4vw,3rem)] lg:text-[clamp(3rem,5vw,5rem)]">
                    nathan tran
                </Link>
            </div>

            <div
                className={`relative z-10 col-text mt-8 flex flex-col gap-3 rounded-full bg-canvas px-5 py-4 ${directoryLabelClassName} text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6`}>
                <p>
                    <FooterCopyright template={t('copyright', {year: '__YEAR__'})} />
                </p>
                <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span>{t('localTime')}</span>
                    <span className="font-mono text-mono-sm text-ink">
                        <LocalTime />
                    </span>
                </p>
            </div>
        </footer>
    )
}
