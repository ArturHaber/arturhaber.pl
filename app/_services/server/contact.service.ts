import { cacheLife, cacheTag } from 'next/cache'
import { findContact } from '@api/repositories/contact.repository'
import type { Locale } from '@api/types/common'
import type { Contact } from '@api/types/contact'

async function get(locale: Locale): Promise<Contact> {
  'use cache'
  cacheLife('days')
  cacheTag('contact', `contact:${locale}`)

  return findContact(locale)
}

export const contactService = {
  get,
}
