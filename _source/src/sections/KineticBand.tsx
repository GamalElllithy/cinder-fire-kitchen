import { useLocale } from '../i18n/context'

/** A slow kinetic band: the four elements of fire, moving like a lit strip. */
export function KineticBand() {
  const { t } = useLocale()
  const row = [...t.band, ...t.band, ...t.band, ...t.band]

  return (
    <section
      aria-hidden="true"
      className="relative overflow-hidden border-y border-bone/10 bg-coal-soft py-5 sm:py-6"
    >
      <div className="marquee-track items-center">
        {row.map((word, i) => (
          <span key={i} className="flex shrink-0 items-center">
            <span className="whitespace-nowrap px-6 font-display text-[clamp(1.5rem,3.2vw,2.6rem)] leading-none text-bone/80 sm:px-9">
              {word}
            </span>
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-ember/80" />
          </span>
        ))}
      </div>
    </section>
  )
}
