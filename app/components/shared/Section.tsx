import type { ReactNode } from 'react'

interface Props {
  id: string
  index: string
  title: string
  children: ReactNode
}

export default function Section({ id, index, title, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative">
      <div aria-hidden="true" className="js-reveal-line container-page">
        <div className="h-px bg-line" />
      </div>
      <div className="container-page grid gap-10 py-16 md:py-24 lg:grid-cols-12 lg:gap-12">
        <header className="lg:col-span-4 xl:col-span-3">
          <div className="lg:sticky lg:top-24">
            <p className="eyebrow js-reveal">{index}</p>
            <h2
              id={`${id}-title`}
              className="js-reveal mt-3 font-serif text-4xl leading-[1.05] tracking-tight text-balance md:text-5xl"
            >
              {title}
            </h2>
          </div>
        </header>
        <div className="lg:col-span-8 xl:col-span-9">{children}</div>
      </div>
    </section>
  )
}
