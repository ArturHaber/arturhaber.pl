export interface ContactLink {
  id: 'email' | 'linkedin' | 'github'
  label: string
  href: string
  value: string
}

export interface Contact {
  email: string
  links: ContactLink[]
}

export interface ContactMessage {
  name: string
  email: string
  message: string
}

export type ContactField = keyof ContactMessage

export type ContactViolationCode = 'required' | 'too_short' | 'too_long' | 'invalid_email'

export type ContactViolationField = ContactField | 'consent'

export interface ContactViolation {
  field: ContactViolationField
  code: ContactViolationCode
}
