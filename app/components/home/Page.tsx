import type { Locale } from '@api/types/common'
import { contactService } from '@/_services/server/contact.service'
import { experienceService } from '@/_services/server/experience.service'
import { profileService } from '@/_services/server/profile.service'
import { projectsService } from '@/_services/server/projects.service'
import { skillsService } from '@/_services/server/skills.service'
import { getDictionary } from '@/i18n/getDictionary'
import Detail from '@/components/home/Detail'

export default async function Page({ locale }: { locale: Locale }) {
  const [profile, skills, experience, projects, contact] = await Promise.all([
    profileService.get(locale),
    skillsService.get(locale),
    experienceService.get(locale),
    projectsService.get(locale),
    contactService.get(locale),
  ])

  return (
    <Detail
      locale={locale}
      profile={profile}
      skills={skills}
      experience={experience}
      projects={projects}
      contact={contact}
      dictionary={getDictionary(locale)}
    />
  )
}
