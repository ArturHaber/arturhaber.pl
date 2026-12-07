import type { ApiResponse } from '@api/http/response'

export class ApiRequestError<V = unknown> extends Error {
  constructor(
    readonly status: number,
    readonly title: string,
    readonly detail: string,
    readonly violations: V[] = [],
  ) {
    super(`${status} ${title}: ${detail}`)
    this.name = 'ApiRequestError'
  }
}

export async function handleApiResponse<T, V = unknown>(response: Response): Promise<T> {
  const body = (await response.json().catch(() => null)) as ApiResponse<T, V> | null

  if (!body) {
    throw new ApiRequestError<V>(response.status, 'Invalid response', response.statusText)
  }

  if ('error' in body) {
    const { status, title, detail, violations } = body.error
    throw new ApiRequestError<V>(status, title, detail, violations)
  }

  if (!response.ok) {
    throw new ApiRequestError<V>(response.status, 'Error', response.statusText)
  }

  return body.data
}
