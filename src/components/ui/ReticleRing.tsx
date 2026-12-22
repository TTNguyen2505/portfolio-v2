import {cn} from '@/lib/utils'

/**
 * Decorative double dashed radial tick ring shared by ProjectsHeader and the 404 view.
 */
export function ReticleRing({className}: {className?: string}) {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 384 384"
            className={cn(
                'pointer-events-none col-start-1 row-start-1 size-64 fill-none text-line md:size-84 lg:size-96',
                className
            )}>
            <circle
                cx="192"
                cy="192"
                r="176"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="2 14"
                vectorEffect="non-scaling-stroke"
            />
            <circle
                cx="192"
                cy="192"
                r="158"
                stroke="currentColor"
                strokeWidth="6"
                strokeDasharray="1 18"
                vectorEffect="non-scaling-stroke"
            />
        </svg>
    )
}
