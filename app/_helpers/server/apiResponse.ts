import { NextResponse, type NextRequest } from 'next/server'
import type { ApiError, ApiSuccess } from '@api/http/response'
import { DEFAULT_LOCALE, hasLocale, LOCALES, type Locale } from '@api/types/common'

const CACHE_HEADERS = { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' }

export const apiSuccess = <T>(data: T, { cache = false, status = 200 } = {}) =>
  NextResponse.json<ApiSuccess<T>>({ data }, { status, headers: cache ? CACHE_HEADERS : undefined })

export const apiError = <V = unknown>(status: number, title: string, detail: string, violations: V[] = []) =>
  NextResponse.json<ApiError<V>>({ error: { status, title, detail, violations } }, { status })

type LocaleResult = { locale: Locale; error: null } | { locale: null; error: NextResponse }

/** Reads `?locale=` (defaults to Polish) and returns a 400 response for unsupported values. */
export function resolveLocale(request: NextRequest): LocaleResult {
  const locale = request.nextUrl.searchParams.get('locale') ?? DEFAULT_LOCALE

  if (!hasLocale(locale)) {
    return {
      locale: null,
      error: apiError(400, 'Unsupported locale', `Supported locales: ${LOCALES.join(', ')}.`),
    }
  }

  return { locale, error: null }
}

/** Wraps a GET handler body so unexpected failures end up as a consistent 500 response. */
export async function handleGet<T>(request: NextRequest, load: (locale: Locale) => Promise<T>) {
  const { locale, error } = resolveLocale(request)

  if (error) {
    return error
  }

  try {
    return apiSuccess(await load(locale), { cache: true })
  } catch (e) {
    console.error(`GET ${request.nextUrl.pathname} failed:`, e)
    return apiError(500, 'Internal Server Error', 'Failed to load data.')
  }
}
