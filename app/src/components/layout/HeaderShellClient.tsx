'use client'

import type { ReactNode } from 'react'
import useHeaderAnimations from '@/components/layout/useHeaderAnimations'

export default function HeaderShellClient({ children }: { children: ReactNode }) {
  const { headerRef, handleFocus } = useHeaderAnimations()

  return (
    <header
      ref={headerRef}
      onFocus={handleFocus}
      className="sticky top-0 z-40 border-b border-line bg-paper transition-[background-color,border-color] duration-300"
    >
      {children}
    </header>
  )
}
