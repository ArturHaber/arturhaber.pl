import type { Locale } from '@/types/common'
import { handleApiResponse } from '@/_helpers/handleApiResponse'

const DEVELOPMENT_API_URL = 'http://127.0.0.1:8000'

export function getApiEntrypoint() {
  const entrypoint = process.env.API_URL || (process.env.NODE_ENV === 'production' ? '' : DEVELOPMENT_API_URL)

  if (!entrypoint) {
    throw new Error('API_URL is not set. Point it to the PHP API, e.g. API_URL=http://127.0.0.1:8000.')
  }

  return entrypoint.replace(/\/$/, '')
}

export async function fetchApi<T>(path: string, locale: Locale): Promise<T> {
  const response = await fetch(`${getApiEntrypoint()}${path}?locale=${locale}`, {
    headers: { accept: 'application/json' },
  })

  return handleApiResponse<T>(response)
}
