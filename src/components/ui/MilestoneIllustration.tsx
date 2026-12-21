import type {Milestone} from '@/content/roadmap'

const diagrams = {
    fundamentals: (
        <>
            <rect x="52" y="4" width="40" height="16" rx="4" className="stroke-ink" />
            <path d="M72 20V42M28 42V32H116V42" className="stroke-muted" />
            <g className="fill-line stroke-outline" strokeWidth="1">
                <rect x="10" y="42" width="36" height="16" rx="4" />
                <rect x="98" y="42" width="36" height="16" rx="4" />
            </g>
            <rect x="54" y="42" width="36" height="16" rx="4" className="fill-ink" />
        </>
    ),
    production: (
        <>
            <rect x="30" y="10" width="54" height="24" rx="5" className="fill-ink" />
            <path d="M40 18H72M40 25H60" className="stroke-raised" />
            <rect x="60" y="28" width="54" height="24" rx="5" className="fill-canvas stroke-ink" />
            <path d="M70 37H102" className="stroke-ink" />
            <path d="M70 43H92" className="stroke-muted" />
        </>
    ),
    architecture: (
        <>
            <path d="M56 32H96M74 32L90 16H96M74 32L90 48H96" className="stroke-outline" />
            <rect x="24" y="22" width="32" height="20" rx="10" className="fill-ink" />
            <circle cx="46" cy="32" r="5" className="fill-raised" />
            <g className="fill-line stroke-outline" strokeWidth="1">
                <rect x="96" y="8" width="24" height="14" rx="3" />
                <rect x="96" y="25" width="24" height="14" rx="3" />
                <rect x="96" y="42" width="24" height="14" rx="3" />
            </g>
        </>
    )
}

export function MilestoneIllustration({id}: {id: Milestone['id']}) {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 144 64"
            className="h-14 w-32 fill-none lg:h-16 lg:w-36"
            strokeWidth="1.5"
            strokeLinecap="round">
            {diagrams[id]}
        </svg>
    )
}
