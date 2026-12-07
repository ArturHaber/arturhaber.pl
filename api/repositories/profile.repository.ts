import { profileData } from "../data/profile";
import { localize, type Locale } from "../types/common";
import type { Profile } from "../types/profile";

export function findProfile(locale: Locale): Profile {
  const { summary, about, currentFocus, availability, role, cv, ...rest } =
    profileData;

  return {
    ...rest,
    role: localize(role, locale),
    summary: localize(summary, locale),
    about: localize(about, locale),
    currentFocus: {
      company: currentFocus.company,
      description: localize(currentFocus.description, locale),
    },
    availability: localize(availability, locale),
    cv: localize(cv, locale),
    draft: [summary.draft && "summary", about.draft && "about"].filter(
      (field): field is string => Boolean(field),
    ),
  };
}
