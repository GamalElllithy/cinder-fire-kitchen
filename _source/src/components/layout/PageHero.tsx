import type { ReactNode } from 'react'
import { Container } from '../ui/Container'
import type { BrandAsset } from '../../data/assets'

interface Props {
  eyebrow: string
  title: string[]
  intro?: ReactNode
  image?: BrandAsset
  compact?: boolean
}

export function PageHero({ eyebrow, title, intro, image, compact = false }: Props) {
  return (
    <section
      className="relative isolate flex items-end overflow-hidden border-b border-bone/10"
      style={{ minHeight: compact ? '46svh' : '62svh' }}
    >
      {image && (
        <div className="absolute inset-0 -z-10">
          <img
            src={image.src}
            srcSet={image.srcset}
            sizes="100vw"
            alt=""
            aria-hidden="true"
            fetchPriority="high"
            decoding="sync"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-coal/62" />
          <div className="absolute inset-0 bg-gradient-to-t from-coal via-coal/40 to-coal/60" />
        </div>
      )}

      <Container className={compact ? 'pb-12 pt-32 lg:pb-14 lg:pt-40' : 'pb-14 pt-36 lg:pb-20 lg:pt-48'}>
        <div data-reveal className="flex items-center gap-3 eyebrow text-bone/70">
          <span className="h-1.5 w-1.5 bg-ember" />
          <span>{eyebrow}</span>
        </div>

        <h1
          className="mt-6 font-display text-display-lg text-bone"
          data-lines
        >
          {title.map((line, i) => (
            <span key={i} className="block overflow-hidden">
              <span data-line className="block">
                {line}
              </span>
            </span>
          ))}
        </h1>

        {intro && (
          <div
            data-reveal
            data-reveal-delay="0.2"
            className="mt-7 max-w-[54ch] text-[15px] leading-relaxed text-bone/75 sm:text-base"
          >
            {intro}
          </div>
        )}
      </Container>
    </section>
  )
}
