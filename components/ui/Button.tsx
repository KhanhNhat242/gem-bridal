import type { AnchorHTMLAttributes, ReactNode } from 'react'

type Variant = 'gold' | 'outline-dark' | 'outline-light' | 'ink'

const variants: Record<Variant, string> = {
  gold: 'bg-champagne text-ink border-champagne hover:bg-champagne-deep hover:border-champagne-deep hover:text-ivory',
  ink: 'bg-ink text-ivory hover:bg-champagne hover:text-ink border-ink hover:border-champagne',
  'outline-dark': 'border-ink-soft/70 text-ink-soft hover:bg-ink hover:text-ivory hover:border-ink',
  'outline-light': 'border-ivory/50 text-ivory hover:bg-ivory hover:text-ink hover:border-ivory',
}

export const buttonClass = (variant: Variant = 'gold', extra = '') =>
  `group inline-flex min-h-12 items-center justify-center gap-3 whitespace-nowrap border px-7 text-[0.8125rem] font-medium uppercase tracking-[0.16em] transition-[color,background-color,border-color,transform] duration-500 ease-lux active:scale-[0.98] ${variants[variant]} ${extra}`

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant
  children: ReactNode
}

export function ButtonLink({ variant = 'gold', className = '', children, ...rest }: Props) {
  return (
    <a className={buttonClass(variant, className)} {...rest}>
      {children}
    </a>
  )
}
