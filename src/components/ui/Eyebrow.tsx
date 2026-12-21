import {clsx} from 'clsx'
import {RollText, type RollTextProps} from './RollText'

export type EyebrowProps = {
    children: string
    /** Optional shorter copy shown below the `md` breakpoint to avoid awkward wrapping. */
    compactChildren?: string
    trigger?: RollTextProps['trigger']
    delay?: number
    className?: string
}

/**
 * Single-variant inverted charcoal eyebrow badge matching the site's floating
 * navigation and primary action tokens. Wraps `RollText` inside a `<p>` so
 * flexbox alignment never collapses word spaces.
 */
export function Eyebrow({children, compactChildren, trigger = 'inView', delay = 0, className}: EyebrowProps) {
    return (
        <p
            className={clsx(
                'inline-flex items-center rounded-control bg-inverse px-4 py-1 font-mono text-label-compact text-balance text-on-inverse uppercase md:text-mono-sm',
                className
            )}>
            {compactChildren ? (
                <>
                    <RollText trigger={trigger} delay={delay} className="md:hidden">
                        {compactChildren}
                    </RollText>
                    <RollText trigger={trigger} delay={delay} className="hidden md:inline">
                        {children}
                    </RollText>
                </>
            ) : (
                <RollText trigger={trigger} delay={delay}>
                    {children}
                </RollText>
            )}
        </p>
    )
}
