import type { Metadata } from 'next'
import { LOCALES, type Locale } from '@api/types/common'
import { localizePath } from '@/_helpers/links'

const OG_IMAGE = { url: '/opengraph-image', width: 1200, height: 630, alt: 'Artur Haber – Frontend Developer' }

interface PageMetadata {
  locale: Locale
  path: string
  title: string
  description: string
  siteName: string
}

export function buildPageMetadata({ locale, path, title, description, siteName }: PageMetadata): Metadata {
  const url = localizePath(path, locale)

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(LOCALES.map((alternate) => [alternate, localizePath(path, alternate)])),
        'x-default': localizePath(path, 'pl'),
      },
    },
    openGraph: {
      type: 'website',
      url,
      title,
      description,
      siteName,
      locale: locale === 'pl' ? 'pl_PL' : 'en_US',
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [OG_IMAGE.url],
    },
  }
}
