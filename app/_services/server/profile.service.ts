import { cacheLife, cacheTag } from 'next/cache'
import { findProfile } from '@api/repositories/profile.repository'
import type { Locale } from '@api/types/common'
import type { Profile } from '@api/types/profile'

async function get(locale: Locale): Promise<Profile> {
  'use cache'
  cacheLife('days')
  cacheTag('profile', `profile:${locale}`)

  return findProfile(locale)
}

export const profileService = {
  get,
}
