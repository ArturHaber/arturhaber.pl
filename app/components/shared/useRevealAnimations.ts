'use client'

import { useRef } from 'react'
import { gsap, markGsapReady, MOTION_OK, ScrollTrigger, useGSAP } from '@/_helpers/client/gsap'

/**
 * Reveals `.js-reveal` elements (fade + rise) and draws `.js-reveal-line` rules
 * as they scroll into view. Elements are pre-hidden in CSS, so there is no flash before hydration.
 */
export default function useRevealAnimations<T extends HTMLElement>() {
  const scopeRef = useRef<T>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(MOTION_OK, () => {
        if (!document.documentElement.classList.contains('js')) {
          return
        }

        markGsapReady()

        const items = gsap.utils.toArray<HTMLElement>('.js-reveal', scopeRef.current)
        const lines = gsap.utils.toArray<HTMLElement>('.js-reveal-line', scopeRef.current)

        gsap.set(items, { y: 24 })
        gsap.set(lines, { transformOrigin: 'left center' })

        ScrollTrigger.batch(items, {
          start: 'top 90%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.9,
              stagger: 0.08,
              ease: 'power3.out',
              clearProps: 'transform',
            }),
        })

        ScrollTrigger.batch(lines, {
          start: 'top 95%',
          once: true,
          onEnter: (batch) => gsap.to(batch, { scaleX: 1, duration: 1.2, stagger: 0.06, ease: 'expo.out' }),
        })
      })

      return () => mm.revert()
    },
    { scope: scopeRef },
  )

  return scopeRef
}
