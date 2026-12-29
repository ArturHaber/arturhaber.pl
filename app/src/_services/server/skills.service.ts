import { cacheLife, cacheTag } from 'next/cache'
import type { Locale } from '@/types/common'
import type { SkillGroup } from '@/types/skill'
import { fetchApi } from '@/_helpers/server/fetchApi'

const PATH = '/api/skills'

async function get(locale: Locale): Promise<SkillGroup[]> {
  'use cache'
  cacheLife('days')
  cacheTag('skills', `skills:${locale}`)

  return fetchApi<SkillGroup[]>(PATH, locale)
}

export const skillsService = {
  get,
}
