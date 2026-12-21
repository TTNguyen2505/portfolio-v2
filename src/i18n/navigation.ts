type NavigationId = 'home' | 'projects' | 'about' | 'contact'

export function getNavigationItems(locale: string, translate: (id: NavigationId) => string) {
    const home = `/${locale}`
    return [
        {href: home, label: translate('home')},
        {href: `${home}/projects`, label: translate('projects')},
        {href: `${home}/about`, label: translate('about')},
        {href: '#contact', label: translate('contact')}
    ]
}
