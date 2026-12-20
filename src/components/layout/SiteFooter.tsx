import {ArrowUp, ArrowUpRight} from 'lucide-react'
import Link from 'next/link'
import {getLocale, getTranslations} from 'next-intl/server'
import {profile} from '@/content/profile'
import {FooterCopyright} from '@/components/ui/FooterCopyright'
import {LocalTime} from '@/components/ui/LocalTime'

export async function SiteFooter() {
    const [locale, t] = await Promise.all([getLocale(), getTranslations('Footer')])
    const directoryLabelClassName = 'font-mono text-mono-sm uppercase'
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
            className="relative isolate grid-page scroll-mt-24 overflow-hidden bg-panel wireframe-hatch py-section">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-1/2 z-0 size-136 -translate-x-1/2 -translate-y-1/4 rounded-control border border-dashed border-outline/30 md:size-176 lg:size-224"
            />

            <section className="relative z-10 col-text">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <p className={`${directoryLabelClassName} text-muted`}>{t('contact')}</p>
                    <a href="#top" className="group action-base bg-canvas text-ink hover:bg-raised">
                        {t('backToTop')}
                        <span className="grid size-8 place-items-center rounded-control bg-raised text-accent-ink motion-safe:transition-transform motion-safe:duration-(--motion-lift-duration) motion-safe:ease-state motion-safe:group-hover:-translate-y-1">
                            <ArrowUp aria-hidden="true" size={16} />
                        </span>
                    </a>
                </div>

                <h2 id="footer-heading" className="mt-6 text-headline-lg text-pretty text-ink uppercase">
                    {t('headline')}
                </h2>
                <p className="mt-6 max-w-prose text-body-md text-pretty text-muted">{t('invitation')}</p>
            </section>

            <div className="relative z-10 col-text mt-12 grid grid-cols-1 gap-x-8 gap-y-8 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-3">
                <section className="sm:col-span-2 lg:col-span-1" aria-labelledby="footer-identity">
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
                    <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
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
                    <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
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
                    className="block text-center text-headline-md text-ink lowercase">
                    nathan tran
                </Link>
            </div>

            <div
                className={`relative z-10 col-text mt-8 flex flex-col gap-2 rounded-xl bg-canvas px-4 py-4 ${directoryLabelClassName} text-muted sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-6 lg:rounded-control`}>
                <p>
                    <FooterCopyright template={t('copyright', {year: '__YEAR__'})} />
                </p>
                <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span>{t('localTime')}</span>
                    <span className="text-ink">
                        <LocalTime />
                    </span>
                </p>
            </div>
        </footer>
    )
}
