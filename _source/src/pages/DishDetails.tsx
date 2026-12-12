import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Container } from '../components/ui/Container'
import { Button } from '../components/ui/Button'
import { Figure } from '../components/ui/Figure'
import { FireMark } from '../components/shared/FireMark'
import { SpiceLevel } from '../components/shared/SpiceLevel'
import { DishCard } from '../components/shared/DishCard'
import { categories, dishes, getDish, localizeCategory, localizeDish, localizeMethod } from '../data/menu'
import { useLocale } from '../i18n/context'
import { price } from '../utils/format'
import { track } from '../utils/analytics'

export default function DishDetails() {
  const { slug } = useParams()
  const { locale, t } = useLocale()
  const dish = getDish(slug)

  useEffect(() => {
    if (dish) track('dish_view', { dish: dish.slug })
  }, [dish])

  if (!dish) return <Navigate to="/menu" replace />

  const d = localizeDish(dish, locale)
  const category = localizeCategory(categories.find((c) => c.id === dish.category)!, locale)
  const related = dishes
    .filter((item) => item.slug !== dish.slug && (item.category === dish.category || item.featured))
    .slice(0, 3)

  return (
    <>
      <div className="border-b border-bone/10 bg-coal pt-28 lg:pt-32">
        <Container>
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-ash transition-colors hover:text-bone"
          >
            <ArrowLeft size={14} strokeWidth={1.6} className="flip-rtl" />
            {t.common.backToMenu}
          </Link>
        </Container>
      </div>

      <section className="bg-coal">
        <Container className="grid gap-12 py-12 lg:grid-cols-[1fr_1fr] lg:gap-20 lg:py-20">
          <Figure
            asset={dish.image}
            className="aspect-[4/5] lg:sticky lg:top-28 lg:self-start"
            sizes="(min-width: 1024px) 46vw, 100vw"
            alt={d.name}
            priority
          />

          <div className="flex flex-col justify-center">
            <div className="flex items-center gap-3 eyebrow text-ash">
              <span className="text-ember">{category.index}</span>
              <span className="h-px w-7 bg-current opacity-40" />
              <span>{category.name}</span>
            </div>

            <h1 className="mt-5 font-display text-display-md text-bone" data-lines>
              <span className="block overflow-hidden">
                <span data-line className="block">
                  {d.name}
                </span>
              </span>
            </h1>

            <div className="mt-5 flex flex-wrap items-baseline gap-x-6 gap-y-2">
              <span className="font-display text-[1.9rem] text-bone">{price(dish.price)}</span>
              {d.serves && (
                <span className="text-[11px] uppercase tracking-[0.14em] text-ash">{d.serves}</span>
              )}
              {dish.signature && (
                <span className="border border-ember/50 px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-ember">
                  {t.common.signature}
                </span>
              )}
            </div>

            <p className="mt-7 max-w-[46ch] text-[15px] leading-[1.75] text-ash">{d.description}</p>

            <div className="mt-9 border-t border-bone/10 pt-7">
              <h2 className="eyebrow text-ash">{t.common.inThePlate}</h2>
              <ul className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2.5">
                {d.ingredients.map((item) => (
                  <li key={item} className="flex items-baseline gap-2 text-[13px] text-bone/75">
                    <span className="h-1 w-1 shrink-0 translate-y-[-2px] bg-ember" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-bone/10 pt-7">
              <h2 className="eyebrow text-ash">{t.common.howItsCooked}</h2>
              <div className="mt-4 space-y-4">
                {dish.methods.map((m) => {
                  const meta = localizeMethod(m, locale)
                  return (
                    <div key={m} className="flex items-start gap-3">
                      <FireMark method={m} className="mt-[3px] text-ember" />
                      <div>
                        <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-bone">
                          {meta.label}
                        </p>
                        <p className="mt-1 text-[13px] leading-relaxed text-ash">{meta.description}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
              {dish.spice > 0 && (
                <div className="mt-5">
                  <SpiceLevel level={dish.spice} />
                </div>
              )}
            </div>

            {d.chefNote && (
              <blockquote className="mt-8 border-s border-ember/60 ps-6">
                <p className="font-display text-[1.25rem] italic leading-snug text-bone/90">
                  “{d.chefNote}”
                </p>
                <footer className="mt-2 text-[10px] uppercase tracking-[0.18em] text-ash">
                  {t.signature.chefLabel}
                </footer>
              </blockquote>
            )}

            {d.allergens && d.allergens.length > 0 && (
              <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-bone/10 pt-6">
                <span className="me-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-ash">
                  {t.common.allergens}
                </span>
                {d.allergens.map((a) => (
                  <span
                    key={a}
                    className="border border-bone/20 px-2 py-1 text-[10px] uppercase tracking-[0.12em] text-bone/70"
                  >
                    {a}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-10 flex flex-wrap gap-3">
              <Button to="/reservations" arrow>
                {t.common.bookTable}
              </Button>
              <Button to="/menu" variant="outline">
                {t.common.backToMenu}
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-bone/10 bg-coal py-16 lg:py-20">
        <Container>
          <h2 className="font-display text-display-sm text-bone">{t.pageDish.more}</h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <DishCard key={item.slug} dish={item} sizes="(min-width: 1024px) 30vw, 100vw" />
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
