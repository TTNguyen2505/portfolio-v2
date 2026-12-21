export type NavigationItem = {
    id: 'home' | 'projects' | 'about' | 'contact'
    href: string
}

export function getNavigationItems(locale: string): NavigationItem[] {
    const home = `/${locale}`
    return [
        {id: 'home', href: home},
        {id: 'projects', href: `${home}/projects`},
        {id: 'about', href: `${home}#about`},
        {id: 'contact', href: '#contact'}
    ]
}
