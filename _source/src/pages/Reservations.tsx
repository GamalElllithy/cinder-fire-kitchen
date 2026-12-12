import { useMemo, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { ChevronLeft, Check, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Container } from '../components/ui/Container'
import { Button } from '../components/ui/Button'
import { PageHero } from '../components/layout/PageHero'
import { SectionHead } from '../components/ui/SectionHead'
import { assets } from '../data/assets'
import { site } from '../data/site'
import { useLocale } from '../i18n/context'
import { dateLabel, reference } from '../utils/format'
import { track } from '../utils/analytics'
import { cn } from '../utils/cn'

interface Values {
  date: string
  time: string
  party: number
  name: string
  email: string
  phone: string
  occasion: string
  notes: string
  consent: boolean
}

const slots = [
  { time: '17:30', open: true },
  { time: '18:00', open: true },
  { time: '18:30', open: true },
  { time: '19:00', open: false },
  { time: '19:30', open: true },
  { time: '20:00', open: true },
  { time: '20:30', open: true },
  { time: '21:00', open: true },
  { time: '21:30', open: false },
  { time: '22:00', open: true },
]

const fieldClass =
  'w-full border border-bone/20 bg-transparent px-4 py-3.5 text-[15px] text-bone placeholder:text-ash/60 transition-colors focus:border-ember focus:outline-none'

const labelClass = 'block text-[10px] font-semibold uppercase tracking-[0.18em] text-ash'

export default function Reservations() {
  const { locale, t } = useLocale()
  const r = t.pageReservations
  const [step, setStep] = useState(0)
  const [submitted, setSubmitted] = useState<(Values & { reference: string }) | null>(null)
  const cardRef = useRef<HTMLDivElement>(null)

  const { register, getValues, setValue, watch, setError, clearErrors, formState } = useForm<Values>({
    defaultValues: {
      date: '',
      time: '',
      party: 2,
      name: '',
      email: '',
      phone: '',
      occasion: r.occasions[0],
      notes: '',
      consent: false,
    },
  })

  const values = watch()
  const errors = formState.errors

  const today = useMemo(() => new Date().toISOString().slice(0, 10), [])
  const maxDate = useMemo(() => {
    const d = new Date()
    d.setDate(d.getDate() + 90)
    return d.toISOString().slice(0, 10)
  }, [])

  const schemas = useMemo(
    () => [
      z.object({ date: z.string().min(1, t.errors.date) }),
      z.object({ time: z.string().min(1, t.errors.time) }),
      z.object({ party: z.number().min(1).max(6) }),
      z.object({
        name: z.string().trim().min(2, t.errors.name),
        email: z
          .string()
          .trim()
          .regex(/^[^@\s]+@[^@\s]+\.[^@\s]+$/, t.errors.email),
        phone: z.string().trim().min(6, t.errors.phone),
        consent: z.boolean().refine((v) => v === true, t.errors.consent),
      }),
    ],
    [t],
  )

  const scrollToCard = () => {
    cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const next = () => {
    clearErrors()
    const result = schemas[step].safeParse(getValues())
    if (!result.success) {
      for (const issue of result.error.issues) setError(issue.path[0] as keyof Values, { message: issue.message })
      return
    }
    if (step === 0) track('reservation_start')
    setStep((s) => Math.min(s + 1, 4))
    scrollToCard()
  }

  const back = () => {
    clearErrors()
    setStep((s) => Math.max(s - 1, 0))
    scrollToCard()
  }

  const submit = () => {
    clearErrors()
    const result = schemas[3].safeParse(getValues())
    if (!result.success) {
      for (const issue of result.error.issues) setError(issue.path[0] as keyof Values, { message: issue.message })
      setStep(3)
      return
    }
    setSubmitted({ ...getValues(), reference: reference() })
    track('reservation_submit', { party: getValues().party })
    scrollToCard()
  }

  const reset = () => {
    setSubmitted(null)
    setStep(0)
    scrollToCard()
  }

  const summary: Array<[string, string]> = [
    [r.dateLabel, values.date ? dateLabel(values.date, locale) : '—'],
    [r.steps[1], values.time || '—'],
    [r.steps[2], r.guests(values.party)],
  ]

  const reviewRows: Array<[string, string, number]> = [
    [r.dateLabel, values.date ? dateLabel(values.date, locale) : '—', 0],
    [r.steps[1], values.time || '—', 1],
    [r.steps[2], r.guests(values.party), 2],
    [r.name, values.name || '—', 3],
    [r.email, values.email || '—', 3],
    [r.phone, values.phone || '—', 3],
    [r.occasion, values.occasion || '—', 3],
  ]
  if (values.notes) reviewRows.push([r.notes, values.notes, 3])

  return (
    <>
      <PageHero
        eyebrow={r.eyebrow}
        title={r.title}
        intro={r.intro}
        image={assets.heroReserve}
        compact
      />

      <section className="border-b border-bone/10 bg-coal py-14 lg:py-20">
        <Container className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div ref={cardRef} className="scroll-mt-28">
            {!submitted ? (
              <div className="border border-bone/12 bg-coal-soft p-6 sm:p-9">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ash">
                    {r.stepOf(step + 1, 5)} — {r.steps[step]}
                  </p>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ash/60">
                    {r.roomLabel}
                  </span>
                </div>

                <div className="mt-4 flex gap-1.5" aria-hidden="true">
                  {r.steps.map((s, i) => (
                    <span
                      key={s}
                      className={cn(
                        'h-[3px] flex-1 transition-colors duration-500',
                        i <= step ? 'bg-ember' : 'bg-bone/15',
                      )}
                    />
                  ))}
                </div>

                <div className="mt-9 step-in" key={step}>
                  {step === 0 && (
                    <div>
                      <h2 className="font-display text-[1.8rem] text-bone">{r.dateTitle}</h2>
                      <p className="mt-2 text-[13.5px] text-ash">{r.dateBody}</p>
                      <div className="mt-7 max-w-[320px]">
                        <label className={labelClass} htmlFor="date">
                          {r.dateLabel}
                        </label>
                        <input
                          id="date"
                          type="date"
                          min={today}
                          max={maxDate}
                          className={cn(fieldClass, 'mt-2 [color-scheme:dark]')}
                          {...register('date')}
                        />
                        {errors.date && (
                          <p role="alert" className="mt-2 text-[12px] text-ember">
                            {errors.date.message}
                          </p>
                        )}
                      </div>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {[0, 1, 2].map((offset) => {
                          const d = new Date()
                          d.setDate(d.getDate() + offset)
                          const iso = d.toISOString().slice(0, 10)
                          const label = offset === 0 ? r.tonight : offset === 1 ? r.tomorrow : dateLabel(iso, locale)
                          return (
                            <button
                              key={iso}
                              type="button"
                              onClick={() => setValue('date', iso)}
                              className={cn(
                                'border px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors',
                                values.date === iso
                                  ? 'border-ember text-ember'
                                  : 'border-bone/20 text-ash hover:border-bone/50 hover:text-bone',
                              )}
                            >
                              {label}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  {step === 1 && (
                    <div>
                      <h2 className="font-display text-[1.8rem] text-bone">{r.timeTitle}</h2>
                      <p className="mt-2 text-[13.5px] text-ash">
                        {r.timeBody.replace('{hours}', site.service.dinner)}
                      </p>
                      <div className="mt-7 grid grid-cols-3 gap-2 sm:grid-cols-5">
                        {slots.map((slot) => (
                          <button
                            key={slot.time}
                            type="button"
                            disabled={!slot.open}
                            onClick={() => setValue('time', slot.time)}
                            className={cn(
                              'border py-3 text-[13px] font-medium tabular-nums transition-colors',
                              !slot.open && 'cursor-not-allowed border-bone/10 text-ash/40 line-through',
                              slot.open && values.time === slot.time && 'border-ember bg-ember text-bone',
                              slot.open && values.time !== slot.time && 'border-bone/20 text-bone/80 hover:border-bone/50',
                            )}
                          >
                            {slot.time}
                          </button>
                        ))}
                      </div>
                      {errors.time && (
                        <p role="alert" className="mt-3 text-[12px] text-ember">
                          {errors.time.message}
                        </p>
                      )}
                      <p className="mt-4 text-[12px] text-ash/70">{r.fullyBooked}</p>
                    </div>
                  )}

                  {step === 2 && (
                    <div>
                      <h2 className="font-display text-[1.8rem] text-bone">{r.partyTitle}</h2>
                      <p className="mt-2 text-[13.5px] text-ash">{r.partyBody}</p>
                      <div className="mt-7 flex flex-wrap gap-2">
                        {[1, 2, 3, 4, 5, 6].map((n) => (
                          <button
                            key={n}
                            type="button"
                            onClick={() => setValue('party', n)}
                            className={cn(
                              'h-14 w-14 border text-[15px] tabular-nums transition-colors',
                              values.party === n
                                ? 'border-ember bg-ember text-bone'
                                : 'border-bone/20 text-bone/80 hover:border-bone/50',
                            )}
                          >
                            {n}
                          </button>
                        ))}
                      </div>
                      <div className="mt-7 border border-bone/12 bg-bone/[0.02] p-5">
                        <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-bone/85">
                          {r.partyMore}
                        </p>
                        <p className="mt-2 max-w-[42ch] text-[12.5px] leading-relaxed text-ash">
                          {r.partyMoreEnd}
                        </p>
                        <Link
                          to="/experience?party=8#private-enquiry"
                          className="group/pl mt-4 inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-ember hover:text-ember-deep"
                        >
                          {r.partyMoreLink}
                          <ArrowRight
                            size={13}
                            strokeWidth={1.8}
                            className="transition-transform duration-300 group-hover/pl:translate-x-1 rtl:flip-rtl rtl:group-hover/pl:-translate-x-1"
                          />
                        </Link>
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div>
                      <h2 className="font-display text-[1.8rem] text-bone">{r.detailsTitle}</h2>
                      <div className="mt-7 grid gap-5 sm:grid-cols-2">
                        <div className="sm:col-span-2">
                          <label className={labelClass} htmlFor="name">
                            {r.name}
                          </label>
                          <input
                            id="name"
                            className={cn(fieldClass, 'mt-2')}
                            placeholder={r.namePlaceholder}
                            autoComplete="name"
                            {...register('name')}
                          />
                          {errors.name && (
                            <p role="alert" className="mt-2 text-[12px] text-ember">
                              {errors.name.message}
                            </p>
                          )}
                        </div>
                        <div>
                          <label className={labelClass} htmlFor="email">
                            {r.email}
                          </label>
                          <input
                            id="email"
                            type="email"
                            className={cn(fieldClass, 'mt-2')}
                            placeholder={r.emailPlaceholder}
                            autoComplete="email"
                            {...register('email')}
                          />
                          {errors.email && (
                            <p role="alert" className="mt-2 text-[12px] text-ember">
                              {errors.email.message}
                            </p>
                          )}
                        </div>
                        <div>
                          <label className={labelClass} htmlFor="phone">
                            {r.phone}
                          </label>
                          <input
                            id="phone"
                            type="tel"
                            className={cn(fieldClass, 'mt-2')}
                            placeholder={r.phonePlaceholder}
                            autoComplete="tel"
                            {...register('phone')}
                          />
                          {errors.phone && (
                            <p role="alert" className="mt-2 text-[12px] text-ember">
                              {errors.phone.message}
                            </p>
                          )}
                        </div>
                        <div>
                          <label className={labelClass} htmlFor="occasion">
                            {r.occasion}
                          </label>
                          <select id="occasion" className={cn(fieldClass, 'mt-2')} {...register('occasion')}>
                            {r.occasions.map((o) => (
                              <option key={o} value={o} className="bg-coal">
                                {o}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className={labelClass} htmlFor="notes">
                            {r.notes}
                          </label>
                          <input
                            id="notes"
                            className={cn(fieldClass, 'mt-2')}
                            placeholder={r.notesPlaceholder}
                            {...register('notes')}
                          />
                        </div>
                      </div>

                      <label className="mt-6 flex cursor-pointer items-start gap-3">
                        <input
                          type="checkbox"
                          className="mt-1 h-4 w-4 shrink-0 accent-[#C65332]"
                          {...register('consent')}
                        />
                        <span className="text-[12.5px] leading-relaxed text-ash">{r.consent}</span>
                      </label>
                      {errors.consent && (
                        <p role="alert" className="mt-2 text-[12px] text-ember">
                          {errors.consent.message}
                        </p>
                      )}
                    </div>
                  )}

                  {step === 4 && (
                    <div>
                      <h2 className="font-display text-[1.8rem] text-bone">{r.reviewTitle}</h2>
                      <dl className="mt-7 divide-y divide-bone/10 border-y border-bone/10">
                        {reviewRows.map(([label, value, target]) => (
                          <div key={label} className="flex items-baseline justify-between gap-6 py-3.5">
                            <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ash">
                              {label}
                            </dt>
                            <dd className="flex items-baseline gap-4 text-end text-[14px] text-bone/90">
                              {value}
                              <button
                                type="button"
                                onClick={() => {
                                  setStep(target)
                                  scrollToCard()
                                }}
                                className="text-[10px] font-semibold uppercase tracking-[0.12em] text-ember hover:underline"
                              >
                                {r.edit}
                              </button>
                            </dd>
                          </div>
                        ))}
                      </dl>
                      <p className="mt-5 text-[12.5px] leading-relaxed text-ash">{r.reviewNote}</p>
                    </div>
                  )}
                </div>

                <div className="mt-9 flex items-center justify-between gap-4 border-t border-bone/10 pt-6">
                  <button
                    type="button"
                    onClick={back}
                    disabled={step === 0}
                    className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-ash transition-colors hover:text-bone disabled:opacity-30"
                  >
                    <ChevronLeft size={14} strokeWidth={1.8} className="flip-rtl" />
                    {r.back}
                  </button>

                  {step < 4 ? (
                    <Button onClick={next} type="button" arrow>
                      {r.continue}
                    </Button>
                  ) : (
                    <Button onClick={submit} type="button" arrow>
                      {r.send}
                    </Button>
                  )}
                </div>
              </div>
            ) : (
              <div className="border border-bone/12 bg-coal-soft p-6 sm:p-9">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ember/15 text-ember">
                    <Check size={17} strokeWidth={2} />
                  </span>
                  <div>
                    <h2 className="font-display text-[1.7rem] leading-none text-bone">{r.received}</h2>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-ash">
                      {r.reference} {submitted.reference}
                    </p>
                  </div>
                </div>

                <div className="mt-6 inline-flex items-center gap-2 border border-ember/40 px-3 py-1.5">
                  <span className="h-1.5 w-1.5 animate-pulse bg-ember" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ember">
                    {r.pending}
                  </span>
                </div>

                <dl className="mt-7 divide-y divide-bone/10 border-y border-bone/10">
                  {[
                    [r.dateLabel, dateLabel(submitted.date, locale)],
                    [r.steps[1], submitted.time],
                    [r.steps[2], r.guests(submitted.party)],
                    [r.name, submitted.name],
                    [r.occasion, submitted.occasion],
                  ].map(([label, value]) => (
                    <div key={label} className="flex items-baseline justify-between gap-6 py-3.5">
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ash">{label}</dt>
                      <dd className="text-[14px] text-bone/90">{value}</dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-5 text-[13px] leading-relaxed text-ash">
                  {r.statusBody.replace('{email}', submitted.email)}
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <Button href={`mailto:${site.email}`} variant="outline" arrow>
                    {t.common.emailRoom}
                  </Button>
                </div>

                <button
                  type="button"
                  onClick={reset}
                  className="mt-6 text-[11px] font-semibold uppercase tracking-[0.14em] text-ash transition-colors hover:text-bone"
                >
                  {r.another}
                </button>
              </div>
            )}
          </div>

          <aside className="lg:pt-2">
            <SectionHead eyebrow={r.asideEyebrow} title={r.asideTitle} intro={r.asideIntro} />

            <dl className="mt-9 divide-y divide-bone/10 border-y border-bone/10">
              {summary.map(([label, value]) => (
                <div key={label} className="flex items-baseline justify-between gap-6 py-3.5">
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ash">{label}</dt>
                  <dd className="text-[14px] text-bone/85">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 space-y-3 text-[13px] leading-relaxed text-ash">
              <p>
                {r.preferWrite}{' '}
                <a href={`mailto:${site.email}`} className="text-bone underline-offset-4 hover:underline">
                  {site.email}
                </a>
              </p>
              <p>{r.serviceLine.replace('{hours}', site.service.dinner)}</p>
            </div>
          </aside>
        </Container>
      </section>

      <section className="bg-coal py-16 lg:py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHead eyebrow={r.policyEyebrow} title={r.policyTitle} />
          <ul className="divide-y divide-bone/10 border-t border-bone/10">
            {(locale === 'ar' ? site.policyAr : site.policy).map((line, i) => (
              <li key={line} className="flex gap-5 py-5">
                <span className="eyebrow shrink-0 pt-1 text-ember">0{i + 1}</span>
                <p className="text-[13.5px] leading-relaxed text-ash">{line}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  )
}
