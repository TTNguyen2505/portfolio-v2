import {ScrollButton} from '@/components/ui/ScrollButton'
import {SiteLink} from '@/components/ui/SiteLink'

const styles = {
    menu: {
        list: 'nav-dropdown-list flex flex-col gap-1',
        link: 'nav-dropdown-link flex w-full items-center rounded-frame-inner px-4 py-2 text-label-compact text-on-inverse-muted no-underline state-colors hover:bg-accent hover:text-on-accent'
    },
    footer: {
        list: 'mt-1 grid gap-x-4 gap-y-1 md:mt-2 md:grid-cols-2 lg:gap-x-6',
        link: 'inline-flex min-h-6 cursor-pointer items-center text-accent-ink no-underline hover:underline'
    }
}

export type LinkItem =
    {href: string; label: string; scrollTarget?: never} | {scrollTarget: string; label: string; href?: never}

type LinkListProps = {
    items: LinkItem[]
    variant: keyof typeof styles
    currentHref?: string
    onNavigate?: (destination: string) => void
}

export function LinkList({items, variant, currentHref, onNavigate}: LinkListProps) {
    const {list, link} = styles[variant]
    return (
        <ul className={list}>
            {items.map((item) => (
                <li key={item.href ?? item.scrollTarget}>
                    {item.href ? (
                        <SiteLink
                            href={item.href}
                            className={link}
                            aria-current={currentHref === item.href ? 'page' : undefined}
                            onClick={onNavigate && (() => onNavigate(item.href))}>
                            {item.label}
                        </SiteLink>
                    ) : item.scrollTarget ? (
                        <ScrollButton
                            target={item.scrollTarget}
                            className={link}
                            onClick={onNavigate && (() => onNavigate(item.scrollTarget))}>
                            {item.label}
                        </ScrollButton>
                    ) : null}
                </li>
            ))}
        </ul>
    )
}
