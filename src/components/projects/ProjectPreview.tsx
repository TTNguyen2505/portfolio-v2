import Image from 'next/image'

export function ProjectPreview({imagePath, alt}: {imagePath: string; alt: string}) {
    return (
        <figure className="rounded-card bg-panel p-3 sm:p-4">
            <div className="relative aspect-[8/5] overflow-hidden rounded-card bg-raised">
                <Image
                    src={imagePath || '/project-preview-placeholder.svg'}
                    alt={alt}
                    fill
                    sizes="(min-width: 75rem) 50vw, (min-width: 48rem) 45vw, 100vw"
                    className="object-contain"
                />
            </div>
        </figure>
    )
}
