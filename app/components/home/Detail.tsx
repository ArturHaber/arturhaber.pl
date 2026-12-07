import type { Locale } from '@api/types/common'
import type { Contact } from '@api/types/contact'
import type { Experience } from '@api/types/experience'
import type { Profile } from '@api/types/profile'
import type { Project } from '@api/types/project'
import type { SkillGroup } from '@api/types/skill'
import type { Dictionary } from '@/i18n/dictionaries/pl'
import About from '@/components/home/components/About'
import ContactCta from '@/components/home/components/ContactCta'
import CurrentFocus from '@/components/home/components/CurrentFocus'
import ExperienceList from '@/components/home/components/ExperienceList'
import Hero from '@/components/home/components/Hero'
import Projects from '@/components/home/components/Projects'
import Skills from '@/components/home/components/Skills'
import RevealScopeClient from '@/components/shared/RevealScopeClient'

interface Props {
  locale: Locale
  profile: Profile
  skills: SkillGroup[]
  experience: Experience[]
  projects: Project[]
  contact: Contact
  dictionary: Dictionary
}

export default function Detail({ locale, profile, skills, experience, projects, contact, dictionary }: Props) {
  const stack = skills.find((group) => group.id === 'daily')?.items.slice(0, 3) ?? []
  const linkedinUrl = contact.links.find((link) => link.id === 'linkedin')?.href ?? null

  return (
    <>
      <Hero
        locale={locale}
        profile={profile}
        stack={stack}
        email={contact.email}
        linkedinUrl={linkedinUrl}
        dictionary={dictionary}
      />
      <RevealScopeClient>
        <About title={dictionary.sections.about} paragraphs={profile.about} />
        <Skills title={dictionary.sections.skills} groups={skills} />
        <ExperienceList
          locale={locale}
          title={dictionary.sections.experience}
          items={experience}
          dictionary={dictionary}
        />
        <Projects title={dictionary.sections.projects} projects={projects} dictionary={dictionary} />
        <CurrentFocus title={dictionary.sections.now} profile={profile} />
        <ContactCta locale={locale} email={contact.email} dictionary={dictionary} />
      </RevealScopeClient>
    </>
  )
}
