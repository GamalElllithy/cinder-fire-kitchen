import { Container } from '../components/ui/Container'
import { Button } from '../components/ui/Button'
import { SectionHead } from '../components/ui/SectionHead'
import { DishCard } from '../components/shared/DishCard'
import { DishRow } from '../components/shared/DishRow'
import { featuredDishes } from '../data/menu'
import { useLocale } from '../i18n/context'
import { track } from '../utils/analytics'

export function MenuPreview() {
  const { t } = useLocale()
  const [lead, ...rest] = featuredDishes

  return (
    <section className="border-t border-bone/10 bg-coal py-20 sm:py-24 lg:py-32">
      <Container>
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <SectionHead index="04" eyebrow={t.menuPreview.eyebrow} title={t.menuPreview.title} size="lg" />
          <Button
            to="/menu"
            variant="ghost"
            className="hidden shrink-0 pb-2 sm:inline-flex"
            arrow
            onClick={() => track('menu_view', { placement: 'home_preview' })}
          >
            {t.common.seeFullMenu}
          </Button>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <DishCard dish={lead} sizes="(min-width: 1024px) 40vw, 100vw" />

          <div>
            {rest.slice(0, 5).map((dish, i) => (
              <DishRow key={dish.slug} dish={dish} index={i + 2} />
            ))}
            <div className="border-t border-bone/10 pt-8 sm:hidden">
              <Button to="/menu" variant="outline" className="w-full">
                {t.common.seeFullMenu}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
