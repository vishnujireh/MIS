import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '../../utils/cn'

type Variant = 'primary' | 'secondary' | 'accent' | 'light' | 'outline-light' | 'link'
type Size = 'md' | 'lg'

const base =
  'group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 focus-visible:outline-offset-4 disabled:cursor-not-allowed disabled:opacity-60'

const variants: Record<Variant, string> = {
  primary: 'bg-royal text-white shadow-[0_6px_16px_-6px_rgb(0_48_128/0.55)] hover:bg-navy hover:-translate-y-0.5',
  secondary: 'border border-navy/15 bg-white text-navy hover:border-royal hover:text-royal',
  accent: 'bg-crimson text-white shadow-[0_6px_16px_-6px_rgb(184_32_39/0.55)] hover:bg-crimson-700 hover:-translate-y-0.5',
  light: 'bg-white text-navy hover:bg-cream hover:-translate-y-0.5',
  'outline-light': 'border border-white/35 text-white hover:border-white hover:bg-white/10',
  link: 'px-0 text-royal hover:text-navy',
}

const sizes: Record<Size, string> = {
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-7 text-[0.9375rem]',
}

type Props = {
  to: string
  children: ReactNode
  variant?: Variant
  size?: Size
  arrow?: boolean
  className?: string
}

export function Button({ to, children, variant = 'primary', size = 'md', arrow, className }: Props) {
  const cls = cn(base, variants[variant], variant === 'link' ? 'h-auto text-sm' : sizes[size], className)
  const content = (
    <>
      {children}
      {arrow && <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />}
    </>
  )
  if (/^(https?:|mailto:|tel:)/.test(to)) {
    return (
      <a href={to} className={cls} target={to.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
        {content}
      </a>
    )
  }
  return (
    <Link to={to} className={cls}>
      {content}
    </Link>
  )
}
