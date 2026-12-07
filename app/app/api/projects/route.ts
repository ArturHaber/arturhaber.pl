import type { NextRequest } from 'next/server'
import { handleGet } from '@/_helpers/server/apiResponse'
import { projectsService } from '@/_services/server/projects.service'

export async function GET(request: NextRequest) {
  return handleGet(request, projectsService.get)
}
