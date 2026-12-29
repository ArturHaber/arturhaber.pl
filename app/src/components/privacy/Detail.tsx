import type { Dictionary } from '@/i18n/dictionaries/pl'

interface Props {
  dictionary: Dictionary
}

export default function Detail({ dictionary }: Props) {
  const { privacy } = dictionary

  return (
    <div className="container-page pt-12 pb-20 md:pt-20 md:pb-28">
      <header className="max-w-3xl">
        <h1 className="font-serif text-title leading-none tracking-tight wrap-break-word">{privacy.title}</h1>
        <p className="mt-6 font-mono text-xs text-ink-muted">{privacy.updated}</p>
      </header>

      <div aria-hidden="true" className="mt-14 h-px bg-line md:mt-20" />

      <div className="mt-14 max-w-3xl space-y-12 md:mt-20">
        {privacy.sections.map((section) => (
          <section key={section.title}>
            <h2 className="font-serif text-3xl leading-tight tracking-tight">{section.title}</h2>
            <div className="mt-4 space-y-4 text-lg leading-relaxed text-ink-muted">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
