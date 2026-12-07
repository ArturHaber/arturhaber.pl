'use client'

import { useRef } from 'react'
import { gsap, MOTION_OK, useGSAP } from '@/_helpers/client/gsap'

/** Fades the success message in once the form has been sent. */
export default function useContactFormAnimations(isSent: boolean) {
  const successRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!isSent || !successRef.current) {
        return
      }

      const mm = gsap.matchMedia()

      mm.add(MOTION_OK, () => {
        gsap.from(successRef.current!.children, {
          opacity: 0,
          y: 16,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
        })
      })

      return () => mm.revert()
    },
    { dependencies: [isSent] },
  )

  return successRef
}
