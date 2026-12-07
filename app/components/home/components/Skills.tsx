import type { SkillGroup } from '@api/types/skill'
import Section from '@/components/shared/Section'

interface Props {
  title: string
  groups: SkillGroup[]
}

export default function Skills({ title, groups }: Props) {
  return (
    <Section id="skills" index="02" title={title}>
      <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
        {groups.map((group) => (
          <div key={group.id} className="js-reveal">
            <h3 className="flex items-baseline justify-between border-b border-ink pb-3">
              <span className="text-sm font-medium">{group.title}</span>
              <span aria-hidden="true" className="font-mono text-xs text-ink-muted">
                {String(group.items.length).padStart(2, '0')}
              </span>
            </h3>
            <ul className="mt-4 space-y-2">
              {group.items.map((item) => (
                <li key={item} className="font-serif text-[1.375rem] leading-snug">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
