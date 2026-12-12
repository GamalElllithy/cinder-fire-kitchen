import { Container } from '../components/ui/Container'
import { Button } from '../components/ui/Button'
import { Figure } from '../components/ui/Figure'
import { PageHero } from '../components/layout/PageHero'
import { SectionHead } from '../components/ui/SectionHead'
import { assets } from '../data/assets'
import { useLocale } from '../i18n/context'
import { cn } from '../utils/cn'

const images = [
  assets.storyFire,
  assets.seasonalProduce,
  assets.fireWood,
  assets.peoplePlating,
  assets.peopleBrigade,
]

export default function Story() {
  const { t } = useLocale()

  return (
    <>
      <PageHero
        eyebrow={t.pageStory.eyebrow}
        title={t.pageStory.title}
        intro={t.pageStory.intro}
        image={assets.storyFire}
      />

      <div className="bg-coal">
        {t.pageStory.chapters.map((chapter, i) => (
          <section
            key={chapter.title}
            className={cn('border-b border-bone/10 py-16 sm:py-20 lg:py-24', i % 2 === 1 && 'bg-coal-soft')}
          >
            <Container className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-20">
              <div className={cn('order-2', i % 2 === 1 && 'lg:order-1')}>
                <div className="flex items-center gap-3 eyebrow text-ash">
                  <span className="text-ember">{String(i + 1).padStart(2, '0')}</span>
                  <span className="h-px w-7 bg-current opacity-40" />
                  <span>{t.pageStory.chapter}</span>
                </div>
                <h2 className="mt-5 font-display text-display-md text-bone" data-lines>
                  <span className="block overflow-hidden">
                    <span data-line className="block">
                      {chapter.title}
                    </span>
                  </span>
                </h2>
                <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-ash">
                  {chapter.body.map((paragraph) => (
                    <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className={cn('order-1', i % 2 === 1 && 'lg:order-2')}>
                <Figure
                  asset={images[i]}
                  className="aspect-[4/3]"
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  alt={chapter.caption}
                />
                <p className="mt-3 text-[11px] uppercase tracking-[0.14em] text-ash/70">{chapter.caption}</p>
              </div>
            </Container>
          </section>
        ))}
      </div>

      <section className="bg-coal py-20 text-center lg:py-28">
        <Container>
          <SectionHead
            align="center"
            eyebrow={t.pageStory.nextEyebrow}
            title={t.pageStory.nextTitle}
            intro={t.pageStory.nextIntro}
          />
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button to="/menu" arrow>
              {t.common.exploreMenu}
            </Button>
            <Button to="/reservations" variant="outline">
              {t.common.bookTable}
            </Button>
          </div>
        </Container>
      </section>
    </>
  )
}
