import type { Locale } from '@api/types/common'
import type { Experience } from '@api/types/experience'
import type { Dictionary } from '@/i18n/dictionaries/pl'
import { formatYearMonth } from '@/components/home/shared/formatPeriod'
import Section from '@/components/shared/Section'

interface Props {
  locale: Locale
  title: string
  items: Experience[]
  dictionary: Dictionary
}

export default function ExperienceList({ locale, title, items, dictionary }: Props) {
  return (
    <Section id="experience" index="03" title={title}>
      <ol>
        {items.map((item) => (
          <li key={item.id} className="group relative">
            <div aria-hidden="true" className="js-reveal-line h-px bg-line" />
            <article className="js-reveal grid gap-3 py-8 md:grid-cols-12 md:gap-8">
              <p className="font-mono text-xs text-ink-muted md:col-span-3 md:pt-2">
                <time dateTime={item.startDate}>{formatYearMonth(item.startDate, locale)}</time>
                {' – '}
                {item.endDate ? (
                  <time dateTime={item.endDate}>{formatYearMonth(item.endDate, locale)}</time>
                ) : (
                  <span className="text-accent">{dictionary.experience.present}</span>
                )}
              </p>
              <div className="md:col-span-9">
                <h3 className="font-serif text-2xl leading-tight md:text-3xl">
                  {item.role} <span className="text-ink-muted italic">— {item.company}</span>
                </h3>
                <p className="mt-3 max-w-2xl leading-relaxed text-ink-muted">{item.description}</p>
                {item.technologies.length > 0 && (
                  <p className="mt-4 font-mono text-xs text-ink-muted">
                    <span className="sr-only">{dictionary.experience.technologies}: </span>
                    {item.technologies.join(' / ')}
                  </p>
                )}
              </div>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  )
}
