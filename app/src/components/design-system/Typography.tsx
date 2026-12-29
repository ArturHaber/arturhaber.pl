import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react'

const VARIANT_CLASSES = {
  display: 'font-serif text-display leading-none tracking-tight',
  h1: 'font-serif text-title leading-none tracking-tight',
  h2: 'font-serif text-4xl leading-none tracking-tight text-balance md:text-5xl',
  h3: 'font-serif text-2xl leading-tight md:text-3xl',
  lead: 'font-serif text-2xl leading-snug text-pretty md:text-3xl md:leading-tight',
  'body-text': 'leading-relaxed',
  caption: 'text-sm leading-relaxed',
  label: 'eyebrow',
} as const

const VARIANT_COMPONENTS = {
  display: 'p',
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  lead: 'p',
  'body-text': 'p',
  caption: 'p',
  label: 'p',
} as const satisfies Record<keyof typeof VARIANT_CLASSES, ElementType>

export type TypographyVariant = keyof typeof VARIANT_CLASSES

type Props<T extends ElementType> = {
  variant?: TypographyVariant
  component?: T
  color?: string
  className?: string
  children?: ReactNode
} & Omit<ComponentPropsWithoutRef<T>, 'color' | 'className' | 'children'>

export default function Typography<T extends ElementType = 'p'>({
  variant = 'body-text',
  component,
  color = 'text-ink',
  className,
  children,
  ...props
}: Props<T>) {
  const Component: ElementType = component ?? VARIANT_COMPONENTS[variant]

  return (
    <Component className={[VARIANT_CLASSES[variant], color, className].filter(Boolean).join(' ')} {...props}>
      {children}
    </Component>
  )
}
