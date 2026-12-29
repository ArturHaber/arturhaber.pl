export const LOCALES = ['pl', 'en'] as const
export const DEFAULT_LOCALE: Locale = 'pl'

export type Locale = (typeof LOCALES)[number]

export const hasLocale = (value: string | null | undefined): value is Locale => LOCALES.includes(value as Locale)
