import { DEFAULT_LOCALE, type Locale } from '@api/types/common'

const LINKS = {
  HOME: {
    pl: '/',
    en: '/en',
  },
  CONTACT: {
    pl: '/contact',
    en: '/en/contact',
  },
} satisfies Record<string, Record<Locale, string>>

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://arturhaber.pl'

/** Strips the locale prefix, e.g. "/en/contact" -> "/contact", "/pl" -> "/". */
export const stripLocale = (pathname: string) => pathname.replace(/^\/(pl|en)(?=\/|$)/, '') || '/'

/** Builds the public URL of a path in the given locale. Polish has no prefix. */
export const localizePath = (pathname: string, locale: Locale) => {
  const path = stripLocale(pathname)

  if (locale === DEFAULT_LOCALE) {
    return path
  }

  return path === '/' ? `/${locale}` : `/${locale}${path}`
}

export default LINKS
