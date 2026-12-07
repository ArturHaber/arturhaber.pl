import type { DraftFlag, Localized } from "./common";

export interface ExperienceSource extends DraftFlag {
  id: string;
  company: string;
  role: Localized<string>;
  /** ISO year-month, e.g. "2021-03" */
  startDate: string;
  /** `null` means the position is current */
  endDate: string | null;
  description: Localized<string>;
  technologies: string[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string | null;
  description: string;
  technologies: string[];
  draft: boolean;
}
