import { Link } from 'react-router-dom'
import type { Dish } from '../../data/menu'
import { localizeDish } from '../../data/menu'
import { useLocale } from '../../i18n/context'
import { FireMarks } from './FireMark'
import { SpiceLevel } from './SpiceLevel'
import { price } from '../../utils/format'

export function DishRow({ dish, index }: { dish: Dish; index: number }) {
  const { locale, t } = useLocale()
  const d = localizeDish(dish, locale)

  return (
    <Link
      to={`/menu/${dish.slug}`}
      className="group relative grid grid-cols-[1fr_auto] items-start gap-x-6 border-t border-bone/10 py-7 transition-colors duration-500 hover:border-bone/25 sm:grid-cols-[auto_1fr_auto] sm:gap-x-8"
    >
      <span className="eyebrow hidden pt-2 text-ash/70 sm:block">
        {String(index).padStart(2, '0')}
      </span>

      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h3 className="font-display text-[1.4rem] leading-tight text-bone transition-colors duration-300 group-hover:text-ember sm:text-[1.6rem]">
            {d.name}
          </h3>
          {dish.signature && (
            <span className="border border-ember/50 px-2 py-[2px] text-[9px] font-semibold uppercase tracking-[0.18em] text-ember">
              {t.common.signature}
            </span>
          )}
        </div>
        <p className="mt-1.5 max-w-[52ch] text-[13.5px] leading-relaxed text-ash">{d.description}</p>
        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
          <FireMarks methods={dish.methods} />
          {dish.spice > 0 && <SpiceLevel level={dish.spice} />}
          {d.serves && (
            <span className="text-[10px] uppercase tracking-[0.18em] text-ash/70">{d.serves}</span>
          )}
        </div>
      </div>

      <span className="font-display text-xl text-bone/90 tabular-nums sm:text-[1.4rem]">
        {price(dish.price)}
      </span>

      <span className="pointer-events-none absolute bottom-6 end-24 hidden w-[132px] overflow-hidden opacity-0 transition-all duration-500 group-hover:opacity-100 lg:block">
        <img
          src={dish.image.src}
          srcSet={dish.image.srcset}
          sizes="132px"
          alt=""
          loading="lazy"
          decoding="async"
          className="aspect-[4/3] w-full object-cover"
        />
      </span>
    </Link>
  )
}
