export function price(value: number) {
  // bidi isolates keep "$24" reading left-to-right inside RTL Arabic copy
  return `\u2066$${value}\u2069`
}

export function dateLabel(iso: string, locale: 'en' | 'ar' = 'en') {
  const d = new Date(`${iso}T12:00:00`)
  return d.toLocaleDateString(locale === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  })
}

export function reference() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let out = ''
  for (let i = 0; i < 6; i += 1) out += alphabet[Math.floor(Math.random() * alphabet.length)]
  return `CD-${out}`
}
