import { handleApiResponse } from '@/_helpers/handleApiResponse'
import type { Locale } from '@/types/common'
import type { Employers } from '@/types/employers'

const cache = new Map<Locale, Promise<Employers>>()

function get(locale: Locale) {
  let request = cache.get(locale)

  if (!request) {
    request = fetch(`/api/employers?locale=${locale}`, { headers: { accept: 'application/json' } })
      .then((response) => handleApiResponse<Employers>(response))
      .catch((error) => {
        cache.delete(locale)
        throw error
      })
    cache.set(locale, request)
  }

  return request
}

export const employersService = {
  get,
}
