import type { Profile } from '@api/types/profile'

interface Props {
  title: string
  profile: Profile
}

export default function CurrentFocus({ title, profile }: Props) {
  return (
    <section aria-labelledby="now-title" className="bg-paper-raised transition-colors duration-300">
      <div className="container-page grid gap-8 py-20 md:py-28 lg:grid-cols-12 lg:gap-12">
        <h2 id="now-title" className="eyebrow js-reveal lg:col-span-3 lg:pt-3">
          {title}
        </h2>
        <div className="lg:col-span-9">
          <p className="js-reveal max-w-4xl font-serif text-3xl leading-[1.2] text-pretty md:text-[2.75rem] md:leading-[1.15]">
            {profile.currentFocus.description}
          </p>
          <p className="js-reveal mt-10 flex items-center gap-3 text-sm text-ink-muted">
            <span aria-hidden="true" className="h-px w-10 bg-accent" />
            {profile.availability}
          </p>
        </div>
      </div>
    </section>
  )
}
