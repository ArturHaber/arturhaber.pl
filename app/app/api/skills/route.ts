import type { NextRequest } from 'next/server'
import { handleGet } from '@/_helpers/server/apiResponse'
import { skillsService } from '@/_services/server/skills.service'

export async function GET(request: NextRequest) {
  return handleGet(request, skillsService.get)
}
