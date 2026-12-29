'use client'

import type { Locale } from '@/types/common'
import type { Experience } from '@/types/experience'
import type { Dictionary } from '@/i18n/dictionaries/pl'
import EmployerClient from '@/components/shared/EmployerClient'
import Section from '@/components/design-system/Section'
import Tag from '@/components/design-system/Tag'
import Typography from '@/components/design-system/Typography'
import { formatYearMonth } from '@/components/home/shared/formatPeriod'
import useRevealAnimations from '@/components/home/shared/useRevealAnimations'

interface Props {
  locale: Locale
  title: string
  items: Experience[]
  dictionary: Dictionary['experience']
}

export default function ExperienceClient({ locale, title, items, dictionary }: Props) {
  const scopeRef = useRevealAnimations<HTMLDivElement>()

  return (
    <div ref={scopeRef}>
      <Section id="experience" title={title}>
        <ol>
          {items.map((item) => (
            <li key={item.id}>
              <div aria-hidden="true" className="js-reveal-line h-px bg-line" />
              <article className="js-reveal grid gap-3 py-8 md:grid-cols-12 md:gap-8">
                <Typography variant="label" className="md:col-span-3 md:pt-2" color="text-ink-muted">
                  <time dateTime={item.startDate}>{formatYearMonth(item.startDate, locale)}</time>
                  {' – '}
                  {item.endDate ? (
                    <time dateTime={item.endDate}>{formatYearMonth(item.endDate, locale)}</time>
                  ) : (
                    <span className="text-accent">{dictionary.present}</span>
                  )}
                </Typography>
                <div className="md:col-span-9">
                  <Typography variant="h3" component="h3">
                    {item.role}{' '}
                    <span className="text-ink-muted italic">
                      — <EmployerClient id={item.id} locale={locale} />
                    </span>
                  </Typography>
                  <Typography variant="caption" className="mt-2" color="text-ink-muted">
                    {item.location}
                  </Typography>
                  <Typography className="mt-3 max-w-2xl" color="text-ink-muted">
                    {item.description}
                  </Typography>
                  {item.technologies.length > 0 && (
                    <ul aria-label={dictionary.technologies} className="mt-5 flex flex-wrap gap-2">
                      {item.technologies.map((technology) => (
                        <li key={technology}>
                          <Tag>{technology}</Tag>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ol>
      </Section>
    </div>
  )
}
