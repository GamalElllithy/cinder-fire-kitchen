import { Link } from 'react-router-dom'
import { Container } from '../components/ui/Container'
import { Button } from '../components/ui/Button'
import { PageHero } from '../components/layout/PageHero'
import { SectionHead } from '../components/ui/SectionHead'
import { assets } from '../data/assets'
import { site } from '../data/site'
import { useLocale } from '../i18n/context'

export default function Visit() {
  const { t, locale } = useLocale()

  return (
    <>
      <PageHero
        eyebrow={t.pageVisit.eyebrow}
        title={t.pageVisit.title}
        intro={t.pageVisit.intro}
        image={assets.space05}
        compact
      />

      <section className="border-b border-bone/10 bg-coal py-16 lg:py-24">
        <Container className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-16">
          <div>
            <h2 className="eyebrow text-ash">{t.pageVisit.hours}</h2>
            <dl className="mt-5 space-y-2 text-[13.5px]">
              {site.hours.map((h) => (
                <div key={h.day} className="flex justify-between gap-4 text-bone/80">
                  <dt>{locale === 'ar' ? h.dayAr : h.day}</dt>
                  <dd className={h.closed ? 'text-ash' : 'tabular-nums'}>
                    {h.closed ? (
                      t.common.closedLabel
                    ) : (
                      <span dir="ltr" className="inline-block">
                        {h.time}
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-[12px] leading-relaxed text-ash">{t.pageVisit.lastOrders}</p>
          </div>

          <div id="contact" className="scroll-mt-28">
            <h2 className="eyebrow text-ash">{t.pageVisit.contact}</h2>
            <a
              href={`mailto:${site.email}`}
              className="mt-5 block text-[15px] text-bone/85 transition-colors hover:text-ember"
            >
              {site.email}
            </a>
            <Button to="/reservations" className="mt-6" arrow>
              {t.common.bookTable}
            </Button>
          </div>

          <div>
            <h2 className="eyebrow text-ash">{t.footer.privateDining}</h2>
            <p className="mt-5 text-[13.5px] leading-relaxed text-ash">{t.pageExperience.privateNote}</p>
            <Link
              to="/experience#private-enquiry"
              className="mt-4 inline-block text-sm text-ember underline-offset-4 hover:underline"
            >
              {t.pageExperience.privateCta}
            </Link>
          </div>

        </Container>
      </section>

      <section className="bg-coal py-16 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-20">
          <SectionHead
            eyebrow={t.pageVisit.beforeEyebrow}
            title={t.pageVisit.beforeTitle}
            intro={t.pageVisit.beforeIntro}
          />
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
