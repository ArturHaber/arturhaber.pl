import { DEFAULT_LOCALE, type Locale } from '@/types/common'

const LINKS = {
  HOME: {
    pl: '/',
    en: '/en',
  },
  CONTACT: {
    pl: '/kontakt',
    en: '/en/contact',
  },
  PRIVACY: {
    pl: '/polityka-prywatnosci',
    en: '/en/privacy-policy',
  },
} satisfies Record<string, Record<Locale, string>>

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://arturhaber.pl'

const PL_SLUGS: Record<string, string> = {
  '/contact': '/kontakt',
  '/privacy-policy': '/polityka-prywatnosci',
}

const INTERNAL_PATHS = Object.fromEntries(Object.entries(PL_SLUGS).map(([internal, pl]) => [pl, internal]))

export const stripLocale = (pathname: string) => pathname.replace(/^\/(pl|en)(?=\/|$)/, '') || '/'

export const toInternalPath = (pathname: string) => {
  const path = stripLocale(pathname)

  return INTERNAL_PATHS[path] ?? path
}

export const polishPath = (internalPath: string) => PL_SLUGS[internalPath] ?? internalPath

export const localizePath = (pathname: string, locale: Locale) => {
  const path = toInternalPath(pathname)

  if (locale === DEFAULT_LOCALE) {
    return polishPath(path)
  }

  return path === '/' ? `/${locale}` : `/${locale}${path}`
}

export default LINKS
