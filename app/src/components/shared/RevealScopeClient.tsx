'use client'

import type { ReactNode } from 'react'
import useRevealAnimations from '@/components/home/shared/useRevealAnimations'

export default function RevealScopeClient({ children }: { children: ReactNode }) {
  const scopeRef = useRevealAnimations<HTMLDivElement>()

  return <div ref={scopeRef}>{children}</div>
}
