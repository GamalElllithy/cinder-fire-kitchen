import { allAssets, reservedSlots } from '../src/data/assets'
import { validateAssets, type BuildMode } from '../src/utils/validateAssets'

const mode = (process.argv.includes('--mode=client') ? 'client' : 'portfolio') as BuildMode

try {
  const result = validateAssets(allAssets, mode)
  console.log(`Asset validation passed — ${result.checked} assets, mode: ${result.mode}`)
  if (mode === 'client') {
    console.log('All assets are approved for a client build.')
  } else {
    console.log(`Reserved content slots still open (${reservedSlots.length}):`)
    for (const slot of reservedSlots) console.log(`  - ${slot}`)
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : error)
  process.exit(1)
}
