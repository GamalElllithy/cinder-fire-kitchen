export const en = {
  meta: {
    title: 'CINDER — A Contemporary Fire Kitchen',
    description:
      'CINDER is a contemporary fire kitchen built around charcoal, wood, ember and smoke. Seasonal ingredients, live fire, a room made for gathering.',
  },
  common: {
    languageLabel: 'Language',
    bookTable: 'Book a table',
    exploreMenu: 'Explore the menu',
    seeDish: 'See the dish',
    readStory: 'Read our story',
    seeFullMenu: 'See the full menu',
    meetTeam: 'Meet the team',
    backToMenu: 'Back to the menu',
    emailRoom: 'Email the room',
    scroll: 'Scroll',
    closedLabel: 'Closed',
    dinnerService: 'Dinner · Tuesday to Sunday · 17:30 — 23:00',
    close: 'Close menu',
    open: 'Open menu',
    signature: 'Signature',
    serves: 'Serves',
    spice: 'Spice',
    allergens: 'Allergens',
    inThePlate: 'On the plate',
    howItsCooked: 'How it is cooked',
    notSpicy: 'Not spicy',
    spiceLevel: (n: number) => `Spice level ${n} of 3`,
  },
  nav: {
    menu: 'Menu',
    story: 'Our story',
    people: 'The people',
    experience: 'The experience',
    visit: 'Visit',
  },
  footer: {
    tagline: 'Rooted in place. Shaped by fire.',
    descriptor:
      'A contemporary fire-led kitchen: charcoal, wood, ember and smoke, in one room.',
    colRestaurant: 'The restaurant',
    colVisit: 'Your visit',
    privateDining: 'Private dining',
    contact: 'Contact',
    reservations: 'Reservations',
    hours: 'Hours',
    rights: 'All rights reserved',
    visitUs: 'Visit us',
    book: 'Book a table',
  },
  hero: {
    eyebrow: 'Fire-led kitchen — open Tuesday to Sunday',
    titleLines: [{ text: 'Rooted in place.' }, { text: 'Shaped by ', em: 'fire.' }],
    body:
      'Charcoal, wood, ember and smoke. Four ways of cooking, one kitchen built around an open fire, and a menu that answers to what the season brings.',
  },
  intro: {
    eyebrow: 'The kitchen',
    title: ['Fire is only', 'the beginning.'],
    p1:
      'Every plate starts with an ingredient and what it needs. The fire comes after — sometimes for four minutes, sometimes for eight hours. We cook what arrives that week and let the flame finish the argument.',
    p2:
      'There is no theatre here and nothing hidden. One open fire, four ways of using it, and a kitchen that would rather cook one thing properly than ten things quickly.',
    stats: [
      { value: 'Four', label: 'fires in the kitchen' },
      { value: 'Seven', label: 'sections on the menu' },
      { value: 'One', label: 'menu, written weekly' },
    ],
  },
  signature: {
    eyebrow: 'A plate you remember',
    title: ['Ember-roasted', 'chicken'],
    badge: 'The signature',
    p1:
      'It begins the night before, with garlic, lemon and salt. The bird goes into the ember bed in the afternoon and comes out when the skin has gone the colour of the coals. It rests for twenty minutes, is carved at the pass, and arrives with the bread that caught the fat.',
    chefLabel: 'The kitchen',
  },
  methods: {
    eyebrow: 'The methods',
    title: ['Every fire', 'has a character.'],
    intro:
      'Four ways of cooking, each with its own heat and its own result. Every dish on the menu is marked with the fire that cooked it.',
  },
  menuPreview: {
    eyebrow: 'The menu',
    title: ['On the fire,', 'in seven movements.'],
  },
  seasonal: {
    eyebrow: 'Seasonal',
    title: ['From the season', 'to the table.'],
    intro:
      'The menu moves with what arrives each week. These are the plates that change most often — and the ones worth asking about when you sit down.',
    picks: [
      { name: 'Heirloom tomato', note: 'Raw & Cured' },
      { name: 'Stone fruit', note: 'Sweet Endings' },
      { name: 'Wood-oven bread', note: 'Wood-Fired' },
    ],
  },
  people: {
    eyebrow: 'The hands',
    title: ['The hands behind', 'the fire.'],
    intro:
      'A kitchen of fourteen, working one fire. The menu is written by the people who cook it, and it changes when they want it to.',
    p:
      'Prep starts at nine. The fire is lit at four. Everything you eat has been touched by three or four people who will not see you, and who will ask the room team the next day whether it worked.',
  },
  tonight: {
    eyebrow: 'Tonight at Cinder',
    items: [
      { label: 'Dinner service', title: '17:30 — 23:00', sub: 'Tuesday to Sunday' },
      { label: 'From the fire', title: 'Ember-Roasted Chicken', sub: 'Whole, for two, from the ember bed' },
      { label: 'Reservations', title: 'Tables from 17:30', sub: 'Walk-ins at the bar, all evening' },
    ],
  },
  band: ['Open fire', 'Wood', 'Ember', 'Ash', 'Smoke', 'Char'],
  space: {
    eyebrow: 'The room',
    title: ['A room that', 'gathers.'],
    hint: 'Drag or swipe — the room, in six frames',
    frames: [
      'The dining room',
      'Long view, low light',
      'Before service',
      'Tables against the wall',
      'From the street',
      'Over the bar',
    ],
  },
  reserveCta: {
    eyebrow: 'Reservations',
    title: ['Your table', 'is waiting.'],
    intro:
      'Book online in under a minute, or email the room. Requests are confirmed by the team — the table is held once you hear back from us.',
  },
  pageMenu: {
    eyebrow: 'The menu',
    title: ['A journey', 'through fire.'],
    intro:
      'Seven sections, one fire. Each plate carries the mark of the fire that made it, so you can order by appetite or by heat.',
    all: 'All',
    filter: 'Filter',
    clear: 'Clear',
    marks: 'The marks',
    searchPlaceholder: 'Search the menu',
    searchLabel: 'Search the menu',
    plates: (n: number) => `${n} ${n === 1 ? 'plate' : 'plates'}`,
    empty: 'Nothing matches that yet. Try another section or clear the filters.',
    showingMethod: (m: string) => `Showing plates cooked over ${m}.`,
    notes: [
      {
        eyebrow: 'Allergens',
        title: 'Ask, and we will tell you',
        body:
          'Every dish lists its main ingredients. If you have an allergy or an intolerance, tell the room team before you order — the kitchen will confirm what is in the plate and what can be changed.',
      },
      {
        eyebrow: 'Sourcing',
        title: 'Written weekly',
        body:
          'The menu follows what arrives. When something runs out it comes off the list rather than out of the freezer, so a few plates change from week to week.',
      },
      {
        eyebrow: 'Prices',
        title: 'All prices in US dollars',
        body:
          'Prices include service. Nothing is added at the table unless you ask for it.',
      },
    ],
  },
  pageDish: {
    more: 'More from the fire',
  },
  pageStory: {
    eyebrow: 'Our story',
    title: ['Fire, and what', 'it leaves behind.'],
    intro:
      'A kitchen built around one fire, four ways of cooking, and a short menu that changes with the season.',
    chapter: 'Chapter',
    chapters: [
      {
        title: 'The beginning',
        caption: 'The first fire, lit at four every afternoon.',
        body: [
          'CINDER started with a single question: what happens when you cook with fire and nothing else? No sous-vide, no steam oven, no shortcut standing between the ingredient and the heat.',
          'The answer took a year of building. A fire big enough for four different heats, a chimney that would keep the room clear, and a menu short enough that one kitchen could cook all of it properly.',
        ],
      },
      {
        title: 'The ingredients',
        caption: 'What arrived this week decides what is on the menu.',
        body: [
          'We buy small and often. Vegetables come in whole and get broken down in the prep kitchen; fish arrives on ice and is cooked the same day. Nothing is bought to sit in a freezer, because nothing needs to.',
          'That means the menu is a living document. When the tomatoes stop being worth it, the tomato dish comes off. We would rather serve eleven things well than eighteen things politely.',
        ],
      },
      {
        title: 'The fire',
        caption: 'Wood, charcoal, ember, smoke — four heats, one kitchen.',
        body: [
          'Charcoal gives you direct heat and a crust. Wood gives you radiant heat and patience. The ember bed gives you time — eight hours if the cut wants it. Smoke gives you a flavour that keeps arriving after you have finished the plate.',
          'Learning to move between them is the whole job. A cook here spends the first months on one fire before touching the next.',
        ],
      },
      {
        title: 'The craft',
        caption: 'The pass, eight minutes before service.',
        body: [
          'Fire is not a shortcut to flavour; it is a harder way to get it. Every plate is a series of decisions about when to move something closer to the heat and when to leave it alone.',
          'The kitchen works to a short list: season early, rest longer than feels comfortable, and taste everything twice before it leaves the pass.',
        ],
      },
      {
        title: 'The promise',
        caption: 'Fourteen people, one fire.',
        body: [
          'We will tell you what is in a dish, what it costs, and where it came from. If something is not ready, it will not be sent out to protect the menu.',
          'That is the whole promise. Everything else is decoration.',
        ],
      },
    ],
    nextEyebrow: 'Next',
    nextTitle: ['Come and eat', 'what we cook.'],
    nextIntro: 'The menu is the shortest version of everything above.',
  },
  pagePeople: {
    eyebrow: 'The people',
    title: ['The hands behind', 'the fire.'],
    intro:
      'Fourteen people, three stations and one open fire. The kitchen is visible from most of the room, because there is nothing to hide.',
    stationsEyebrow: 'The stations',
    stationsTitle: ['Three places', 'to stand.'],
    stationsIntro:
      'The kitchen is split by heat rather than by course. Each station has its own fire and its own discipline.',
    stations: [
      {
        name: 'The grill',
        body: 'Charcoal and the wood oven. Two cooks, one fire, and a hand on the heat from the moment it is lit.',
      },
      {
        name: 'The pass',
        body: 'Where the plates are finished, checked and sent. The last person to touch your food before you do.',
      },
      {
        name: 'Bread & pastry',
        body: 'Sourdough in the wood oven, custards in the ember bed, and the smoked cream that finishes three desserts.',
      },
    ],
    rulesEyebrow: 'How we work',
    rulesTitle: ['Four rules', 'in the kitchen.'],
    rulesIntro:
      'Nothing here is unusual. It is just easier to cook well when everyone has agreed on the same four things.',
    rules: [
      { title: 'One fire, four heats', body: 'Every cook learns one method before moving to the next. Nobody works all four in their first season.' },
      { title: 'Taste twice', body: 'Nothing leaves the pass without two tastings — one for seasoning, one for the plate as it will arrive.' },
      { title: 'Rest longer', body: 'Meat comes off the heat earlier than instinct says and rests longer than feels comfortable.' },
      { title: 'Short menu', body: 'A shorter menu means fewer things to get wrong and more time to get each one right.' },
    ],
    roomEyebrow: 'The room team',
    roomTitle: ['The other half', 'of the room.'],
    roomIntro:
      'The people who take your booking, know which table is quietest, and will tell you honestly whether the short rib is worth it tonight.',
    roomBody:
      'They taste the menu every week and they are allowed to say no to a dish. If something is not at its best, they will point you somewhere else on the page.',
    workWithUs: 'Work with us',
  },
  pageExperience: {
    eyebrow: 'The experience',
    title: ['A room built', 'around the fire.'],
    intro:
      'Dark walls, warm light, one open fire you can watch from most tables. Built for long dinners rather than fast ones.',
    scenes: [
      {
        eyebrow: 'The dining room',
        title: ['Low light,', 'long tables.'],
        intro:
          'Forty-two seats, most of them within sight of the fire. The room is deliberately dark after seven, so the plates and the fire do the lighting.',
        body:
          'Tables for two along the wall, a long table for six in the back, and twelve seats at the bar for anyone who would rather watch the grill than the room.',
      },
      {
        eyebrow: 'The open kitchen',
        title: ['Nothing happens', 'behind a wall.'],
        intro:
          'The line is open to the room. You can see the fire, the pass and the plates being finished — including the ones that get sent back.',
        body: 'It is a harder way to run a kitchen. It is also the reason the food arrives the way it does.',
      },
      {
        eyebrow: 'Gather around',
        title: ['Plates in', 'the middle.'],
        intro:
          'Most of the menu is built to be shared — a whole chicken, a whole fish, bread, vegetables and one thing from the ember bed to pass around.',
        body:
          'The room team will build a table for you if you would rather not choose. Tell them how long you have and what you do not eat.',
      },
    ],
    privateEyebrow: 'Private dining',
    privateTitle: ['The back table,', 'for a party.'],
    privateIntro:
      'One long table for up to fourteen, behind the fire, with its own service and a set menu written for the evening.',
    privateBody:
      'Available Tuesday to Sunday, dinner from 17:30 and lunch on Saturday and Sunday. Menu agreed a week ahead, priced per person, with a single wine or low-intervention pairing if you want one.',
    privateCta: 'Enquire about private dining',
    privateNote: 'Seven to fourteen guests, one table behind the fire.',
    findUs: 'Visit the room',
  },
  privateEnquiry: {
    eyebrow: 'Private dining',
    title: 'Tell us about the party.',
    intro:
      'Seven to fourteen guests. The room team replies within one business day with a menu and a hold on the table.',
    partyLabel: 'Guests',
    dateLabel: 'Date',
    menuLabel: 'Set menu',
    menus: [
      {
        name: 'The Fire Menu',
        price: '$95 per person',
        body: 'Six courses straight off the fire, one long table, two hours.',
      },
      {
        name: 'The Long Table',
        price: '$135 per person',
        body: 'Eight courses through the whole fire, three hours, pairing on request.',
      },
    ],
    name: 'Name',
    namePlaceholder: 'Who is the table for?',
    email: 'Email',
    emailPlaceholder: 'you@example.com',
    phone: 'Phone',
    phonePlaceholder: '+1',
    notes: 'Notes',
    notesPlaceholder: 'Allergies, timing, anything the kitchen should know',
    consent: 'I understand this is an enquiry, not a confirmed booking.',
    submit: 'Send the enquiry',
    footnote: 'Prices are per person, before tax and service. The menu is agreed a week ahead.',
    successEyebrow: 'Enquiry sent',
    successTitle: 'The room team has it.',
    successBody:
      'They will come back within one business day with the menu, the hold on the table and a single point of contact.',
    another: 'Send another enquiry',
    errors: {
      date: 'Choose a date.',
      name: 'Tell us who the table is for.',
      email: 'A working email, please.',
      phone: 'A number the room can reach you on.',
      consent: 'Please confirm before sending.',
    },
  },
  pageReservations: {
    eyebrow: 'Reservations',
    title: ['Book a table.'],
    intro:
      'Tell us when you would like to come. The room team confirms every request by email or phone, usually within the hour during service.',
    stepOf: (a: number, b: number) => `Step ${a} of ${b}`,
    steps: ['Date', 'Time', 'Party', 'Details', 'Review'],
    dateTitle: 'When would you like to come?',
    dateBody: 'We take bookings up to 90 days ahead. For tonight, email the room.',
    dateLabel: 'Date',
    tonight: 'Tonight',
    tomorrow: 'Tomorrow',
    timeTitle: 'Pick a time.',
    timeBody: 'Service runs {hours}. Tables are held for fifteen minutes.',
    fullyBooked: 'Struck-through times are fully booked.',
    partyTitle: 'How many of you?',
    partyBody: 'Up to six at a table. Seven or more is a private table with its own set menu.',
    partyMore: 'Seven to fourteen guests?',
    partyMoreLink: 'Start a private dining enquiry',
    partyMoreEnd: 'Its own table behind the fire, its own set menu, priced per person.',
    detailsTitle: 'Your details.',
    name: 'Name',
    namePlaceholder: 'Who is the table for?',
    email: 'Email',
    emailPlaceholder: 'you@example.com',
    phone: 'Phone',
    phonePlaceholder: '+1',
    occasion: 'Occasion',
    notes: 'Notes',
    notesPlaceholder: 'Allergies, seating, anything else',
    consent:
      'I understand this is a request, not a confirmation, and I accept the reservation policy below.',
    occasions: ['Dinner', 'Birthday', 'Anniversary', 'Business', 'Celebration'],
    reviewTitle: 'Check it over.',
    edit: 'Edit',
    reviewNote:
      'Sending this request does not hold the table. We will confirm by email or phone, usually within the hour during service.',
    back: 'Back',
    continue: 'Continue',
    send: 'Send request',
    received: 'Request received',
    reference: 'Reference',
    pending: 'Pending confirmation',
    guests: (n: number) => `${n} ${n === 1 ? 'guest' : 'guests'}`,
    statusBody:
      'We will confirm by email to {email} or by phone. If you would rather finish it in writing, email the room with the same details.',
    another: 'Make another request',
    roomLabel: 'The room',
    asideEyebrow: 'The room',
    asideTitle: ['Tables are', 'confirmed by people.'],
    asideIntro:
      'Every request is read by the room team. During service that usually takes under an hour; outside service, by the next morning.',
    preferWrite: 'Prefer to write?',
    serviceLine: 'Service runs {hours}, Tuesday to Sunday. Lunch on Saturday and Sunday from 12:00.',
    policyEyebrow: 'Reservation policy',
    policyTitle: ['Before you book.'],
  },
  pageVisit: {
    eyebrow: 'Visit',
    title: ['Come and', 'eat with us.'],
    intro:
      'Dinner Tuesday to Sunday, from 17:30. The fire is lit at four, the room fills from seven, and the last order goes in thirty minutes before we close.',
    hours: 'Hours',
    contact: 'Contact',
    lastOrders: 'Last orders 30 minutes before close.',
    beforeEyebrow: 'Before you come',
    beforeTitle: ['A few things', 'worth knowing.'],
    beforeIntro:
      'Tables are held for fifteen minutes. Parties of seven or more are booked as one table with a set menu.',
  },
  notFound: {
    eyebrow: '404',
    title: 'This plate left the pass.',
    body: 'The page you were looking for is not here. The menu is a good place to start again.',
    home: 'Back to the start',
    menu: 'The menu',
  },
  errors: {
    date: 'Choose a date for your table',
    time: 'Choose a time',
    name: 'Enter the name the table is for',
    email: 'Enter a valid email address',
    phone: 'Enter a phone number we can reach you on',
    consent: 'Please accept the reservation policy',
  },
}
