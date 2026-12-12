import { assets, type BrandAsset } from './assets'
import { categoryAr, dishAr, methodAr, tagAr } from './menu.ar'

export type CookingMethod = 'charcoal' | 'wood' | 'ember' | 'smoke' | 'raw'
export type DishTag = 'meat' | 'poultry' | 'fish' | 'vegetable' | 'starter' | 'dessert' | 'drink'
export type CategoryId = 'raw' | 'charcoal' | 'wood' | 'ember' | 'smoke' | 'sweet' | 'drinks'

export interface Dish {
  slug: string
  name: string
  category: CategoryId
  description: string
  price: number
  image: BrandAsset
  methods: CookingMethod[]
  spice: 0 | 1 | 2 | 3
  tags: DishTag[]
  ingredients: string[]
  allergens?: string[]
  chefNote?: string
  chefNoteStatus?: 'draft' | 'approved'
  signature?: boolean
  featured?: boolean
  serves?: string
}

export interface MenuCategory {
  id: CategoryId
  index: string
  name: string
  blurb: string
}

export const categories: MenuCategory[] = [
  {
    id: 'raw',
    index: '01',
    name: 'Raw & Cured',
    blurb: 'No fire, or very little. Acid, salt and time do the work.',
  },
  {
    id: 'charcoal',
    index: '02',
    name: 'Over Charcoal',
    blurb: 'Direct heat. Char on the surface, juice inside, nothing hidden.',
  },
  {
    id: 'wood',
    index: '03',
    name: 'Wood-Fired',
    blurb: 'The oven and the ember bed. Radiant heat that comes on slowly and stays.',
  },
  {
    id: 'ember',
    index: '04',
    name: 'Ember & Ash',
    blurb: 'The long heat of the coals. This is where the kitchen takes its time.',
  },
  {
    id: 'smoke',
    index: '05',
    name: 'Smoked',
    blurb: 'Low, slow and patient. The flavour arrives after the cooking has stopped.',
  },
  {
    id: 'sweet',
    index: '06',
    name: 'Sweet Endings',
    blurb: 'Burnt sugar, smoke and stone fruit. The fire gets the last word.',
  },
  {
    id: 'drinks',
    index: '07',
    name: 'Drinks',
    blurb: 'Charcoal, citrus and smoke — the fire carried into the glass.',
  },
]

export const dishes: Dish[] = [
  {
    slug: 'tomato-and-smoked-salt',
    name: 'Tomato & Smoked Salt',
    category: 'raw',
    description: 'Heirloom tomatoes, smoked salt, basil oil, torn sourdough.',
    price: 14,
    image: assets.dishes.tomato,
    methods: ['raw'],
    spice: 0,
    tags: ['vegetable', 'starter'],
    ingredients: ['Heirloom tomato', 'Smoked sea salt', 'Basil oil', 'Sourdough'],
    allergens: ['Gluten'],
  },
  {
    slug: 'cured-sea-bass',
    name: 'Cured Sea Bass',
    category: 'raw',
    description: 'Citrus-cured sea bass, shaved fennel, pink pepper, olive oil.',
    price: 19,
    image: assets.dishes.curedBass,
    methods: ['raw'],
    spice: 0,
    tags: ['fish', 'starter'],
    ingredients: ['Sea bass', 'Lemon and lime', 'Fennel', 'Pink pepper', 'Olive oil'],
    allergens: ['Fish'],
  },
  {
    slug: 'beef-tartare',
    name: 'Beef Tartare',
    category: 'raw',
    description: 'Hand-cut beef, ember oil, cured yolk, toasted rye.',
    price: 21,
    image: assets.dishes.tartare,
    methods: ['raw', 'ember'],
    spice: 1,
    tags: ['meat', 'starter'],
    ingredients: ['Beef sirloin', 'Cured egg yolk', 'Ember oil', 'Rye', 'Shallot'],
    allergens: ['Gluten', 'Egg', 'Mustard'],
  },
  {
    slug: 'green-leaf-charred-lemon',
    name: 'Green Leaf, Charred Lemon',
    category: 'raw',
    description: 'Market leaves, charred lemon dressing, aged sheep cheese.',
    price: 13,
    image: assets.dishes.greens,
    methods: ['raw', 'charcoal'],
    spice: 0,
    tags: ['vegetable', 'starter'],
    ingredients: ['Seasonal leaves', 'Charred lemon', 'Olive oil', 'Aged sheep cheese'],
    allergens: ['Milk'],
  },
  {
    slug: 'charcoal-lamb-chops',
    name: 'Charcoal Lamb Chops',
    category: 'charcoal',
    description: 'Lamb chops over open charcoal, smoked chilli butter, charred lemon.',
    price: 46,
    image: assets.dishes.lamb,
    methods: ['charcoal'],
    spice: 2,
    tags: ['meat'],
    ingredients: ['Lamb chops', 'Smoked chilli butter', 'Charred lemon', 'Sea salt'],
    allergens: ['Milk'],
    serves: 'Serves one',
    featured: true,
  },
  {
    slug: 'whole-sea-bream',
    name: 'Whole Sea Bream',
    category: 'charcoal',
    description: 'Whole sea bream grilled over charcoal, fennel, herb oil, burnt lemon.',
    price: 38,
    image: assets.dishes.bream,
    methods: ['charcoal'],
    spice: 0,
    tags: ['fish'],
    ingredients: ['Sea bream', 'Fennel', 'Herb oil', 'Burnt lemon'],
    allergens: ['Fish'],
    serves: 'Serves one to two',
    featured: true,
  },
  {
    slug: 'charcoal-beef-skewers',
    name: 'Charcoal Beef Skewers',
    category: 'charcoal',
    description: 'Beef skewers, onion ash, flatbread, pickled shallot.',
    price: 29,
    image: assets.dishes.skewers,
    methods: ['charcoal'],
    spice: 1,
    tags: ['meat'],
    ingredients: ['Beef shoulder', 'Onion ash', 'Flatbread', 'Pickled shallot'],
    allergens: ['Gluten'],
  },
  {
    slug: 'charcoal-chicken-wings',
    name: 'Charcoal Chicken Wings',
    category: 'charcoal',
    description: 'Wings cooked hard over charcoal, burnt honey, black pepper, lime.',
    price: 17,
    image: assets.dishes.wings,
    methods: ['charcoal'],
    spice: 1,
    tags: ['poultry', 'starter'],
    ingredients: ['Chicken wings', 'Burnt honey', 'Black pepper', 'Lime'],
  },
  {
    slug: 'wood-oven-flatbread',
    name: 'Wood-Oven Flatbread',
    category: 'wood',
    description: 'Flatbread straight from the wood oven, herb oil, sesame, sea salt.',
    price: 12,
    image: assets.dishes.flatbreadHerb,
    methods: ['wood'],
    spice: 0,
    tags: ['vegetable', 'starter'],
    ingredients: ['Wheat flour', 'Olive oil', 'Herbs', 'Sesame', 'Sea salt'],
    allergens: ['Gluten', 'Sesame'],
  },
  {
    slug: 'wood-fired-tomato-flatbread',
    name: 'Wood-Fired Tomato Flatbread',
    category: 'wood',
    description: 'Slow tomato, garlic, olive oil and sea salt, blistered in the oven.',
    price: 15,
    image: assets.dishes.flatbreadTomato,
    methods: ['wood'],
    spice: 0,
    tags: ['vegetable', 'starter'],
    ingredients: ['Wheat flour', 'Tomato', 'Garlic', 'Olive oil', 'Sea salt'],
    allergens: ['Gluten', 'Milk'],
    featured: true,
  },
  {
    slug: 'wood-oven-chicken',
    name: 'Wood-Oven Chicken',
    category: 'wood',
    description: 'Whole chicken from the wood oven, lemon, thyme, pan juices.',
    price: 42,
    image: assets.dishes.woodChicken,
    methods: ['wood'],
    spice: 0,
    tags: ['poultry'],
    ingredients: ['Whole chicken', 'Lemon', 'Thyme', 'Garlic', 'Pan juices'],
    serves: 'Serves two',
  },
  {
    slug: 'wood-oven-sourdough',
    name: 'Wood-Oven Sourdough',
    category: 'wood',
    description: 'Sourdough baked in the wood oven, smoked butter, flaked salt.',
    price: 9,
    image: assets.dishes.sourdough,
    methods: ['wood', 'smoke'],
    spice: 0,
    tags: ['vegetable', 'starter'],
    ingredients: ['Wheat flour', 'Starter', 'Smoked butter', 'Flaked salt'],
    allergens: ['Gluten', 'Milk'],
  },
  {
    slug: 'ember-roasted-chicken',
    name: 'Ember-Roasted Chicken',
    category: 'ember',
    description:
      'Whole chicken cooked in the ember bed, garlic, lemon, charred bread and the juices it gave up.',
    price: 44,
    image: assets.signatureChicken,
    methods: ['ember', 'charcoal'],
    spice: 1,
    tags: ['poultry'],
    ingredients: [
      'Whole chicken',
      'Garlic',
      'Lemon',
      'Charred bread',
      'Pan juices',
      'Sea salt',
    ],
    chefNote:
      'We want to hear the ingredient first. The smoke adds character; it does not cover it.',
    chefNoteStatus: 'draft',
    signature: true,
    featured: true,
    serves: 'Serves two',
  },
  {
    slug: 'ash-braised-short-rib',
    name: 'Ash-Braised Short Rib',
    category: 'ember',
    description: 'Beef short rib, eight hours in the ember bed, bone marrow jus.',
    price: 52,
    image: assets.dishes.shortRib,
    methods: ['ember'],
    spice: 0,
    tags: ['meat'],
    ingredients: ['Beef short rib', 'Bone marrow', 'Red wine', 'Onion', 'Thyme'],
    allergens: ['Sulphites'],
    serves: 'Serves one',
    featured: true,
  },
  {
    slug: 'ember-potatoes',
    name: 'Ember Potatoes',
    category: 'ember',
    description: 'Potatoes buried in the coals, smoked butter, chive ash.',
    price: 14,
    image: assets.dishes.potatoes,
    methods: ['ember'],
    spice: 0,
    tags: ['vegetable'],
    ingredients: ['Potatoes', 'Smoked butter', 'Chives', 'Sea salt'],
    allergens: ['Milk'],
  },
  {
    slug: 'twelve-hour-brisket',
    name: 'Twelve-Hour Brisket',
    category: 'smoke',
    description: 'Beef brisket after twelve hours of smoke, pickles, mustard, milk bun.',
    price: 34,
    image: assets.dishes.brisket,
    methods: ['smoke'],
    spice: 1,
    tags: ['meat'],
    ingredients: ['Beef brisket', 'Black pepper', 'Pickles', 'Mustard', 'Milk bun'],
    allergens: ['Gluten', 'Milk', 'Mustard'],
    featured: true,
  },
  {
    slug: 'smoked-beef-ribs',
    name: 'Smoked Beef Ribs',
    category: 'smoke',
    description: 'Beef ribs, dark glaze, charred onion, burnt ends.',
    price: 39,
    image: assets.dishes.ribs,
    methods: ['smoke', 'charcoal'],
    spice: 1,
    tags: ['meat'],
    ingredients: ['Beef ribs', 'Dark glaze', 'Onion', 'Vinegar'],
    allergens: ['Sulphites'],
  },
  {
    slug: 'cold-smoked-salmon',
    name: 'Cold-Smoked Salmon',
    category: 'smoke',
    description: 'Salmon cured and cold-smoked, rye, dill, lemon.',
    price: 22,
    image: assets.dishes.salmon,
    methods: ['smoke', 'raw'],
    spice: 0,
    tags: ['fish', 'starter'],
    ingredients: ['Salmon', 'Rye', 'Dill', 'Lemon', 'Sea salt'],
    allergens: ['Fish', 'Gluten'],
  },
  {
    slug: 'ember-rice-pudding',
    name: 'Ember Rice Pudding',
    category: 'sweet',
    description: 'Rice pudding finished over embers, burnt sugar, cream.',
    price: 12,
    image: assets.dishes.ricePudding,
    methods: ['ember'],
    spice: 0,
    tags: ['dessert'],
    ingredients: ['Rice', 'Milk', 'Burnt sugar', 'Cream'],
    allergens: ['Milk'],
  },
  {
    slug: 'smoked-chocolate-tart',
    name: 'Smoked Chocolate Tart',
    category: 'sweet',
    description: 'Dark chocolate, smoked cream, sea salt, olive oil.',
    price: 13,
    image: assets.dishes.chocTart,
    methods: ['smoke'],
    spice: 0,
    tags: ['dessert'],
    ingredients: ['Dark chocolate', 'Cream', 'Sea salt', 'Olive oil', 'Pastry'],
    allergens: ['Gluten', 'Milk', 'Egg'],
  },
  {
    slug: 'burnt-honey-custard',
    name: 'Burnt Honey Custard',
    category: 'sweet',
    description: 'Set custard, burnt honey, pear, thyme.',
    price: 12,
    image: assets.dishes.custard,
    methods: ['ember'],
    spice: 0,
    tags: ['dessert'],
    ingredients: ['Cream', 'Egg', 'Honey', 'Pear', 'Thyme'],
    allergens: ['Milk', 'Egg'],
  },
  {
    slug: 'fire-roasted-fruit',
    name: 'Fire-Roasted Fruit',
    category: 'sweet',
    description: 'Stone fruit roasted in the embers, vanilla, smoked cream.',
    price: 13,
    image: assets.dishes.roastFruit,
    methods: ['ember'],
    spice: 0,
    tags: ['dessert'],
    ingredients: ['Stone fruit', 'Vanilla', 'Smoked cream', 'Honey'],
    allergens: ['Milk'],
  },
  {
    slug: 'charcoal-lemonade',
    name: 'Charcoal Lemonade',
    category: 'drinks',
    description: 'Lemon, charcoal syrup, soda, mint.',
    price: 8,
    image: assets.dishes.lemonade,
    methods: ['charcoal'],
    spice: 0,
    tags: ['drink'],
    ingredients: ['Lemon', 'Charcoal syrup', 'Soda', 'Mint'],
  },
  {
    slug: 'smoked-cherry-soda',
    name: 'Smoked Cherry Soda',
    category: 'drinks',
    description: 'Sour cherry, smoked syrup, soda, orange peel.',
    price: 9,
    image: assets.dishes.cherrySoda,
    methods: ['smoke'],
    spice: 0,
    tags: ['drink'],
    ingredients: ['Sour cherry', 'Smoked syrup', 'Soda', 'Orange peel'],
  },
  {
    slug: 'cold-brew-orange-cinnamon',
    name: 'Cold Brew, Orange & Cinnamon',
    category: 'drinks',
    description: 'Cold brew coffee, orange, cinnamon, over ice.',
    price: 7,
    image: assets.dishes.coldBrew,
    methods: ['raw'],
    spice: 0,
    tags: ['drink'],
    ingredients: ['Coffee', 'Orange', 'Cinnamon'],
  },
  {
    slug: 'house-coffee',
    name: 'House Coffee',
    category: 'drinks',
    description: 'Slow coffee, roasted for the room.',
    price: 6,
    image: assets.dishes.coffee,
    methods: ['ember'],
    spice: 0,
    tags: ['drink'],
    ingredients: ['Coffee'],
  },
]

export const dishesByCategory = (id: CategoryId) => dishes.filter((d) => d.category === id)

const featuredOrder = [
  'twelve-hour-brisket',
  'charcoal-lamb-chops',
  'whole-sea-bream',
  'ash-braised-short-rib',
  'ember-roasted-chicken',
  'wood-fired-tomato-flatbread',
]

export const featuredDishes = featuredOrder
  .map((slug) => dishes.find((d) => d.slug === slug))
  .filter((d): d is Dish => Boolean(d))

export const signatureDish = dishes.find((d) => d.signature)!

export const getDish = (slug?: string) => dishes.find((d) => d.slug === slug)

export const dishTags: { id: DishTag; label: string }[] = [
  { id: 'meat', label: 'Meat' },
  { id: 'poultry', label: 'Poultry' },
  { id: 'fish', label: 'Fish' },
  { id: 'vegetable', label: 'Vegetables' },
  { id: 'starter', label: 'Starters' },
  { id: 'dessert', label: 'Desserts' },
  { id: 'drink', label: 'Drinks' },
]

export const methodMeta: Record<
  CookingMethod,
  { label: string; description: string; asset: BrandAsset }
> = {
  charcoal: {
    label: 'Charcoal',
    description: 'Direct heat over open coals. Char outside, juice inside.',
    asset: assets.fireCharcoal,
  },
  wood: {
    label: 'Wood',
    description: 'Radiant heat from the wood oven. Even, patient, deep.',
    asset: assets.fireWood,
  },
  ember: {
    label: 'Ember',
    description: 'The long heat of the coal bed. Time does the work.',
    asset: assets.fireEmber,
  },
  smoke: {
    label: 'Smoke',
    description: 'Low and slow. The flavour arrives after the cooking stops.',
    asset: assets.fireSmoke,
  },
  raw: {
    label: 'Raw',
    description: 'No fire. Salt, acid and time.',
    asset: assets.dishes.tomato,
  },
}


/* ---------- locale accessors ---------- */

export type Locale = 'en' | 'ar'

export function localizeDish(dish: Dish, locale: Locale): Dish {
  if (locale !== 'ar') return dish
  const ar = dishAr[dish.slug]
  if (!ar) return dish
  return {
    ...dish,
    name: ar.name,
    description: ar.description,
    ingredients: ar.ingredients,
    allergens: ar.allergens ?? dish.allergens,
    serves: ar.serves ?? dish.serves,
    chefNote: ar.chefNote ?? dish.chefNote,
  }
}

export function localizeCategory(category: MenuCategory, locale: Locale) {
  return locale === 'ar' ? { ...category, ...categoryAr[category.id] } : category
}

export function localizeMethod(method: CookingMethod, locale: Locale) {
  const base = methodMeta[method]
  return locale === 'ar' ? { ...base, ...methodAr[method] } : base
}

export function localizeTag(tag: DishTag, locale: Locale) {
  const base = dishTags.find((t) => t.id === tag)!
  return locale === 'ar' ? { ...base, label: tagAr[tag] } : base
}
