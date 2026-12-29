'use client'

import type { SkillGroup } from '@/types/skill'
import Section from '@/components/design-system/Section'
import Tag from '@/components/design-system/Tag'
import Typography from '@/components/design-system/Typography'
import useRevealAnimations from '@/components/home/shared/useRevealAnimations'

interface Props {
  title: string
  groups: SkillGroup[]
}

export default function SkillsClient({ title, groups }: Props) {
  const scopeRef = useRevealAnimations<HTMLDivElement>()

  return (
    <div ref={scopeRef}>
      <Section id="skills" title={title}>
        <div>
          {groups.map((group) => (
            <div
              key={group.id}
              className="js-reveal grid gap-4 border-t border-line py-7 first:border-t-0 first:pt-0 md:grid-cols-12 md:gap-8"
            >
              <Typography variant="h3" component="h3" className="md:col-span-4">
                {group.title}
              </Typography>
              <ul className="flex flex-wrap gap-2 md:col-span-8">
                {group.items.map((item) => (
                  <li key={item}>
                    <Tag>{item}</Tag>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>
    </div>
  )
}
