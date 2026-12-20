import Link from 'next/link'
import {ArrowRight} from 'lucide-react'

type ProjectCtaSectionProps = {
    heading: string
    prompt: string
    primaryLabel: string
    primaryHref: string
    secondaryLabel?: string
    secondaryHref?: string
}

/**
 * Call-to-action panel inviting readers to connect or continue browsing projects.
 */
export function ProjectCtaSection({
    heading,
    prompt,
    primaryLabel,
    primaryHref,
    secondaryLabel,
    secondaryHref
}: ProjectCtaSectionProps) {
    return (
        <section className="flex w-full flex-col items-center gap-6 rounded-card bg-panel p-card text-center">
            <h2 className="text-headline-md text-balance">{heading}</h2>
            <p className="max-w-prose text-body-md text-pretty text-muted">{prompt}</p>
            <div className="flex flex-wrap items-center justify-center gap-4">
                <Link href={primaryHref} className="action-primary">
                    {primaryLabel}
                    <ArrowRight aria-hidden="true" size={20} />
                </Link>
                {secondaryLabel && secondaryHref && (
                    <Link href={secondaryHref} className="action-secondary">
                        {secondaryLabel}
                        <ArrowRight aria-hidden="true" size={20} />
                    </Link>
                )}
            </div>
        </section>
    )
}
