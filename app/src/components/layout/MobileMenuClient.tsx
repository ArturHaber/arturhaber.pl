'use client'

import Link from 'next/link'
import { useEffect, useId, useRef, useState } from 'react'
import { gsap, MOTION_OK, useGSAP } from '@/_helpers/client/gsap'

interface Props {
  links: { href: string; label: string }[]
  labels: { menu: string; open: string; close: string }
}

const CLOSED_CLIP = 'inset(0 0 100% 0)'
const OPEN_CLIP = 'inset(0 0 0% 0)'

export default function MobileMenuClient({ links, labels }: Props) {
  const panelId = useId()
  const wrapperRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!open) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    document.documentElement.style.overflow = 'hidden'

    const media = window.matchMedia('(min-width: 48rem)')
    const handleResize = () => media.matches && setOpen(false)

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)
    media.addEventListener('change', handleResize)

    return () => {
      document.documentElement.style.overflow = ''
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
      media.removeEventListener('change', handleResize)
    }
  }, [open])

  useGSAP(
    () => {
      const panel = panelRef.current

      if (open) {
        setVisible(true)
      }

      if (!panel) {
        return
      }

      const mm = gsap.matchMedia()

      mm.add(MOTION_OK, () => {
        const items = panel.querySelectorAll('li')

        if (open) {
          gsap
            .timeline({ defaults: { ease: 'power3.out' } })
            .fromTo(panel, { clipPath: CLOSED_CLIP }, { clipPath: OPEN_CLIP, duration: 0.6, ease: 'expo.out' })
            .fromTo(items, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.07 }, 0.15)
        } else {
          gsap.to(panel, {
            clipPath: CLOSED_CLIP,
            duration: 0.4,
            ease: 'power3.in',
            onComplete: () => setVisible(false),
          })
        }
      })

      mm.add('(prefers-reduced-motion: reduce)', () => {
        if (!open) {
          setVisible(false)
        }
      })

      return () => mm.revert()
    },
    { dependencies: [open, visible], scope: wrapperRef },
  )

  const lineClass =
    'absolute left-0 h-0.5 w-6 bg-current transition-transform duration-300 motion-reduce:transition-none'

  return (
    <div ref={wrapperRef} className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="grid size-9 cursor-pointer place-items-center rounded-full text-ink transition-colors duration-300 hover:bg-paper-raised"
      >
        <span className="sr-only">{open ? labels.close : labels.open}</span>
        <span aria-hidden="true" className="relative block h-4 w-6">
          <span className={`${lineClass} top-0 ${open ? 'translate-y-[7px] rotate-45' : ''}`} />
          <span className={`${lineClass} top-[7px] ${open ? 'scale-x-0' : ''}`} />
          <span className={`${lineClass} top-3.5 ${open ? '-translate-y-[7px] -rotate-45' : ''}`} />
        </span>
      </button>

      <div
        ref={panelRef}
        id={panelId}
        hidden={!visible}
        data-lenis-prevent
        className="fixed inset-0 -z-10 h-dvh overflow-y-auto bg-paper"
      >
        <nav aria-label={labels.menu} className="container-page flex min-h-full flex-col justify-center pb-12 pt-32">
          <ul className="space-y-1">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-line py-5 font-serif text-3xl leading-none tracking-tight wrap-break-word sm:text-5xl"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  )
}
