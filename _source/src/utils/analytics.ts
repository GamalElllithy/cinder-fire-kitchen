/**
 * Conversion events from the blueprint (§33). No personal data is ever sent —
 * names, emails and phone numbers stay in the form.
 */
export type ConversionEvent =
  | 'menu_view'
  | 'dish_view'
  | 'directions_click'
  | 'reservation_start'
  | 'reservation_submit'

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>
  }
}

export function track(event: ConversionEvent, detail: Record<string, string | number> = {}) {
  const payload = { event, ...detail, ts: Date.now() }
  window.dataLayer = window.dataLayer ?? []
  window.dataLayer.push(payload)
  if (import.meta.env.DEV) console.info('[track]', payload)
}
