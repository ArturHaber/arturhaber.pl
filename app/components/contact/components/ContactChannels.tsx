import type { ContactLink } from '@api/types/contact'

interface Props {
  title: string
  links: ContactLink[]
}

export default function ContactChannels({ title, links }: Props) {
  return (
    <section aria-labelledby="contact-channels-title" className="js-reveal">
      <h2 id="contact-channels-title" className="eyebrow">
        {title}
      </h2>
      <dl className="mt-6 border-t border-line">
        {links.map((link) => (
          <div key={link.id} className="flex flex-col gap-1 border-b border-line py-5">
            <dt className="text-sm text-ink-muted">{link.label}</dt>
            <dd>
              <a
                href={link.href}
                {...(link.id !== 'email' && { target: '_blank', rel: 'noopener noreferrer' })}
                className="group inline-flex items-baseline gap-2 font-serif text-2xl break-all transition-colors hover:text-accent md:text-3xl"
              >
                {link.value}
                {link.id !== 'email' && (
                  <span
                    aria-hidden="true"
                    className="text-lg transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    ↗
                  </span>
                )}
              </a>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
