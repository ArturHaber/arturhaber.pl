import type { Locale } from '@/types/common'
import { contactService } from '@/_services/server/contact.service'
import { getDictionary } from '@/i18n/getDictionary'
import CtaClient from '@/components/home/components/cta/CtaClient'

export default async function CtaServer({ locale }: { locale: Locale }) {
  const contact = await contactService.get(locale)

  return <CtaClient locale={locale} email={contact.email} dictionary={getDictionary(locale).cta} />
}
