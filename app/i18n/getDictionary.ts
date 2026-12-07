import type { Locale } from '@api/types/common'
import en from './dictionaries/en'
import pl, { type Dictionary } from './dictionaries/pl'

const dictionaries: Record<Locale, Dictionary> = { pl, en }

export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale]
