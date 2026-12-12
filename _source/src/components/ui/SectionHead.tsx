import type { ReactNode } from 'react'
import { cn } from '../../utils/cn'

interface Props {
  eyebrow?: string
  index?: string
  title: ReactNode | string[]
  intro?: ReactNode
  align?: 'left' | 'center'
  className?: string
  tone?: 'dark' | 'light'
  size?: 'md' | 'lg' | 'xl'
}

export function SectionHead({
  eyebrow,
  index,
  title,
  intro,
  align = 'left',
  className,
  tone = 'dark',
  size = 'md',
}: Props) {
  const lines = Array.isArray(title) ? title : [title]
  const sizeClass =
    size === 'xl' ? 'text-display-lg' : size === 'lg' ? 'text-display-lg' : 'text-display-md'

  return (
    <div
      className={cn(
        'flex flex-col gap-6',
        align === 'center' && 'items-center text-center',
        className,
      )}
    >
      {(eyebrow || index) && (
        <div
          data-reveal
          className={cn(
            'flex items-center gap-3 eyebrow',
            tone === 'dark' ? 'text-ash' : 'text-coal/55',
          )}
        >
          {index && <span className="text-ember">{index}</span>}
          {index && <span className="h-px w-7 bg-current opacity-40" />}
          <span>{eyebrow}</span>
        </div>
      )}

      <h2
        data-lines
        className={cn(
          'font-display text-balance',
          sizeClass,
          tone === 'dark' ? 'text-bone' : 'text-coal',
          align === 'center' && 'mx-auto',
        )}
      >
        {lines.map((line, i) => (
          <span key={i} className="block overflow-hidden">
            <span data-line className="block">
              {line}
            </span>
          </span>
        ))}
      </h2>

      {intro && (
        <div
          data-reveal
          data-reveal-delay="0.12"
          className={cn(
            'max-w-[52ch] text-[15px] leading-relaxed sm:text-base',
            tone === 'dark' ? 'text-ash' : 'text-coal/70',
            align === 'center' && 'mx-auto',
          )}
        >
          {intro}
        </div>
      )}
    </div>
  )
}
