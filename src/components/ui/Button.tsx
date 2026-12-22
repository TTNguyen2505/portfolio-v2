import {clsx} from 'clsx'
import {
    ArrowDown,
    ArrowDownLeft,
    ArrowDownRight,
    ArrowLeft,
    ArrowRight,
    ArrowUp,
    ArrowUpLeft,
    ArrowUpRight,
    type LucideIcon
} from 'lucide-react'
import type {CSSProperties, ComponentPropsWithoutRef} from 'react'
import {CurtainAction} from './HoverCurtain'

const styles = {
    primary: {
        control:
            'cursor-pointer bg-inverse text-on-inverse transition-colors duration-(--motion-curtain-duration) ease-curtain data-[hovered=true]:text-on-accent active:bg-inverse-pressed motion-reduce:transition-none',
        icon: 'bg-raised text-ink'
    },
    secondary: {
        control:
            'cursor-pointer bg-raised text-ink transition-colors duration-(--motion-curtain-duration) ease-curtain data-[hovered=true]:text-on-accent active:bg-panel motion-reduce:transition-none',
        icon: 'bg-panel text-ink transition-colors duration-(--motion-curtain-duration) ease-curtain group-data-[hovered=true]:bg-raised group-data-[hovered=true]:text-ink motion-reduce:transition-none'
    },
    disabled: {
        control: 'cursor-not-allowed bg-panel text-muted',
        icon: 'bg-raised text-muted'
    }
}

type RollMotion = {
    exitTo: string
    enterFrom: string
}

const DEFAULT_ROLL_MOTION: RollMotion = {
    exitTo: 'group-data-[hovered=true]:translate-y-full',
    enterFrom: '-translate-y-full'
}

const ICON_ROLL_MOTIONS = new Map<LucideIcon, RollMotion>([
    [ArrowRight, {exitTo: 'group-data-[hovered=true]:translate-x-full', enterFrom: '-translate-x-full'}],
    [ArrowLeft, {exitTo: 'group-data-[hovered=true]:-translate-x-full', enterFrom: 'translate-x-full'}],
    [ArrowUp, {exitTo: 'group-data-[hovered=true]:-translate-y-full', enterFrom: 'translate-y-full'}],
    [ArrowDown, {exitTo: 'group-data-[hovered=true]:translate-y-full', enterFrom: '-translate-y-full'}],
    [
        ArrowUpRight,
        {
            exitTo: 'group-data-[hovered=true]:translate-x-full group-data-[hovered=true]:-translate-y-full',
            enterFrom: '-translate-x-full translate-y-full'
        }
    ],
    [
        ArrowUpLeft,
        {
            exitTo: 'group-data-[hovered=true]:-translate-x-full group-data-[hovered=true]:-translate-y-full',
            enterFrom: 'translate-x-full translate-y-full'
        }
    ],
    [
        ArrowDownRight,
        {
            exitTo: 'group-data-[hovered=true]:translate-x-full group-data-[hovered=true]:translate-y-full',
            enterFrom: '-translate-x-full -translate-y-full'
        }
    ],
    [
        ArrowDownLeft,
        {
            exitTo: 'group-data-[hovered=true]:-translate-x-full group-data-[hovered=true]:translate-y-full',
            enterFrom: 'translate-x-full -translate-y-full'
        }
    ]
])

const ROLL_TRANSITION_CLASSES =
    'transition-transform duration-(--motion-nav-enter-duration) ease-curtain will-change-transform delay-(--roll-delay-out) group-data-[hovered=true]:delay-(--roll-delay-in) motion-reduce:transition-none'

function createDelayStyle(enterStep: number, exitStep: number): CSSProperties {
    return {
        '--roll-delay-in': `calc(var(--motion-sequence-step) * ${enterStep})`,
        '--roll-delay-out': `calc(var(--motion-sequence-step) * ${exitStep})`
    } as CSSProperties
}

type ButtonProps = {
    children: string
    variant?: 'primary' | 'secondary'
    shape?: 'pill' | 'circle'
    icon?: LucideIcon
    iconPosition?: 'start' | 'end'
    className?: string
} & (
    | {href: string | null; scrollTarget?: never}
    | {scrollTarget: string; href?: never}
    | (ComponentPropsWithoutRef<'button'> & {href?: never; scrollTarget?: never})
)

/** A null destination keeps the action visible as a disabled button until a URL is configured. */
export function Button({
    children,
    variant = 'primary',
    shape = 'pill',
    icon: Icon,
    iconPosition = 'end',
    className,
    ...props
}: ButtonProps) {
    const isScrollAction = props.scrollTarget !== undefined
    const nativeProps = props.href === undefined ? props : {disabled: !props.href}
    const isDisabled = !isScrollAction && Boolean('disabled' in nativeProps && nativeProps.disabled)
    const style = styles[isDisabled ? 'disabled' : variant]
    const words = children.trim().split(/\s+/).filter(Boolean)
    const iconOffset = Icon && iconPosition === 'start' ? 1 : 0
    const totalSteps = words.length + (Icon ? 1 : 0)
    const iconStep = iconPosition === 'start' ? 0 : words.length
    const iconMotion = (Icon && ICON_ROLL_MOTIONS.get(Icon)) ?? DEFAULT_ROLL_MOTION
    const isCircle = shape === 'circle'

    const classes = clsx(
        'relative inline-flex max-w-full items-center justify-center rounded-control no-underline',
        !isDisabled && 'group',
        style.control,
        isCircle
            ? 'flex-col gap-2 p-4 text-center text-label-compact md:gap-3 md:p-6 lg:text-label-md'
            : [
                  'min-h-12 gap-2 py-2 text-label-lg md:min-h-nav-control md:gap-4',
                  !Icon && 'px-6 md:px-8',
                  Icon && (iconPosition === 'start' ? 'flex-row-reverse pr-4 pl-2 md:pr-8' : 'pr-2 pl-4 md:pl-8')
              ],
        className
    )

    const content = (
        <>
            <span className="sr-only">{children}</span>
            <span
                aria-hidden="true"
                className="relative z-10 flex min-w-0 flex-wrap items-center justify-center gap-x-[0.25em] gap-y-0.5 text-center">
                {words.map((word, index) => {
                    const step = index + iconOffset
                    const delayStyle = createDelayStyle(step, totalSteps - 1 - step)

                    return (
                        <span key={`${word}-${index}`} className="relative -my-[0.15em] inline-grid overflow-hidden">
                            <span
                                style={delayStyle}
                                className={clsx(
                                    'col-start-1 row-start-1 py-[0.15em] whitespace-nowrap',
                                    !isDisabled && [
                                        ROLL_TRANSITION_CLASSES,
                                        'group-data-[hovered=true]:translate-y-full motion-reduce:group-data-[hovered=true]:translate-y-0'
                                    ]
                                )}>
                                {word}
                            </span>
                            {!isDisabled && (
                                <span
                                    style={delayStyle}
                                    className={clsx(
                                        'col-start-1 row-start-1 -translate-y-full py-[0.15em] whitespace-nowrap',
                                        ROLL_TRANSITION_CLASSES,
                                        'group-data-[hovered=true]:translate-y-0 motion-reduce:hidden'
                                    )}>
                                    {word}
                                </span>
                            )}
                        </span>
                    )
                })}
            </span>
            {Icon && (
                <span
                    aria-hidden="true"
                    className={clsx(
                        'relative z-10 grid shrink-0 place-items-center overflow-hidden',
                        isCircle
                            ? 'size-icon-control text-current md:size-icon-large lg:size-icon-nav'
                            : ['size-8 rounded-control md:size-12', style.icon]
                    )}>
                    <span
                        style={createDelayStyle(iconStep, totalSteps - 1 - iconStep)}
                        className={clsx(
                            'col-start-1 row-start-1 grid size-full place-items-center',
                            !isDisabled && [
                                ROLL_TRANSITION_CLASSES,
                                iconMotion.exitTo,
                                'motion-reduce:group-data-[hovered=true]:translate-x-0 motion-reduce:group-data-[hovered=true]:translate-y-0'
                            ]
                        )}>
                        <Icon
                            className={
                                isCircle
                                    ? 'size-icon-control md:size-icon-large lg:size-icon-nav'
                                    : 'size-icon-control md:size-icon-large'
                            }
                        />
                    </span>
                    {!isDisabled && (
                        <span
                            style={createDelayStyle(iconStep, totalSteps - 1 - iconStep)}
                            className={clsx(
                                'col-start-1 row-start-1 grid size-full place-items-center',
                                iconMotion.enterFrom,
                                ROLL_TRANSITION_CLASSES,
                                'group-data-[hovered=true]:translate-x-0 group-data-[hovered=true]:translate-y-0 motion-reduce:hidden'
                            )}>
                            <Icon
                                className={
                                    isCircle
                                        ? 'size-icon-control md:size-icon-large lg:size-icon-nav'
                                        : 'size-icon-control md:size-icon-large'
                                }
                            />
                        </span>
                    )}
                </span>
            )}
        </>
    )

    if (props.scrollTarget) {
        return (
            <CurtainAction type="button" scrollTarget={props.scrollTarget} className={classes}>
                {content}
            </CurtainAction>
        )
    }

    if (props.href) {
        return (
            <CurtainAction href={props.href} className={classes}>
                {content}
            </CurtainAction>
        )
    }

    return (
        <CurtainAction type="button" {...nativeProps} className={classes}>
            {content}
        </CurtainAction>
    )
}
