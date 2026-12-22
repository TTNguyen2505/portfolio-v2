'use client'

import {clsx} from 'clsx'
import {
    animate,
    motion,
    useMotionValue,
    type AnimationPlaybackControlsWithThen,
    type MotionValue,
    type Transition
} from 'motion/react'
import {
    useEffect,
    useRef,
    useState,
    useSyncExternalStore,
    type ComponentPropsWithoutRef,
    type PointerEvent as ReactPointerEvent
} from 'react'
import {SiteLink} from './SiteLink'
import {useMagnetic} from './useMagnetic'
import {scrollToTarget} from '@/lib/lenis'
import {getReducedMotionServerSnapshot, getReducedMotionSnapshot, subscribeReducedMotion} from '@/lib/transitionState'

const MotionSiteLink = motion.create(SiteLink)

/**
 * Mirrors `--motion-ease-curtain` and `--motion-curtain-duration` in `src/styles/tokens.css`.
 */
export const EASE_CURTAIN = [0.65, 0, 0.35, 1] as const
export const CURTAIN_SKEW_TRANSFORM = 'skewX(-24deg)'
const CURTAIN_DURATION_S = 0.52

const FULL_CURTAIN_TRANSITION: Transition = {
    duration: CURTAIN_DURATION_S,
    ease: EASE_CURTAIN
}

type SkewCurtainProps = {
    scaleX: MotionValue<number>
    originX: MotionValue<number>
    radiusClass: string
    bleedClass?: string
}

/**
 * Renders the skewed parallelogram violet curtain driven by `useHoverCurtain`.
 */
export function SkewCurtain({scaleX, originX, radiusClass, bleedClass = '-inset-x-6'}: SkewCurtainProps) {
    return (
        <span aria-hidden="true" className={clsx('pointer-events-none absolute inset-0 overflow-hidden', radiusClass)}>
            <motion.span
                style={{scaleX, originX}}
                transformTemplate={(_, generated) =>
                    generated === 'none' ? CURTAIN_SKEW_TRANSFORM : `${CURTAIN_SKEW_TRANSFORM} ${generated}`
                }
                className={clsx(
                    'absolute inset-y-0 bg-accent will-change-transform group-active:bg-accent-pressed',
                    bleedClass
                )}
            />
        </span>
    )
}

/**
 * Coordinates a left-to-right `scaleX` hover curtain so rapid enter/leave
 * reversals finish the current sweep before flipping `originX`.
 */
export function useHoverCurtain(enabled = true) {
    const prefersReducedMotion = useSyncExternalStore(
        subscribeReducedMotion,
        getReducedMotionSnapshot,
        getReducedMotionServerSnapshot
    )
    const [isHovered, setIsHovered] = useState(false)
    const scaleX = useMotionValue(0)
    const originX = useMotionValue(0)
    const animationRef = useRef<AnimationPlaybackControlsWithThen | null>(null)
    const isHoveredRef = useRef(false)

    useEffect(() => () => animationRef.current?.stop(), [])

    function handlePointerEnter(event: ReactPointerEvent<HTMLElement>) {
        if (!enabled || event.pointerType === 'touch') return
        isHoveredRef.current = true
        setIsHovered(true)
        animationRef.current?.stop()

        if (prefersReducedMotion) {
            originX.jump(0)
            scaleX.jump(1)
            return
        }

        const current = scaleX.get()
        if (originX.get() === 1 && current > 0.02) {
            const finishExit = animate(scaleX, 0, {
                duration: CURTAIN_DURATION_S * Math.max(0.15, current),
                ease: EASE_CURTAIN
            })
            animationRef.current = finishExit
            void finishExit.then(() => {
                if (isHoveredRef.current && animationRef.current === finishExit) {
                    originX.jump(0)
                    animationRef.current = animate(scaleX, 1, FULL_CURTAIN_TRANSITION)
                }
            })
            return
        }

        originX.jump(0)
        animationRef.current = animate(scaleX, 1, {
            duration: CURTAIN_DURATION_S * Math.max(0.2, 1 - current),
            ease: EASE_CURTAIN
        })
    }

    function handlePointerLeave(event: ReactPointerEvent<HTMLElement>) {
        if (!enabled || event.pointerType === 'touch') return
        isHoveredRef.current = false
        setIsHovered(false)
        animationRef.current?.stop()

        if (prefersReducedMotion) {
            originX.jump(1)
            scaleX.jump(0)
            return
        }

        const current = scaleX.get()
        if (current <= 0.02) {
            scaleX.jump(0)
            return
        }

        if (originX.get() === 0 && current < 0.98) {
            const finishEnter = animate(scaleX, 1, {
                duration: CURTAIN_DURATION_S * Math.max(0.15, 1 - current),
                ease: EASE_CURTAIN
            })
            animationRef.current = finishEnter
            void finishEnter.then(() => {
                if (!isHoveredRef.current && animationRef.current === finishEnter) {
                    originX.jump(1)
                    animationRef.current = animate(scaleX, 0, FULL_CURTAIN_TRANSITION)
                }
            })
            return
        }

        originX.jump(1)
        animationRef.current = animate(scaleX, 0, {
            duration: CURTAIN_DURATION_S * Math.max(0.2, current),
            ease: EASE_CURTAIN
        })
    }

    return {
        isHovered: enabled && isHovered,
        scaleX,
        originX,
        handlePointerEnter,
        handlePointerLeave
    }
}

type CurtainActionProps = (
    | ({href: string; scrollTarget?: never} & Omit<ComponentPropsWithoutRef<'a'>, 'href'>)
    | ({href?: undefined; scrollTarget?: string} & ComponentPropsWithoutRef<'button'>)
) & {
    disabled?: boolean
}

/**
 * Interactive pill wrapper keeping `Button` usable from Server Components
 * (so `LucideIcon` function props never cross the RSC boundary).
 */
export function CurtainAction({
    href,
    scrollTarget,
    disabled = false,
    onPointerEnter,
    onPointerMove,
    onPointerLeave,
    onClick,
    children,
    ...props
}: CurtainActionProps) {
    const curtain = useHoverCurtain(!disabled)
    const magnetic = useMagnetic({enabled: !disabled, outerX: 8, outerY: 5, innerX: 4, innerY: 3})
    const hoveredAttr = curtain.isHovered ? 'true' : undefined

    const wrappedChildren = (
        <motion.span
            style={magnetic.innerStyle}
            className="relative z-10 flex size-full [flex-direction:inherit] items-center justify-center gap-[inherit] will-change-transform">
            {children}
        </motion.span>
    )

    if (href) {
        const anchorProps = props as Omit<
            ComponentPropsWithoutRef<'a'>,
            'onAnimationStart' | 'onDrag' | 'onDragStart' | 'onDragEnd' | 'style'
        >
        return (
            <MotionSiteLink
                href={href}
                {...anchorProps}
                style={magnetic.outerStyle}
                data-hovered={hoveredAttr}
                onClick={onClick as never}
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
                <SkewCurtain scaleX={curtain.scaleX} originX={curtain.originX} radiusClass="rounded-control" />
                {wrappedChildren}
            </MotionSiteLink>
        )
    }

    const buttonProps = props as Omit<
        ComponentPropsWithoutRef<'button'>,
        'onAnimationStart' | 'onDrag' | 'onDragStart' | 'onDragEnd' | 'style'
    >
    return (
        <motion.button
            type="button"
            disabled={disabled}
            data-scroll-target={scrollTarget}
            {...buttonProps}
            style={magnetic.outerStyle}
            data-hovered={hoveredAttr}
            onClick={(event) => {
                if (scrollTarget && !disabled) {
                    scrollToTarget(scrollTarget)
                }
                onClick?.(event as never)
            }}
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
            {!disabled && (
                <SkewCurtain scaleX={curtain.scaleX} originX={curtain.originX} radiusClass="rounded-control" />
            )}
            {wrappedChildren}
        </motion.button>
    )
}
