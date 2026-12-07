import type { MetadataRoute } from 'next'
import { LOCALES } from '@api/types/common'
import { localizePath, SITE_URL } from '@/_helpers/links'

const PATHS = ['/', '/contact']

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.flatMap((path) =>
    LOCALES.map((locale) => ({
      url: `${SITE_URL}${localizePath(path, locale)}`,
      changeFrequency: 'monthly' as const,
      priority: path === '/' ? 1 : 0.6,
      alternates: {
        languages: Object.fromEntries(
          LOCALES.map((alternate) => [alternate, `${SITE_URL}${localizePath(path, alternate)}`]),
        ),
      },
    })),
  )
}
