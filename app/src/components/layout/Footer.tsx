import { cacheLife } from 'next/cache'
import type { Dictionary } from '@/i18n/dictionaries/pl'

interface Props {
  dictionary: Dictionary
}

async function CurrentYear() {
  'use cache'
  cacheLife('days')

  return new Date().getFullYear()
}

export default function Footer({ dictionary }: Props) {
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col gap-6 py-8 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-xs text-ink-muted">
          © <CurrentYear /> Artur Haber
        </p>
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <li>
            <a href="#top" className="text-ink-muted transition-colors hover:text-ink">
              {dictionary.footer.backToTop} <span aria-hidden="true">↑</span>
            </a>
          </li>
        </ul>
      </div>
    </footer>
  )
}
