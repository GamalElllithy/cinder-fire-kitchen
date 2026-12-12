import { useLocale } from '../../i18n/context'
import { cn } from '../../utils/cn'

export function LocaleSwitch({ className }: { className?: string }) {
  const { locale, setLocale, t } = useLocale()

  return (
    <div
      className={cn('flex items-center gap-1 text-[11px] font-semibold uppercase', className)}
      role="group"
      aria-label={t.common.languageLabel}
    >
      {(['en', 'ar'] as const).map((code, i) => (
        <span key={code} className="flex items-center gap-1">
          {i > 0 && <span className="text-bone/25">/</span>}
          <button
            type="button"
            onClick={() => setLocale(code)}
            aria-current={locale === code}
            className={cn(
              'px-1 py-0.5 tracking-[0.14em] transition-colors',
              locale === code ? 'text-ember' : 'text-ash hover:text-bone',
            )}
          >
            {code === 'en' ? 'EN' : 'ع'}
          </button>
        </span>
      ))}
    </div>
  )
}
