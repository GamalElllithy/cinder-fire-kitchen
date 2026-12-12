import { Container } from '../components/ui/Container'
import { Button } from '../components/ui/Button'
import { Figure } from '../components/ui/Figure'
import { SectionHead } from '../components/ui/SectionHead'
import { assets } from '../data/assets'
import { useLocale } from '../i18n/context'

export function People() {
  const { t } = useLocale()

  return (
    <section className="border-t border-bone/10 bg-coal py-20 sm:py-24 lg:py-32">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <Figure
          asset={assets.peopleBrigade}
          className="aspect-[4/5]"
          sizes="(min-width: 1024px) 46vw, 100vw"
          alt="The kitchen brigade during service"
        />

        <div className="flex flex-col justify-center">
          <SectionHead
            index="06"
            eyebrow={t.people.eyebrow}
            title={t.people.title}
            intro={t.people.intro}
          />

          <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6">
            <Figure
              asset={assets.peoplePlating}
              className="aspect-[4/3]"
              sizes="(min-width: 1024px) 23vw, 45vw"
              alt="Plating at the pass"
            />
            <Figure
              asset={assets.peopleChefPan}
              className="aspect-[4/3]"
              sizes="(min-width: 1024px) 23vw, 45vw"
              alt="A cook finishing a plate at the stove"
            />
          </div>

          <p className="mt-8 text-[15px] leading-relaxed text-ash">{t.people.p}</p>

          <Button to="/people" variant="outline" className="mt-9 self-start" arrow>
            {t.common.meetTeam}
          </Button>
        </div>
      </Container>
    </section>
  )
}
