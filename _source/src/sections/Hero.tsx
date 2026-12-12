import { Container } from '../components/ui/Container'
import { Button } from '../components/ui/Button'
import { assets } from '../data/assets'
import { useLocale } from '../i18n/context'
import { track } from '../utils/analytics'

export function Hero() {
  const { t } = useLocale()

  return (
    <section className="relative isolate min-h-[94svh] w-full overflow-hidden">
      <div className="absolute -inset-y-[7%] inset-x-0 -z-10" data-parallax="10">
        <img
          src={assets.heroFire.src}
          srcSet={assets.heroFire.srcset}
          sizes="100vw"
          alt="Meat cooking over open coals at CINDER"
          fetchPriority="high"
          decoding="sync"
          data-hero-media
          className="h-full w-full object-cover object-[58%_center] will-change-transform"
        />
        <div className="absolute inset-0 bg-coal/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-coal via-coal/25 to-coal/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-coal/80 via-transparent to-transparent rtl:bg-gradient-to-l" />
      </div>

      <Container className="relative flex min-h-[94svh] flex-col justify-end pb-9 pt-32 lg:pb-11 lg:pt-40">
        <div data-reveal className="flex items-center gap-3 eyebrow text-bone/75">
          <span className="h-1.5 w-1.5 bg-ember" />
          <span>{t.hero.eyebrow}</span>
        </div>

        <h1 className="mt-7 font-display text-display-xl text-bone" data-lines>
          {t.hero.titleLines.map((line, i) => (
            <span key={i} className="block overflow-hidden">
              <span data-line className="block">
                {line.text}
                {'em' in line && line.em ? <em className="italic text-ember">{line.em}</em> : null}
              </span>
            </span>
          ))}
        </h1>

        <div className="mt-10 flex flex-col gap-9 lg:mt-12 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <p
            data-reveal
            data-reveal-delay="0.35"
            className="max-w-[46ch] text-[15px] leading-relaxed text-bone/80 sm:text-base"
          >
            {t.hero.body}
          </p>

          <div data-reveal data-reveal-delay="0.45" className="flex flex-col gap-3 sm:flex-row">
            <Button to="/menu" arrow onClick={() => track('menu_view', { placement: 'hero' })}>
              {t.common.exploreMenu}
            </Button>
            <Button to="/reservations" variant="outline">
              {t.common.bookTable}
            </Button>
          </div>
        </div>

        <div className="mt-14 flex items-center justify-between gap-6 border-t border-bone/20 pt-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-bone/60">
          <span>{t.common.dinnerService}</span>
          <span className="flex items-center gap-2">
            {t.common.scroll}
            <svg width="11" height="26" viewBox="0 0 11 26" fill="none" aria-hidden="true">
              <path d="M5.5 0v24M5.5 24l4-4M5.5 24l-4-4" stroke="currentColor" strokeWidth="1" />
            </svg>
          </span>
        </div>
      </Container>
    </section>
  )
}
