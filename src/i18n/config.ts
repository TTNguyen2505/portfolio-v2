export const languages = {en: 'English', vi: 'Tiếng Việt'} as const
export type Locale = keyof typeof languages
export const locales = Object.keys(languages) as Locale[]
