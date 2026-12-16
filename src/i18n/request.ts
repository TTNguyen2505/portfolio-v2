import {notFound} from 'next/navigation'
import {locale as getRouteLocale} from 'next/root-params'
import {hasLocale} from 'next-intl'
import {getRequestConfig} from 'next-intl/server'
import {locales} from './config'

export default getRequestConfig(async ({locale: override}) => {
    const locale = override ?? (await getRouteLocale())
    if (!hasLocale(locales, locale)) notFound()

    return {
        locale,
        messages: (await import(`./messages/${locale}.json`)).default
    }
})
