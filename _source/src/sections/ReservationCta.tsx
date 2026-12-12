import { Container } from '../components/ui/Container'
import { Button } from '../components/ui/Button'
import { SectionHead } from '../components/ui/SectionHead'
import { assets } from '../data/assets'
import { site } from '../data/site'
import { useLocale } from '../i18n/context'

export function ReservationCta() {
  const { t } = useLocale()

  return (
    <section className="relative isolate overflow-hidden border-t border-bone/10">
      <div className="absolute inset-0 -z-10">
        <img
          src={assets.heroReserve.src}
          srcSet={assets.heroReserve.srcset}
          sizes="100vw"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-coal/78" />
      </div>

      <Container className="py-24 text-center lg:py-32">
        <SectionHead
          align="center"
          index="08"
          eyebrow={t.reserveCta.eyebrow}
          title={t.reserveCta.title}
          intro={t.reserveCta.intro}
          size="lg"
        />

        <div className="mt-11 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button to="/reservations" arrow>
            {t.common.bookTable}
          </Button>
          <Button href={`mailto:${site.email}`} variant="outline">
            {t.common.emailRoom}
          </Button>
        </div>

        <p className="mt-8 text-[11px] uppercase tracking-[0.18em] text-ash">
          {t.common.dinnerService}
        </p>
      </Container>
    </section>
  )
}
