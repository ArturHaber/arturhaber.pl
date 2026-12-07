import type { Localized } from "./common";

export interface SkillGroupSource {
  id: string;
  title: Localized<string>;
  items: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}
