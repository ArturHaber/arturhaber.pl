import { projectsData } from "../data/projects";
import { localize, type Locale } from "../types/common";
import type { Project } from "../types/project";

export function findProjects(locale: Locale): Project[] {
  return projectsData.map(({ title, role, description, draft, ...rest }) => ({
    ...rest,
    title: localize(title, locale),
    role: localize(role, locale),
    description: localize(description, locale),
    draft: Boolean(draft),
  }));
}
