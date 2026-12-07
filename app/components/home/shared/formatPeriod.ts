import type { Locale } from '@api/types/common'

const toDate = (yearMonth: string) => {
  const [year, month] = yearMonth.split('-').map(Number)
  return new Date(Date.UTC(year, (month || 1) - 1, 1))
}

export function formatYearMonth(yearMonth: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale, { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(toDate(yearMonth))
}
