import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
// the mobile address bar showing/hiding fires a resize that would re-measure and
// jump the page mid-scroll; this keeps trigger positions stable while scrolling
ScrollTrigger.config({ ignoreMobileResize: true })

const prefersReduced = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * One animation pass per route. Everything is opt-in through data attributes so
 * components stay free of animation logic:
 *   data-reveal            fade + rise
 *   data-reveal-delay=".2" stagger offset in seconds
 *   data-lines             mask-reveals each [data-line] child
 *   data-mask              clip-path image reveal (img child scales down)
 *   data-parallax="10"     subtle vertical parallax, value = strength
 *
 * Elements already in view animate immediately; everything else waits for a
 * ScrollTrigger. If this never runs, content is visible — never hidden.
 */
export function useScrollAnimations(routeKey: string) {
  useEffect(() => {
    if (prefersReduced()) return

    const ctx = gsap.context(() => {
      const fold = window.innerHeight * 0.94

      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        const inView = el.getBoundingClientRect().top < fold
        gsap.fromTo(
          el,
          { opacity: 0, y: inView ? 20 : 32 },
          {
            opacity: 1,
            y: 0,
            duration: inView ? 0.8 : 0.95,
            ease: 'power3.out',
            delay: Number(el.dataset.revealDelay ?? 0),
            ...(inView
              ? {}
              : { scrollTrigger: { trigger: el, start: 'top 88%', once: true } }),
          },
        )
      })

      gsap.utils.toArray<HTMLElement>('[data-lines]').forEach((group) => {
        const lines = group.querySelectorAll<HTMLElement>('[data-line]')
        if (!lines.length) return
        const inView = group.getBoundingClientRect().top < fold
        gsap.fromTo(
          lines,
          { yPercent: 112 },
          {
            yPercent: 0,
            duration: 1.1,
            ease: 'power4.out',
            stagger: 0.085,
            delay: inView ? 0.05 : 0,
            ...(inView
              ? {}
              : { scrollTrigger: { trigger: group, start: 'top 90%', once: true } }),
          },
        )
      })

      gsap.utils.toArray<HTMLElement>('[data-mask]').forEach((el) => {
        const img = el.querySelector('img')
        const inView = el.getBoundingClientRect().top < fold
        const tl = gsap.timeline(
          inView ? {} : { scrollTrigger: { trigger: el, start: 'top 95%', once: true } },
        )
        tl.fromTo(
          el,
          { clipPath: 'inset(0% 0% 100% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'power4.inOut' },
        )
        if (img) {
          tl.fromTo(img, { scale: 1.14 }, { scale: 1, duration: 1.35, ease: 'power3.out' }, 0)
        }
      })

      /* hero: a slow settle out of a tighter crop, so the first frame is alive */
      gsap.utils.toArray<HTMLElement>('[data-hero-media]').forEach((img) => {
        gsap.fromTo(img, { scale: 1.12 }, { scale: 1, duration: 2.6, ease: 'power2.out' })
      })

      if (window.innerWidth >= 768) {
        gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
          const strength = Number(el.dataset.parallax ?? 8)
          gsap.fromTo(
            el,
            { yPercent: -strength / 2 },
            {
              yPercent: strength / 2,
              ease: 'none',
              scrollTrigger: {
                trigger: el.parentElement ?? el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.6,
              },
            },
          )
        })
      }
    })

    /* Measure again once fonts and images have settled, instead of guessing with a
       single timer: late layout shifts are what make a scroll feel like it jumps. */
    const refresh = () => ScrollTrigger.refresh()
    const id = window.setTimeout(refresh, 260)
    document.fonts?.ready.then(refresh).catch(() => {})
    window.addEventListener('load', refresh, { once: true })
    return () => {
      window.clearTimeout(id)
      window.removeEventListener('load', refresh)
      ctx.revert()
    }
  }, [routeKey])
}
