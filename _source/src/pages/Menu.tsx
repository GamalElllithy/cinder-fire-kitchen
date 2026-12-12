import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import { Container } from '../components/ui/Container'
import { PageHero } from '../components/layout/PageHero'
import { DishRow } from '../components/shared/DishRow'
import { FireMark } from '../components/shared/FireMark'
import {
  categories,
  dishes,
  dishTags,
  localizeCategory,
  localizeMethod,
  localizeTag,
  type CategoryId,
  type CookingMethod,
  type DishTag,
} from '../data/menu'
import { assets } from '../data/assets'
import { useLocale } from '../i18n/context'
import { track } from '../utils/analytics'
import { cn } from '../utils/cn'

type Filter = 'all' | CategoryId

export default function Menu() {
  const { locale, t } = useLocale()
  const [params, setParams] = useSearchParams()
  const methodParam = params.get('method') as CookingMethod | null
  const [category, setCategory] = useState<Filter>('all')
  const [tag, setTag] = useState<DishTag | 'all'>('all')
  const [query, setQuery] = useState('')

  useEffect(() => {
    track('menu_view')
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return dishes.filter((dish) => {
      if (methodParam && !dish.methods.includes(methodParam)) return false
      if (category !== 'all' && dish.category !== category) return false
      if (tag !== 'all' && !dish.tags.includes(tag)) return false
      if (q && !`${dish.name} ${dish.description}`.toLowerCase().includes(q)) return false
      return true
    })
  }, [category, tag, query, methodParam])

  const isFiltering = category !== 'all' || tag !== 'all' || query.trim() !== '' || !!methodParam

  const clear = () => {
    setCategory('all')
    setTag('all')
    setQuery('')
    if (methodParam) setParams({}, { replace: true })
  }

  return (
    <>
      <PageHero
        eyebrow={t.pageMenu.eyebrow}
        title={t.pageMenu.title}
        intro={t.pageMenu.intro}
        image={assets.fireCharcoal}
      />

      <div className="sticky top-[72px] z-30 border-b border-bone/10 bg-coal lg:top-[84px]">
        <Container className="flex items-center gap-4 py-3 sm:gap-8">
          <div className="flex-1 overflow-x-auto hide-scrollbar">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setCategory('all')
                  if (methodParam) setParams({}, { replace: true })
                }}
                className={cn(
                  'whitespace-nowrap px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors',
                  category === 'all' && !methodParam ? 'text-ember' : 'text-ash hover:text-bone',
                )}
              >
                {t.pageMenu.all}
              </button>
              {categories.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setCategory(c.id)
                    if (methodParam) setParams({}, { replace: true })
                  }}
                  className={cn(
                    'whitespace-nowrap px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors',
                    category === c.id && !methodParam ? 'text-ember' : 'text-ash hover:text-bone',
                  )}
                >
                  {localizeCategory(c, locale).name}
                </button>
              ))}
            </div>
          </div>

          <label className="relative hidden shrink-0 items-center sm:flex">
            <Search size={14} strokeWidth={1.6} className="absolute start-3 text-ash" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.pageMenu.searchPlaceholder}
              aria-label={t.pageMenu.searchLabel}
              className="w-[190px] border border-bone/15 bg-transparent py-2 pe-3 ps-9 text-[13px] text-bone placeholder:text-ash/70 focus:border-bone/40 focus:outline-none"
            />
          </label>
        </Container>
      </div>

      <Container className="py-10 lg:py-14">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-2 border-b border-bone/10 pb-8">
          <span className="me-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-ash/70">
            {t.pageMenu.filter}
          </span>
          {dishTags.map((tagItem) => (
            <button
              key={tagItem.id}
              type="button"
              onClick={() => setTag(tag === tagItem.id ? 'all' : tagItem.id)}
              className={cn(
                'border px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors',
                tag === tagItem.id
                  ? 'border-ember bg-ember text-bone'
                  : 'border-bone/15 text-ash hover:border-bone/40 hover:text-bone',
              )}
            >
              {localizeTag(tagItem.id, locale).label}
            </button>
          ))}
          {isFiltering && (
            <button
              type="button"
              onClick={clear}
              className="ms-auto text-[10px] font-semibold uppercase tracking-[0.14em] text-ember hover:underline"
            >
              {t.pageMenu.clear}
            </button>
          )}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ash/70">
            {t.pageMenu.marks}
          </span>
          {(Object.keys({ charcoal: 1, wood: 1, ember: 1, smoke: 1, raw: 1 }) as CookingMethod[]).map(
            (m) => (
              <FireMark key={m} method={m} withLabel />
            ),
          )}
        </div>

        {methodParam && (
          <p className="mt-6 text-[13px] text-ash">
            {t.pageMenu.showingMethod(localizeMethod(methodParam, locale).label)}
          </p>
        )}

        {isFiltering ? (
          <div className="mt-10">
            <div className="flex items-baseline justify-between border-b border-bone/10 pb-4">
              <h2 className="font-display text-2xl text-bone">{t.pageMenu.plates(filtered.length)}</h2>
            </div>
            {filtered.length === 0 ? (
              <p className="py-16 text-center text-ash">{t.pageMenu.empty}</p>
            ) : (
              filtered.map((dish, i) => <DishRow key={dish.slug} dish={dish} index={i + 1} />)
            )}
          </div>
        ) : (
          <div className="mt-12 space-y-20 lg:space-y-28">
            {categories.map((category) => {
              const list = dishes.filter((d) => d.category === category.id)
              if (list.length === 0) return null
              const local = localizeCategory(category, locale)
              return (
                <section key={category.id} id={category.id} className="scroll-mt-40">
                  <div className="flex flex-col gap-4 border-b border-bone/20 pb-6 sm:flex-row sm:items-end sm:justify-between">
                    <div className="flex items-baseline gap-4">
                      <span className="eyebrow text-ember">{category.index}</span>
                      <h2 className="font-display text-[2rem] leading-none text-bone sm:text-[2.4rem]">
                        {local.name}
                      </h2>
                    </div>
                    <p className="max-w-[44ch] text-[13px] leading-relaxed text-ash">{local.blurb}</p>
                  </div>
                  <div className="mt-2">
                    {list.map((dish, i) => (
                      <DishRow key={dish.slug} dish={dish} index={i + 1} />
                    ))}
                  </div>
                </section>
              )
            })}
          </div>
        )}

        <div className="mt-20 grid gap-8 border-t border-bone/10 pt-12 sm:grid-cols-2 lg:grid-cols-3">
          {t.pageMenu.notes.map((note) => (
            <div key={note.eyebrow}>
              <p className="eyebrow text-ash">{note.eyebrow}</p>
              <h3 className="mt-4 font-display text-[1.35rem] leading-tight text-bone">{note.title}</h3>
              <p className="mt-3 text-[13px] leading-relaxed text-ash">{note.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </>
  )
}
