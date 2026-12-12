import { Container } from '../components/ui/Container'
import { Button } from '../components/ui/Button'
import { Figure } from '../components/ui/Figure'
import { PageHero } from '../components/layout/PageHero'
import { SectionHead } from '../components/ui/SectionHead'
import { assets } from '../data/assets'
import { useLocale } from '../i18n/context'
import { cn } from '../utils/cn'
import { PrivateEnquiry } from '../components/forms/PrivateEnquiry'

const images = [assets.experienceDining, assets.peopleKitchen, assets.experienceGather]

export default function Experience() {
  const { t } = useLocale()

  return (
    <>
      <PageHero
        eyebrow={t.pageExperience.eyebrow}
        title={t.pageExperience.title}
        intro={t.pageExperience.intro}
        image={assets.space02}
      />

      {t.pageExperience.scenes.map((scene, i) => (
        <section
          key={scene.eyebrow}
          className={cn('border-b border-bone/10 py-16 lg:py-24', i % 2 === 1 ? 'bg-coal-soft' : 'bg-coal')}
        >
          <Container className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
            <div className={cn(i % 2 === 1 && 'lg:order-2')}>
              <SectionHead
                index={`0${i + 1}`}
                eyebrow={scene.eyebrow}
                title={scene.title}
                intro={scene.intro}
              />
              <p className="mt-6 text-[15px] leading-relaxed text-ash">{scene.body}</p>
            </div>
            <Figure
              asset={images[i]}
              className={cn('aspect-[4/3]', i % 2 === 1 && 'lg:order-1')}
              sizes="(min-width: 1024px) 46vw, 100vw"
              alt={scene.eyebrow}
            />
          </Container>
        </section>
      ))}

      <section id="private-dining" className="scroll-mt-28 bg-stone text-coal">
        <Container className="grid gap-12 py-16 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-20 lg:py-24">
          <div>
            <SectionHead
              tone="light"
              index="04"
              eyebrow={t.pageExperience.privateEyebrow}
              title={t.pageExperience.privateTitle}
              intro={t.pageExperience.privateIntro}
            />
            <p className="mt-6 text-[15px] leading-relaxed text-coal/70">
              {t.pageExperience.privateBody}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="#private-enquiry" arrow>
                {t.pageExperience.privateCta}
              </Button>
              <Button to="/visit" variant="ghost" className="text-coal hover:text-ember" arrow>
                {t.pageExperience.findUs}
              </Button>
            </div>
          </div>
          <Figure
            asset={assets.space03}
            className="aspect-[4/5]"
            sizes="(min-width: 1024px) 46vw, 100vw"
            alt={t.pageExperience.privateEyebrow}
          />
          <div className="lg:col-span-2">
            <PrivateEnquiry />
          </div>
        </Container>
      </section>
    </>
  )
}
