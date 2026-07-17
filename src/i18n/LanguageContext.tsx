import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { dict, type Lang, type DictKey } from './dict'

interface LanguageValue {
  lang: Lang
  setLang: (l: Lang) => void
  toggle: () => void
  /** Translate a UI string key. */
  t: (key: DictKey) => string
  /** Translate a product description by id (falls back to the English passed in). */
  pd: (id: string, fallback: string) => string
}

const LanguageContext = createContext<LanguageValue | null>(null)
const STORAGE_KEY = 'sipOfArt_lang'

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    if (typeof window === 'undefined') return 'en'
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return stored === 'el' || stored === 'en' ? stored : 'en'
  })

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, lang)
    document.documentElement.lang = lang === 'el' ? 'el' : 'en'
  }, [lang])

  const value = useMemo<LanguageValue>(() => {
    const setLang = (l: Lang) => setLangState(l)
    return {
      lang,
      setLang,
      toggle: () => setLangState((prev) => (prev === 'en' ? 'el' : 'en')),
      t: (key) => dict[lang][key] ?? dict.en[key] ?? String(key),
      pd: (id, fallback) => (lang === 'el' ? dict.el.products[id] ?? fallback : fallback),
    }
  }, [lang])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLang(): LanguageValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLang must be used within LanguageProvider')
  return ctx
}
