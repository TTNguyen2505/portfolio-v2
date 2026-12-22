import Link from 'next/link'
import type {ComponentPropsWithoutRef} from 'react'

type SiteLinkProps = ComponentPropsWithoutRef<'a'> & {href: string}

export function SiteLink({href, ...props}: SiteLinkProps) {
    if (/^(https?:)?\/\//i.test(href) || /\.pdf(?:[?#]|$)/i.test(href)) {
        return <a href={href} target="_blank" rel="noopener noreferrer" {...props} />
    }

    if (href.startsWith('/') && !props.download) {
        return <Link href={href} {...props} />
    }

    return <a href={href} {...props} />
}
