import type { Locale } from '@/types/common'
import { profileService } from '@/_services/server/profile.service'
import { getDictionary } from '@/i18n/getDictionary'
import FocusClient from '@/components/home/components/focus/FocusClient'

export default async function FocusServer({ locale }: { locale: Locale }) {
  const profile = await profileService.get(locale)

  return <FocusClient title={getDictionary(locale).sections.now} description={profile.currentFocus.description} />
}
