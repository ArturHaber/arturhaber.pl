'use client'

import Image from 'next/image'
import type { Locale } from '@/types/common'
import type { Profile } from '@/types/profile'
import LINKS from '@/_helpers/links'
import type { Dictionary } from '@/i18n/dictionaries/pl'
import Button from '@/components/design-system/Button'
import Typography from '@/components/design-system/Typography'
import EmployerClient from '@/components/shared/EmployerClient'
import useHeroAnimations from '@/components/home/shared/useHeroAnimations'

interface Props {
  locale: Locale
  name: { first: string; last: string }
  role: string
  summary: string
  photo: Profile['photo']
  cv: string | null
  since: number
  stack: string[]
  email: string
  linkedinUrl: string | null
  dictionary: Dictionary['hero']
}

export default function HeroClient({
  locale,
  name,
  role,
  summary,
  photo,
  cv,
  since,
  stack,
  email,
  linkedinUrl,
  dictionary,
}: Props) {
  const scopeRef = useHeroAnimations<HTMLElement>()
  const facts = [
    { label: dictionary.facts.experience, value: `${dictionary.since} ${since}` },
    {
      label: dictionary.facts.current,
      value: (
        <>
          {role}, <EmployerClient id="current" locale={locale} />
        </>
      ),
    },
    { label: dictionary.facts.stack, value: stack.join(' · ') },
  ]

  return (
    <section ref={scopeRef} aria-labelledby="hero-title" className="container-page pt-10 pb-16 md:pt-16 md:pb-24">
      <h1 id="hero-title" className="mt-4 md:mt-8">
        <span className="block overflow-hidden pb-2">
          <span className="js-hero-name block font-serif text-hero-first leading-none tracking-tight italic">
            {name.first}
          </span>
        </span>
        <span className="-mt-1 block overflow-hidden pb-2">
          <span className="js-hero-name block text-hero-last leading-none font-bold tracking-tighter">{name.last}</span>
        </span>
        <span className="sr-only"> – {role}</span>
      </h1>

      <div aria-hidden="true" className="js-hero-rule mt-10 h-px origin-left bg-ink" />

      <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <Typography variant="lead" className="js-hero-item" aria-hidden="true" color="text-ink-muted">
            {role}
          </Typography>
          <Typography
            variant="body-text"
            className="js-hero-item mt-6 max-w-xl text-lg text-pretty"
            color="text-ink-muted"
          >
            {summary}
          </Typography>

          <div className="js-hero-item mt-10 flex flex-wrap items-center gap-4">
            <Button href={LINKS.CONTACT[locale]}>{dictionary.contactCta}</Button>
            {cv && (
              <Button href={cv} variant="pill-outline" download>
                {dictionary.cvCta}
              </Button>
            )}
            {linkedinUrl && (
              <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className="link-underline pb-0.5 text-sm">
                LinkedIn <span aria-hidden="true">↗</span>
                <span className="sr-only"> ({dictionary.newTab})</span>
              </a>
            )}
          </div>
        </div>

        <div className="js-hero-item lg:col-span-5">
          {photo && (
            <div className="js-hero-photo mask-b-from-85% mb-8 w-full max-w-md">
              <Image
                src={photo.src}
                width={photo.width}
                height={photo.height}
                alt={dictionary.photoAlt}
                priority
                sizes="(min-width: 1024px) 28rem, 90vw"
                className="photo-outline h-auto w-full"
              />
            </div>
          )}
          <dl className="border-t border-line text-sm">
            {facts.map((fact) => (
              <div key={fact.label} className="flex gap-4 border-b border-line py-3.5">
                <dt className="eyebrow w-30 shrink-0 pt-0.5">{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
            <div className="flex gap-4 border-b border-line py-3.5">
              <dt className="eyebrow w-30 shrink-0 pt-0.5">{dictionary.facts.contact}</dt>
              <dd>
                <a href={`mailto:${email}`} className="link-underline break-all">
                  {email}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
