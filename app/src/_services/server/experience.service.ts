import { cacheLife, cacheTag } from 'next/cache'
import type { Locale } from '@/types/common'
import type { Experience } from '@/types/experience'
import { fetchApi } from '@/_helpers/server/fetchApi'

const PATH = '/api/experience'

async function get(locale: Locale): Promise<Experience[]> {
  'use cache'
  cacheLife('days')
  cacheTag('experience', `experience:${locale}`)

  return fetchApi<Experience[]>(PATH, locale)
}

export const experienceService = {
  get,
}
