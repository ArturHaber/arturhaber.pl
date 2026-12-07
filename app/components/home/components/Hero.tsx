import Image from 'next/image'
import Link from 'next/link'
import type { Locale } from '@api/types/common'
import type { Profile } from '@api/types/profile'
import LINKS from '@/_helpers/links'
import type { Dictionary } from '@/i18n/dictionaries/pl'
import HeroAnimationsClient from '@/components/home/components/HeroAnimationsClient'

interface Props {
  locale: Locale
  profile: Profile
  stack: string[]
  email: string
  linkedinUrl: string | null
  dictionary: Dictionary
}

export default function Hero({ locale, profile, stack, email, linkedinUrl, dictionary }: Props) {
  const { hero } = dictionary
  const facts = [
    { label: hero.facts.experience, value: `${hero.since} ${profile.experienceSince}` },
    { label: hero.facts.current, value: `${profile.role}, ${profile.currentFocus.company}` },
    { label: hero.facts.stack, value: stack.join(' · ') },
  ]

  return (
    <HeroAnimationsClient>
      <section aria-labelledby="hero-title" className="container-page pt-12 pb-16 md:pt-20 md:pb-24 lg:pt-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <p className="eyebrow js-hero-item flex items-center gap-3">
              <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
              {profile.availability}
            </p>

            <h1 id="hero-title" className="mt-6 font-serif tracking-[-0.02em]">
              <span className="block text-[clamp(3.5rem,11vw,8rem)] leading-[0.9]">{profile.fullName}</span>
              <span className="mt-3 block text-[clamp(1.75rem,4vw,2.75rem)] leading-tight text-ink-muted italic">
                {profile.role}
              </span>
            </h1>

            <div aria-hidden="true" className="js-hero-rule mt-8 h-px max-w-xl origin-left bg-ink" />

            <p className="mt-8 max-w-xl text-lg leading-relaxed text-pretty text-ink-muted md:text-xl">
              {profile.summary}
            </p>

            <div className="js-hero-item mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                href={LINKS.CONTACT[locale]}
                className="group inline-flex items-center gap-3 bg-ink px-5 py-3 text-sm text-paper transition-colors hover:bg-accent"
              >
                {hero.contactCta}
                <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
              {linkedinUrl && (
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline pb-0.5 text-sm"
                >
                  LinkedIn <span aria-hidden="true">↗</span>
                </a>
              )}
              {profile.cv && (
                <a href={profile.cv} download className="link-underline pb-0.5 text-sm">
                  {hero.cvCta} <span aria-hidden="true">↓</span>
                </a>
              )}
            </div>
          </div>

          <aside className="js-hero-item lg:col-span-4 lg:pt-24">
            {profile.photo && (
              <Image
                src={profile.photo.src}
                width={profile.photo.width}
                height={profile.photo.height}
                alt={profile.fullName}
                priority
                sizes="(min-width: 1024px) 28vw, 90vw"
                className="mb-8 aspect-[4/5] w-full max-w-sm object-cover"
              />
            )}
            <dl className="border-t border-line text-sm">
              {facts.map((fact) => (
                <div key={fact.label} className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-line py-3.5">
                  <dt className="eyebrow pt-0.5">{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
              <div className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-line py-3.5">
                <dt className="eyebrow pt-0.5">{hero.facts.contact}</dt>
                <dd>
                  <a href={`mailto:${email}`} className="link-underline break-all">
                    {email}
                  </a>
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>
    </HeroAnimationsClient>
  )
}
