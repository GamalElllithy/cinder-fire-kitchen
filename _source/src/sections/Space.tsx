import { useEffect, useRef } from 'react'
import { Container } from '../components/ui/Container'
import { Figure } from '../components/ui/Figure'
import { SectionHead } from '../components/ui/SectionHead'
import { assets } from '../data/assets'
import { useLocale } from '../i18n/context'

const frames = [
  assets.space01,
  assets.space02,
  assets.space03,
  assets.space04,
  assets.space05,
  assets.space06,
]

export function Space() {
  const { t } = useLocale()
  const railRef = useRef<HTMLDivElement | null>(null)
  const suppressClick = useRef(false)

  /* Pointer drag for the room rail. Touch already scrolls natively; this adds the
     same feel with a mouse, without touching scroll snap while the drag is live.
     Writes are rAF-throttled so a fast drag never queues a layout per mousemove. */
  useEffect(() => {
    const rail = railRef.current
    if (!rail) return

    let dragging = false
    let startX = 0
    let startScroll = 0
    let pointerId: number | null = null
    let frame = 0
    let pending = 0

    const flush = () => {
      frame = 0
      rail.scrollLeft = pending
    }

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || e.button !== 0) return
      dragging = true
      startX = e.clientX
      startScroll = rail.scrollLeft
      pointerId = e.pointerId
      try {
        rail.setPointerCapture(e.pointerId)
      } catch {
        /* capture is best effort */
      }
      rail.classList.add('is-dragging')
    }

    const onMove = (e: PointerEvent) => {
      if (!dragging) return
      const dx = e.clientX - startX
      if (Math.abs(dx) > 4) suppressClick.current = true
      const rtl = getComputedStyle(rail).direction === 'rtl'
      pending = rtl ? startScroll + dx : startScroll - dx
      if (!frame) frame = requestAnimationFrame(flush)
    }

    const onUp = () => {
      if (!dragging) return
      dragging = false
      if (frame) {
        cancelAnimationFrame(frame)
        frame = 0
      }
      if (pointerId !== null) {
        try {
          rail.releasePointerCapture(pointerId)
        } catch {
          /* already released */
        }
        pointerId = null
      }
      rail.classList.remove('is-dragging')
    }

    const onClick = (e: MouseEvent) => {
      if (!suppressClick.current) return
      suppressClick.current = false
      e.preventDefault()
      e.stopPropagation()
    }

    rail.addEventListener('pointerdown', onDown)
    rail.addEventListener('pointermove', onMove)
    rail.addEventListener('pointerup', onUp)
    rail.addEventListener('pointercancel', onUp)
    rail.addEventListener('click', onClick, true)

    return () => {
      if (frame) cancelAnimationFrame(frame)
      rail.removeEventListener('pointerdown', onDown)
      rail.removeEventListener('pointermove', onMove)
      rail.removeEventListener('pointerup', onUp)
      rail.removeEventListener('pointercancel', onUp)
      rail.removeEventListener('click', onClick, true)
    }
  }, [])

  return (
    <section className="bg-coal py-20 sm:py-24 lg:py-32">
      <Container>
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <SectionHead index="07" eyebrow={t.space.eyebrow} title={t.space.title} size="lg" />
          <p className="max-w-[34ch] text-[13px] uppercase tracking-[0.14em] text-ash sm:pb-2">
            {t.space.hint}
          </p>
        </div>
      </Container>

      <div
        ref={railRef}
        className="rail mt-12 flex snap-x snap-proximity select-none gap-4 overflow-x-auto px-5 pb-4 hide-scrollbar sm:gap-6 sm:px-8 lg:mt-16 lg:px-14"
      >
        {frames.map((asset, i) => (
          <figure
            key={t.space.frames[i]}
            className="w-[76vw] shrink-0 snap-start sm:w-[44vw] lg:w-[27vw]"
            data-reveal
            data-reveal-delay={String(i * 0.05)}
          >
            <Figure
              asset={asset}
              className="aspect-[4/5]"
              sizes="(min-width: 1024px) 27vw, (min-width: 640px) 44vw, 76vw"
              alt={t.space.frames[i]}
            />
            <figcaption className="mt-4 flex items-baseline justify-between border-t border-bone/10 pt-3">
              <span className="text-[11px] uppercase tracking-[0.16em] text-ash">{t.space.frames[i]}</span>
              <span className="eyebrow text-ash/50">0{i + 1}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
