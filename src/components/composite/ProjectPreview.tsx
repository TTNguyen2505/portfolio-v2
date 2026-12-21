import {clsx} from 'clsx'
import Image from 'next/image'

const frames = {
    featured: 'h-40 w-full rounded-frame-inner bg-canvas md:h-65 lg:h-75',
    dialog: 'h-44 w-full shrink-0 rounded-card bg-canvas md:h-56 lg:h-64',
    page: 'aspect-video w-full rounded-frame bg-canvas'
}

const imageSizes = {
    featured: '(min-width: 64rem) 48rem, (min-width: 48rem) 36rem, 16rem',
    dialog: '(min-width: 64rem) 44rem, (min-width: 48rem) 38rem, 100vw',
    page: '(min-width: 90rem) 84rem, (min-width: 64rem) 74rem, 100vw'
}

type ProjectPreviewProps = {
    src: string
    alt: string
    variant: keyof typeof frames
    objectPosition?: 'top' | 'center'
    priority?: boolean
}

export function ProjectPreview({src, alt, variant, objectPosition = 'center', priority = false}: ProjectPreviewProps) {
    return (
        <div className={clsx('relative overflow-hidden', frames[variant])}>
            <Image
                src={src}
                alt={alt}
                fill
                priority={priority}
                draggable={false}
                sizes={imageSizes[variant]}
                className={clsx('object-cover select-none', objectPosition === 'top' ? 'object-top' : 'object-center')}
            />
        </div>
    )
}
