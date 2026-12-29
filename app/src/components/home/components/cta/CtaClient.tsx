'use client'

import type { Locale } from '@/types/common'
import LINKS from '@/_helpers/links'
import type { Dictionary } from '@/i18n/dictionaries/pl'
import Button from '@/components/design-system/Button'
import Typography from '@/components/design-system/Typography'
import useRevealAnimations from '@/components/home/shared/useRevealAnimations'

interface Props {
  locale: Locale
  email: string
  dictionary: Dictionary['cta']
}

export default function CtaClient({ locale, email, dictionary }: Props) {
  const scopeRef = useRevealAnimations<HTMLElement>()

  return (
    <section ref={scopeRef} aria-labelledby="cta-title" className="container-page py-20 md:py-32">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <Typography
            variant="display"
            component="h2"
            id="cta-title"
            className="js-reveal text-statement! text-balance"
          >
            {dictionary.title}
          </Typography>
          <Typography className="js-reveal mt-6 max-w-md text-lg" color="text-ink-muted">
            {dictionary.text}
          </Typography>
        </div>
        <div className="js-reveal flex flex-col items-start gap-5 lg:col-span-4 lg:items-end">
          <Button href={LINKS.CONTACT[locale]}>{dictionary.button}</Button>
          <a href={`mailto:${email}`} className="link-underline font-mono text-sm">
            {email}
          </a>
        </div>
      </div>
    </section>
  )
}
