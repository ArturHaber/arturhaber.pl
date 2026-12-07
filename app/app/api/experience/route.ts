import type { NextRequest } from 'next/server'
import { handleGet } from '@/_helpers/server/apiResponse'
import { experienceService } from '@/_services/server/experience.service'

export async function GET(request: NextRequest) {
  return handleGet(request, experienceService.get)
}
