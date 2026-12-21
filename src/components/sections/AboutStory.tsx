import Image from 'next/image'
import styles from './AboutStory.module.css'

type AboutStoryContent = {
    eyebrow: string
    headline: string
    motivation: string
    education: string
    byline: string
    alternateName: string
    alternateLang: string
    workspaceAlt: string
}

function WorkspacePhoto({alt}: {alt: string}) {
    return (
        <div className="relative flex justify-center py-2 md:col-span-6 md:py-4 lg:col-span-7 lg:py-6">
            <svg
                aria-hidden="true"
                viewBox="0 0 560 560"
                className="pointer-events-none absolute top-1/2 left-1/2 size-80 -translate-1/2 fill-none stroke-line md:size-95 lg:size-140">
                <circle cx="280" cy="280" r="250" strokeDasharray="2 10" vectorEffect="non-scaling-stroke" />
                <circle cx="280" cy="280" r="190" strokeDasharray="2 12" vectorEffect="non-scaling-stroke" />
            </svg>
            <figure className="relative h-55 w-full max-w-xl -rotate-1 overflow-hidden rounded-xl bg-panel md:h-75 md:-rotate-2 lg:h-95">
                <Image
                    src="/Image/hero-workspace.jpeg"
                    alt={alt}
                    fill
                    sizes="(min-width: 64rem) 36rem, (min-width: 48rem) 50vw, (min-width: 28rem) 26rem, 100vw"
                    className="object-cover"
                />
            </figure>
        </div>
    )
}

export function AboutStory({content}: {content: AboutStoryContent}) {
    return (
        <section
            id="engineering-story"
            aria-labelledby="about-heading"
            className="grid-page overflow-x-clip py-6 md:py-8 lg:py-12">
            <div className="col-text hero-frame flex flex-col gap-6 md:gap-8">
                <header className="flex max-w-5xl flex-col items-start gap-2 md:gap-4">
                    <p className="meta-badge bg-panel text-label-compact md:py-2">{content.eyebrow}</p>
                    <h1
                        id="about-heading"
                        className="text-headline-lg leading-compact text-balance wrap-anywhere min-[22rem]:max-md:text-display-lg">
                        {content.headline}
                    </h1>
                </header>

                <div className={styles.track}>
                    <div className={`${styles.scene} grid grid-cols-1 items-center gap-6 md:grid-cols-12 lg:gap-8`}>
                        <div className="flex flex-col gap-6 md:col-span-6 lg:col-span-5">
                            <div
                                className={`${styles.story} grid gap-4 text-body-sm text-pretty text-muted lg:text-body-md`}>
                                <p>{content.motivation}</p>
                                <p>{content.education}</p>
                            </div>
                            <div className="flex items-center gap-4 md:pt-1 lg:flex-col lg:items-start lg:gap-2 lg:pt-2 lg:pl-4">
                                <div className="size-16 shrink-0 rounded-control bg-line md:size-20 lg:size-24">
                                    <Image
                                        src="/Image/hero-portrait.png"
                                        alt=""
                                        width={96}
                                        height={96}
                                        className="size-full translate-y-1 rounded-control lg:translate-y-2"
                                    />
                                </div>
                                <div className="flex items-start gap-1 text-body-sm italic lg:gap-2 lg:pl-4">
                                    <svg
                                        aria-hidden="true"
                                        viewBox="0 0 24 24"
                                        className="size-4 shrink-0 fill-none stroke-muted lg:size-5">
                                        <path
                                            d="M18 18C12 17 8 13 7 6M7 6L4 10M7 6L11 9"
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                    <p>
                                        {content.byline}
                                        <span lang={content.alternateLang} className="block text-muted">
                                            ({content.alternateName})
                                        </span>
                                    </p>
                                </div>
                            </div>
                        </div>
                        <WorkspacePhoto alt={content.workspaceAlt} />
                    </div>
                </div>
            </div>
        </section>
    )
}
