import { Container } from '../components/ui/Container'
import { Figure } from '../components/ui/Figure'
import { SectionHead } from '../components/ui/SectionHead'
import { assets } from '../data/assets'
import { useLocale } from '../i18n/context'

const picks = [assets.dishes.tomato, assets.dishes.roastFruit, assets.dishes.flatbreadHerb]

export function Seasonal() {
  const { t } = useLocale()

  return (
    <section className="bg-stone text-coal">
      <Container className="grid gap-14 py-20 sm:py-24 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-20 lg:py-32">
        <SectionHead
          tone="light"
          index="05"
          eyebrow={t.seasonal.eyebrow}
          title={t.seasonal.title}
          intro={t.seasonal.intro}
          size="lg"
        />

        <div className="grid grid-cols-3 gap-4 sm:gap-6">
          {t.seasonal.picks.map((pick, i) => (
            <figure key={pick.name} data-reveal data-reveal-delay={String(i * 0.1)}>
              <Figure
                asset={picks[i]}
                className="aspect-[3/4]"
                sizes="(min-width: 1024px) 15vw, 30vw"
                alt={pick.name}
              />
              <figcaption className="mt-4 border-t border-coal/20 pt-3">
                <span className="block font-display text-[1.05rem] leading-tight text-coal">
                  {pick.name}
                </span>
                <span className="mt-1 block text-[10px] uppercase tracking-[0.14em] text-coal/55">
                  {pick.note}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  )
}
