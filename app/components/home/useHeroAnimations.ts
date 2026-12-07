'use client'

import { useRef } from 'react'
import { gsap, markGsapReady, MOTION_OK, useGSAP } from '@/_helpers/client/gsap'

/** Intro for the hero: draws the rule under the name and staggers secondary items in. */
export default function useHeroAnimations() {
  const scopeRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(MOTION_OK, () => {
        if (!document.documentElement.classList.contains('js')) {
          return
        }

        markGsapReady()

        const q = gsap.utils.selector(scopeRef)

        gsap
          .timeline({ defaults: { ease: 'power3.out' } })
          .to(q('.js-hero-rule'), { scaleX: 1, duration: 1.1, ease: 'expo.inOut' }, 0.1)
          .fromTo(
            q('.js-hero-item'),
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, clearProps: 'transform' },
            0.25,
          )
      })

      return () => mm.revert()
    },
    { scope: scopeRef },
  )

  return scopeRef
}
