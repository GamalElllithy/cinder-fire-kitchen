import { Container } from '../components/ui/Container'
import { useLocale } from '../i18n/context'

export function TodaysFire() {
  const { t } = useLocale()

  return (
    <section className="border-y border-bone/10 bg-coal-soft">
      <Container className="py-14 lg:py-16">
        <div className="flex items-center gap-3 eyebrow text-ash">
          <span className="h-1.5 w-1.5 animate-pulse bg-ember" />
          <span>{t.tonight.eyebrow}</span>
        </div>

        <div className="mt-9 grid gap-y-8 sm:grid-cols-3 sm:gap-x-10 sm:divide-x sm:divide-bone/10 rtl:sm:divide-x-reverse">
          {t.tonight.items.map((item, i) => (
            <div key={item.label} className={i === 0 ? 'sm:pe-10' : i === 1 ? 'sm:px-10' : 'sm:ps-10'}>
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ash">
                {item.label}
              </span>
              <p className="mt-3 font-display text-[1.6rem] leading-tight text-bone">{item.title}</p>
              <p className="mt-1.5 text-[13px] text-ash">{item.sub}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
