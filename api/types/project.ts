import type { DraftFlag, Localized } from "./common";

export interface ProjectSource extends DraftFlag {
  id: string;
  title: Localized<string>;
  role: Localized<string>;
  year: number | null;
  description: Localized<string>;
  technologies: string[];
  url: string | null;
}

export interface Project {
  id: string;
  title: string;
  role: string;
  year: number | null;
  description: string;
  technologies: string[];
  url: string | null;
  draft: boolean;
}
