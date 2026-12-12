import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { Container } from '../ui/Container'
import { Button } from '../ui/Button'
import { LocaleSwitch } from '../ui/LocaleSwitch'
import { CinderMark } from './CinderMark'
import { useLocale } from '../../i18n/context'
import { useScrolled } from '../../hooks/useScrolled'
import { cn } from '../../utils/cn'

export function Header() {
  const scrolled = useScrolled(32)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const { t } = useLocale()

  const nav = [
    { label: t.nav.menu, to: '/menu' },
    { label: t.nav.story, to: '/story' },
    { label: t.nav.people, to: '/people' },
    { label: t.nav.experience, to: '/experience' },
    { label: t.nav.visit, to: '/visit' },
  ]

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300',
          scrolled || open
            ? 'border-b border-bone/10 bg-coal/95'
            : 'border-b border-transparent bg-transparent',
        )}
      >
        <Container className="flex h-[72px] items-center justify-between gap-6 lg:h-[84px]">
          <Link to="/" className="flex items-center gap-3 text-bone" aria-label="CINDER">
            <CinderMark className="h-[22px] w-[22px] text-bone" />
            <span className="text-[15px] font-bold uppercase tracking-[0.36em]">Cinder</span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'link-underline text-[12px] font-semibold uppercase tracking-[0.16em] transition-colors',
                    isActive ? 'text-bone' : 'text-ash hover:text-bone',
                  )
                }
              >
                {({ isActive }) => (
                  <span data-active={isActive} className="link-underline">
                    {item.label}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            <LocaleSwitch />
            <Button to="/reservations" size="sm" arrow>
              {t.common.bookTable}
            </Button>
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            <LocaleSwitch className="me-1" />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="-me-2 flex h-11 w-11 items-center justify-center text-bone"
              aria-label={open ? t.common.close : t.common.open}
              aria-expanded={open}
            >
              {open ? <X size={22} strokeWidth={1.4} /> : <Menu size={22} strokeWidth={1.4} />}
            </button>
          </div>
        </Container>
      </header>

      <div
        className={cn(
          'fixed inset-0 z-40 flex flex-col bg-coal transition-opacity duration-300 lg:hidden',
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0',
        )}
      >
        <div className="flex flex-1 flex-col justify-center px-6 pt-24">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {nav.map((item, i) => (
              <NavLink
                key={item.to}
                to={item.to}
                className="group flex items-baseline gap-4 border-b border-bone/10 py-4"
              >
                <span className="eyebrow text-ember">{String(i + 1).padStart(2, '0')}</span>
                <span className="font-display text-[2rem] leading-none text-bone">{item.label}</span>
              </NavLink>
            ))}
          </nav>
          <div className="mt-10 flex flex-col gap-4">
            <Button to="/reservations" className="w-full" arrow>
              {t.common.bookTable}
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}
