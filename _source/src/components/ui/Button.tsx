import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { cn } from '../../utils/cn'

type Variant = 'solid' | 'outline' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

interface Props {
  children: ReactNode
  to?: string
  href?: string
  variant?: Variant
  size?: Size
  className?: string
  onClick?: () => void
  type?: 'button' | 'submit'
  disabled?: boolean
  ariaLabel?: string
  arrow?: boolean
}

const base =
  'group/btn relative inline-flex select-none items-center justify-center gap-2.5 rounded-full font-semibold transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-out disabled:pointer-events-none disabled:opacity-40'

const sizes: Record<Size, string> = {
  sm: 'px-5 py-2.5 text-[11px]',
  md: 'px-7 py-3.5 text-[11.5px]',
  lg: 'px-9 py-4 text-[12px]',
}

const variants: Record<Variant, string> = {
  solid:
    'bg-ember text-bone shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14),0_10px_30px_-12px_rgba(198,83,50,0.9)] hover:bg-ember-deep hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.2),0_16px_36px_-14px_rgba(198,83,50,1)] active:translate-y-px',
  outline:
    'border border-bone/25 bg-bone/[0.03] text-bone hover:border-bone/60 hover:bg-bone hover:text-coal active:translate-y-px',
  ghost: 'text-bone/80 hover:text-bone',
}

export function Button({
  children,
  to,
  href,
  variant = 'solid',
  size = 'md',
  className,
  onClick,
  type = 'button',
  disabled,
  ariaLabel,
  arrow = false,
}: Props) {
  const classes = cn(base, sizes[size], variants[variant], className)
  const inner = (
    <>
      <span className="btn-label uppercase tracking-[0.16em]">{children}</span>
      {arrow && (
        <ArrowRight
          size={14}
          strokeWidth={1.8}
          aria-hidden="true"
          className="flip-rtl -me-1 transition-transform duration-300 group-hover/btn:translate-x-1 rtl:group-hover/btn:-translate-x-1"
        />
      )}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick} aria-label={ariaLabel}>
        {inner}
      </Link>
    )
  }

  if (href) {
    const external = href.startsWith('http')
    return (
      <a
        href={href}
        className={classes}
        onClick={onClick}
        aria-label={ariaLabel}
        target={external ? '_blank' : undefined}
        rel={external ? 'noreferrer noopener' : undefined}
      >
        {inner}
      </a>
    )
  }

  return (
    <button type={type} className={classes} onClick={onClick} disabled={disabled} aria-label={ariaLabel}>
      {inner}
    </button>
  )
}
