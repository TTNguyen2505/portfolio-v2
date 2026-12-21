import {clsx} from 'clsx'
import {RollText} from '@/components/ui/RollText'

const frames = {
    featured: 'h-40 rounded-frame-inner bg-raised md:h-65 lg:h-75',
    dialog: 'h-32 w-full shrink-0 rounded-card bg-panel md:h-40 lg:h-48',
    page: 'min-h-64 rounded-frame bg-panel md:min-h-96'
}

type ProjectPreviewProps = {
    alt: string
    label: string
    variant: keyof typeof frames
    trigger?: 'inView' | 'ready' | 'immediate'
}

export function ProjectPreview({alt, label, variant, trigger = 'inView'}: ProjectPreviewProps) {
    return (
        <div
            role="img"
            aria-label={alt}
            className={clsx(
                'relative flex items-center justify-center overflow-hidden wireframe-hatch',
                frames[variant]
            )}>
            <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 size-full stroke-line"
                preserveAspectRatio="none"
                viewBox="0 0 100 100">
                <path
                    d="M0 0L100 100M100 0L0 100"
                    strokeWidth="0.4"
                    strokeDasharray={variant === 'dialog' ? '2 2' : '2 10'}
                />
            </svg>
            <RollText
                trigger={trigger}
                className={clsx(
                    'preview-label',
                    variant === 'featured' ? 'bg-panel' : 'bg-raised',
                    variant === 'dialog' && 'text-label-compact'
                )}>
                {label}
            </RollText>
        </div>
    )
}
