'use client'

import { useRef } from 'react'
import { gsap, markGsapReady, MOTION_OK, useGSAP } from '@/_helpers/client/gsap'

export default function useHeroAnimations<T extends HTMLElement>() {
  const scopeRef = useRef<T>(null)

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
          .fromTo(
            q('.js-hero-name'),
            { yPercent: 100 },
            { yPercent: 0, duration: 1.1, stagger: 0.12, ease: 'expo.out' },
            0.05,
          )
          .to(q('.js-hero-rule'), { scaleX: 1, duration: 1.1, ease: 'expo.inOut' }, 0.2)
          .fromTo(
            q('.js-hero-photo'),
            { clipPath: 'inset(100% 0 0 0)', y: 48 },
            { clipPath: 'inset(0% 0 0 0)', y: 0, duration: 1.3, ease: 'expo.out', clearProps: 'clipPath,transform' },
            0.3,
          )
          .fromTo(
            q('.js-hero-photo img'),
            { scale: 1.18, transformOrigin: '50% 100%' },
            { scale: 1, duration: 1.8, ease: 'expo.out', clearProps: 'transform' },
            0.3,
          )
          .fromTo(
            q('.js-hero-item'),
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, clearProps: 'transform' },
            0.35,
          )
      })

      return () => mm.revert()
    },
    { scope: scopeRef },
  )

  return scopeRef
}
