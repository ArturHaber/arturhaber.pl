import Section from '@/components/shared/Section'

interface Props {
  title: string
  paragraphs: string[]
}

export default function About({ title, paragraphs }: Props) {
  const [lead, ...rest] = paragraphs

  return (
    <Section id="about" index="01" title={title}>
      <p className="js-reveal max-w-3xl font-serif text-2xl leading-snug text-pretty md:text-[2rem] md:leading-[1.25]">
        {lead}
      </p>
      {rest.length > 0 && (
        <div className="mt-10 grid max-w-3xl gap-6 text-ink-muted md:grid-cols-2 md:gap-10">
          {rest.map((paragraph) => (
            <p key={paragraph} className="js-reveal leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>
      )}
    </Section>
  )
}
