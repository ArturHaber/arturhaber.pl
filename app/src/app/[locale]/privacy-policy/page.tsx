import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { buildPageMetadata } from '@/_helpers/metadata'
import { getDictionary } from '@/i18n/getDictionary'
import Privacy from '@/components/privacy/Page'

export async function generateMetadata({ params }: PageProps<'/[locale]/privacy-policy'>): Promise<Metadata> {
  const { locale } = await params

  if (locale !== 'en') {
    return {}
  }

  const { meta, privacy } = getDictionary(locale)

  return buildPageMetadata({
    locale,
    path: '/privacy-policy',
    title: privacy.metaTitle,
    description: privacy.metaDescription,
    siteName: meta.siteName,
  })
}

export default async function Page({ params }: PageProps<'/[locale]/privacy-policy'>) {
  const { locale } = await params

  if (locale !== 'en') {
    notFound()
  }

  return <Privacy locale={locale} />
}
