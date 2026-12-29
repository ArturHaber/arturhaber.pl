import type { Locale } from '@/types/common'
import { contactService } from '@/_services/server/contact.service'
import { profileService } from '@/_services/server/profile.service'
import { skillsService } from '@/_services/server/skills.service'
import { getDictionary } from '@/i18n/getDictionary'
import HeroClient from '@/components/home/components/hero/HeroClient'
import { splitFullName } from '@/components/home/shared/mapProfile'

export default async function HeroServer({ locale }: { locale: Locale }) {
  const [profile, skills, contact] = await Promise.all([
    profileService.get(locale),
    skillsService.get(locale),
    contactService.get(locale),
  ])

  return (
    <HeroClient
      locale={locale}
      name={splitFullName(profile)}
      role={profile.role}
      summary={profile.summary}
      photo={profile.photo}
      cv={profile.cv}
      since={profile.experienceSince}
      stack={skills.find((group) => group.id === 'daily')?.items.slice(0, 3) ?? []}
      email={contact.email}
      linkedinUrl={contact.links.find((link) => link.id === 'linkedin')?.href ?? null}
      dictionary={getDictionary(locale).hero}
    />
  )
}
