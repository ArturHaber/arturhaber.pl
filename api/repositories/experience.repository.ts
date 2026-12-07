import { experienceData } from "../data/experience";
import { localize, type Locale } from "../types/common";
import type { Experience } from "../types/experience";

export function findExperience(locale: Locale): Experience[] {
  return experienceData
    .map(({ role, description, draft, ...rest }) => ({
      ...rest,
      role: localize(role, locale),
      description: localize(description, locale),
      draft: Boolean(draft),
    }))
    .sort((a, b) => b.startDate.localeCompare(a.startDate));
}
