import type { BrandAsset } from '../data/assets'

export type BuildMode = 'portfolio' | 'client'

export function validateAssets(assets: BrandAsset[], mode: BuildMode) {
  const invalid = assets.filter((asset) => {
    if (asset.status === 'placeholder') return true
    if (mode === 'client' && asset.status !== 'approved') return true
    return false
  })

  if (invalid.length > 0) {
    const list = invalid.map((a) => `${a.status}: ${a.description}`).join('\n  ')
    throw new Error(`Build blocked: ${invalid.length} unresolved assets.\n  ${list}`)
  }
  return { checked: assets.length, mode }
}
