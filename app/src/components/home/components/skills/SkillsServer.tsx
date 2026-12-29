import type { Locale } from '@/types/common'
import { skillsService } from '@/_services/server/skills.service'
import { getDictionary } from '@/i18n/getDictionary'
import SkillsClient from '@/components/home/components/skills/SkillsClient'

export default async function SkillsServer({ locale }: { locale: Locale }) {
  const groups = await skillsService.get(locale)

  return <SkillsClient title={getDictionary(locale).sections.skills} groups={groups} />
}
