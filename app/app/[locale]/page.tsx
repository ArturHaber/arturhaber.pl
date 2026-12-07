import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { hasLocale } from '@api/types/common'
import { buildPageMetadata } from '@/_helpers/metadata'
import { getDictionary } from '@/i18n/getDictionary'
import Home from '@/components/home/Page'

export async function generateMetadata({ params }: PageProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params

  if (!hasLocale(locale)) {
    return {}
  }

  const { meta } = getDictionary(locale)

  return {
    ...buildPageMetadata({
      locale,
      path: '/',
      title: meta.homeTitle,
      description: meta.homeDescription,
      siteName: meta.siteName,
    }),
    title: { absolute: meta.homeTitle },
  }
}

export default async function Page({ params }: PageProps<'/[locale]'>) {
  const { locale } = await params

  if (!hasLocale(locale)) {
    notFound()
  }

  return <Home locale={locale} />
}
