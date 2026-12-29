import type { Locale } from '@/types/common'
import { experienceService } from '@/_services/server/experience.service'
import { getDictionary } from '@/i18n/getDictionary'
import ExperienceClient from '@/components/home/components/experience/ExperienceClient'

export default async function ExperienceServer({ locale }: { locale: Locale }) {
  const items = await experienceService.get(locale)
  const dictionary = getDictionary(locale)

  return (
    <ExperienceClient
      locale={locale}
      title={dictionary.sections.experience}
      items={items}
      dictionary={dictionary.experience}
    />
  )
}
