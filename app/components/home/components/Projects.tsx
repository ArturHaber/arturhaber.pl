import type { Project } from '@api/types/project'
import type { Dictionary } from '@/i18n/dictionaries/pl'
import Section from '@/components/shared/Section'

interface Props {
  title: string
  projects: Project[]
  dictionary: Dictionary
}

export default function Projects({ title, projects, dictionary }: Props) {
  return (
    <Section id="projects" index="04" title={title}>
      <ol>
        {projects.map((project, index) => (
          <li key={project.id}>
            <div aria-hidden="true" className="js-reveal-line h-px bg-line" />
            <article className="js-reveal group grid gap-4 py-10 md:grid-cols-12 md:gap-8">
              <span aria-hidden="true" className="font-mono text-xs text-accent md:col-span-1 md:pt-3">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="md:col-span-5">
                <h3 className="font-serif text-3xl leading-[1.05] tracking-tight md:text-4xl">
                  {project.url ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-baseline gap-2 transition-colors hover:text-accent"
                    >
                      {project.title}
                      <span
                        aria-hidden="true"
                        className="text-xl transition-transform duration-300 ease-editorial group-hover:translate-x-1 group-hover:-translate-y-1"
                      >
                        ↗
                      </span>
                      <span className="sr-only"> – {dictionary.projects.visit}</span>
                    </a>
                  ) : (
                    project.title
                  )}
                </h3>
                <p className="mt-3 eyebrow">{[project.role, project.year].filter(Boolean).join(' · ')}</p>
              </div>
              <div className="md:col-span-6">
                <p className="leading-relaxed text-ink-muted">{project.description}</p>
                <ul aria-label={dictionary.projects.technologies} className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <li key={technology} className="border border-line px-2 py-1 font-mono text-[0.6875rem] uppercase">
                      {technology}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </li>
        ))}
      </ol>
      <div aria-hidden="true" className="js-reveal-line h-px bg-line" />
      <p className="js-reveal mt-8 max-w-xl font-serif text-xl leading-snug text-ink-muted italic">
        {dictionary.projects.more}
      </p>
    </Section>
  )
}
