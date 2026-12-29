'use client'

import { usePathname } from 'next/navigation'
import { LOCALES, type Locale } from '@/types/common'
import { localizePath } from '@/_helpers/links'

interface Props {
  locale: Locale
  label: string
  switchToLabel: string
}

export default function LanguageSwitcherClient({ locale, label, switchToLabel }: Props) {
  const pathname = usePathname()

  return (
    <nav aria-label={label}>
      <ul className="flex items-center font-mono text-xs uppercase">
        {LOCALES.map((item, index) => (
          <li key={item} className="flex items-center">
            {index > 0 && (
              <span aria-hidden="true" className="px-1 text-line">
                /
              </span>
            )}
            {item === locale ? (
              <span aria-current="true" className="px-1 py-2 text-ink">
                {item}
              </span>
            ) : (
              <a
                href={localizePath(pathname, item)}
                hrefLang={item}
                lang={item}
                aria-label={`${item.toUpperCase()}: ${switchToLabel}`}
                className="px-1 py-2 text-ink-muted transition-colors hover:text-accent"
              >
                {item}
              </a>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}
