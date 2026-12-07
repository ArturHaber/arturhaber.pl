import type { Metadata, Viewport } from 'next'
import { notFound } from 'next/navigation'
import { hasLocale, LOCALES } from '@api/types/common'
import { fontVariables } from '@/_helpers/fonts'
import { SITE_URL } from '@/_helpers/links'
import { themeScript } from '@/_helpers/theme'
import Layout from '@/components/layout/Layout'
import '../globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Artur Haber – Frontend Developer',
    template: '%s | Artur Haber',
  },
  authors: [{ name: 'Artur Haber' }],
  creator: 'Artur Haber',
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f4f1ea' },
    { media: '(prefers-color-scheme: dark)', color: '#121110' },
  ],
}

export async function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }))
}

export default async function RootLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const { locale } = await params

  if (!hasLocale(locale)) {
    notFound()
  }

  return (
    <html lang={locale} id="top" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Layout locale={locale}>{children}</Layout>
      </body>
    </html>
  )
}
