import Link from 'next/link'
import type { Locale } from '@api/types/common'
import LINKS from '@/_helpers/links'
import type { Dictionary } from '@/i18n/dictionaries/pl'

interface Props {
  locale: Locale
  email: string
  dictionary: Dictionary
}

export default function ContactCta({ locale, email, dictionary }: Props) {
  return (
    <section aria-labelledby="cta-title" className="container-page py-20 md:py-32">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <h2
            id="cta-title"
            className="js-reveal font-serif text-[clamp(2.5rem,7vw,5.5rem)] leading-[0.95] tracking-[-0.02em] text-balance"
          >
            {dictionary.cta.title}
          </h2>
          <p className="js-reveal mt-6 max-w-md text-lg text-ink-muted">{dictionary.cta.text}</p>
        </div>
        <div className="js-reveal flex flex-col items-start gap-5 lg:col-span-4 lg:items-end">
          <Link
            href={LINKS.CONTACT[locale]}
            className="group inline-flex items-center gap-3 bg-ink px-6 py-4 text-paper transition-colors hover:bg-accent"
          >
            {dictionary.cta.button}
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
          <a href={`mailto:${email}`} className="link-underline font-mono text-sm">
            {email}
          </a>
        </div>
      </div>
    </section>
  )
}
