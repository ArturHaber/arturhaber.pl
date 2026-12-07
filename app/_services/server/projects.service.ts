import { cacheLife, cacheTag } from 'next/cache'
import { findProjects } from '@api/repositories/projects.repository'
import type { Locale } from '@api/types/common'
import type { Project } from '@api/types/project'

async function get(locale: Locale): Promise<Project[]> {
  'use cache'
  cacheLife('days')
  cacheTag('projects', `projects:${locale}`)

  return findProjects(locale)
}

export const projectsService = {
  get,
}
