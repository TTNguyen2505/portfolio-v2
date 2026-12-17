import {ArrowUpRight} from 'lucide-react'
import {getTranslations} from 'next-intl/server'
import {profile} from '@/content/profile'
import {Link} from '@/i18n/navigation'

export async function SiteFooter() {
    const [t, navigation] = await Promise.all([getTranslations('Footer'), getTranslations('Navigation')])

    return (
        <footer id="contact" className="mt-section grid-page bg-panel">
            <div className="col-text grid gap-12 py-section">
                <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
                    <div className="max-w-prose">
                        <p className="font-mono text-mono-sm text-muted">{t('eyebrow')}</p>
                        <h2 className="mt-4 text-headline-lg">{t('heading')}</h2>
                        <p className="mt-4 text-body-lg text-muted">{t('invitation')}</p>
                    </div>
                    <a href="#top" className="text-label-md text-accent-ink underline underline-offset-4">
                        {t('backToTop')}
                    </a>
                </div>

                <div className="grid gap-8 border-y border-line py-8 sm:grid-cols-2 lg:grid-cols-3">
                    <section aria-labelledby="footer-direct-contact">
                        <h3 id="footer-direct-contact" className="text-title-lg">
                            {t('email')}
                        </h3>
                        <a
                            className="mt-3 inline-flex items-center gap-2 text-accent-ink"
                            href={'mailto:' + profile.email}>
                            {profile.email}
                            <ArrowUpRight aria-hidden="true" size={16} />
                        </a>
                        {profile.telegram && (
                            <a
                                className="mt-3 flex items-center gap-2 text-accent-ink"
                                href={profile.telegram}
                                target="_blank"
                                rel="noreferrer">
                                {t('telegramAction')}
                                <ArrowUpRight aria-hidden="true" size={16} />
                            </a>
                        )}
                        {profile.resume && (
                            <a
                                className="mt-3 flex items-center gap-2 text-accent-ink"
                                href={profile.resume}
                                target="_blank"
                                rel="noreferrer">
                                {t('resumeAction')}
                                <ArrowUpRight aria-hidden="true" size={16} />
                            </a>
                        )}
                    </section>

                    <section aria-labelledby="footer-identity">
                        <h3 id="footer-identity" className="text-title-lg">
                            {t('name')}
                        </h3>
                        <p className="mt-3 text-muted">{t('role')}</p>
                        <p className="mt-1 text-muted">{t('affiliation')}</p>
                        <p className="mt-1 text-muted">{t('location')}</p>
                    </section>

                    <div className="grid grid-cols-2 gap-6">
                        <nav aria-labelledby="footer-navigation">
                            <h3 id="footer-navigation" className="text-label-md">
                                {t('navigation')}
                            </h3>
                            <ul className="mt-3 space-y-2">
                                <li>
                                    <Link href="/" className="text-accent-ink underline underline-offset-4">
                                        {navigation('home')}
                                    </Link>
                                </li>
                                <li>
                                    <span aria-disabled="true" className="text-muted">
                                        {navigation('projects')}
                                    </span>
                                    {/* TODO: Link to /[locale]/projects when the Projects route exists. */}
                                </li>
                                <li>
                                    <Link href="/about" className="text-accent-ink underline underline-offset-4">
                                        {navigation('about')}
                                    </Link>
                                </li>
                            </ul>
                        </nav>

                        <nav aria-labelledby="footer-profiles">
                            <h3 id="footer-profiles" className="text-label-md">
                                {t('profiles')}
                            </h3>
                            <ul className="mt-3 space-y-2">
                                {profile.github && (
                                    <li>
                                        <a
                                            href={profile.github}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-accent-ink underline underline-offset-4">
                                            {t('github')}
                                        </a>
                                    </li>
                                )}
                                {profile.telegram && (
                                    <li>
                                        <a
                                            href={profile.telegram}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-accent-ink underline underline-offset-4">
                                            {t('telegram')}
                                        </a>
                                    </li>
                                )}
                                <li>
                                    <a
                                        href={'mailto:' + profile.email}
                                        className="text-accent-ink underline underline-offset-4">
                                        {t('email')}
                                    </a>
                                </li>
                                {profile.resume && (
                                    <li>
                                        <a
                                            href={profile.resume}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-accent-ink underline underline-offset-4">
                                            {t('resume')}
                                        </a>
                                    </li>
                                )}
                            </ul>
                        </nav>
                    </div>
                </div>

                <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <p className="text-headline-md lowercase">{t('wordmark')}</p>
                        <p className="mt-2 text-label-sm text-muted">{t('copyright')}</p>
                    </div>
                    <p className="text-label-sm text-muted">{t('localTime')}</p>
                </div>
            </div>
        </footer>
    )
}
