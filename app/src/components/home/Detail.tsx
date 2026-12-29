import type { Locale } from '@/types/common'
import AboutServer from '@/components/home/components/about/AboutServer'
import CtaServer from '@/components/home/components/cta/CtaServer'
import ExperienceServer from '@/components/home/components/experience/ExperienceServer'
import FocusServer from '@/components/home/components/focus/FocusServer'
import HeroServer from '@/components/home/components/hero/HeroServer'
import MarqueeServer from '@/components/home/components/marquee/MarqueeServer'
import SkillsServer from '@/components/home/components/skills/SkillsServer'

export default function Detail({ locale }: { locale: Locale }) {
  return (
    <>
      <HeroServer locale={locale} />
      <MarqueeServer locale={locale} />
      <AboutServer locale={locale} />
      <SkillsServer locale={locale} />
      <ExperienceServer locale={locale} />
      <FocusServer locale={locale} />
      <CtaServer locale={locale} />
    </>
  )
}
