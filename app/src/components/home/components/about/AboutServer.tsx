import type { Locale } from '@/types/common'
import { profileService } from '@/_services/server/profile.service'
import { getDictionary } from '@/i18n/getDictionary'
import AboutClient from '@/components/home/components/about/AboutClient'

export default async function AboutServer({ locale }: { locale: Locale }) {
  const profile = await profileService.get(locale)

  return <AboutClient title={getDictionary(locale).sections.about} paragraphs={profile.about} />
}
