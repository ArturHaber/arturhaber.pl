import { cacheLife, cacheTag } from 'next/cache'
import type { Locale } from '@/types/common'
import type { Profile } from '@/types/profile'
import { fetchApi } from '@/_helpers/server/fetchApi'

const PATH = '/api/profile'

async function get(locale: Locale): Promise<Profile> {
  'use cache'
  cacheLife('days')
  cacheTag('profile', `profile:${locale}`)

  return fetchApi<Profile>(PATH, locale)
}

export const profileService = {
  get,
}
