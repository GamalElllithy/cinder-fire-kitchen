import { useLocale } from '../../i18n/context'
import { cn } from '../../utils/cn'

export function SpiceLevel({ level, className }: { level: 0 | 1 | 2 | 3; className?: string }) {
  const { t } = useLocale()
  const label = level === 0 ? t.common.notSpicy : t.common.spiceLevel(level)

  return (
    <span className={cn('inline-flex items-center gap-2 text-ash', className)} title={label}>
      <span className="text-[10px] font-semibold uppercase tracking-[0.18em]">{t.common.spice}</span>
      <span className="flex items-center gap-[3px]" aria-hidden="true">
        {[1, 2, 3].map((i) => (
          <span
            key={i}
            className={cn(
              'h-[7px] w-[7px] rotate-45 border',
              i <= level ? 'border-ember bg-ember' : 'border-ash/40 bg-transparent',
            )}
          />
        ))}
      </span>
      <span className="sr-only">{label}</span>
    </span>
  )
}
