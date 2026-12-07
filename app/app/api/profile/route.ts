import type { NextRequest } from 'next/server'
import { handleGet } from '@/_helpers/server/apiResponse'
import { profileService } from '@/_services/server/profile.service'

export async function GET(request: NextRequest) {
  return handleGet(request, profileService.get)
}
