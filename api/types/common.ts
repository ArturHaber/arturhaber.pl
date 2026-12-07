export const LOCALES = ["pl", "en"] as const;
export const DEFAULT_LOCALE: Locale = "pl";

export type Locale = (typeof LOCALES)[number];

export type Localized<T> = Record<Locale, T>;

export const hasLocale = (value: string | null | undefined): value is Locale =>
  LOCALES.includes(value as Locale);

export const localize = <T>(value: Localized<T>, locale: Locale): T =>
  value[locale];

/**
 * Content marked as draft is placeholder text waiting for real data.
 * It is rendered, but flagged in the API response so it is easy to find and replace.
 */
export interface DraftFlag {
  draft?: boolean;
}
