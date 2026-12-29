'use client'

import Lenis from 'lenis'
import { useEffect } from 'react'
import { gsap, MOTION_OK, ScrollTrigger } from '@/_helpers/client/gsap'

export default function LenisClient() {
  useEffect(() => {
    const mm = gsap.matchMedia()

    mm.add(MOTION_OK, () => {
      const lenis = new Lenis({ anchors: false })
      const update = (time: number) => lenis.raf(time * 1000)

      lenis.on('scroll', ScrollTrigger.update)
      gsap.ticker.add(update)
      gsap.ticker.lagSmoothing(0)

      return () => {
        gsap.ticker.remove(update)
        lenis.destroy()
      }
    })

    return () => mm.revert()
  }, [])

  return null
}
