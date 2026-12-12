import { imageManifest } from './imageManifest'

export type AssetStatus = 'approved' | 'concept' | 'placeholder'

export interface BrandAsset {
  src: string
  srcset: string
  status: AssetStatus
  description: string
  replacementNote?: string
  credit: { source: 'Pexels'; id: string; url: string }
}

const build = (slug: string, description: string, replacementNote?: string): BrandAsset => {
  const entry = imageManifest[slug]
  if (!entry) throw new Error(`Unknown image asset: ${slug}`)
  const [small, large] = entry.widths
  return {
    src: `/images/${slug}-${large}.webp`,
    srcset: `/images/${slug}-${small}.webp ${small}w, /images/${slug}-${large}.webp ${large}w`,
    status: 'concept',
    description,
    replacementNote:
      replacementNote ??
      'Licensed stock photography used as concept art direction. Replace with commissioned photography of the approved dish, room or team.',
    credit: { source: 'Pexels', id: String(entry.id), url: `https://www.pexels.com/photo/${entry.id}/` },
  }
}

export const assets = {
  heroFire: build('hero-fire', 'Whole fish over a charcoal trench — the opening frame of the home page.'),
  heroReserve: build('hero-reserve', 'Burning log and embers behind the reservation invitation.'),
  introChef: build('intro-chef', 'Cook working a pan over live fire in the open kitchen.'),
  signatureChicken: build('signature-chicken', 'Ember-roasted chicken, rested and carved, on a dark surface.'),
  fireCharcoal: build('fire-charcoal', 'Chicken over open charcoal — the charcoal method panel.'),
  fireWood: build('fire-wood', 'Flatbread in a wood-fired oven with live flame — the wood method panel.'),
  fireEmber: build('fire-ember', 'Glowing ember bed — the ember method panel.'),
  fireSmoke: build('fire-smoke', 'Fish on the grill under smoke — the smoke method panel.'),
  seasonalProduce: build('seasonal-produce', 'Seasonal produce as it arrives — the seasonal section.'),
  space01: build('space-01', 'Dining room, low light.'),
  space02: build('space-02', 'Dining room, wide view.'),
  space03: build('space-03', 'Table setting before service.'),
  space04: build('space-04', 'Tables and dark walls.'),
  space05: build('space-05', 'The room from the street at night.'),
  space06: build('space-06', 'Pendant light over the bar.'),
  peopleBrigade: build('people-brigade', 'The kitchen brigade at service.'),
  peopleChefPan: build('people-chef-pan', 'A cook finishing a plate at the stove.'),
  peoplePlating: build('people-plating', 'Plating at the pass.'),
  peopleKitchen: build('people-kitchen', 'The open kitchen line.'),
  peopleOven: build('people-oven', 'Bread going into the wood oven.'),
  experienceDining: build('experience-dining', 'The dining room set for service.'),
  experienceGather: build('experience-gather', 'Shared plates in the middle of the table.'),
  storyFire: build('story-fire', 'Wood catching in the fire.'),
  textureCharcoal: build('texture-charcoal', 'Charcoal texture used behind the closing section.'),
  dishes: {
    tomato: build('d-tomato', 'Tomato and smoked salt.'),
    curedBass: build('d-cured-bass', 'Cured sea bass.'),
    tartare: build('d-tartare', 'Beef tartare.'),
    greens: build('d-greens', 'Green leaf with charred lemon.'),
    lamb: build('d-lamb', 'Charcoal lamb chops.'),
    bream: build('d-bream', 'Whole sea bream over charcoal.'),
    skewers: build('d-skewers', 'Charcoal beef skewers.'),
    wings: build('d-wings', 'Charcoal chicken wings.'),
    flatbreadHerb: build('d-flatbread-herb', 'Wood-oven flatbread with herb oil.'),
    flatbreadTomato: build('d-flatbread-tomato', 'Wood-fired tomato flatbread.'),
    woodChicken: build('d-wood-chicken', 'Wood-oven chicken.'),
    sourdough: build('d-sourdough', 'Wood-oven sourdough.'),
    shortRib: build('d-short-rib', 'Ash-braised short rib.'),
    potatoes: build('d-potatoes', 'Ember potatoes.'),
    brisket: build('d-brisket', 'Twelve-hour brisket.'),
    ribs: build('d-ribs', 'Smoked beef ribs.'),
    salmon: build('d-salmon', 'Cold-smoked salmon.'),
    ricePudding: build('d-rice-pudding', 'Ember rice pudding.'),
    chocTart: build('d-choc-tart', 'Smoked chocolate tart.'),
    custard: build('d-custard', 'Burnt honey custard.'),
    roastFruit: build('d-roast-fruit', 'Fire-roasted fruit.'),
    lemonade: build('d-lemonade', 'Charcoal lemonade.'),
    cherrySoda: build('d-cherry-soda', 'Smoked cherry soda.'),
    coldBrew: build('d-cold-brew', 'Cold brew with orange and cinnamon.'),
    coffee: build('d-coffee', 'House coffee.'),
  },
}

export const allAssets: BrandAsset[] = [
  assets.heroFire, assets.heroReserve, assets.introChef, assets.signatureChicken,
  assets.fireCharcoal, assets.fireWood, assets.fireEmber, assets.fireSmoke,
  assets.seasonalProduce, assets.space01, assets.space02, assets.space03, assets.space04,
  assets.space05, assets.space06, assets.peopleBrigade, assets.peopleChefPan, assets.peoplePlating,
  assets.peopleKitchen, assets.peopleOven, assets.experienceDining, assets.experienceGather,
  assets.storyFire, assets.textureCharcoal, ...Object.values(assets.dishes),
]

/**
 * Content that must exist before this build can be presented as a real client site.
 * These are not image files, so they are tracked here rather than in `allAssets`.
 */
export const reservedSlots = [
  'Head chef portrait, name, background and personal note',
  'Named kitchen team and approved team photography',
  'Chef-approved recipes, ingredients and allergen data for every dish',
  'Confirmed prices',
  'Verified guest reviews with a source link',
  'Real address, opening hours and reservation phone number',
  'Commissioned photography to replace concept stock',
] as const
