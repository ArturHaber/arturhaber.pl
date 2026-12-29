import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { buildPageMetadata } from '@/_helpers/metadata'
import { getDictionary } from '@/i18n/getDictionary'
import Contact from '@/components/contact/Page'

export async function generateMetadata({ params }: PageProps<'/[locale]/kontakt'>): Promise<Metadata> {
  const { locale } = await params

  if (locale !== 'pl') {
    return {}
  }

  const { meta } = getDictionary(locale)

  return buildPageMetadata({
    locale,
    path: '/kontakt',
    title: meta.contactTitle,
    description: meta.contactDescription,
    siteName: meta.siteName,
  })
}

export default async function Page({ params }: PageProps<'/[locale]/kontakt'>) {
  const { locale } = await params

  if (locale !== 'pl') {
    notFound()
  }

  return <Contact locale={locale} />
}
