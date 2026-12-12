import { Container } from '../components/ui/Container'
import { Button } from '../components/ui/Button'
import { Figure } from '../components/ui/Figure'
import { SectionHead } from '../components/ui/SectionHead'
import { FireMarks } from '../components/shared/FireMark'
import { SpiceLevel } from '../components/shared/SpiceLevel'
import { localizeDish, signatureDish } from '../data/menu'
import { useLocale } from '../i18n/context'
import { price } from '../utils/format'

export function SignatureDish() {
  const { locale, t } = useLocale()
  const dish = localizeDish(signatureDish, locale)

  return (
    <section className="relative bg-coal py-20 sm:py-24 lg:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.02fr_1fr] lg:gap-20">
          <div className="relative">
            <Figure
              asset={dish.image}
              className="aspect-[4/5]"
              sizes="(min-width: 1024px) 46vw, 100vw"
              alt={dish.name}
              parallax={5}
            />
            <div className="absolute start-0 top-0 -translate-y-1/2 bg-coal px-4 py-2">
              <span className="eyebrow text-ember">{t.signature.badge}</span>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <SectionHead
              index="02"
              eyebrow={t.signature.eyebrow}
              title={t.signature.title}
              size="lg"
            />

            <div className="mt-8 space-y-5 text-[15px] leading-[1.75] text-ash">
              <p>{t.signature.p1}</p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-3 border-t border-bone/10 pt-7">
              {dish.ingredients.map((item) => (
                <div key={item} className="flex items-baseline gap-2 text-[13px] text-bone/70">
                  <span className="h-1 w-1 shrink-0 translate-y-[-2px] bg-ember" />
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
              <FireMarks methods={dish.methods} withLabel />
              <SpiceLevel level={dish.spice} />
            </div>

            {dish.chefNote && (
              <blockquote className="mt-10 border-s border-ember/60 ps-6">
                <p className="font-display text-[1.35rem] italic leading-snug text-bone/90">
                  “{dish.chefNote}”
                </p>
                <footer className="mt-3 text-[10px] uppercase tracking-[0.18em] text-ash">
                  {t.signature.chefLabel}
                </footer>
              </blockquote>
            )}

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-[2rem] text-bone">{price(dish.price)}</span>
                <span className="text-[11px] uppercase tracking-[0.14em] text-ash">{dish.serves}</span>
              </div>
              <Button to={`/menu/${dish.slug}`} variant="outline" arrow>
                {t.common.seeDish}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
