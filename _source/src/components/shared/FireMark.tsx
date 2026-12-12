import type { CookingMethod } from '../../data/menu'
import { localizeMethod } from '../../data/menu'
import { useLocale } from '../../i18n/context'
import { cn } from '../../utils/cn'

const icons: Record<CookingMethod, React.ReactNode> = {
  charcoal: (
    <>
      <path d="M4 14h16" />
      <path d="M6.5 10h11" />
      <path d="M9 6h6" />
    </>
  ),
  wood: (
    <>
      <path d="M5.5 15.5 15 6" />
      <path d="M9 18.5 18.5 9" />
      <path d="M12.5 6.5 15 4l2.5 2.5" />
    </>
  ),
  ember: (
    <>
      <circle cx="12" cy="12" r="3.4" />
      <path d="M12 3.2v2.2M12 18.6v2.2M3.2 12h2.2M18.6 12h2.2" />
    </>
  ),
  smoke: (
    <>
      <path d="M8 19c0-2.8 2.8-2.8 2.8-5.6S8 10.6 8 7.8 10.8 5 10.8 5" />
      <path d="M15.2 19c0-2.8 2.8-2.8 2.8-5.6s-2.8-2.8-2.8-5.6" />
    </>
  ),
  raw: (
    <>
      <path d="M12 20c-4.4 0-7.2-2.6-7.2-6.4C4.8 9.2 8.4 4 12 4s7.2 5.2 7.2 9.6C19.2 17.4 16.4 20 12 20Z" />
      <path d="M12 20V5.4" />
    </>
  ),
}

export function FireMark({
  method,
  withLabel = false,
  className,
  labelClassName,
}: {
  method: CookingMethod
  withLabel?: boolean
  className?: string
  labelClassName?: string
}) {
  const { locale } = useLocale()
  const meta = localizeMethod(method, locale)

  return (
    <span
      className={cn('inline-flex items-center gap-1.5 text-ash', className)}
      title={meta.description}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-[15px] w-[15px] shrink-0"
        aria-hidden="true"
      >
        {icons[method]}
      </svg>
      {withLabel ? (
        <span className={cn('text-[10px] font-semibold uppercase tracking-[0.18em]', labelClassName)}>
          {meta.label}
        </span>
      ) : (
        <span className="sr-only">{meta.label}</span>
      )}
    </span>
  )
}

export function FireMarks({
  methods,
  withLabel = false,
  className,
}: {
  methods: CookingMethod[]
  withLabel?: boolean
  className?: string
}) {
  return (
    <span className={cn('flex flex-wrap items-center gap-x-4 gap-y-2', className)}>
      {methods.map((m) => (
        <FireMark key={m} method={m} withLabel={withLabel} />
      ))}
    </span>
  )
}
