import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useSearchParams } from 'react-router-dom'
import { Button } from '../ui/Button'
import { useLocale } from '../../i18n/context'
import { dateLabel } from '../../utils/format'

const field =
  'h-11 w-full border border-coal/20 bg-bone/70 px-3 text-[14px] text-coal outline-none transition-colors focus:border-ember'
const labelClass = 'text-[10px] font-semibold uppercase tracking-[0.18em] text-coal/55'

export function PrivateEnquiry() {
  const { t, locale } = useLocale()
  const e = t.privateEnquiry
  const [params] = useSearchParams()
  const preset = Number(params.get('party'))
  const [sent, setSent] = useState<{ party: number; date: string; menu: string } | null>(null)
  const [errs, setErrs] = useState<Record<string, string>>({})

  interface Values {
    party: number
    date: string
    menu: string
    name: string
    email: string
    phone: string
    notes?: string
    consent: boolean
  }

  const {
    register,
    handleSubmit,
    watch,
    setValue,
  } = useForm<Values>({
    defaultValues: {
      party: preset >= 7 && preset <= 14 ? preset : 8,
      date: '',
      menu: e.menus[0].name,
      name: '',
      email: '',
      phone: '',
      notes: '',
    },
  })

  const party = watch('party')
  const menu = watch('menu')
  const today = new Date().toISOString().slice(0, 10)

  if (sent) {
    return (
      <div id="private-enquiry" className="mt-12 border border-coal/15 bg-bone/60 p-8 sm:p-10">
        <p className="eyebrow text-coal/55">{e.successEyebrow}</p>
        <h3 className="mt-4 font-display text-[1.7rem] text-coal">{e.successTitle}</h3>
        <p className="mt-3 max-w-[52ch] text-[14.5px] leading-relaxed text-coal/70">{e.successBody}</p>
        <dl className="mt-6 grid gap-x-10 gap-y-3 text-[13px] text-coal/75 sm:grid-cols-3">
          <div>
            <dt className={labelClass}>{e.partyLabel}</dt>
            <dd className="mt-1 tabular-nums">{sent.party}</dd>
          </div>
          <div>
            <dt className={labelClass}>{e.dateLabel}</dt>
            <dd className="mt-1">{dateLabel(sent.date, locale)}</dd>
          </div>
          <div>
            <dt className={labelClass}>{e.menuLabel}</dt>
            <dd className="mt-1">{sent.menu}</dd>
          </div>
        </dl>
        <button
          type="button"
          onClick={() => setSent(null)}
          className="mt-7 text-[12px] font-semibold uppercase tracking-[0.16em] text-ember hover:underline"
        >
          {e.another}
        </button>
      </div>
    )
  }

  return (
    <div id="private-enquiry" className="mt-12 scroll-mt-28 border border-coal/15 bg-bone/60 p-6 sm:p-9">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow text-coal/55">{e.eyebrow}</p>
          <h3 className="mt-3 font-display text-[1.6rem] leading-tight text-coal">{e.title}</h3>
        </div>
        <p className="max-w-[34ch] text-[12.5px] leading-relaxed text-coal/60">{e.intro}</p>
      </div>

      <form
        className="mt-8 grid gap-5 sm:grid-cols-2"
        onSubmit={handleSubmit((values) => {
          const next: Record<string, string> = {}
          if (!values.date) next.date = e.errors.date
          if (!values.name || values.name.trim().length < 2) next.name = e.errors.name
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email || '')) next.email = e.errors.email
          if (!values.phone || values.phone.trim().length < 6) next.phone = e.errors.phone
          if (!values.consent) next.consent = e.errors.consent
          setErrs(next)
          if (Object.keys(next).length) return
          setSent({ party: values.party, date: values.date, menu: values.menu })
        })}
      >
        <div>
          <label className={labelClass} htmlFor="pe-party">
            {e.partyLabel}
          </label>
          <select
            id="pe-party"
            className={`${field} mt-2`}
            value={party}
            onChange={(ev) => setValue('party', Number(ev.target.value), { shouldValidate: true })}
          >
            {Array.from({ length: 8 }, (_, i) => i + 7).map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="pe-date">
            {e.dateLabel}
          </label>
          <input id="pe-date" type="date" min={today} className={`${field} mt-2`} {...register('date')} />
          {errs.date && <p className="mt-1 text-[12px] text-ember">{errs.date}</p>}
        </div>

        <div className="sm:col-span-2">
          <span className={labelClass}>{e.menuLabel}</span>
          <div className="mt-2 grid gap-3 sm:grid-cols-2">
            {e.menus.map((m) => (
              <button
                key={m.name}
                type="button"
                onClick={() => setValue('menu', m.name, { shouldValidate: true })}
                className={`border p-4 text-start transition-colors ${
                  menu === m.name ? 'border-ember bg-ember/10' : 'border-coal/20 hover:border-coal/45'
                }`}
              >
                <span className="flex items-baseline justify-between gap-3">
                  <span className="text-[14px] font-semibold text-coal">{m.name}</span>
                  <span className="whitespace-nowrap text-[13px] tabular-nums text-coal/70">{m.price}</span>
                </span>
                <span className="mt-2 block text-[12.5px] leading-relaxed text-coal/60">{m.body}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className={labelClass} htmlFor="pe-name">
            {e.name}
          </label>
          <input id="pe-name" className={`${field} mt-2`} placeholder={e.namePlaceholder} {...register('name')} />
          {errs.name && <p className="mt-1 text-[12px] text-ember">{errs.name}</p>}
        </div>
        <div>
          <label className={labelClass} htmlFor="pe-email">
            {e.email}
          </label>
          <input id="pe-email" type="email" className={`${field} mt-2`} placeholder={e.emailPlaceholder} {...register('email')} />
          {errs.email && <p className="mt-1 text-[12px] text-ember">{errs.email}</p>}
        </div>
        <div>
          <label className={labelClass} htmlFor="pe-phone">
            {e.phone}
          </label>
          <input
            id="pe-phone"
            dir="ltr"
            className={`${field} mt-2 text-right`}
            placeholder={e.phonePlaceholder}
            {...register('phone')}
          />
          {errs.phone && <p className="mt-1 text-[12px] text-ember">{errs.phone}</p>}
        </div>
        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor="pe-notes">
            {e.notes}
          </label>
          <textarea
            id="pe-notes"
            rows={3}
            className="mt-2 w-full border border-coal/20 bg-bone/70 px-3 py-2 text-[14px] text-coal outline-none transition-colors focus:border-ember"
            placeholder={e.notesPlaceholder}
            {...register('notes')}
          />
        </div>

        <label className="flex items-start gap-3 text-[12.5px] leading-relaxed text-coal/70 sm:col-span-2">
          <input type="checkbox" className="mt-1 accent-[#C65332]" {...register('consent')} />
          <span>{e.consent}</span>
        </label>
        {errs.consent && <p className="-mt-3 text-[12px] text-ember sm:col-span-2">{errs.consent}</p>}

        <div className="sm:col-span-2">
          <Button type="submit" arrow>
            {e.submit}
          </Button>
          <p className="mt-3 text-[12px] text-coal/50">{e.footnote}</p>
        </div>
      </form>
    </div>
  )
}
