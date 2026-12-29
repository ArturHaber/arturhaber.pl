import type { Locale } from '@/types/common'
import { contactService } from '@/_services/server/contact.service'
import { getDictionary } from '@/i18n/getDictionary'
import Detail from '@/components/contact/Detail'

export default async function Page({ locale }: { locale: Locale }) {
  const contact = await contactService.get(locale)

  return <Detail locale={locale} contact={contact} dictionary={getDictionary(locale)} />
}
