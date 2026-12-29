import type { ReactNode } from 'react'
import Typography from '@/components/design-system/Typography'

interface Props {
  id: string
  title: string
  children: ReactNode
}

export default function Section({ id, title, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative">
      <div aria-hidden="true" className="js-reveal-line container-page">
        <div className="h-px bg-ink/80" />
      </div>
      <div className="container-page grid gap-10 py-16 md:py-24 lg:grid-cols-12 lg:gap-12">
        <header className="lg:col-span-4 xl:col-span-3">
          <div className="flex items-baseline gap-3 lg:sticky lg:top-24">
            <Typography variant="h2" component="h2" id={`${id}-title`} className="js-reveal italic">
              {title}
            </Typography>
          </div>
        </header>
        <div className="lg:col-span-8 xl:col-span-9">{children}</div>
      </div>
    </section>
  )
}
