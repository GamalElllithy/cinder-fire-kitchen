import type { ReactNode } from 'react'
import { cn } from '../../utils/cn'

export function Container({
  children,
  className,
  as: Tag = 'div',
}: {
  children: ReactNode
  className?: string
  as?: 'div' | 'section' | 'header' | 'footer' | 'nav'
}) {
  return (
    <Tag className={cn('mx-auto w-full max-w-[1560px] px-5 sm:px-8 lg:px-14', className)}>
      {children}
    </Tag>
  )
}
