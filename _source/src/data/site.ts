export interface HoursEntry {
  day: string
  dayAr: string
  time: string
  closed?: boolean
}

export const hours: HoursEntry[] = [
  { day: 'Monday', dayAr: 'الاثنين', time: 'Closed', closed: true },
  { day: 'Tuesday', dayAr: 'الثلاثاء', time: '17:30 — 23:00' },
  { day: 'Wednesday', dayAr: 'الأربعاء', time: '17:30 — 23:00' },
  { day: 'Thursday', dayAr: 'الخميس', time: '17:30 — 23:00' },
  { day: 'Friday', dayAr: 'الجمعة', time: '17:30 — 00:00' },
  { day: 'Saturday', dayAr: 'السبت', time: '12:00 — 00:00' },
  { day: 'Sunday', dayAr: 'الأحد', time: '12:00 — 22:00' },
]

export const site = {
  name: 'CINDER',
  tagline: 'Rooted in place. Shaped by fire.',
  descriptor: 'A contemporary fire-led kitchen.',
  essence: 'The elements of fire.',
  email: 'table@cinderkitchen.com',
  hours,
  service: {
    dinner: '17:30 — 23:00',
    lunch: 'Sat & Sun, 12:00 — 15:00',
    lastOrders: '30 minutes before close',
  },
  policyAr: [
    'تُحفظ الطاولة خمس عشرة دقيقة بعد موعد الحجز.',
    'المجموعات من سبعة فأكثر تُحجز كطاولة واحدة بقائمة محددة.',
    'يمكن الإلغاء أو التعديل حتى أربع ساعات قبل الموعد دون تكلفة.',
    'تُطلب بطاقة للمجموعات من ستة فأكثر ولجميع القوائم المحددة.',
    'الفريق يؤكد الطلبات — إرسال الطلب لا يحفظ الطاولة.',
  ],
  policy: [
    'Tables are held for 15 minutes past the booking time.',
    'Parties of seven or more are booked as a single table with a set menu.',
    'Cancel or change a booking up to four hours ahead at no cost.',
    'A card is taken for parties of six or more and for all set menus.',
    'Requests are confirmed by the room team — sending a request does not hold the table.',
  ],
} as const
