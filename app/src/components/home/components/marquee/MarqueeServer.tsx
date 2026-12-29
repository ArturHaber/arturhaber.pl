import type { Locale } from '@/types/common'
import { skillsService } from '@/_services/server/skills.service'
import MarqueeClient from '@/components/home/components/marquee/MarqueeClient'

export default async function MarqueeServer({ locale }: { locale: Locale }) {
  const groups = await skillsService.get(locale)

  return <MarqueeClient items={groups.find((group) => group.id === 'daily')?.items ?? []} />
}
