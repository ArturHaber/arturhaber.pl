import { cacheLife, cacheTag } from 'next/cache'
import type { Locale } from '@/types/common'
import type { Contact } from '@/types/contact'
import { fetchApi } from '@/_helpers/server/fetchApi'

const PATH = '/api/contact'

async function get(locale: Locale): Promise<Contact> {
  'use cache'
  cacheLife('days')
  cacheTag('contact', `contact:${locale}`)

  return fetchApi<Contact>(PATH, locale)
}

export const contactService = {
  get,
}
