import type { DraftFlag, Localized } from "./common";

export interface ProfileSource {
  fullName: string;
  role: Localized<string>;
  experienceSince: number;
  summary: Localized<string> & DraftFlag;
  about: Localized<string[]> & DraftFlag;
  currentFocus: {
    company: string;
    description: Localized<string>;
  };
  availability: Localized<string>;
  /** Path inside app/public, e.g. "/img/artur-haber.jpg". `null` until the file is provided. */
  photo: { src: string; width: number; height: number } | null;
  /** Path inside app/public, e.g. "/files/artur-haber-cv.pdf". `null` until the file is provided. */
  cv: Localized<string | null>;
}

export interface Profile {
  fullName: string;
  role: string;
  experienceSince: number;
  summary: string;
  about: string[];
  currentFocus: {
    company: string;
    description: string;
  };
  availability: string;
  photo: { src: string; width: number; height: number } | null;
  cv: string | null;
  draft: string[];
}
