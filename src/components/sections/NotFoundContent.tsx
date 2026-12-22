'use client'

import {ArrowLeft} from 'lucide-react'
import {usePathname} from 'next/navigation'
import {SplashScreenClient} from '@/components/layout/SplashScreenClient'
import {Button} from '@/components/ui/Button'
import {Eyebrow} from '@/components/ui/Eyebrow'
import {ReticleRing} from '@/components/ui/ReticleRing'
import {RollText} from '@/components/ui/RollText'
import en from '@/i18n/messages/en.json'
import vi from '@/i18n/messages/vi.json'

/**
 * Full-height 404 screen mirroring `ProjectsHeader`'s crosshair and radial
 * tick ring composition, preceded by a localized `404` curtain transition.
 */
export function NotFoundContent() {
    const pathname = usePathname() ?? ''
    const isVietnamese = pathname === '/vi' || pathname.startsWith('/vi/')
    const locale = isVietnamese ? 'vi' : 'en'
    const messages = isVietnamese ? vi.NotFound : en.NotFound

    return (
        <>
            <SplashScreenClient message={messages.curtain} />
            <main lang={locale} className="grid-page w-full flex-1 py-4 md:py-6">
                <section
                    id="not-found-header"
                    aria-labelledby="not-found-heading"
                    className="content-frame flex min-h-[calc(100svh-var(--space-12))] flex-col items-center justify-center">
                    <header className="relative grid w-full place-items-center">
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-line"
                        />
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-line"
                        />

                        <ReticleRing className="size-80 md:size-104 lg:size-128" />

                        <div className="relative z-10 col-start-1 row-start-1 flex flex-col items-center gap-4 py-section-inset text-center md:gap-6">
                            <div className="bg-canvas px-2 md:px-4">
                                <Eyebrow trigger="ready" delay={40}>
                                    {messages.eyebrow}
                                </Eyebrow>
                            </div>

                            <RollText
                                as="h1"
                                id="not-found-heading"
                                trigger="ready"
                                delay={120}
                                className="max-w-2xl bg-canvas px-2 text-headline-md leading-compact text-balance text-ink md:px-4 md:text-headline-lg lg:max-w-4xl">
                                {messages.title}
                            </RollText>

                            <div className="bg-canvas px-2 pt-2 md:px-4">
                                <Button href={`/${locale}`} icon={ArrowLeft} iconPosition="start">
                                    {messages.home}
                                </Button>
                            </div>
                        </div>
                    </header>
                </section>
            </main>
        </>
    )
}
