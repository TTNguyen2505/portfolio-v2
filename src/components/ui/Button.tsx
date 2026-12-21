import {clsx} from 'clsx'
import type {LucideIcon} from 'lucide-react'
import type {ComponentPropsWithoutRef} from 'react'
import {SiteLink} from './SiteLink'

const styles = {
    primary: {control: 'action-primary', icon: 'bg-raised text-ink'},
    secondary: {control: 'action-secondary', icon: 'bg-panel text-ink'},
    disabled: {control: 'action-base cursor-not-allowed bg-panel text-muted', icon: 'bg-raised'}
}

type ButtonProps = {
    children: string
    variant?: 'primary' | 'secondary'
    icon?: LucideIcon
    iconPosition?: 'start' | 'end'
    className?: string
} & ({href: string | null} | (ComponentPropsWithoutRef<'button'> & {href?: never}))

/** A null destination keeps the action visible as a disabled button until a URL is configured. */
export function Button({
    children,
    variant = 'primary',
    icon: Icon,
    iconPosition = 'end',
    className,
    ...props
}: ButtonProps) {
    const nativeProps = props.href === undefined ? props : {disabled: !props.href}
    const style = styles[nativeProps.disabled ? 'disabled' : variant]
    const classes = clsx(
        style.control,
        'min-h-8 md:min-h-11 md:gap-4 md:py-2',
        !Icon && 'md:px-6',
        Icon && (iconPosition === 'start' ? 'flex-row-reverse pl-2 md:pr-6' : 'pr-2 md:pl-6'),
        className
    )
    const content = (
        <>
            <span className="min-w-0 text-center text-balance wrap-anywhere">{children}</span>
            {Icon && (
                <span
                    aria-hidden="true"
                    className={clsx(
                        'grid size-action-icon-frame shrink-0 place-items-center rounded-control',
                        style.icon
                    )}>
                    <Icon className="size-icon-compact md:size-icon-inline" />
                </span>
            )}
        </>
    )

    if (props.href) {
        return (
            <SiteLink href={props.href} className={classes}>
                {content}
            </SiteLink>
        )
    }

    return (
        <button type="button" {...nativeProps} className={classes}>
            {content}
        </button>
    )
}
