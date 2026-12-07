'use client'

import type { ReactNode } from 'react'
import useHeroAnimations from '@/components/home/useHeroAnimations'

export default function HeroAnimationsClient({ children }: { children: ReactNode }) {
  const scopeRef = useHeroAnimations()

  return <div ref={scopeRef}>{children}</div>
}
