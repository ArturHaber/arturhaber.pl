import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
import { apiError } from '@/_helpers/server/apiResponse'
import { getApiEntrypoint } from '@/_helpers/server/fetchApi'

const MAX_BODY_BYTES = 16 * 1024

export async function POST(request: NextRequest) {
  if (Number(request.headers.get('content-length') ?? 0) > MAX_BODY_BYTES) {
    return apiError(413, 'Payload Too Large', 'The message is too large.')
  }

  if (!request.headers.get('content-type')?.includes('application/json')) {
    return apiError(415, 'Unsupported Media Type', 'Send the message as application/json.')
  }

  const body = await request.text()

  try {
    const response = await fetch(`${getApiEntrypoint()}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', accept: 'application/json' },
      body,
      cache: 'no-store',
    })

    return new NextResponse(await response.text(), {
      status: response.status,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    })
  } catch (error) {
    console.error('POST /api/contact failed:', error)
    return apiError(502, 'Bad Gateway', 'The message could not be delivered.')
  }
}
