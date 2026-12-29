import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { buildPageMetadata } from '@/_helpers/metadata'
import { getDictionary } from '@/i18n/getDictionary'
import Privacy from '@/components/privacy/Page'

export async function generateMetadata({ params }: PageProps<'/[locale]/polityka-prywatnosci'>): Promise<Metadata> {
  const { locale } = await params

  if (locale !== 'pl') {
    return {}
  }

  const { meta, privacy } = getDictionary(locale)

  return buildPageMetadata({
    locale,
    path: '/polityka-prywatnosci',
    title: privacy.metaTitle,
    description: privacy.metaDescription,
    siteName: meta.siteName,
  })
}

export default async function Page({ params }: PageProps<'/[locale]/polityka-prywatnosci'>) {
  const { locale } = await params

  if (locale !== 'pl') {
    notFound()
  }

  return <Privacy locale={locale} />
}
