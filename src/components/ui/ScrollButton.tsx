'use client'

import type {ComponentPropsWithoutRef} from 'react'
import {scrollToTarget} from '@/lib/lenis'

type ScrollButtonProps = Omit<ComponentPropsWithoutRef<'button'>, 'type'> & {
    target: string
}

export function ScrollButton({target, onClick, children, ...props}: ScrollButtonProps) {
    return (
        <button
            type="button"
            data-scroll-target={target}
            onClick={(event) => {
                scrollToTarget(target)
                onClick?.(event)
            }}
            {...props}>
            {children}
        </button>
    )
}
