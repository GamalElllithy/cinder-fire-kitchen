import { Container } from '../components/ui/Container'
import { Button } from '../components/ui/Button'
import { Figure } from '../components/ui/Figure'
import { PageHero } from '../components/layout/PageHero'
import { SectionHead } from '../components/ui/SectionHead'
import { assets } from '../data/assets'
import { site } from '../data/site'
import { useLocale } from '../i18n/context'

const stationImages = [assets.peopleChefPan, assets.peoplePlating, assets.peopleOven]

export default function People() {
  const { t } = useLocale()

  return (
    <>
      <PageHero
        eyebrow={t.pagePeople.eyebrow}
        title={t.pagePeople.title}
        intro={t.pagePeople.intro}
        image={assets.peopleBrigade}
      />

      <section className="border-b border-bone/10 bg-coal py-16 lg:py-24">
        <Container>
          <SectionHead
            index="01"
            eyebrow={t.pagePeople.stationsEyebrow}
            title={t.pagePeople.stationsTitle}
            intro={t.pagePeople.stationsIntro}
          />

          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {t.pagePeople.stations.map((station, i) => (
              <article key={station.name} data-reveal data-reveal-delay={String(i * 0.08)}>
                <Figure
                  asset={stationImages[i]}
                  className="aspect-[4/5]"
                  sizes="(min-width: 1024px) 30vw, 100vw"
                  alt={station.name}
                />
                <h3 className="mt-5 font-display text-[1.5rem] text-bone">{station.name}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-ash">{station.body}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-bone/10 bg-coal-soft py-16 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <SectionHead
            index="02"
            eyebrow={t.pagePeople.rulesEyebrow}
            title={t.pagePeople.rulesTitle}
            intro={t.pagePeople.rulesIntro}
          />
          <ol className="divide-y divide-bone/10 border-t border-bone/10">
            {t.pagePeople.rules.map((rule, i) => (
              <li key={rule.title} className="flex gap-6 py-6" data-reveal data-reveal-delay={String(i * 0.06)}>
                <span className="eyebrow shrink-0 pt-1 text-ember">0{i + 1}</span>
                <div>
                  <h3 className="font-display text-[1.35rem] text-bone">{rule.title}</h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-ash">{rule.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-coal py-16 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          <Figure
            asset={assets.peopleKitchen}
            className="aspect-[4/3]"
            sizes="(min-width: 1024px) 46vw, 100vw"
            alt={t.pagePeople.roomTitle.join(' ')}
          />
          <div>
            <SectionHead
              index="03"
              eyebrow={t.pagePeople.roomEyebrow}
              title={t.pagePeople.roomTitle}
              intro={t.pagePeople.roomIntro}
            />
            <p className="mt-6 text-[15px] leading-relaxed text-ash">{t.pagePeople.roomBody}</p>
            <Button href={`mailto:${site.email}`} variant="outline" className="mt-8" arrow>
              {t.pagePeople.workWithUs}
            </Button>
          </div>
        </Container>
      </section>
    </>
  )
}
