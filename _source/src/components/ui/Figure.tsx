import { cn } from '../../utils/cn'
import type { BrandAsset } from '../../data/assets'

interface Props {
  asset: BrandAsset
  alt?: string
  className?: string
  imgClassName?: string
  sizes?: string
  priority?: boolean
  mask?: boolean
  parallax?: number
  zoom?: boolean
}

export function Figure({
  asset,
  alt,
  className,
  imgClassName,
  sizes = '(min-width: 1024px) 50vw, 100vw',
  priority = false,
  mask = true,
  parallax,
  zoom = true,
}: Props) {
  return (
    <figure
      className={cn(
        'relative overflow-hidden bg-coal-soft',
        zoom && !parallax &&
          'transition-transform duration-[900ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] hover:scale-[1.02]',
        className,
      )}
      {...(mask ? { 'data-mask': '' } : {})}
    >
      <img
        src={asset.src}
        srcSet={asset.srcset}
        sizes={sizes}
        alt={alt ?? asset.description}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        className={cn('h-full w-full object-cover', imgClassName)}
        {...(parallax ? { 'data-parallax': String(parallax) } : {})}
      />
    </figure>
  )
}
