import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { en } from './en'
import { ar } from './ar'

export type Locale = 'en' | 'ar'
export type Content = typeof en

const dictionaries: Record<Locale, Content> = { en, ar: ar as Content }
const STORAGE_KEY = 'cinder.locale'

interface LocaleValue {
  locale: Locale
  dir: 'ltr' | 'rtl'
  t: Content
  setLocale: (l: Locale) => void
  toggle: () => void
}

const LocaleContext = createContext<LocaleValue | null>(null)

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    if (typeof window === 'undefined') return 'en'
    const saved = window.localStorage.getItem(STORAGE_KEY)
    return saved === 'ar' ? 'ar' : 'en'
  })

  const dir = locale === 'ar' ? 'rtl' : 'ltr'

  useEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = dir
    window.localStorage.setItem(STORAGE_KEY, locale)
    document.title = dictionaries[locale].meta.title
    const meta = document.querySelector('meta[name="description"]')
    if (meta) meta.setAttribute('content', dictionaries[locale].meta.description)
  }, [locale, dir])

  const setLocale = useCallback((next: Locale) => setLocaleState(next), [])
  const toggle = useCallback(() => setLocaleState((p) => (p === 'en' ? 'ar' : 'en')), [])

  const value = useMemo<LocaleValue>(
    () => ({ locale, dir, t: dictionaries[locale], setLocale, toggle }),
    [locale, dir, setLocale, toggle],
  )

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useLocale() {
  const ctx = useContext(LocaleContext)
  if (!ctx) throw new Error('useLocale must be used inside LocaleProvider')
  return ctx
}
