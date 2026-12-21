'use client'

import {clsx} from 'clsx'
import {motion} from 'motion/react'
import type {CSSProperties, ComponentPropsWithoutRef} from 'react'
import {useHoverCurtain} from './HoverCurtain'
import {ScrollButton} from './ScrollButton'
import {SiteLink} from './SiteLink'
import {useMagnetic} from './useMagnetic'

const MotionSiteLink = motion.create(SiteLink)
const MotionScrollButton = motion.create(ScrollButton)

const ROLL_TRANSITION_CLASSES =
    'transition-transform duration-(--motion-nav-enter-duration) ease-curtain will-change-transform delay-(--roll-delay-out) group-data-[hovered=true]:delay-(--roll-delay-in) motion-reduce:transition-none'

function createDelayStyle(enterStep: number, exitStep: number): CSSProperties {
    return {
        '--roll-delay-in': `calc(var(--motion-sequence-step) * ${enterStep})`,
        '--roll-delay-out': `calc(var(--motion-sequence-step) * ${exitStep})`
    } as CSSProperties
}

type RollingUnderlineContentProps = {
    label: string
}

function RollingUnderlineContent({label}: RollingUnderlineContentProps) {
    const words = label.trim().split(/\s+/).filter(Boolean)
    const totalSteps = words.length

    return (
        <>
            <span className="sr-only">{label}</span>
            <span
                aria-hidden="true"
                className="relative inline-flex flex-wrap items-center gap-x-[0.25em] gap-y-0.5 pb-0.5">
                {words.map((word, index) => {
                    const delayStyle = createDelayStyle(index, totalSteps - 1 - index)

                    return (
                        <span key={`${word}-${index}`} className="relative -my-[0.15em] inline-grid overflow-hidden">
                            <span
                                style={delayStyle}
                                className={clsx(
                                    'col-start-1 row-start-1 py-[0.15em] whitespace-nowrap',
                                    ROLL_TRANSITION_CLASSES,
                                    'group-data-[hovered=true]:translate-y-full motion-reduce:group-data-[hovered=true]:translate-y-0'
                                )}>
                                {word}
                            </span>
                            <span
                                style={delayStyle}
                                className={clsx(
                                    'col-start-1 row-start-1 -translate-y-full py-[0.15em] whitespace-nowrap',
                                    ROLL_TRANSITION_CLASSES,
                                    'group-data-[hovered=true]:translate-y-0 motion-reduce:hidden'
                                )}>
                                {word}
                            </span>
                        </span>
                    )
                })}
            </span>
        </>
    )
}

type FooterLinkProps = (
    | ({href: string; scrollTarget?: never} & Omit<ComponentPropsWithoutRef<'a'>, 'href' | 'children'>)
    | ({scrollTarget: string; href?: never} & Omit<ComponentPropsWithoutRef<'button'>, 'children'>)
) & {
    children: string
    className?: string
    underlineThicknessClass?: string
}

/**
 * Neutral footer link with Button-style vertical word roll-over and a
 * left-to-right `scaleX` underline driven by `useHoverCurtain`.
 */
export function FooterLink({
    children,
    className,
    underlineThicknessClass = 'h-0.5',
    href,
    scrollTarget,
    onPointerEnter,
    onPointerMove,
    onPointerLeave,
    ...rest
}: FooterLinkProps) {
    const curtain = useHoverCurtain(true)
    const magnetic = useMagnetic({outerX: 6, outerY: 4, innerX: 4, innerY: 2})
    const hoveredAttr = curtain.isHovered ? 'true' : undefined
    const classes = clsx('group relative inline-flex cursor-pointer items-center text-ink no-underline', className)

    const inner = (
        <>
            <motion.span style={magnetic.innerStyle} className="inline-flex will-change-transform">
                <RollingUnderlineContent label={children} />
            </motion.span>
            <motion.span
                aria-hidden="true"
                style={{scaleX: curtain.scaleX, originX: curtain.originX}}
                className={clsx(
                    'pointer-events-none absolute inset-x-0 bottom-0 bg-current will-change-transform',
                    underlineThicknessClass
                )}
            />
        </>
    )

    if (href) {
        const anchorProps = rest as Omit<
            ComponentPropsWithoutRef<'a'>,
            'onAnimationStart' | 'onDrag' | 'onDragStart' | 'onDragEnd' | 'style'
        >
        return (
            <MotionSiteLink
                href={href}
                {...anchorProps}
                style={magnetic.outerStyle}
                data-hovered={hoveredAttr}
                className={classes}
                onPointerEnter={(event) => {
                    curtain.handlePointerEnter(event)
                    onPointerEnter?.(event as never)
                }}
                onPointerMove={(event) => {
                    magnetic.handlePointerMove(event)
                    onPointerMove?.(event as never)
                }}
                onPointerLeave={(event) => {
                    curtain.handlePointerLeave(event)
                    magnetic.handlePointerLeave(event)
                    onPointerLeave?.(event as never)
                }}>
                {inner}
            </MotionSiteLink>
        )
    }

    const buttonProps = rest as Omit<
        ComponentPropsWithoutRef<'button'>,
        'onAnimationStart' | 'onDrag' | 'onDragStart' | 'onDragEnd' | 'style'
    >
    return (
        <MotionScrollButton
            target={scrollTarget ?? 'top'}
            {...buttonProps}
            style={magnetic.outerStyle}
            data-hovered={hoveredAttr}
            className={classes}
            onPointerEnter={(event) => {
                curtain.handlePointerEnter(event)
                onPointerEnter?.(event as never)
            }}
            onPointerMove={(event) => {
                magnetic.handlePointerMove(event)
                onPointerMove?.(event as never)
            }}
            onPointerLeave={(event) => {
                curtain.handlePointerLeave(event)
                magnetic.handlePointerLeave(event)
                onPointerLeave?.(event as never)
            }}>
            {inner}
        </MotionScrollButton>
    )
}
