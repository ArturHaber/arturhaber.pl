import Link from 'next/link'
import type { Locale } from '@/types/common'
import LINKS from '@/_helpers/links'
import type { Dictionary } from '@/i18n/dictionaries/pl'
import HeaderShellClient from '@/components/layout/HeaderShellClient'
import AccessibilityClient from '@/components/layout/AccessibilityClient'
import MobileMenuClient from '@/components/layout/MobileMenuClient'
import LanguageSwitcherClient from '@/components/layout/LanguageSwitcherClient'
import ThemeToggleClient from '@/components/layout/ThemeToggleClient'

interface Props {
  locale: Locale
  dictionary: Dictionary
}

export default function Header({ locale, dictionary }: Props) {
  const home = LINKS.HOME[locale]
  const sectionLinks = [
    { href: `${home}#about`, label: dictionary.nav.about },
    { href: `${home}#skills`, label: dictionary.nav.skills },
    { href: `${home}#experience`, label: dictionary.nav.experience },
  ]

  return (
    <HeaderShellClient>
      <div className="container-page flex min-h-16 flex-wrap items-center justify-between gap-x-6 gap-y-2 py-2">
        <Link
          href={home}
          aria-label={`Artur Haber – ${dictionary.nav.home}`}
          className="font-serif text-xl leading-none tracking-tight"
        >
          Artur Haber
        </Link>

        <div className="ml-auto flex items-center gap-3 sm:gap-6">
          <nav aria-label={dictionary.nav.label}>
            <ul className="flex items-center gap-5 text-sm">
              {sectionLinks.map((link) => (
                <li key={link.href} className="hidden md:block">
                  <Link href={link.href} className="text-ink-muted transition-colors hover:text-ink">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="hidden md:block">
                <Link href={LINKS.CONTACT[locale]} className="link-underline pb-0.5 text-ink">
                  {dictionary.nav.contact}
                </Link>
              </li>
            </ul>
          </nav>

          <span aria-hidden="true" className="hidden h-5 w-px bg-line md:block" />

          <div className="flex items-center gap-1">
            <LanguageSwitcherClient
              locale={locale}
              label={dictionary.language.label}
              switchToLabel={dictionary.language.switchTo}
            />
            <ThemeToggleClient labels={dictionary.theme} />
            <AccessibilityClient labels={dictionary.accessibility} />
            <MobileMenuClient
              links={[...sectionLinks, { href: LINKS.CONTACT[locale], label: dictionary.nav.contact }]}
              labels={{ menu: dictionary.nav.label, open: dictionary.nav.menuOpen, close: dictionary.nav.menuClose }}
            />
          </div>
        </div>
      </div>
    </HeaderShellClient>
  )
}
