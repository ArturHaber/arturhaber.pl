import { contactData } from "../data/contact";
import { localize, type Locale } from "../types/common";
import type { Contact } from "../types/contact";

export function findContact(locale: Locale): Contact {
  return {
    email: contactData.email,
    links: contactData.links,
    collaboration: localize(contactData.collaboration, locale),
  };
}
