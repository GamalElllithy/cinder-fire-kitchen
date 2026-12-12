import { Link } from 'react-router-dom'
import { CalendarCheck } from 'lucide-react'
import { useLocale } from '../../i18n/context'

export function MobileActionBar() {
  const { t } = useLocale()

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-bone/12 bg-coal lg:hidden">
      <div className="pb-[env(safe-area-inset-bottom)]">
        <Link
          to="/reservations"
          className="flex items-center justify-center gap-2 py-3.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-ember"
        >
          <CalendarCheck size={16} strokeWidth={1.5} />
          {t.common.bookTable}
        </Link>
      </div>
    </div>
  )
}
