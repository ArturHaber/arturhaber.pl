import { cacheLife, cacheTag } from 'next/cache'
import { findSkillGroups } from '@api/repositories/skills.repository'
import type { Locale } from '@api/types/common'
import type { SkillGroup } from '@api/types/skill'

async function get(locale: Locale): Promise<SkillGroup[]> {
  'use cache'
  cacheLife('days')
  cacheTag('skills', `skills:${locale}`)

  return findSkillGroups(locale)
}

export const skillsService = {
  get,
}
