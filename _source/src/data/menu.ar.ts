import type { CategoryId, CookingMethod, DishTag } from './menu'

export const categoryAr: Record<CategoryId, { name: string; blurb: string }> = {
  raw: { name: 'نيء ومملّح', blurb: 'بلا نار، أو بنار قليلة. الحمض والملح والوقت تقوم بالعمل.' },
  charcoal: { name: 'على الفحم', blurb: 'حرارة مباشرة. قشرة محمّرة على السطح وعصارة في الداخل، ولا شيء مخفي.' },
  wood: { name: 'فرن الخشب', blurb: 'الفرن وفراش الجمر. حرارة مشعّة تصل ببطء وتبقى.' },
  ember: { name: 'جمر ورماد', blurb: 'حرارة الجمر الطويلة. هنا يأخذ المطبخ وقته.' },
  smoke: { name: 'مدخّن', blurb: 'هادئ وبطيء وصبور. النكهة تصل بعد أن يتوقف الطهي.' },
  sweet: { name: 'خواتيم حلوة', blurb: 'سكر محروق ودخان وفواكه. النار تقول الكلمة الأخيرة.' },
  drinks: { name: 'مشروبات', blurb: 'فحم وليمون ودخان — النار تنتقل إلى الكأس.' },
}

export const methodAr: Record<CookingMethod, { label: string; description: string }> = {
  charcoal: { label: 'فحم', description: 'حرارة مباشرة على الجمر المكشوف. تحمير من الخارج وعصارة من الداخل.' },
  wood: { label: 'خشب', description: 'حرارة مشعّة من فرن الخشب. متساوية وصبورة وعميقة.' },
  ember: { label: 'جمر', description: 'حرارة فراش الجمر الطويلة. الوقت هو الذي يعمل.' },
  smoke: { label: 'دخان', description: 'هادئ وبطيء. النكهة تصل بعد توقف الطهي.' },
  raw: { label: 'نيء', description: 'بلا نار. ملح وحمض ووقت.' },
}

export const tagAr: Record<DishTag, string> = {
  meat: 'لحوم',
  poultry: 'دواجن',
  fish: 'أسماك',
  vegetable: 'خضروات',
  starter: 'مقبلات',
  dessert: 'حلويات',
  drink: 'مشروبات',
}

export interface DishAr {
  name: string
  description: string
  ingredients: string[]
  allergens?: string[]
  serves?: string
  chefNote?: string
}

export const dishAr: Record<string, DishAr> = {
  'tomato-and-smoked-salt': {
    name: 'طماطم وملح مدخّن',
    description: 'طماطم بلدية، ملح مدخّن، زيت ريحان، وخبز مقطّع.',
    ingredients: ['طماطم حقلية', 'ملح بحري مدخّن', 'زيت ريحان', 'خبز العجين الحامض'],
    allergens: ['جلوتين'],
  },
  'cured-sea-bass': {
    name: 'قاروص مملّح بالحمضيات',
    description: 'قاروص مملّح بالحمضيات، شمر مقطّع، فلفل وردي، زيت زيتون.',
    ingredients: ['سمك قاروص', 'ليمون ولايم', 'شمر', 'فلفل وردي', 'زيت زيتون'],
    allergens: ['أسماك'],
  },
  'beef-tartare': {
    name: 'تارتار لحم البقر',
    description: 'لحم مقطّع بالسكين، زيت جمر، صفار مملّح، وخبز الجاودار محمّص.',
    ingredients: ['لحم بقري', 'صفار بيض مملّح', 'زيت جمر', 'خبز الجاودار', 'بصل أخضر'],
    allergens: ['جلوتين', 'بيض', 'خردل'],
  },
  'green-leaf-charred-lemon': {
    name: 'أوراق خضراء بليمون محروق',
    description: 'أوراق الموسم، وصلصة ليمون محروق، وجبن ضأن معتّق.',
    ingredients: ['أوراق موسمية', 'ليمون محروق', 'زيت زيتون', 'جبن ضأن معتّق'],
    allergens: ['ألبان'],
  },
  'charcoal-lamb-chops': {
    name: 'ريش الضأن على الفحم',
    description: 'ريش ضأن على الفحم المكشوف، زبدة فلفل مدخّنة، وليمون مشوي.',
    ingredients: ['ريش ضأن', 'زبدة فلفل مدخّنة', 'ليمون محروق', 'ملح بحري'],
    allergens: ['ألبان'],
    serves: 'لشخص واحد',
  },
  'whole-sea-bream': {
    name: 'دنيس كامل',
    description: 'دنيس كامل على الفحم، شمر، زيت أعشاب، وليمون محروق.',
    ingredients: ['سمك دنيس', 'شمر', 'زيت أعشاب', 'ليمون محروق'],
    allergens: ['أسماك'],
    serves: 'لشخص أو اثنين',
  },
  'charcoal-beef-skewers': {
    name: 'أسياخ لحم على الفحم',
    description: 'أسياخ لحم بقري، رماد بصل، خبز، وبصل مخلّل.',
    ingredients: ['كتف بقري', 'رماد بصل', 'خبز', 'بصل مخلّل'],
    allergens: ['جلوتين'],
  },
  'charcoal-chicken-wings': {
    name: 'أجنحة دجاج على الفحم',
    description: 'أجنحة على حرارة عالية، عسل محروق، فلفل أسود، وليمون.',
    ingredients: ['أجنحة دجاج', 'عسل محروق', 'فلفل أسود', 'ليمون'],
  },
  'wood-oven-flatbread': {
    name: 'خبز فرن الخشب',
    description: 'خبز يخرج من فرن الخشب مباشرة، زيت أعشاب، سمسم، وملح بحري.',
    ingredients: ['دقيق قمح', 'زيت زيتون', 'أعشاب', 'سمسم', 'ملح بحري'],
    allergens: ['جلوتين', 'سمسم'],
  },
  'wood-fired-tomato-flatbread': {
    name: 'خبز بالطماطم من فرن الخشب',
    description: 'طماطم مطهوة ببطء، ثوم، زيت زيتون وملح بحري، في الفرن حتى تتفحّم الأطراف.',
    ingredients: ['دقيق قمح', 'طماطم', 'ثوم', 'زيت زيتون', 'ملح بحري'],
    allergens: ['جلوتين', 'ألبان'],
  },
  'wood-oven-chicken': {
    name: 'دجاج فرن الخشب',
    description: 'دجاج كامل من فرن الخشب، ليمون، زعتر، وعصارته.',
    ingredients: ['دجاج كامل', 'ليمون', 'زعتر', 'ثوم', 'عصارة الطهي'],
    serves: 'لشخصين',
  },
  'wood-oven-sourdough': {
    name: 'خبز العجين الحامض',
    description: 'خبز العجين الحامض من فرن الخشب، زبدة مدخّنة، وملح متفتّت.',
    ingredients: ['دقيق قمح', 'خمير', 'زبدة مدخّنة', 'ملح متفتّت'],
    allergens: ['جلوتين', 'ألبان'],
  },
  'ember-roasted-chicken': {
    name: 'الدجاج المشوي على الجمر',
    description: 'دجاج كامل في فراش الجمر، ثوم، ليمون، خبز محمّر، والعصارة التي أعطاها.',
    ingredients: ['دجاج كامل', 'ثوم', 'ليمون', 'خبز محمّر', 'عصارة الطهي', 'ملح بحري'],
    chefNote: 'نريد أن نسمع المكوّن أولًا. الدخان يضيف شخصية؛ لا يغطيها.',
    serves: 'لشخصين',
  },
  'ash-braised-short-rib': {
    name: 'ضلع بقري مطهو في الرماد',
    description: 'ضلع بقري، ثماني ساعات في فراش الجمر، وعصارة نخاع العظم.',
    ingredients: ['ضلع بقري', 'نخاع عظم', 'نبيذ أحمر', 'بصل', 'زعتر'],
    allergens: ['كبريتيت'],
    serves: 'لشخص واحد',
  },
  'ember-potatoes': {
    name: 'بطاطس الجمر',
    description: 'بطاطس مدفونة في الجمر، زبدة مدخّنة، ورماد الثوم المعمّر.',
    ingredients: ['بطاطس', 'زبدة مدخّنة', 'ثوم معمّر', 'ملح بحري'],
    allergens: ['ألبان'],
  },
  'twelve-hour-brisket': {
    name: 'صدر بقري اثنتي عشرة ساعة',
    description: 'صدر بقري بعد اثنتي عشرة ساعة من الدخان، مع مخلّل وخردل وخبز الحليب.',
    ingredients: ['صدر بقري', 'فلفل أسود', 'مخلّل', 'خردل', 'خبز الحليب'],
    allergens: ['جلوتين', 'ألبان', 'خردل'],
  },
  'smoked-beef-ribs': {
    name: 'أضلاع بقر مدخّنة',
    description: 'أضلاع بقري، طبقة داكنة، بصل مشوي، وأطراف محروقة.',
    ingredients: ['أضلاع بقر', 'طبقة داكنة', 'بصل', 'خل'],
    allergens: ['كبريتيت'],
  },
  'cold-smoked-salmon': {
    name: 'سلمون مدخّن على البارد',
    description: 'سلمون مملّح ومدخّن على البارد، راي، شبت، وليمون.',
    ingredients: ['سلمون', 'خبز الجاودار', 'شبت', 'ليمون', 'ملح بحري'],
    allergens: ['أسماك', 'جلوتين'],
  },
  'ember-rice-pudding': {
    name: 'أرز بالحليب على الجمر',
    description: 'أرز بالحليب يُنهى على الجمر، مع سكر محروق وكريمة.',
    ingredients: ['أرز', 'حليب', 'سكر محروق', 'كريمة'],
    allergens: ['ألبان'],
  },
  'smoked-chocolate-tart': {
    name: 'تارت شوكولاتة مدخّنة',
    description: 'شوكولاتة داكنة، كريمة مدخّنة، ملح بحري، وزيت زيتون.',
    ingredients: ['شوكولاتة داكنة', 'كريمة', 'ملح بحري', 'زيت زيتون', 'عجين'],
    allergens: ['جلوتين', 'ألبان', 'بيض'],
  },
  'burnt-honey-custard': {
    name: 'كسترد بالعسل المحروق',
    description: 'كسترد متماسك، عسل محروق، كمثرى، وزعتر.',
    ingredients: ['كريمة', 'بيض', 'عسل', 'كمثرى', 'زعتر'],
    allergens: ['ألبان', 'بيض'],
  },
  'fire-roasted-fruit': {
    name: 'فواكه مشوية على النار',
    description: 'فواكه ذات نوى مشوية في الجمر، فانيليا، وكريمة مدخّنة.',
    ingredients: ['فواكه ذات نوى', 'فانيليا', 'كريمة مدخّنة', 'عسل'],
    allergens: ['ألبان'],
  },
  'charcoal-lemonade': {
    name: 'ليموناضة الفحم',
    description: 'ليمون، شراب فحم، صودا، ونعناع.',
    ingredients: ['ليمون', 'شراب فحم', 'صودا', 'نعناع'],
  },
  'smoked-cherry-soda': {
    name: 'صودا الكرز المدخّن',
    description: 'كرز حامض، شراب مدخّن، صودا، وقشر برتقال.',
    ingredients: ['كرز حامض', 'شراب مدخّن', 'صودا', 'قشر برتقال'],
  },
  'cold-brew-orange-cinnamon': {
    name: 'قهوة منقوعة على البارد بالبرتقال والقرفة',
    description: 'قهوة منقوعة على البارد، برتقال وقرفة، وتُقدّم على الثلج.',
    ingredients: ['قهوة', 'برتقال', 'قرفة'],
  },
  'house-coffee': {
    name: 'قهوة البيت',
    description: 'قهوة تُحمّص ببطء، خصيصًا لهذا المكان.',
    ingredients: ['قهوة'],
  },
}
