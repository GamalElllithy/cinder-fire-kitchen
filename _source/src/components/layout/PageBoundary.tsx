import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import gsap from 'gsap'
import { useScrollAnimations } from '../../animations/useScrollAnimations'

/**
 * Sits inside the route Suspense boundary so the animation pass always runs
 * against mounted page content, never against the loading fallback.
 */
export function PageBoundary({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const ref = useRef<HTMLDivElement>(null)
  useScrollAnimations(pathname)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const tween = gsap.fromTo(
      el,
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', clearProps: 'transform' },
    )
    return () => {
      tween.kill()
    }
  }, [pathname])

  return <div ref={ref}>{children}</div>
}
