'use client'

import Section from '@/components/design-system/Section'
import Typography from '@/components/design-system/Typography'
import useRevealAnimations from '@/components/home/shared/useRevealAnimations'

interface Props {
  title: string
  paragraphs: string[]
}

export default function AboutClient({ title, paragraphs }: Props) {
  const scopeRef = useRevealAnimations<HTMLDivElement>()
  const [lead, ...rest] = paragraphs

  return (
    <div ref={scopeRef}>
      <Section id="about" title={title}>
        <Typography variant="lead" className="js-reveal max-w-3xl">
          {lead}
        </Typography>
        {rest.length > 0 && (
          <div className="mt-10 grid max-w-3xl gap-6 md:grid-cols-2 md:gap-10">
            {rest.map((paragraph) => (
              <Typography key={paragraph} className="js-reveal" color="text-ink-muted">
                {paragraph}
              </Typography>
            ))}
          </div>
        )}
      </Section>
    </div>
  )
}
