import {cn} from '@/lib/utils'

type ProjectPreviewFrameProps = {
    label: string
    alt?: string
    showCrosshairs?: boolean
    labelSurfaceClassName?: string
    className?: string
}

/**
 * Renders a wireframe placeholder preview frame for a project visual.
 */
export function ProjectPreviewFrame({
    label,
    alt,
    showCrosshairs = true,
    labelSurfaceClassName = 'bg-raised',
    className
}: ProjectPreviewFrameProps) {
    return (
        <div
            role={alt ? 'img' : undefined}
            aria-label={alt}
            aria-hidden={alt ? undefined : true}
            className={cn(
                'relative flex items-center justify-center overflow-hidden bg-panel wireframe-hatch',
                className
            )}>
            <span className={cn('preview-label', labelSurfaceClassName)}>{label}</span>
            {showCrosshairs && (
                <svg
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full text-line"
                    preserveAspectRatio="none"
                    viewBox="0 0 100 100">
                    <line
                        x1="0"
                        y1="0"
                        x2="100"
                        y2="100"
                        stroke="currentColor"
                        strokeWidth="0.4"
                        strokeDasharray="2 10"
                    />
                    <line
                        x1="100"
                        y1="0"
                        x2="0"
                        y2="100"
                        stroke="currentColor"
                        strokeWidth="0.4"
                        strokeDasharray="2 10"
                    />
                </svg>
            )}
        </div>
    )
}
