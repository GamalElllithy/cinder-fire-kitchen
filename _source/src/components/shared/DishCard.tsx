import { Link } from 'react-router-dom'
import type { Dish } from '../../data/menu'
import { localizeDish } from '../../data/menu'
import { useLocale } from '../../i18n/context'
import { Figure } from '../ui/Figure'
import { FireMarks } from './FireMark'
import { price } from '../../utils/format'
import { cn } from '../../utils/cn'

export function DishCard({
  dish,
  className,
  aspect = 'aspect-[4/5]',
  sizes = '(min-width: 1024px) 33vw, 100vw',
}: {
  dish: Dish
  className?: string
  aspect?: string
  sizes?: string
}) {
  const { locale } = useLocale()
  const d = localizeDish(dish, locale)

  return (
    <Link to={`/menu/${dish.slug}`} className={cn('group block', className)}>
      <div className="overflow-hidden">
        <Figure
          asset={dish.image}
          className={cn('transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]', aspect)}
          sizes={sizes}
          alt={d.name}
        />
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <h3 className="font-display text-[1.35rem] leading-tight text-bone transition-colors duration-300 group-hover:text-ember">
          {d.name}
        </h3>
        <span className="shrink-0 font-display text-[1.15rem] text-bone/80 tabular-nums">
          {price(dish.price)}
        </span>
      </div>
      <p className="mt-2 max-w-[38ch] text-[13px] leading-relaxed text-ash">{d.description}</p>
      <FireMarks methods={dish.methods} className="mt-4" />
    </Link>
  )
}
