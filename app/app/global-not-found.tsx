import type { Metadata } from 'next'
import Link from 'next/link'
import { fontVariables } from '@/_helpers/fonts'
import { SITE_URL } from '@/_helpers/links'
import { themeScript } from '@/_helpers/theme'
import en from '@/i18n/dictionaries/en'
import pl from '@/i18n/dictionaries/pl'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `404 – ${pl.notFound.title} | Artur Haber`,
  robots: { index: false },
}

// Rendered outside of app/[locale], so the locale is unknown; both languages are shown.
export default function GlobalNotFound() {
  return (
    <html lang="pl" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <main className="container-page flex min-h-svh flex-col justify-center py-20">
          <p className="eyebrow">404</p>
          <h1 className="mt-4 font-serif text-[clamp(3rem,9vw,6.5rem)] leading-[0.92] tracking-[-0.02em]">
            {pl.notFound.title}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink-muted">{pl.notFound.text}</p>
          <Link href="/" className="link-underline mt-8 self-start pb-0.5">
            {pl.notFound.back}
          </Link>

          <div lang="en" className="mt-16 border-t border-line pt-8">
            <p className="font-serif text-3xl">{en.notFound.title}</p>
            <p className="mt-3 max-w-xl text-ink-muted">{en.notFound.text}</p>
            <Link href="/en" className="link-underline mt-6 inline-block pb-0.5">
              {en.notFound.back}
            </Link>
          </div>
        </main>
      </body>
    </html>
  )
}
