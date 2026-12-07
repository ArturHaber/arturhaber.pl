import { skillsData } from "../data/skills";
import { localize, type Locale } from "../types/common";
import type { SkillGroup } from "../types/skill";

export function findSkillGroups(locale: Locale): SkillGroup[] {
  return skillsData.map(({ id, title, items }) => ({
    id,
    title: localize(title, locale),
    items,
  }));
}
