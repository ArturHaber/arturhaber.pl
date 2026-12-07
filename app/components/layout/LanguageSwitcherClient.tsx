'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LOCALES, type Locale } from '@api/types/common'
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
              <Link
                href={localizePath(pathname, item)}
                hrefLang={item}
                lang={item}
                aria-label={switchToLabel}
                className="px-1 py-2 text-ink-muted transition-colors hover:text-accent"
              >
                {item}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}
