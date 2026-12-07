'use client'

import { THEME_STORAGE_KEY, type Theme } from '@/_helpers/theme'

interface Props {
  labels: { toLight: string; toDark: string }
}

// The current theme lives on <html data-theme>, set before hydration, so labels and icons
// are switched with the `dark:` variant instead of React state. That keeps SSR markup stable.
export default function ThemeToggleClient({ labels }: Props) {
  const handleClick = () => {
    const root = document.documentElement
    const next: Theme = root.dataset.theme === 'dark' ? 'light' : 'dark'

    root.dataset.theme = next

    try {
      localStorage.setItem(THEME_STORAGE_KEY, next)
    } catch {
      // Storage can be unavailable (e.g. private mode); the theme still applies for this visit.
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="group relative grid size-9 cursor-pointer place-items-center rounded-full text-ink transition-colors duration-300 hover:bg-paper-raised"
    >
      <span className="sr-only dark:hidden">{labels.toDark}</span>
      <span className="sr-only hidden dark:block">{labels.toLight}</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        className="size-[18px] transition-transform duration-500 ease-editorial group-hover:-rotate-12 dark:hidden"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M16.5 12.2A7 7 0 0 1 7.8 3.5a7 7 0 1 0 8.7 8.7Z" strokeLinejoin="round" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        className="hidden size-[18px] transition-transform duration-500 ease-editorial group-hover:rotate-45 dark:block"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      >
        <circle cx="10" cy="10" r="3.5" />
        <path d="M10 1.5v2M10 16.5v2M1.5 10h2M16.5 10h2M4 4l1.4 1.4M14.6 14.6 16 16M4 16l1.4-1.4M14.6 5.4 16 4" />
      </svg>
    </button>
  )
}
