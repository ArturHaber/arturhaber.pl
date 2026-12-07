import { cacheLife, cacheTag } from 'next/cache'
import { findExperience } from '@api/repositories/experience.repository'
import type { Locale } from '@api/types/common'
import type { Experience } from '@api/types/experience'

async function get(locale: Locale): Promise<Experience[]> {
  'use cache'
  cacheLife('days')
  cacheTag('experience', `experience:${locale}`)

  return findExperience(locale)
}

export const experienceService = {
  get,
}
