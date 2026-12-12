import { Link } from 'react-router-dom'
import { Container } from '../components/ui/Container'
import { Figure } from '../components/ui/Figure'
import { SectionHead } from '../components/ui/SectionHead'
import { localizeMethod, type CookingMethod } from '../data/menu'
import { useLocale } from '../i18n/context'

const order: CookingMethod[] = ['charcoal', 'wood', 'ember', 'smoke']

export function FireMethods() {
  const { locale, t } = useLocale()

  return (
    <section className="border-t border-bone/10 bg-coal py-20 sm:py-24 lg:py-32">
      <Container>
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead index="03" eyebrow={t.methods.eyebrow} title={t.methods.title} size="lg" />
          <p data-reveal className="max-w-[42ch] text-[15px] leading-relaxed text-ash lg:pb-2">
            {t.methods.intro}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 lg:mt-16 lg:grid-cols-4 lg:gap-6">
          {order.map((key, i) => {
            const meta = localizeMethod(key, locale)
            return (
              <Link
                key={key}
                to={`/menu?method=${key}`}
                className="group block"
                data-reveal
                data-reveal-delay={String(i * 0.08)}
              >
                <div className="overflow-hidden">
                  <Figure
                    asset={meta.asset}
                    className="aspect-[3/4] transition-transform duration-[1.4s] ease-out group-hover:scale-[1.04]"
                    sizes="(min-width: 1024px) 24vw, 46vw"
                    alt={meta.label}
                  />
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-4 border-t border-bone/10 pt-4">
                  <h3 className="font-display text-[1.4rem] text-bone transition-colors duration-300 group-hover:text-ember">
                    {meta.label}
                  </h3>
                  <span className="eyebrow text-ash/70">0{i + 1}</span>
                </div>
                <p className="mt-2 text-[13px] leading-relaxed text-ash">{meta.description}</p>
              </Link>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
