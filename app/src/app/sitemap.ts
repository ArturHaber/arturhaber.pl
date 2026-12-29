import type { MetadataRoute } from 'next'
import { LOCALES } from '@/types/common'
import { localizePath, SITE_URL } from '@/_helpers/links'

const PATHS = ['/', '/contact', '/privacy-policy']

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.flatMap((path) =>
    LOCALES.map((locale) => ({
      url: `${SITE_URL}${localizePath(path, locale)}`,
      changeFrequency: 'monthly' as const,
      priority: path === '/' ? 1 : path === '/contact' ? 0.6 : 0.3,
      alternates: {
        languages: Object.fromEntries(
          LOCALES.map((alternate) => [alternate, `${SITE_URL}${localizePath(path, alternate)}`]),
        ),
      },
    })),
  )
}
