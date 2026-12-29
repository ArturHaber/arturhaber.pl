import type { ReactNode } from 'react'
import type { Locale } from '@/types/common'
import { getDictionary } from '@/i18n/getDictionary'
import Footer from '@/components/layout/Footer'
import Header from '@/components/layout/Header'
import ScrollProgressClient from '@/components/layout/ScrollProgressClient'
import LenisClient from '@/components/layout/LenisClient'

interface Props {
  locale: Locale
  children: ReactNode
}

export default async function Layout({ locale, children }: Props) {
  const dictionary = getDictionary(locale)

  return (
    <>
      <LenisClient />
      <ScrollProgressClient />
      <a
        href="#content"
        className="sr-only z-50 bg-ink px-4 py-3 text-sm text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {dictionary.nav.skipToContent}
      </a>
      <Header locale={locale} dictionary={dictionary} />
      <main id="content" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer locale={locale} dictionary={dictionary} />
    </>
  )
}
