type NavigationId = 'home' | 'projects' | 'about' | 'contact'

export type NavigationItem =
    {href: string; label: string; scrollTarget?: never} | {scrollTarget: string; label: string; href?: never}

export function getNavigationItems(locale: string, translate: (id: NavigationId) => string): NavigationItem[] {
    const home = `/${locale}`
    return [
        {href: home, label: translate('home')},
        {href: `${home}/about`, label: translate('about')},
        {href: `${home}/projects`, label: translate('projects')},
        {scrollTarget: 'contact', label: translate('contact')}
    ]
}
