import { Link } from 'react-router-dom'
import { Container } from '../ui/Container'
import { CinderMark } from './CinderMark'
import { useLocale } from '../../i18n/context'
import { site } from '../../data/site'

export function Footer() {
  const year = new Date().getFullYear()
  const { t, locale } = useLocale()

  const groups = [
    {
      title: t.footer.colRestaurant,
      links: [
        { label: t.nav.menu, to: '/menu' },
        { label: t.nav.story, to: '/story' },
        { label: t.nav.people, to: '/people' },
        { label: t.nav.experience, to: '/experience' },
      ],
    },
    {
      title: t.footer.colVisit,
      links: [
        { label: t.footer.reservations, to: '/reservations' },
        { label: t.nav.visit, to: '/visit' },
        { label: t.footer.privateDining, to: '/experience#private-dining' },
        { label: t.footer.contact, to: '/visit#contact' },
      ],
    },
  ]

  return (
    <footer className="border-t border-bone/10 bg-coal">
      <Container className="py-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr_1fr] lg:gap-16">
          <div>
            <Link to="/" className="flex items-center gap-3 text-bone" aria-label="CINDER">
              <CinderMark className="h-6 w-6" />
              <span className="text-[17px] font-bold uppercase tracking-[0.36em]">Cinder</span>
            </Link>
            <p className="mt-6 max-w-[26ch] font-display text-2xl leading-[1.2] text-bone/85">
              {t.footer.tagline}
            </p>
            <p className="mt-6 max-w-[32ch] text-sm leading-relaxed text-ash">{t.footer.descriptor}</p>
          </div>

          {groups.map((group) => (
            <div key={group.title}>
              <h3 className="eyebrow text-ash">{group.title}</h3>
              <ul className="mt-5 space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="text-sm text-bone/80 transition-colors hover:text-ember">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-10 border-t border-bone/10 pt-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <h3 className="eyebrow text-ash">{t.footer.privateDining}</h3>
            <p className="mt-5 text-sm leading-relaxed text-bone/80">{t.pageExperience.privateNote}</p>
            <Link
              to="/experience#private-enquiry"
              className="mt-3 inline-block text-sm text-ember underline-offset-4 hover:underline"
            >
              {t.pageExperience.privateCta}
            </Link>
          </div>

          <div>
            <h3 className="eyebrow text-ash">{t.footer.reservations}</h3>
            <a
              href={`mailto:${site.email}`}
              className="mt-5 block text-sm text-bone/80 transition-colors hover:text-ember"
            >
              {site.email}
            </a>
            <Link to="/reservations" className="mt-4 inline-block text-sm text-ember underline-offset-4 hover:underline">
              {t.footer.book}
            </Link>
          </div>

          <div>
            <h3 className="eyebrow text-ash">{t.footer.hours}</h3>
            <dl className="mt-5 space-y-2 text-sm">
              {site.hours.map((h) => (
                <div key={h.day} className="flex justify-between gap-6 text-bone/80">
                  <dt>{locale === 'ar' ? h.dayAr : h.day}</dt>
                  <dd className={h.closed ? 'text-ash' : 'tabular-nums'}>
                    {h.closed ? t.common.closedLabel : <span dir="ltr" className="inline-block">{h.time}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-bone/10 pt-8 text-[11px] uppercase tracking-[0.16em] text-ash sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {year} {site.name}
          </span>
          <span className="hidden sm:block">{t.footer.rights}</span>
          <Link to="/visit" className="transition-colors hover:text-bone">
            {t.footer.visitUs}
          </Link>
        </div>
      </Container>
    </footer>
  )
}
