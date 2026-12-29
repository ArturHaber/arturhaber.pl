import Link from 'next/link'
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

const VARIANT_CLASSES = {
  'pill-filled': 'bg-ink text-paper hover:bg-accent hover:text-paper',
  'pill-outline': 'border border-ink text-ink hover:bg-ink hover:text-paper',
} as const

const BASE_CLASS =
  'group inline-flex min-h-12 items-center gap-3 rounded-full py-2 pr-2 pl-6 text-sm font-medium transition-colors duration-300'

interface Props {
  variant?: keyof typeof VARIANT_CLASSES
  href?: string

  external?: boolean
  className?: string
  children: ReactNode
}

type ButtonProps = Props & Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof Props>
type LinkProps = Props & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof Props>

const isInternal = (href: string) => href.startsWith('/') || href.startsWith('#')

function Arrow({ external }: { external?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className="flex size-8 shrink-0 items-center justify-center rounded-full bg-paper text-ink transition-transform duration-300 group-hover:translate-x-0.5"
    >
      <svg
        viewBox="0 0 16 16"
        className="size-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {external ? <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" /> : <path d="M3 8h10M9 4l4 4-4 4" />}
      </svg>
    </span>
  )
}

export default function Button({
  variant = 'pill-filled',
  href,
  external,
  className,
  children,
  ...props
}: ButtonProps | LinkProps) {
  const combined = [BASE_CLASS, VARIANT_CLASSES[variant], className].filter(Boolean).join(' ')
  const content = (
    <>
      {children}
      <Arrow external={external} />
    </>
  )

  if (href) {
    const anchorProps = props as AnchorHTMLAttributes<HTMLAnchorElement>

    if (isInternal(href) && !external) {
      return (
        <Link href={href} className={combined} {...anchorProps}>
          {content}
        </Link>
      )
    }

    return (
      <a
        href={href}
        className={combined}
        {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
        {...anchorProps}
      >
        {content}
      </a>
    )
  }

  const { type = 'button', ...buttonProps } = props as ButtonHTMLAttributes<HTMLButtonElement>

  return (
    <button type={type} className={`${combined} disabled:cursor-not-allowed disabled:opacity-60`} {...buttonProps}>
      {content}
    </button>
  )
}
