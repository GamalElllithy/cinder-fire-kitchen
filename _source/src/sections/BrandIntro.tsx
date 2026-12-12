import { Container } from '../components/ui/Container'
import { Button } from '../components/ui/Button'
import { Figure } from '../components/ui/Figure'
import { SectionHead } from '../components/ui/SectionHead'
import { assets } from '../data/assets'
import { useLocale } from '../i18n/context'

export function BrandIntro() {
  const { t } = useLocale()

  return (
    <section className="bg-bone text-coal">
      <Container className="grid gap-12 py-20 sm:py-24 lg:grid-cols-[1.02fr_1fr] lg:gap-20 lg:py-32">
        <Figure
          asset={assets.introChef}
          className="aspect-[4/5] lg:sticky lg:top-28 lg:self-start"
          sizes="(min-width: 1024px) 46vw, 100vw"
          alt="A cook working a pan over live fire in the open kitchen"
        />

        <div className="flex flex-col justify-center">
          <SectionHead tone="light" index="01" eyebrow={t.intro.eyebrow} title={t.intro.title} />

          <div className="mt-8 space-y-5 text-[15px] leading-[1.75] text-coal/75 sm:text-base">
            <p>{t.intro.p1}</p>
            <p>{t.intro.p2}</p>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-4">
            <Button to="/story" variant="ghost" className="text-coal hover:text-ember" arrow>
              {t.common.readStory}
            </Button>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-coal/15 pt-8 sm:grid-cols-3">
            {t.intro.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="font-display text-3xl text-coal">{stat.value}</dt>
                <dd className="mt-1 text-[12px] uppercase tracking-[0.12em] text-coal/55">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  )
}
