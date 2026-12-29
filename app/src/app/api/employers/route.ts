import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
import { getApiEntrypoint } from '@/_helpers/server/fetchApi'
import { apiError } from '@/_helpers/server/apiResponse'
import { hasLocale } from '@/types/common'

export async function GET(request: NextRequest) {
  const locale = request.nextUrl.searchParams.get('locale') ?? 'pl'

  if (!hasLocale(locale)) {
    return apiError(400, 'Unsupported locale', 'Supported locales: pl, en.')
  }

  try {
    const response = await fetch(`${getApiEntrypoint()}/api/employers?locale=${locale}`, { cache: 'no-store' })

    return new NextResponse(await response.text(), {
      status: response.status,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'X-Robots-Tag': 'noindex, nofollow',
        'Cache-Control': 'private, max-age=3600',
      },
    })
  } catch (error) {
    console.error('GET /api/employers failed:', error)
    return apiError(502, 'Bad Gateway', 'Failed to load data.')
  }
}
