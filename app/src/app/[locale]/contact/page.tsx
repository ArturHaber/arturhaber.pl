import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { buildPageMetadata } from '@/_helpers/metadata'
import { getDictionary } from '@/i18n/getDictionary'
import Contact from '@/components/contact/Page'

export async function generateMetadata({ params }: PageProps<'/[locale]/contact'>): Promise<Metadata> {
  const { locale } = await params

  if (locale !== 'en') {
    return {}
  }

  const { meta } = getDictionary(locale)

  return buildPageMetadata({
    locale,
    path: '/contact',
    title: meta.contactTitle,
    description: meta.contactDescription,
    siteName: meta.siteName,
  })
}

export default async function Page({ params }: PageProps<'/[locale]/contact'>) {
  const { locale } = await params

  if (locale !== 'en') {
    notFound()
  }

  return <Contact locale={locale} />
}
