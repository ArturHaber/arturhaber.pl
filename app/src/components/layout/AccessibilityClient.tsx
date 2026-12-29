'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { CONTRAST_STORAGE_KEY, DEFAULT_FONT_SCALE, FONT_SCALES, FONT_STORAGE_KEY } from '@/_helpers/theme'
import type { Dictionary } from '@/i18n/dictionaries/pl'

interface Props {
  labels: Dictionary['accessibility']
}

const store = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value)
  } catch {
    return
  }
}

const BUTTON_CLASS =
  'grid min-h-10 min-w-10 cursor-pointer place-items-center rounded-full border border-line px-3 text-sm text-ink transition-colors hover:bg-paper-raised disabled:cursor-not-allowed disabled:opacity-40'

export default function AccessibilityClient({ labels }: Props) {
  const panelId = useId()
  const wrapperRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  const [scale, setScale] = useState(DEFAULT_FONT_SCALE)
  const [highContrast, setHighContrast] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    const stored = Number.parseInt(root.dataset.fontScale ?? '', 10)
    const fromSize = FONT_SCALES.findIndex((size) => `${size}%` === root.style.fontSize)

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setScale(Number.isNaN(stored) ? (fromSize === -1 ? DEFAULT_FONT_SCALE : fromSize) : stored)
    setHighContrast(root.dataset.contrast === 'high')
  }, [])

  useEffect(() => {
    if (!open) {
      return
    }

    const close = (event: Event) => {
      if (event.type === 'keydown') {
        if ((event as KeyboardEvent).key !== 'Escape') {
          return
        }

        triggerRef.current?.focus()
      } else if (wrapperRef.current?.contains(event.target as Node)) {
        return
      }

      setOpen(false)
    }

    document.addEventListener('keydown', close)
    document.addEventListener('pointerdown', close)

    return () => {
      document.removeEventListener('keydown', close)
      document.removeEventListener('pointerdown', close)
    }
  }, [open])

  const applyScale = (next: number) => {
    const root = document.documentElement

    root.style.fontSize = `${FONT_SCALES[next]}%`
    root.dataset.fontScale = String(next)
    store(FONT_STORAGE_KEY, String(next))
    setScale(next)
  }

  const toggleContrast = () => {
    const root = document.documentElement
    const next = !highContrast

    if (next) {
      root.dataset.contrast = 'high'
    } else {
      delete root.dataset.contrast
    }

    store(CONTRAST_STORAGE_KEY, next ? 'high' : 'normal')
    setHighContrast(next)
  }

  return (
    <div ref={wrapperRef} className="md:relative">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="grid size-9 cursor-pointer place-items-center rounded-full text-ink transition-colors duration-300 hover:bg-paper-raised"
      >
        <span className="sr-only">{labels.toggle}</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          className="size-4.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="10" cy="4" r="1.6" />
          <path d="M3.5 7.2c4.3 1.2 8.7 1.2 13 0M10 8v4m0 0-2.8 5M10 12l2.8 5" />
        </svg>
      </button>

      {open && (
        <div
          id={panelId}
          role="group"
          aria-label={labels.title}
          className="absolute inset-x-4 top-full z-50 mt-2 rounded-2xl border border-line bg-paper p-4 shadow-lg md:inset-x-auto md:right-0 md:w-72"
        >
          <p className="eyebrow" id={`${panelId}-font`}>
            {labels.fontSize}
          </p>
          <div role="group" aria-labelledby={`${panelId}-font`} className="mt-3 flex items-center gap-2">
            <button type="button" className={BUTTON_CLASS} disabled={scale === 0} onClick={() => applyScale(scale - 1)}>
              <span aria-hidden="true">A−</span>
              <span className="sr-only">{labels.smaller}</span>
            </button>
            <button
              type="button"
              className={BUTTON_CLASS}
              disabled={scale === DEFAULT_FONT_SCALE}
              onClick={() => applyScale(DEFAULT_FONT_SCALE)}
            >
              <span aria-hidden="true">A</span>
              <span className="sr-only">{labels.reset}</span>
            </button>
            <button
              type="button"
              className={BUTTON_CLASS}
              disabled={scale === FONT_SCALES.length - 1}
              onClick={() => applyScale(scale + 1)}
            >
              <span aria-hidden="true">A+</span>
              <span className="sr-only">{labels.larger}</span>
            </button>
            <span aria-live="polite" className="ml-auto font-mono text-xs text-ink-muted">
              {FONT_SCALES[scale]}%
            </span>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={highContrast}
            onClick={toggleContrast}
            className="mt-4 flex w-full cursor-pointer items-center justify-between gap-4 rounded-xl border border-line px-4 py-3 text-left text-sm transition-colors hover:bg-paper-raised"
          >
            {labels.contrast}
            <span
              aria-hidden="true"
              className={`relative h-6 w-11 shrink-0 rounded-full border border-ink transition-colors ${highContrast ? 'bg-ink' : 'bg-transparent'}`}
            >
              <span
                className={`absolute top-0.5 size-4 rounded-full transition-all ${highContrast ? 'left-5.5 bg-paper' : 'left-0.5 bg-ink'}`}
              />
            </span>
          </button>
        </div>
      )}
    </div>
  )
}
