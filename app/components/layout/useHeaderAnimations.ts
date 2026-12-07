'use client'

import { useRef } from 'react'
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from '@/_helpers/client/gsap'

const REVEAL_OFFSET = 160

/** Hides the header while scrolling down and brings it back on scroll up or keyboard focus. */
export default function useHeaderAnimations() {
  const headerRef = useRef<HTMLElement>(null)
  const moveRef = useRef<((yPercent: number) => void) | null>(null)

  useGSAP(
    () => {
      const header = headerRef.current

      if (!header) {
        return
      }

      const mm = gsap.matchMedia()

      mm.add(MOTION_OK, () => {
        const move = gsap.quickTo(header, 'yPercent', { duration: 0.45, ease: 'power3.out' })
        moveRef.current = move

        ScrollTrigger.create({
          start: 0,
          end: 'max',
          onUpdate: (self) => {
            const shouldHide = self.direction === 1 && self.scroll() > REVEAL_OFFSET && !header.matches(':focus-within')
            move(shouldHide ? -100 : 0)
          },
        })

        return () => {
          moveRef.current = null
        }
      })

      return () => mm.revert()
    },
    { scope: headerRef },
  )

  const handleFocus = () => moveRef.current?.(0)

  return { headerRef, handleFocus }
}
