import { Container } from '../components/ui/Container'
import { Button } from '../components/ui/Button'
import { useLocale } from '../i18n/context'

export default function NotFound() {
  const { t } = useLocale()

  return (
    <section className="flex min-h-[80svh] items-center bg-coal">
      <Container>
        <p className="eyebrow text-ember">{t.notFound.eyebrow}</p>
        <h1 className="mt-6 font-display text-display-lg text-bone">{t.notFound.title}</h1>
        <p className="mt-5 max-w-[46ch] text-[15px] leading-relaxed text-ash">{t.notFound.body}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button to="/" arrow>
            {t.notFound.home}
          </Button>
          <Button to="/menu" variant="outline">
            {t.notFound.menu}
          </Button>
        </div>
      </Container>
    </section>
  )
}
