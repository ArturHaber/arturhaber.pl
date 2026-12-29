'use client'

import Typography from '@/components/design-system/Typography'
import useRevealAnimations from '@/components/home/shared/useRevealAnimations'

interface Props {
  title: string
  description: string
}

export default function FocusClient({ title, description }: Props) {
  const scopeRef = useRevealAnimations<HTMLElement>()

  return (
    <section ref={scopeRef} aria-labelledby="now-title" className="bg-paper-raised transition-colors duration-300">
      <div className="container-page grid gap-8 py-20 md:py-28 lg:grid-cols-12 lg:gap-12">
        <Typography
          variant="label"
          component="h2"
          id="now-title"
          className="js-reveal lg:col-span-3 lg:pt-3"
          color="text-ink-muted"
        >
          {title}
        </Typography>
        <div className="lg:col-span-9">
          <p className="js-reveal max-w-4xl font-serif text-3xl leading-tight text-pretty md:text-5xl md:leading-tight">
            {description}
          </p>
        </div>
      </div>
    </section>
  )
}
