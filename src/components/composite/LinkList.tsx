import {FooterLink} from '@/components/ui/FooterLink'
import {ScrollButton} from '@/components/ui/ScrollButton'
import {SiteLink} from '@/components/ui/SiteLink'

const styles = {
    menu: {
        list: 'nav-dropdown-list flex flex-col gap-1',
        link: 'nav-dropdown-link flex w-full items-center rounded-frame-inner px-4 py-2 text-label-compact text-on-inverse-muted no-underline state-colors hover:bg-accent hover:text-on-accent'
    },
    footer: {
        list: 'mt-2 grid gap-x-4 gap-y-2 md:mt-4 md:grid-cols-2 lg:gap-x-8',
        link: 'min-h-8 text-label-md uppercase md:min-h-10 md:text-label-lg'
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
    const isFooter = variant === 'footer'

    return (
        <ul className={list}>
            {items.map((item) => (
                <li key={item.href ?? item.scrollTarget}>
                    {item.href ? (
                        isFooter ? (
                            <FooterLink
                                href={item.href}
                                className={link}
                                aria-current={currentHref === item.href ? 'page' : undefined}
                                onClick={onNavigate && (() => onNavigate(item.href))}>
                                {item.label}
                            </FooterLink>
                        ) : (
                            <SiteLink
                                href={item.href}
                                className={link}
                                aria-current={currentHref === item.href ? 'page' : undefined}
                                onClick={onNavigate && (() => onNavigate(item.href))}>
                                {item.label}
                            </SiteLink>
                        )
                    ) : item.scrollTarget ? (
                        isFooter ? (
                            <FooterLink
                                scrollTarget={item.scrollTarget}
                                className={link}
                                onClick={onNavigate && (() => onNavigate(item.scrollTarget))}>
                                {item.label}
                            </FooterLink>
                        ) : (
                            <ScrollButton
                                target={item.scrollTarget}
                                className={link}
                                onClick={onNavigate && (() => onNavigate(item.scrollTarget))}>
                                {item.label}
                            </ScrollButton>
                        )
                    ) : null}
                </li>
            ))}
        </ul>
    )
}
