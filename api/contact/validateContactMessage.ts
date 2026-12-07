import type { ContactMessage, ContactViolation } from "../types/contact";

export const CONTACT_LIMITS = {
  name: { min: 2, max: 100 },
  email: { max: 254 },
  message: { min: 10, max: 5000 },
} as const;

const EMAIL_PATTERN = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

type ValidationResult =
  | { success: true; data: ContactMessage }
  | { success: false; violations: ContactViolation[] };

const readString = (input: Record<string, unknown>, key: string) =>
  typeof input[key] === "string" ? (input[key] as string).trim() : "";

/** Shared by the contact form (client) and POST /api/contact (server). */
export function validateContactMessage(input: unknown): ValidationResult {
  const source =
    typeof input === "object" && input !== null
      ? (input as Record<string, unknown>)
      : {};
  const data: ContactMessage = {
    name: readString(source, "name"),
    email: readString(source, "email"),
    message: readString(source, "message"),
  };
  const violations: ContactViolation[] = [];

  if (!data.name) {
    violations.push({ field: "name", code: "required" });
  } else if (data.name.length < CONTACT_LIMITS.name.min) {
    violations.push({ field: "name", code: "too_short" });
  } else if (data.name.length > CONTACT_LIMITS.name.max) {
    violations.push({ field: "name", code: "too_long" });
  }

  if (!data.email) {
    violations.push({ field: "email", code: "required" });
  } else if (data.email.length > CONTACT_LIMITS.email.max) {
    violations.push({ field: "email", code: "too_long" });
  } else if (!EMAIL_PATTERN.test(data.email)) {
    violations.push({ field: "email", code: "invalid_email" });
  }

  if (!data.message) {
    violations.push({ field: "message", code: "required" });
  } else if (data.message.length < CONTACT_LIMITS.message.min) {
    violations.push({ field: "message", code: "too_short" });
  } else if (data.message.length > CONTACT_LIMITS.message.max) {
    violations.push({ field: "message", code: "too_long" });
  }

  return violations.length
    ? { success: false, violations }
    : { success: true, data };
}
