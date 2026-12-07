import type { Localized } from "./common";

export interface ContactLink {
  id: "email" | "linkedin" | "github";
  label: string;
  href: string;
  value: string;
}

export interface ContactSource {
  email: string;
  links: ContactLink[];
  collaboration: Localized<{ title: string; description: string }[]>;
}

export interface Contact {
  email: string;
  links: ContactLink[];
  collaboration: { title: string; description: string }[];
}

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
}

export type ContactField = keyof ContactMessage;

export type ContactViolationCode =
  "required" | "too_short" | "too_long" | "invalid_email";

export interface ContactViolation {
  field: ContactField;
  code: ContactViolationCode;
}
