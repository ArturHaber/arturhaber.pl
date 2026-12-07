import type { Contact } from '@api/types/contact'
import type { Dictionary } from '@/i18n/dictionaries/pl'
import Collaboration from '@/components/contact/components/Collaboration'
import ContactChannels from '@/components/contact/components/ContactChannels'
import ContactFormClient from '@/components/contact/components/ContactFormClient'
import RevealScopeClient from '@/components/shared/RevealScopeClient'

interface Props {
  contact: Contact
  dictionary: Dictionary
}

export default function Detail({ contact, dictionary }: Props) {
  return (
    <RevealScopeClient>
      <div className="container-page pt-12 pb-20 md:pt-20 md:pb-28">
        <header className="max-w-3xl">
          <h1 className="font-serif text-[clamp(3rem,9vw,6.5rem)] leading-[0.92] tracking-[-0.02em]">
            {dictionary.contact.title}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted md:text-xl">{dictionary.contact.lead}</p>
        </header>

        <div aria-hidden="true" className="js-reveal-line mt-14 h-px bg-line md:mt-20" />

        <div className="mt-14 grid gap-16 md:mt-20 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-16 lg:col-span-5">
            <ContactChannels title={dictionary.contact.channels} links={contact.links} />
            <Collaboration title={dictionary.contact.collaboration} items={contact.collaboration} />
          </div>
          <div className="js-reveal lg:col-span-6 lg:col-start-7">
            <ContactFormClient title={dictionary.contact.formTitle} labels={dictionary.form} />
          </div>
        </div>
      </div>
    </RevealScopeClient>
  )
}
