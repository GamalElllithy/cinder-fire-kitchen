export const primaryNav = [
  { label: 'Menu', to: '/menu' },
  { label: 'Our story', to: '/story' },
  { label: 'The people', to: '/people' },
  { label: 'The experience', to: '/experience' },
  { label: 'Visit', to: '/visit' },
] as const

export const footerNav = [
  {
    title: 'The restaurant',
    links: [
      { label: 'Menu', to: '/menu' },
      { label: 'Our story', to: '/story' },
      { label: 'The people', to: '/people' },
      { label: 'The experience', to: '/experience' },
    ],
  },
  {
    title: 'Your visit',
    links: [
      { label: 'Reservations', to: '/reservations' },
      { label: 'Visit us', to: '/visit' },
      { label: 'Private dining', to: '/experience#private-dining' },
      { label: 'Contact', to: '/visit#contact' },
    ],
  },
] as const
